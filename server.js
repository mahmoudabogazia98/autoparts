const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config(); // Load environment variables
const crypto = require('crypto');

const app = express();
const port = process.env.PORT || 5003;

// --- Security Middleware ---
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            ...helmet.contentSecurityPolicy.getDefaultDirectives(),
            "script-src": ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com", "https://cdn.jsdelivr.net"],
            "img-src": ["'self'", "data:", "https:*"],
            "font-src": ["'self'", "https:", "data:"],
            "connect-src": ["'self'", "*", "http://localhost:*", "http://127.0.0.1:*"],
        },
    },
}));

// Rate Limiting: Prevent brute force (Relaxed to 500 requests per 15 minutes)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 500, // Increased from 100 to allow for more development/usage flexibility
    message: { 
        error: 'Too many requests from this IP, please try again after 15 minutes',
        message_ar: 'طلبات كثيرة جداً، يرجى المحاولة مرة أخرى بعد 15 دقيقة'
    },
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', limiter);

// Additional Logging Middleware
app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
        console.log(`[API REQUEST] ${req.method} ${req.path} - ${new Date().toISOString()}`);
    }
    next();
});

// Additional Security Headers
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    next();
});

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Simple Input Sanitization Middleware
const sanitizeInput = (req, res, next) => {
    if (req.body) {
        for (let key in req.body) {
            if (typeof req.body[key] === 'string') {
                // Remove potential script tags and basic XSS
                req.body[key] = req.body[key].replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gmi, "");
                req.body[key] = req.body[key].replace(/on\w+="[^"]*"/gmi, "");
            }
        }
    }
    next();
};
app.use(sanitizeInput);

// Request Logging Middleware
app.use((req, res, next) => {
    console.log(`[DEBUG] ${new Date().toISOString()} - ${req.method} ${req.originalUrl || req.url}`);
    next();
});

// --- MySQL Connection Configuration ---
const dbConfig = {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '123456789',
    database: process.env.DB_NAME || 'autoparts_final_db'
};

// The database host allows only 5 connections for the whole account (max_user_connections),
// every serverless instance runs its own pool, and a fresh TLS connect to the add-on costs
// about a full second. Connecting per query cannot work under concurrency: ten visitors
// became four slow waves and the last ones timed out. So: one warm connection per instance,
// reused by every query, recycled while idle, and discarded and replaced the moment it errors.
const DB_TRANSIENT_CODES = [
    'ER_USER_LIMIT_REACHED',   // the host's max_user_connections is used up
    'ER_CON_COUNT_ERROR',      // too many connections
    'PROTOCOL_CONNECTION_LOST',
    'ECONNRESET',
    'ECONNREFUSED',
    'ETIMEDOUT',
    'EPIPE',
    'PROTOCOL_SEQUENCE_TIMEOUT',
    'POOL_CLOSED'
];

function isTransientDbError(err) {
    if (!err) return false;
    if (err.code === 'QUERY_TIMEOUT' || err.code === 'DB_BUSY' || err.code === 'CONN_TIMEOUT') return true;
    return DB_TRANSIENT_CODES.indexOf(String(err.code || '')) !== -1;
}

// One photo may store at most this many base64 characters (~300 KB of image data).
const MAX_IMAGE_CHARS = 300 * 1024;

const DB_POOL_SIZE = Math.max(1, Number(process.env.DB_POOL_SIZE || 1));
const DB_MAX_CONCURRENT = Math.max(1, Number(process.env.DB_MAX_CONCURRENT || 2));
const DB_QUEUE_WAIT_MS = 5000;      // how long a request may wait for a slot before failing fast
const DB_QUERY_TIMEOUT_MS = 6000;   // no single query may outlive a request
const DB_CONNECT_TIMEOUT_MS = 5000;
const DB_MAX_ATTEMPTS = 5;          // a refused connection is retried briefly, never nine times
// Vercel scales out one instance per concurrent request, and every instance wants a connection
// from a host that allows five in total. So a warm connection is kept only for the length of a
// burst (a page load fires its calls together) and handed straight back, which leaves the other
// instances a slot to take.
const DB_IDLE_RELEASE_MS = 500;
// A frozen instance cannot close its socket, so the server is told to drop it quickly instead of
// at the add-on's 300s default. That keeps a dead instance from holding a slot for five minutes.
const DB_SESSION_WAIT_TIMEOUT = 30;

const pool = mysql.createPool({
    ...dbConfig,
    connectionLimit: DB_POOL_SIZE,
    waitForConnections: true,
    queueLimit: 0,
    connectTimeout: DB_CONNECT_TIMEOUT_MS,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
    // Release an idle socket almost at once: slots are scarcer than connections.
    idleTimeout: DB_IDLE_RELEASE_MS,
    maxIdle: DB_POOL_SIZE,
    multipleStatements: true,
    ssl: { rejectUnauthorized: false }
});
const poolp = pool.promise();
// mysql2 queues commands per connection in order, so this runs before the first query on it.
pool.on('connection', (conn) => {
    conn.query(`SET SESSION wait_timeout = ${DB_SESSION_WAIT_TIMEOUT}, SESSION interactive_timeout = ${DB_SESSION_WAIT_TIMEOUT}`, () => {});
});

// In-process gate: a burst waits its turn instead of piling onto the one connection.
let dbActive = 0;
const dbWaiters = [];
function acquireDbSlot(waitMs) {
    return new Promise((resolve, reject) => {
        let settled = false;
        const timer = setTimeout(() => {
            if (settled) return;
            settled = true;
            const i = dbWaiters.indexOf(grant);
            if (i >= 0) dbWaiters.splice(i, 1);
            reject(Object.assign(new Error('Database busy'), { code: 'DB_BUSY' }));
        }, waitMs || DB_QUEUE_WAIT_MS);
        function grant() {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            dbActive++;
            let released = false;
            resolve(() => {
                if (released) return;
                released = true;
                dbActive--;
                const next = dbWaiters.shift();
                if (next) next();
            });
        }
        if (dbActive < DB_MAX_CONCURRENT) grant(); else dbWaiters.push(grant);
    });
}

function withDeadline(promise, ms, message, code) {
    let timer;
    const guard = new Promise((_resolve, reject) => {
        timer = setTimeout(() => reject(Object.assign(new Error(message), { code })), ms);
    });
    return Promise.race([promise, guard]).finally(() => clearTimeout(timer));
}

// One query on a pooled connection. A connection that errors or overruns is destroyed, never
// returned to the pool, so a wedged socket cannot be handed to the next request.
async function runQueryOnce(sql, params, timeoutMs) {
    const limit = timeoutMs || DB_QUERY_TIMEOUT_MS;
    const connPromise = poolp.getConnection();
    let conn = null;
    try {
        conn = await withDeadline(connPromise, limit, 'Database connection timed out', 'CONN_TIMEOUT');
    } catch (err) {
        // The pool may still hand the connection over after the deadline: give it straight back.
        connPromise.then((c) => { try { c.release(); } catch (e) { /* ignore */ } }).catch(() => {});
        throw err;
    }
    let broken = false;
    try {
        const [rows, fields] = await withDeadline(conn.query(sql, params), limit, 'Database query timed out', 'QUERY_TIMEOUT');
        return [rows, fields];
    } catch (err) {
        broken = true;
        throw err;
    } finally {
        try { if (broken) conn.destroy(); else conn.release(); } catch (e) { /* ignore */ }
    }
}

async function dbRun(sql, params) {
    const release = await acquireDbSlot();
    try {
        let lastErr = null;
        for (let attempt = 1; attempt <= DB_MAX_ATTEMPTS; attempt++) {
            try {
                return await runQueryOnce(sql, params, DB_QUERY_TIMEOUT_MS);
            } catch (err) {
                lastErr = err;
                if (!isTransientDbError(err) || attempt === DB_MAX_ATTEMPTS) break;
                const wait = 200 * attempt + Math.floor(Math.random() * 200);
                await new Promise((r) => setTimeout(r, wait));
            }
        }
        throw lastErr;
    } finally {
        release();
    }
}

const db = {
    on() { return db; },
    // Health check: skips the slot queue so it answers even while requests are waiting,
    // with its own short deadline.
    ping(timeoutMs) {
        return runQueryOnce('SELECT 1 AS ok', undefined, timeoutMs || 2500).then(() => true);
    },
    stats() {
        return { pool: DB_POOL_SIZE, active: dbActive, queued: dbWaiters.length };
    },
    query(sql, params, cb) {
        if (typeof params === 'function') { cb = params; params = undefined; }
        dbRun(sql, params).then(
            (result) => { if (cb) cb(null, result[0], result[1]); },
            (err) => { if (cb) cb(err); }
        );
        return db;
    },
    promise() {
        return {
            async query(sql, params) {
                return dbRun(sql, params);
            },
            async getConnection() {
                const release = await acquireDbSlot();
                let conn;
                const connPromise = poolp.getConnection();
                try {
                    conn = await withDeadline(connPromise, DB_CONNECT_TIMEOUT_MS, 'Database connection timed out', 'CONN_TIMEOUT');
                } catch (e) {
                    connPromise.then((c) => { try { c.release(); } catch (x) { /* ignore */ } }).catch(() => {});
                    release();
                    throw e;
                }
                const origRelease = conn.release.bind(conn);
                let freed = false;
                conn.release = () => {
                    if (freed) return;
                    freed = true;
                    try { origRelease(); } catch (e) { /* ignore */ }
                    release();
                };
                conn.end = () => {
                    if (freed) return;
                    freed = true;
                    try { conn.destroy(); } catch (e) { /* ignore */ }
                    release();
                };
                return conn;
            }
        };
    }
};

// One row per thing a person should hear about. Never throws into the caller: a failed
// notification must not fail the action that caused it.
function notifyUser(userId, type, actorId, refId, text) {
    if (!userId) return;
    db.query(
        'INSERT INTO notifications (user_id, type, actor_id, ref_id, text) VALUES (?, ?, ?, ?, ?)',
        [Number(userId), String(type).slice(0, 32), actorId ? Number(actorId) : null, refId ? Number(refId) : null, String(text || '').slice(0, 255)],
        (err) => { if (err) console.error('[notify] could not write:', err.message); }
    );
}

// The bell: the latest 20 and how many are unread, in one query so one poll costs one connection
app.get('/api/notifications', requireAuth, (req, res) => {
    db.query(
        `SELECT n.id, n.type, n.actor_id, n.ref_id, n.text, n.read_at, n.created_at,
                u.full_name AS actor_name,
                (SELECT COUNT(*) FROM notifications x WHERE x.user_id = n.user_id AND x.read_at IS NULL) AS unread_total
         FROM notifications n
         LEFT JOIN users u ON u.id = n.actor_id
         WHERE n.user_id = ?
         ORDER BY n.created_at DESC, n.id DESC
         LIMIT 20`,
        [req.userId],
        (err, rows) => {
            if (err) return res.status(500).json({ error: 'Database error' });
            const unread = rows.length ? Number(rows[0].unread_total) || 0 : 0;
            res.json({ items: rows, unread: unread });
        }
    );
});

// Mark one notification read, or every one of them
app.post('/api/notifications/read', requireAuth, (req, res) => {
    const id = Number(req.body && req.body.id) || null;
    const sql = id
        ? 'UPDATE notifications SET read_at = NOW() WHERE id = ? AND user_id = ? AND read_at IS NULL'
        : 'UPDATE notifications SET read_at = NOW() WHERE user_id = ? AND read_at IS NULL';
    db.query(sql, id ? [id, req.userId] : [req.userId], (err) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json({ ok: true });
    });
});

// Initialize Database Tables and Indexes
const initializeDB = async () => {
    let connection;
    try {
        console.log(`Connecting to MySQL Database: ${dbConfig.database}...`);
        connection = await db.promise().getConnection();
        console.log(`Successfully connected to Database: ${dbConfig.database}`);

        // --- Create Tables ONLY if they don't exist ---
        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                full_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                profile_image LONGTEXT,
                bio TEXT,
                phone VARCHAR(50),
                address VARCHAR(255),
                upload_count_today INT DEFAULT 0,
                total_sold INT DEFAULT 0,
                last_upload_date DATE,
                role VARCHAR(20) DEFAULT 'user',
                last_seen_at DATETIME DEFAULT NULL,
                verified TINYINT(1) DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_email (email),
                INDEX idx_phone (phone)
            )
        `);

        // Create Ratings Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS ratings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                seller_id INT NOT NULL,
                buyer_id INT NOT NULL,
                rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
                comment TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE,
                UNIQUE KEY unique_rating (seller_id, buyer_id)
            )
        `);

        // Create Products Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                name_en VARCHAR(255) NOT NULL,
                name_ar VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                contact VARCHAR(50) NOT NULL,
                category VARCHAR(50) DEFAULT 'all',
                \`condition\` VARCHAR(50) DEFAULT 'New',
                location VARCHAR(255) DEFAULT 'Cairo',
                seller_name VARCHAR(255) DEFAULT 'Guest',
                date DATE NOT NULL,
                image LONGTEXT NOT NULL,
                isNew BOOLEAN DEFAULT 0,
                status VARCHAR(20) DEFAULT 'available',
                sold_at DATETIME DEFAULT NULL,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                INDEX idx_status_date (status, date),
                INDEX idx_user_id (user_id),
                INDEX idx_category (category)
            )
        `);

        // Create Sold History Table (Archive)
        await connection.query(`
            CREATE TABLE IF NOT EXISTS sold_history (
                id INT PRIMARY KEY,
                user_id INT,
                name_en VARCHAR(255) NOT NULL,
                name_ar VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                contact VARCHAR(50) NOT NULL,
                category VARCHAR(50) DEFAULT 'all',
                \`condition\` VARCHAR(50) DEFAULT 'New',
                location VARCHAR(255) DEFAULT 'Cairo',
                seller_name VARCHAR(255) DEFAULT 'Guest',
                date DATE NOT NULL,
                image LONGTEXT NOT NULL,
                isNew BOOLEAN DEFAULT 0,
                status VARCHAR(20) DEFAULT 'sold',
                sold_at DATETIME DEFAULT NULL,
                archived_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_user_id (user_id)
            )
        `);

        // Create Favorites Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS favorites (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                product_id INT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
                UNIQUE KEY unique_fav (user_id, product_id)
            )
        `);

        // Create Shop Photos Table (a seller's shop / workshop pictures)
        await connection.query(`
            CREATE TABLE IF NOT EXISTS shop_photos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                image LONGTEXT NOT NULL,
                caption VARCHAR(255),
                position INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                INDEX idx_shop_user (user_id)
            )
        `);

        // Create User Ratings Table (one rating per person per role: as a seller or as a buyer)
        await connection.query(`
            CREATE TABLE IF NOT EXISTS user_ratings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                rater_id INT NOT NULL,
                ratee_id INT NOT NULL,
                ratee_role VARCHAR(10) NOT NULL DEFAULT 'seller',
                stars TINYINT NOT NULL,
                comment TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                UNIQUE KEY uniq_user_rating (rater_id, ratee_id, ratee_role),
                INDEX idx_ratee (ratee_id, ratee_role),
                FOREIGN KEY (rater_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (ratee_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Deals: a record both people agree on (who sold, who bought, what, at what price). Money is paid outside the site.
        await connection.query(`
            CREATE TABLE IF NOT EXISTS deals (
                id INT AUTO_INCREMENT PRIMARY KEY,
                seller_id INT NOT NULL,
                buyer_id INT NOT NULL,
                proposed_by INT NOT NULL,
                item_name VARCHAR(160) NOT NULL,
                agreed_price DECIMAL(12,2) NOT NULL,
                status VARCHAR(12) NOT NULL DEFAULT 'pending',
                is_test TINYINT(1) NOT NULL DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                responded_at DATETIME DEFAULT NULL,
                INDEX idx_deal_seller (seller_id, status),
                INDEX idx_deal_buyer (buyer_id, status),
                FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Ratings that belong to one confirmed deal (each side can rate the other once per deal)
        await connection.query(`
            CREATE TABLE IF NOT EXISTS deal_ratings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                deal_id INT NOT NULL,
                rater_id INT NOT NULL,
                ratee_id INT NOT NULL,
                ratee_role VARCHAR(10) NOT NULL DEFAULT 'seller',
                stars TINYINT NOT NULL,
                comment TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                UNIQUE KEY uniq_deal_rater (deal_id, rater_id),
                INDEX idx_ratee (ratee_id, ratee_role),
                FOREIGN KEY (deal_id) REFERENCES deals(id) ON DELETE CASCADE,
                FOREIGN KEY (rater_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (ratee_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Protected dispute copy of messages that were edited or deleted. No foreign keys on purpose:
        // it must survive account deletion. No ordinary API reads it; only an admin, through a report.
        await connection.query(`
            CREATE TABLE IF NOT EXISTS message_history (
                id INT AUTO_INCREMENT PRIMARY KEY,
                message_id INT NOT NULL,
                sender_id INT NOT NULL,
                recipient_id INT NOT NULL,
                kind VARCHAR(10) NOT NULL,
                body TEXT,
                actor_id INT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                is_test TINYINT(1) NOT NULL DEFAULT 0,
                INDEX idx_hist_pair (sender_id, recipient_id),
                INDEX idx_hist_message (message_id)
            )
        `);

        // Create Messages Table (one row per message; a conversation is the pair of users)
        await connection.query(`
            CREATE TABLE IF NOT EXISTS messages (
                id INT AUTO_INCREMENT PRIMARY KEY,
                sender_id INT NOT NULL,
                recipient_id INT NOT NULL,
                body TEXT NOT NULL,
                read_at DATETIME DEFAULT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE CASCADE,
                INDEX idx_pair (sender_id, recipient_id),
                INDEX idx_recipient_unread (recipient_id, read_at)
            )
        `);

        // Create Requests Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS requests (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                part_name VARCHAR(255) NOT NULL,
                category VARCHAR(50) DEFAULT 'other',
                location VARCHAR(100),
                details TEXT,
                phone VARCHAR(50),
                image LONGTEXT NOT NULL,
                status VARCHAR(20) DEFAULT 'visible',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS notifications (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                type VARCHAR(32) NOT NULL,
                actor_id INT NULL,
                ref_id INT NULL,
                text VARCHAR(255) NOT NULL,
                read_at DATETIME NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_notif_user_read (user_id, read_at),
                INDEX idx_notif_user_created (user_id, created_at),
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Migrations for existing databases (skipped when the column is already there)
        const columnMigrations = [
            ["ALTER TABLE users ADD COLUMN role VARCHAR(20) DEFAULT 'user'", 'users.role'],
            ["ALTER TABLE users ADD COLUMN last_seen_at DATETIME DEFAULT NULL", 'users.last_seen_at'],
            ["ALTER TABLE users ADD COLUMN verified TINYINT(1) DEFAULT 0", 'users.verified'],
            ["ALTER TABLE users ADD COLUMN is_suspended TINYINT(1) DEFAULT 0", 'users.is_suspended'],
            ["ALTER TABLE users ADD COLUMN shop_name VARCHAR(255) DEFAULT NULL", 'users.shop_name'],
            ["ALTER TABLE users ADD COLUMN account_type VARCHAR(20) DEFAULT 'individual'", 'users.account_type'],
            ["ALTER TABLE verification_requests ADD COLUMN back_image LONGTEXT NULL", 'verification_requests.back_image'],
            ["ALTER TABLE verification_requests ADD COLUMN id_front_image LONGTEXT NULL", 'verification_requests.id_front_image'],
            ["ALTER TABLE verification_requests ADD COLUMN id_number VARCHAR(30) NULL", 'verification_requests.id_number'],
            ["ALTER TABLE verification_requests ADD COLUMN id_name VARCHAR(255) NULL", 'verification_requests.id_name']
        ];
        for (const [sql, label] of columnMigrations) {
            try {
                await connection.query(sql);
                console.log('[Migration] Added ' + label);
            } catch (e) {
                if (e.code !== 'ER_DUP_FIELDNAME' && e.code !== 'ER_DUP_COLUMN_NAME') {
                    console.log('[Migration] ' + label + ':', e.message);
                }
            }
        }

        // Seller verification requests: the evidence the owner reviews before a badge is given
        await connection.query(`
            CREATE TABLE IF NOT EXISTS verification_requests (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                shop_name VARCHAR(255) NOT NULL,
                sign_image LONGTEXT NOT NULL,
                back_image LONGTEXT NULL,
                shop_phone VARCHAR(50) NOT NULL,
                location VARCHAR(255),
                status VARCHAR(20) DEFAULT 'pending',
                reject_reason VARCHAR(255),
                reviewed_by INT,
                reviewed_at DATETIME,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Reports from buyers about a listing or a person (impersonation, scams, wrong parts)
        await connection.query(`
            CREATE TABLE IF NOT EXISTS reports (
                id INT AUTO_INCREMENT PRIMARY KEY,
                reporter_id INT,
                target_type VARCHAR(20) NOT NULL,
                target_id INT NOT NULL,
                reason VARCHAR(500) NOT NULL,
                status VARCHAR(20) DEFAULT 'open',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Every admin action, who did it and when
        await connection.query(`
            CREATE TABLE IF NOT EXISTS admin_audit_log (
                id INT AUTO_INCREMENT PRIMARY KEY,
                admin_id INT,
                action VARCHAR(64) NOT NULL,
                target_type VARCHAR(32),
                target_id INT,
                details VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_admin_audit_created (created_at)
            )
        `);

        // Owner account: created once, only when the site has no admin yet.
        // The password is not in this file - only its bcrypt hash - and it is stored in the vault.
        const OWNER_ACCOUNT = {
            full_name: 'مالك AutoParts Hub',
            email: 'admin@autopartshub.com',
            phone: '01093496054',
            address: 'Egypt',
            password_hash: '$2a$10$gwmbDal5KHgfLpbnR0a.w.fHUd0ItB/e2i6JB.c83..bWyCc5uVlq'
        };
        try {
            const [adminRows] = await connection.query("SELECT id FROM users WHERE role = 'admin' LIMIT 1");
            if (adminRows.length === 0) {
                const [existingOwner] = await connection.query('SELECT id FROM users WHERE email = ?', [OWNER_ACCOUNT.email]);
                if (existingOwner.length === 0) {
                    await connection.query(
                        'INSERT INTO users (full_name, email, password, phone, address, role, verified) VALUES (?, ?, ?, ?, ?, ?, ?)',
                        [OWNER_ACCOUNT.full_name, OWNER_ACCOUNT.email, OWNER_ACCOUNT.password_hash, OWNER_ACCOUNT.phone, OWNER_ACCOUNT.address, 'admin', 1]
                    );
                    console.log('[Owner] Created the owner account');
                } else {
                    await connection.query("UPDATE users SET role = 'admin', verified = 1 WHERE id = ?", [existingOwner[0].id]);
                    console.log('[Owner] Promoted the existing owner account to admin');
                }
            }
        } catch (e) {
            console.log('[Owner] Seed skipped:', e.message);
        }

        // Migration: edit and delete markers for messages (a deleted message keeps its row, loses its text)
        for (const col of ['edited_at DATETIME DEFAULT NULL', 'deleted_at DATETIME DEFAULT NULL', 'product_id INT DEFAULT NULL', 'reply_to_id INT DEFAULT NULL']) {
            try {
                await connection.query('ALTER TABLE messages ADD COLUMN ' + col);
                console.log('[Migration] Added messages.' + col.split(' ')[0]);
            } catch (e) {
                if (e.code !== 'ER_DUP_FIELDNAME' && e.code !== 'ER_DUP_COLUMN_NAME') {
                    console.log('[Migration] messages:', e.message);
                }
            }
        }

        // Migration: soft-hide flag for requests (lets us hide a row without deleting it)
        // Protected copy of every message: add the test flag if missing, then copy messages that have no copy yet
        try { await connection.query('ALTER TABLE message_history ADD COLUMN is_test TINYINT(1) NOT NULL DEFAULT 0'); } catch (e) { /* already there */ }
        try {
            const [bf] = await connection.query(`
                INSERT INTO message_history (message_id, sender_id, recipient_id, kind, body, actor_id, created_at, is_test)
                SELECT m.id, m.sender_id, m.recipient_id, 'original', m.body, m.sender_id, m.created_at,
                       (su.email LIKE 'test.%@example.com' AND ru.email LIKE 'test.%@example.com')
                FROM messages m JOIN users su ON su.id = m.sender_id JOIN users ru ON ru.id = m.recipient_id
                WHERE m.deleted_at IS NULL
                  AND NOT EXISTS (SELECT 1 FROM message_history h WHERE h.message_id = m.id AND h.kind = 'original')`);
            if (bf.affectedRows) console.log('[Migration] Protected copy created for ' + bf.affectedRows + ' existing messages');
        } catch (e) { console.log('[Migration] message_history backfill:', e.message); }

        try {
            await connection.query("ALTER TABLE requests ADD COLUMN status VARCHAR(20) DEFAULT 'visible'");
            console.log('[Migration] Added requests.status column');
        } catch (e) {
            if (e.code !== 'ER_DUP_FIELDNAME' && e.code !== 'ER_DUP_COLUMN_NAME') {
                console.log('[Migration] requests.status:', e.message);
            }
        }

        // The old boot-time cleanup (DELETE ... WHERE image IS NULL) used to scan
        // three tables on every cold start while holding the only connection.
        // It already ran; new rows are validated at insert time instead.

        console.log('Database Schema Re-initialized Successfully.');
    } catch (err) {
        console.error('Database Initialization Error:', err.message);
    } finally {
        if (connection) connection.release();
    }
};

// Call initialization but don't await it at top level to avoid Vercel timeout
initializeDB().catch(err => console.error('Startup Error:', err));

// A single bad request must never take the instance down with it
process.on('unhandledRejection', (err) => {
    console.error('[UnhandledRejection]', err && (err.message || err));
});
process.on('uncaughtException', (err) => {
    console.error('[UncaughtException]', err && (err.message || err));
});

// Health check: fast, and says whether the database is reachable right now
app.get('/api/health', (req, res) => {
    const started = Date.now();
    let answered = false;
    const reply = (code, payload) => {
        if (answered) return;
        answered = true;
        clearTimeout(guard);
        res.status(code).json(payload);
    };
    // This endpoint must always answer, even when the database never does, so that
    // "app up, database capped" can be told apart from "app down".
    const guard = setTimeout(() => reply(503, { status: 'degraded', database: 'timeout', ms: Date.now() - started }), 3000);
    // Uses its own short deadline and skips the request queue, so it answers even while
    // other requests are waiting for a slot.
    db.ping(2500).then(() => {
        reply(200, { status: 'ok', database: 'ok', sessions: SESSION_READY ? 'ok' : 'not_configured', db: db.stats(), ms: Date.now() - started });
    }).catch((err) => {
        reply(503, {
            status: 'degraded',
            database: isTransientDbError(err) ? 'busy' : 'error',
            code: (err && err.code) || null,
            ms: Date.now() - started
        });
    });
});

// --- Background Task: Archive Sold Products ---
// This task runs every hour and moves sold products older than 47 hours to sold_history table
const archiveOldSoldProducts = async () => {
    console.log('[Background Task] Checking for old sold products to archive...');
    let connection;
    try {
        connection = await db.promise().getConnection();
        await connection.beginTransaction(); // Use Transaction for safety

        // 1. Get products to archive
        const [toArchive] = await connection.query(`
            SELECT * FROM products 
            WHERE status = 'sold' 
            AND sold_at < DATE_SUB(NOW(), INTERVAL 47 HOUR)
        `);

        if (toArchive.length > 0) {
            console.log(`[Background Task] Archiving ${toArchive.length} products...`);
            
            for (const p of toArchive) {
                // 2. Insert into sold_history
                await connection.query(`
                    INSERT IGNORE INTO sold_history 
                    (id, user_id, name_en, name_ar, price, contact, category, \`condition\`, location, seller_name, date, image, isNew, status, sold_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `, [p.id, p.user_id, p.name_en, p.name_ar, p.price, p.contact, p.category, p.condition, p.location, p.seller_name, p.date, p.image, p.isNew, p.status, p.sold_at]);

                // 3. Delete from products
                await connection.query('DELETE FROM products WHERE id = ?', [p.id]);
            }
            await connection.commit();
            console.log(`[Background Task] Successfully archived ${toArchive.length} products.`);
        } else {
            await connection.rollback();
            console.log('[Background Task] No products to archive.');
        }
    } catch (err) {
        if (connection) await connection.rollback();
        console.error('[Background Task Error]:', err);
    } finally {
        if (connection) connection.release();
    }
};

// Run archiving task immediately on start and then every hour
archiveOldSoldProducts();
setInterval(archiveOldSoldProducts, 60 * 60 * 1000); // 1 hour interval

// Simple Rate Limiter for Auth Routes
const loginAttempts = new Map();

// Only failed sign-ins count, and the counter is keyed per IP + email so that
// different people behind one mobile carrier IP do not lock each other out.
const LOGIN_FAILURE_LIMIT = 20;      // failed attempts allowed...
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // ...within this window
// Signup is limited by how many accounts were actually created, not by how many
// people tried: a shared network (a camp, a cafe, a carrier NAT) can bring many
// real signups at once and must never be told to wait.
const REGISTER_ATTEMPT_LIMIT = 300;      // flood guard only, per IP per 15 min
const REGISTER_SUCCESS_LIMIT = 100;      // real accounts per IP per hour
const REGISTER_SUCCESS_WINDOW_MS = 60 * 60 * 1000;
const registerSuccesses = new Map();

function clientIp(req) {
    return String((req.headers['x-forwarded-for'] || req.ip || '')).split(',')[0].trim();
}

function attemptKey(req, email) {
    return clientIp(req) + '|' + String(email || '').toLowerCase();
}

function isLimited(key, limit) {
    const entry = loginAttempts.get(key);
    if (!entry) return false;
    if (Date.now() - entry.firstAttempt > LOGIN_WINDOW_MS) {
        loginAttempts.delete(key);
        return false;
    }
    return entry.count >= limit;
}

function recordAttempt(key) {
    const entry = loginAttempts.get(key);
    if (!entry || Date.now() - entry.firstAttempt > LOGIN_WINDOW_MS) {
        loginAttempts.set(key, { count: 1, firstAttempt: Date.now() });
    } else {
        entry.count++;
    }
}

function clearAttempts(key) {
    loginAttempts.delete(key);
}

function tooManyAttempts(res) {
    return res.status(429).json({
        error: 'Too many attempts. Please try again in 15 minutes.',
        message_ar: 'محاولات كثيرة جدًا. جرّب تاني بعد 15 دقيقة.',
        message_en: 'Too many attempts. Please try again in 15 minutes.'
    });
}

// Guards the login form: only failed attempts are counted, and a successful login clears them.
const authRateLimiter = (req, res, next) => {
    const key = attemptKey(req, req.body && req.body.email);
    req.attemptKey = key;
    if (isLimited(key, LOGIN_FAILURE_LIMIT)) return tooManyAttempts(res);
    next();
};

function registerSuccessCount(ip) {
    const entry = registerSuccesses.get(ip);
    if (!entry) return 0;
    if (Date.now() - entry.firstAttempt > REGISTER_SUCCESS_WINDOW_MS) {
        registerSuccesses.delete(ip);
        return 0;
    }
    return entry.count;
}

function recordRegisterSuccess(ip) {
    const entry = registerSuccesses.get(ip);
    if (!entry || Date.now() - entry.firstAttempt > REGISTER_SUCCESS_WINDOW_MS) {
        registerSuccesses.set(ip, { count: 1, firstAttempt: Date.now() });
    } else {
        entry.count++;
    }
}

// Guards the register form: a very high flood guard on attempts, and the real
// limit is on accounts actually created (checked in the handler).
const registerRateLimiter = (req, res, next) => {
    const key = clientIp(req) + '|register';
    if (isLimited(key, REGISTER_ATTEMPT_LIMIT)) return tooManyAttempts(res);
    recordAttempt(key);
    next();
};

// --- Session handling (signed cookie, no extra dependencies) ---
// The account that must always stay an admin
// The protected owner account. Set OWNER_EMAIL in the environment to move it to another account.
const OWNER_EMAIL = String(process.env.OWNER_EMAIL || 'admin@autopartshub.com').toLowerCase();

const SESSION_COOKIE = 'aph_session';
// Fail closed: a deployed server never signs sessions with a built-in default.
// Without a real SESSION_SECRET (32+ characters) on Vercel or in production, session
// issuing and checking are switched off (logins answer 503, every session reads as
// logged out) while the rest of the site, including public browsing, keeps working.
const IS_DEPLOYED = !!process.env.VERCEL || process.env.NODE_ENV === 'production';
const SESSION_SECRET = process.env.SESSION_SECRET
    || (IS_DEPLOYED ? '' : 'autoparts-hub-local-dev-only-session-secret');
const SESSION_READY = SESSION_SECRET.length >= 32;
if (!SESSION_READY) {
    console.error('[SECURITY] SESSION_SECRET is missing or shorter than 32 characters: sessions are DISABLED until it is set.');
}
const SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

function base64url(input) {
    return Buffer.from(input).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64url(input) {
    return Buffer.from(String(input).replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString();
}

function signValue(value) {
    if (!SESSION_READY) return '';
    return base64url(crypto.createHmac('sha256', SESSION_SECRET).update(value).digest());
}

function createSessionToken(userId) {
    const payload = base64url(JSON.stringify({ uid: Number(userId), exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000 }));
    return `${payload}.${signValue(payload)}`;
}

function readSessionToken(token) {
    if (!SESSION_READY || !token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const payload = parts[0];
    const signature = parts[1];
    const expected = signValue(payload);
    if (signature.length !== expected.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
    try {
        const data = JSON.parse(fromBase64url(payload));
        if (!data || !data.uid || !data.exp || data.exp < Date.now()) return null;
        return data;
    } catch (e) {
        return null;
    }
}

function parseCookies(req) {
    const header = req.headers.cookie || '';
    const out = {};
    header.split(';').forEach(part => {
        const idx = part.indexOf('=');
        if (idx < 0) return;
        const key = part.slice(0, idx).trim();
        if (key) out[key] = decodeURIComponent(part.slice(idx + 1).trim());
    });
    return out;
}

function isSecureRequest(req) {
    return req.secure || String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https';
}

function setSessionCookie(req, res, userId) {
    const attrs = [`${SESSION_COOKIE}=${createSessionToken(userId)}`, 'Path=/', 'HttpOnly', 'SameSite=Lax', `Max-Age=${SESSION_MAX_AGE_SECONDS}`];
    if (isSecureRequest(req)) attrs.push('Secure');
    res.setHeader('Set-Cookie', attrs.join('; '));
}

function clearSessionCookie(req, res) {
    const attrs = [`${SESSION_COOKIE}=`, 'Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=0'];
    if (isSecureRequest(req)) attrs.push('Secure');
    res.setHeader('Set-Cookie', attrs.join('; '));
}

function requireSessionsReady(req, res, next) {
    if (SESSION_READY) return next();
    return res.status(503).json({
        error: 'Sign in is temporarily unavailable',
        code: 'SESSIONS_NOT_CONFIGURED',
        message_ar: 'تسجيل الدخول متوقف مؤقتًا. تواصل مع إدارة الموقع.',
        message_en: 'Sign in is temporarily unavailable. Please contact the site owner.'
    });
}

function sessionUserId(req) {
    const data = readSessionToken(parseCookies(req)[SESSION_COOKIE]);
    return data ? data.uid : null;
}

function requireAuth(req, res, next) {
    const uid = sessionUserId(req);
    if (!uid) return res.status(401).json({ error: 'Please log in', code: 'AUTH_REQUIRED' });
    db.query('SELECT id, is_suspended FROM users WHERE id = ?', [uid], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (rows.length === 0) {
            clearSessionCookie(req, res);
            return res.status(401).json({ error: 'Please log in', code: 'AUTH_REQUIRED' });
        }
        if (Number(rows[0].is_suspended) === 1) {
            return res.status(403).json({
                error: 'This account is suspended',
                code: 'ACCOUNT_SUSPENDED',
                message_ar: 'الحساب ده موقوف. تواصل مع إدارة الموقع.',
                message_en: 'This account is suspended. Contact the site owner.'
            });
        }
        req.userId = uid;
        next();
    });
}

// Any write under these paths needs a valid session, and the user id always comes from the session.
app.use(['/api/products', '/api/requests', '/api/favorites', '/api/users', '/api/ratings', '/api/shop-photos'], (req, res, next) => {
    if (req.method === 'GET') return next();
    return requireAuth(req, res, next);
});

// --- Auth Endpoints ---

// The navbar and the dashboard both read this row on every page load, and it only
// changes when the user edits their profile. A few seconds of reuse per instance
// keeps repeat page loads off the database without ever serving a stale avatar.
const USER_ME_TTL_MS = 10000;
const userMeCache = new Map();

function readUserMeCache(id) {
    const key = String(id);
    const hit = userMeCache.get(key);
    if (!hit) return null;
    if (Date.now() - hit.at > USER_ME_TTL_MS) { userMeCache.delete(key); return null; }
    return hit.value;
}

function writeUserMeCache(id, value) {
    if (userMeCache.size > 500) userMeCache.clear();
    userMeCache.set(String(id), { at: Date.now(), value });
}

function forgetUserMeCache(id) {
    userMeCache.delete(String(id));
}

app.get('/api/users/me/:id', async (req, res) => {
    const userId = req.params.id;
    // Get local date in YYYY-MM-DD format (timezone-agnostic for the server)
    const today = new Date().toLocaleDateString('en-CA'); 
    
    try {
        const cached = readUserMeCache(userId);
        if (cached) return res.json(cached);

        // profile_image is a base64 photo of up to ~300 KB and the avatar has it from
        // login already, so this sync never carries it.
        const [rows] = await db.promise().query(
            'SELECT id, full_name, email, bio, phone, address, account_type, total_sold, upload_count_today, last_upload_date FROM users WHERE id = ?',
            [userId]
        );
        
        if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
        
        let user = rows[0];
        // Format last_upload_date to YYYY-MM-DD string without timezone conversion
        let lastDateStr = '';
        if (user.last_upload_date) {
            const d = new Date(user.last_upload_date);
            lastDateStr = d.toLocaleDateString('en-CA');
        }
        
        console.log(`[Limit Sync Check] User: ${userId}, Server Today: ${today}, Last Upload: ${lastDateStr}, DB Count: ${user.upload_count_today}`);

        if (lastDateStr !== today) {
            console.log(`[Limit Sync Check] Resetting count for user ${userId} (New Day).`);
            user.upload_count_today = 0;
            user.last_upload_date = today;
            await db.promise().query('UPDATE users SET upload_count_today = 0, last_upload_date = ? WHERE id = ?', [today, userId]);
        }
        
        writeUserMeCache(userId, user);
        res.json(user);
    } catch (err) {
        console.error('[Limit Sync Error]:', err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/register', requireSessionsReady, registerRateLimiter, async (req, res) => {
    try {
        const { full_name, email, password, phone, address } = req.body;
        const accountType = req.body.account_type === 'shop' ? 'shop' : 'individual';
        const shopName = String(req.body.shop_name || '').trim();
        
        console.log(`[REGISTER] Request body:`, { full_name, email, phone, address });

        if (!full_name || !email || !password || !phone) {
            console.log('[REGISTER] Missing fields');
            return res.status(400).json({ error: 'Missing required fields' });
        }
        if (accountType === 'shop' && !shopName) {
            return res.status(400).json({
                error: 'A shop needs a shop name',
                message_ar: 'اكتب اسم المحل أو الورشة.',
                message_en: 'Please write the shop or workshop name.'
            });
        }

        // 1. Check if email exists
        const [emailRows] = await db.promise().query('SELECT id FROM users WHERE email = ?', [email.trim()]);
        if (emailRows.length > 0) {
            console.log(`[REGISTER] Email already exists: ${email}`);
            return res.status(400).json({ 
                error: 'Email already exists',
                message_ar: 'هذا البريد الإلكتروني مسجل بالفعل! جرب تسجيل الدخول.',
                message_en: 'This email is already registered! Try logging in.'
            });
        }

        // 2. Check phone limit
        const [phoneRows] = await db.promise().query('SELECT id FROM users WHERE phone = ?', [phone]);
        if (phoneRows.length >= 2) {
            console.log(`[REGISTER] Phone limit reached for: ${phone}`);
            return res.status(400).json({ 
                error: 'Phone limit reached', 
                message_ar: 'عذراً، هذا الرقم مسجل به حسابين بالفعل. لا يمكن إنشاء أكثر من حسابين بنفس الرقم.',
                message_en: 'Sorry, this phone number is already linked to 2 accounts. Max 2 accounts per phone allowed.'
            });
        }

        if (registerSuccessCount(clientIp(req)) >= REGISTER_SUCCESS_LIMIT) {
            console.log(`[REGISTER] Success limit reached for IP ${clientIp(req)}`);
            return res.status(429).json({
                error: 'Too many accounts created from this connection today',
                message_ar: 'تم إنشاء عدد كبير من الحسابات من نفس الاتصال. جرّب تاني بعد شوية.',
                message_en: 'Too many accounts were created from this connection. Please try again later.'
            });
        }

        console.log('[REGISTER] Hashing password...');
        const hashedPassword = await bcrypt.hash(password, 10);
        
        console.log('[REGISTER] Inserting user into DB...');
        const query = 'INSERT INTO users (full_name, email, password, phone, address, account_type, shop_name) VALUES (?, ?, ?, ?, ?, ?, ?)';
        const [result] = await db.promise().query(query, [full_name, email, hashedPassword, phone, address || 'Cairo', accountType, accountType === 'shop' ? shopName : null]);
        
        recordRegisterSuccess(clientIp(req));
        console.log(`[REGISTER SUCCESS] User ID: ${result.insertId}`);
        res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    } catch (err) {
        console.error(`[REGISTER ERROR]:`, err);
        res.status(500).json({ 
            error: 'Internal Server Error',
            message: err.message 
        });
    }
});

app.post('/api/login', requireSessionsReady, authRateLimiter, (req, res) => {
    const { email, password } = req.body;
    console.log(`[LOGIN ATTEMPT] Email: ${email}`);
    
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], async (err, results) => {
        if (err) {
            console.error(`[LOGIN DB ERROR] for ${email}:`, err.message);
            return res.status(500).json({ error: 'Database error occurred' });
        }
        
        if (results.length === 0) {
            console.log(`[LOGIN FAILED] User not found: ${email}`);
            if (req.attemptKey) recordAttempt(req.attemptKey);
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        
        const user = results[0];
        try {
            console.log(`[LOGIN] User found in DB. Comparing passwords...`);
            // Add trimming for comparison just in case, but bcrypt handles the raw string
            const isMatch = await bcrypt.compare(password, user.password);
            
            if (!isMatch) {
                console.log(`[LOGIN FAILED] Password mismatch for: ${email}`);
                if (req.attemptKey) recordAttempt(req.attemptKey);
                return res.status(401).json({ error: 'Invalid email or password' });
            }
            
            if (Number(user.is_suspended) === 1) {
                console.log(`[LOGIN BLOCKED] Suspended account: ${email}`);
                return res.status(403).json({
                    error: 'This account is suspended',
                    code: 'ACCOUNT_SUSPENDED',
                    message_ar: 'الحساب ده موقوف. تواصل مع إدارة الموقع.',
                    message_en: 'This account is suspended. Contact the site owner.'
                });
            }

            console.log(`[LOGIN SUCCESS] User: ${email}, ID: ${user.id}`);
            if (req.attemptKey) clearAttempts(req.attemptKey);
            setSessionCookie(req, res, user.id);
            res.json({ 
                message: 'Login successful', 
                user: { 
                    id: user.id,
                    full_name: user.full_name,
                    email: user.email,
                    phone: user.phone,
                    address: user.address,
                    total_sold: user.total_sold,
                    profile_image: user.profile_image,
                    bio: user.bio,
                    upload_count_today: user.upload_count_today,
                    last_upload_date: user.last_upload_date,
                    role: user.role || 'user',
                    account_type: user.account_type || 'individual',
                    verified: user.verified ? 1 : 0
                } 
            });
        } catch (bcryptErr) {
            console.error(`[LOGIN BCRYPT ERROR] for ${email}:`, bcryptErr.message);
            res.status(500).json({ error: 'Error validating password' });
        }
    });
});

app.post('/api/logout', (req, res) => {
    clearSessionCookie(req, res);
    res.json({ message: 'Logged out' });
});

// Presence heartbeat: the page calls this while it is open, so "online now" means
// "active in the last few minutes" (see ONLINE_WINDOW_MINUTES).
app.post('/api/presence', requireAuth, (req, res) => {
    db.query('UPDATE users SET last_seen_at = NOW() WHERE id = ?', [req.userId], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ ok: true });
    });
});

// Who is logged in, according to the session cookie (not the browser's localStorage)
app.get('/api/session', (req, res) => {
    const uid = sessionUserId(req);
    if (!uid) return res.json({ user: null });
    db.query('UPDATE users SET last_seen_at = NOW() WHERE id = ?', [uid], () => {});
    db.query(
        'SELECT id, full_name, email, phone, address, bio, profile_image, total_sold, role, verified FROM users WHERE id = ?',
        [uid],
        (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!rows || rows.length === 0) return res.json({ user: null });
            res.json({ user: rows[0] });
        }
    );
});

app.put('/api/users/:id', (req, res) => {
    const { full_name, bio, phone, profile_image, address } = req.body;
    const requesterId = req.userId;
    const userId = req.params.id;

    console.log(`[Profile Update] Request for ID: ${userId}`);
    forgetUserMeCache(userId); // the cached copy is stale the moment the profile changes

    if (parseInt(userId) !== parseInt(requesterId)) {
        return res.status(403).json({ error: 'Unauthorized profile update' });
    }

    // 1. Get current data from DB (Address is NOT updated here anymore)
    db.query('SELECT phone, address FROM users WHERE id = ?', [userId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'User not found' });

        const dbUser = results[0];
        
        // Lock phone if set
        const isDbPhoneSet = dbUser.phone && String(dbUser.phone).trim() !== "" && String(dbUser.phone).toLowerCase() !== "null";
        const finalPhone = isDbPhoneSet ? dbUser.phone : (phone || null);

        const query = 'UPDATE users SET full_name = ?, bio = ?, phone = ?, profile_image = ?, address = ? WHERE id = ?';
        db.query(query, [full_name, bio, finalPhone, profile_image, address || dbUser.address || null, userId], (err, updateResult) => {
            if (err) {
                console.error(`[Profile Update DB Error]:`, err.message);
                return res.status(500).json({ error: err.message });
            }
            
            // Return fresh data (including address from registration)
            db.query('SELECT id, full_name, email, profile_image, bio, phone, address, account_type, total_sold, upload_count_today, last_upload_date FROM users WHERE id = ?', [userId], (err, userRows) => {
                if (err) return res.status(500).json({ error: err.message });
                res.json({ message: 'Profile updated successfully', user: userRows[0] });
            });
        });
    });
});

// --- API Endpoints ---

const PRODUCTS_TTL_MS = 5000;
const PRODUCTS_STALE_MS = 120000;
const productsCache = { data: null, at: 0, inflight: null, gen: 0 };
// Personal data must never be cached by browsers or CDNs; the public products list sets its own header below.
app.use('/api', (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
// Any successful change (listing, sold, delete, verification, rating, account type...) drops the cache.
app.use('/api', (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'OPTIONS') {
        res.on('finish', () => {
            if (res.statusCode < 400) { productsCache.data = null; productsCache.gen++; }
        });
    }
    next();
});

app.get('/api/products', (req, res) => {
    // Same list for everyone and no cookies involved: let the CDN share it for a few seconds
    // so a burst of visitors does not reach the database at all.
    // The add-on allows only 5 connections in total, so the CDN is the real shield for a burst:
    // one database read per 30s serves everyone, and a stale copy is preferred to an error.
    res.set('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=60, stale-if-error=300');
    // Return all available products + sold products that were sold less than 47 hours ago,
    // together with the seller's verified badge and seller rating for the product card.
    const query = `
        SELECT p.*,
               COALESCE(u.verified, 0) AS seller_verified,
               COALESCE(u.account_type, 'individual') AS seller_account_type,
               COALESCE(u.profile_image, '') AS seller_profile_image,
               sr.avg_stars AS seller_rating_avg,
               COALESCE(sr.rating_count, 0) AS seller_rating_count
        FROM products p
        LEFT JOIN users u ON u.id = p.user_id
        LEFT JOIN (
            SELECT ratee_id, AVG(stars) AS avg_stars, COUNT(*) AS rating_count
            FROM deal_ratings WHERE ratee_role = 'seller'
            GROUP BY ratee_id
        ) sr ON sr.ratee_id = p.user_id
        WHERE p.status = 'available'
        OR (p.status = 'sold' AND p.sold_at > DATE_SUB(NOW(), INTERVAL 47 HOUR))
        ORDER BY p.date DESC
    `;
    // Public list, identical for every visitor (no per-user fields), so it is safe to share.
    // Cached 5s per instance, one DB query shared by all concurrent callers, and the last
    // good copy (up to 2 min old) is served if the database is briefly unreachable.
    const now = Date.now();
    if (productsCache.data && now - productsCache.at < PRODUCTS_TTL_MS) {
        return res.json(productsCache.data);
    }
    if (!productsCache.inflight) {
        const gen = productsCache.gen;
        productsCache.inflight = new Promise((resolve, reject) => {
            db.query(query, (err, results) => err ? reject(err) : resolve(results));
        }).then(results => {
            if (gen === productsCache.gen) { productsCache.data = results; productsCache.at = Date.now(); }
            return results;
        }).finally(() => { productsCache.inflight = null; });
    }
    productsCache.inflight.then(results => res.json(results)).catch(err => {
        if (productsCache.data && Date.now() - productsCache.at < PRODUCTS_STALE_MS) {
            return res.json(productsCache.data);
        }
        res.status(500).json({ error: err.message });
    });
});

// Change password: signed-in user only, and only with the current password.
app.put('/api/users/:id/password', requireAuth, async (req, res) => {
    const requesterId = req.userId;
    const userId = req.params.id;
    if (parseInt(userId) !== parseInt(requesterId)) {
        return res.status(403).json({ error: 'Unauthorized password change' });
    }
    const { current_password, new_password } = req.body;
    if (!current_password || !new_password) {
        return res.status(400).json({ error: 'Current and new password are required' });
    }
    if (String(new_password).length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    try {
        const [rows] = await db.promise().query('SELECT password FROM users WHERE id = ?', [userId]);
        if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
        const ok = await bcrypt.compare(String(current_password), rows[0].password);
        if (!ok) return res.status(401).json({ error: 'Current password is incorrect' });
        const hashed = await bcrypt.hash(String(new_password), 10);
        await db.promise().query('UPDATE users SET password = ? WHERE id = ?', [hashed, userId]);
        res.json({ message: 'Password updated' });
    } catch (err) {
        console.error('[PASSWORD CHANGE ERROR]:', err.message);
        res.status(500).json({ error: 'Could not update password' });
    }
});

app.post('/api/products', async (req, res) => {
    const p = req.body;
    const userId = req.userId;
    // Listings are for shops only; individuals post requests instead.
    try {
        const [typeRows] = await db.promise().query('SELECT account_type FROM users WHERE id = ?', [userId]);
        const accountType = (typeRows[0] && typeRows[0].account_type) || 'individual';
        if (accountType !== 'shop') {
            return res.status(403).json({
                error: 'Listings are for shop accounts',
                code: 'SHOP_ONLY',
                message_ar: 'الإعلانات متاحة لحسابات المحلات بس. لو عندك محل أو ورشة، حوّل نوع الحساب لمحل الأول.',
                message_en: 'Listings are for shop accounts. If you own a shop or workshop, switch your account type to shop first.'
            });
        }
    } catch (typeErr) {
        console.error('[PRODUCT TYPE CHECK]', typeErr.message);
    }
    const today = new Date().toLocaleDateString('en-CA');

    // Basic Input Validation
    if (!p.name_en || !p.price || !p.image) {
        return res.status(400).json({ error: 'Missing required product fields' });
    }

    if (p.name_en.length > 100 || (p.name_ar && p.name_ar.length > 100)) {
        return res.status(400).json({ error: 'Product name too long (max 100 chars)' });
    }

    // Photos live inside the database on a 10 MB plan, so cap what one photo may store.
    if (String(p.image || '').length > MAX_IMAGE_CHARS) {
        return res.status(413).json({
            error: 'Image too large',
            code: 'IMAGE_TOO_LARGE',
            message_ar: 'الصورة كبيرة أوي. اختار صورة أصغر (أقل من 300 كيلوبايت) وجرب تاني.',
            message_en: 'That photo is too large. Please choose one under 300 KB and try again.'
        });
    }
    if (isNaN(p.price) || p.price < 0 || p.price > 1000000) {
        return res.status(400).json({ error: 'Invalid price range' });
    }

    try {
        // 1. Fetch User Data (The Source of Truth for contact/location)
        const [userRows] = await db.promise().query(
            'SELECT full_name, phone, address, upload_count_today, last_upload_date FROM users WHERE id = ?', 
            [userId]
        );

        if (userRows.length === 0) return res.status(404).json({ error: 'User not found' });

        const userData = userRows[0];
        let { upload_count_today, last_upload_date } = userData;
        
        // Check Daily Limit
        let lastDateStr = '';
        if (last_upload_date) {
            const d = new Date(last_upload_date);
            lastDateStr = d.toLocaleDateString('en-CA');
        }

        if (lastDateStr !== today) {
            upload_count_today = 0;
        }

        if (upload_count_today >= 2) {
            return res.status(403).json({ 
                error: 'Daily limit reached', 
                message: 'لقد وصلت للحد الأقصى من المنتجات اليوم (منتجان فقط).' 
            });
        }
        
        // 2. Insert Product using user's REGISTERED data
        const query = 'INSERT INTO products (user_id, name_en, name_ar, price, contact, category, \`condition\`, location, seller_name, date, image, isNew, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
        // The form sends the date, but never trust the client for a NOT NULL column
        const productDate = (p.date && String(p.date).trim())
            ? String(p.date).trim().slice(0, 10)
            : new Date().toLocaleDateString('en-CA');

        const values = [
            userId, 
            p.name_en, 
            p.name_ar || p.name_en, 
            p.price, 
            userData.phone, // ALWAYS use registered phone
            p.category || 'all', 
            p.condition || 'New', 
            userData.address || 'Cairo', // Default to Cairo if address is null
            userData.full_name, // ALWAYS use registered name
            productDate, 
            p.image, 
            p.isNew ? 1 : 0, 
            'available'
        ];
        
        const [result] = await db.promise().query(query, values);

        // Everyone else hears about a new listing; the poster does not notify himself.
        db.query(
            "INSERT INTO notifications (user_id, type, actor_id, ref_id, text) SELECT id, 'listing', ?, ?, ? FROM users WHERE id <> ? AND (is_suspended IS NULL OR is_suspended = 0)",
            [userId, result.insertId, String(p.name_ar || p.name_en || 'إعلان جديد').slice(0, 120), userId],
            (nErr) => { if (nErr) console.error('[notify listing]', nErr.message); }
        );

        // 3. Update User Upload Count
        const newCount = upload_count_today + 1;
        await db.promise().query(
            'UPDATE users SET upload_count_today = ?, last_upload_date = ? WHERE id = ?',
            [newCount, today, userId]
        );

        console.log(`✅ Product added successfully with user's registered info. Address: ${userData.address}`);
        res.status(201).json({ 
            message: 'Product added successfully', 
            id: result.insertId,
            remaining_uploads: 2 - newCount
        });
    } catch (err) {
        console.error('❌ MySQL Product Upload Error:', err);
        console.error('[Product insert error]', err.message);
        res.status(400).json({ error: 'Could not save the listing. Please check the fields and try again.' });
    }
});

// Get My Listings
app.get('/api/products/user/:userId', (req, res) => {
    const { userId } = req.params;
    // Unified query to get active/recent-sold products AND archived sold products
    const query = `
        SELECT id, user_id, name_en, name_ar, price, contact, category, \`condition\`, location, seller_name, date, image, isNew, status, sold_at 
        FROM products 
        WHERE user_id = ?
        UNION ALL
        SELECT id, user_id, name_en, name_ar, price, contact, category, \`condition\`, location, seller_name, date, image, isNew, status, sold_at 
        FROM sold_history 
        WHERE user_id = ?
        ORDER BY date DESC
    `;
    db.query(query, [userId, userId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.get('/api/sales/total', (req, res) => {
    // Count all products with status 'sold' from both tables
    const query = `
        SELECT (
            (SELECT COUNT(*) FROM products WHERE status = 'sold') + 
            (SELECT COUNT(*) FROM sold_history)
        ) as total
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ total: results[0].total });
    });
});

app.delete('/api/products/:id', (req, res) => {
    const userId = req.userId;
    const productId = req.params.id;

    // Check products table first
    const verifyQuery = 'SELECT user_id FROM products WHERE id = ?';
    db.query(verifyQuery, [productId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        
        if (results.length > 0) {
            if (results[0].user_id !== userId) return res.status(403).json({ error: 'Forbidden' });
            
            db.query('DELETE FROM products WHERE id = ?', [productId], (err) => {
                if (err) return res.status(500).json({ error: err.message });
                return res.json({ message: 'Product deleted successfully' });
            });
        } else {
            // Check sold_history table
            const verifyHistoryQuery = 'SELECT user_id FROM sold_history WHERE id = ?';
            db.query(verifyHistoryQuery, [productId], (err, historyResults) => {
                if (err) return res.status(500).json({ error: err.message });
                if (historyResults.length === 0) return res.status(404).json({ error: 'Product not found' });
                if (historyResults[0].user_id !== userId) return res.status(403).json({ error: 'Forbidden' });

                db.query('DELETE FROM sold_history WHERE id = ?', [productId], (err) => {
                    if (err) return res.status(500).json({ error: err.message });
                    res.json({ message: 'Product deleted from history successfully' });
                });
            });
        }
    });
});

app.put('/api/products/:id/status', (req, res) => {
    const { status } = req.body;
    const userId = req.userId;
    const productId = req.params.id;

    // First, verify ownership
    const verifyQuery = 'SELECT user_id FROM products WHERE id = ?';
    db.query(verifyQuery, [productId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'Product not found' });
        if (results[0].user_id !== userId) return res.status(403).json({ error: 'Forbidden: You do not own this product' });

        // If ownership is verified, proceed with update
        const updateQuery = status === 'sold' 
            ? 'UPDATE products SET status = ?, sold_at = CURRENT_TIMESTAMP WHERE id = ?'
            : 'UPDATE products SET status = ?, sold_at = NULL WHERE id = ?';
            
        db.query(updateQuery, [status, productId], (err, updateResult) => {
            if (err) return res.status(500).json({ error: err.message });
            
            // Increment user's total_sold if product is marked as sold
            if (status === 'sold') {
                db.query('UPDATE users SET total_sold = total_sold + 1 WHERE id = ?', [userId], (err) => {
                    if (err) console.error('Error incrementing user total_sold:', err);
                    res.json({ message: 'Product status updated successfully and user sales incremented' });
                });
            } else {
                res.json({ message: 'Product status updated successfully' });
            }
        });
    });
});

app.put('/api/products/:id', async (req, res) => {
    const productId = req.params.id;
    const { name_en, name_ar, price, category, condition, image } = req.body;
    const userId = req.userId;

    if (!userId) return res.status(401).json({ error: 'User ID is required' });

    try {
        // 1. Verify ownership
        const [rows] = await db.promise().query('SELECT user_id FROM products WHERE id = ?', [productId]);
        if (rows.length === 0) return res.status(404).json({ error: 'Product not found' });
        if (rows[0].user_id !== userId) return res.status(403).json({ error: 'Unauthorized to edit this product' });

        // 2. Update product
        const query = `
            UPDATE products 
            SET name_en = ?, name_ar = ?, price = ?, category = ?, \`condition\` = ?, image = ? 
            WHERE id = ?
        `;
        await db.promise().query(query, [name_en, name_ar || name_en, price, category, condition, image, productId]);

        res.json({ message: 'Product updated successfully' });
    } catch (err) {
        console.error('Update product error:', err);
        res.status(500).json({ error: err.message });
    }
});

// --- Requests Endpoints ---

app.get('/api/requests', (req, res) => {
    const query = "SELECT requests.*, users.full_name as requester_name, users.profile_image as requester_image FROM requests LEFT JOIN users ON requests.user_id = users.id WHERE (requests.status IS NULL OR requests.status <> 'hidden') ORDER BY requests.created_at DESC";
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching requests:', err);
            return res.status(500).json({ error: err.message });
        }
        // If requester_name is null (user deleted), provide a fallback
        const processedResults = results.map(r => ({
            ...r,
            requester_name: r.requester_name || 'Anonymous User'
        }));
        res.json(processedResults);
    });
});

app.post('/api/requests', async (req, res) => {
    try {
        const { part_name, details, category, phone, image } = req.body;
        const userId = req.userId;

        // Requests are for individual accounts; shops answer them instead.
        const [typeRows] = await db.promise().query('SELECT account_type FROM users WHERE id = ?', [userId]);
        if (((typeRows[0] && typeRows[0].account_type) || 'individual') === 'shop') {
            return res.status(403).json({
                error: 'Requests are for individual accounts',
                code: 'INDIVIDUAL_ONLY',
                message_ar: 'الطلبات متاحة للحسابات الفردية بس. حساب المحل بيستقبل الطلبات ويرد عليها.',
                message_en: 'Requests are for individual accounts. Shop accounts answer requests instead.'
            });
        }

        if (String(image || '').length > MAX_IMAGE_CHARS) {
            return res.status(413).json({
                error: 'Image too large',
                code: 'IMAGE_TOO_LARGE',
                message_ar: 'الصورة كبيرة أوي. اختار صورة أصغر (أقل من 300 كيلوبايت) وجرب تاني.',
                message_en: 'That photo is too large. Please choose one under 300 KB and try again.'
            });
        }

        if (!userId || !part_name || !phone || !image) {
            return res.status(400).json({ error: 'Missing required fields (Image is mandatory)' });
        }

        // 1. Get user address from DB (Automatic location)
        const [userRows] = await db.promise().query('SELECT address FROM users WHERE id = ?', [userId]);
        const userAddress = (userRows.length > 0) ? (userRows[0].address || 'Cairo') : 'Cairo';

        // 2. Limit check: 2 requests per 24 hours
        const [limitResults] = await db.promise().query('SELECT COUNT(*) as count FROM requests WHERE user_id = ? AND created_at > NOW() - INTERVAL 1 DAY', [userId]);

        if (limitResults[0].count >= 2) {
            return res.status(429).json({
                error: 'Limit reached',
                message_ar: 'لقد وصلت للحد الأقصى المسموح به (طلبان خلال 24 ساعة). يرجى الانتظار لتتمكن من إضافة طلب جديد.',
                message_en: 'You have reached the limit (2 requests per 24 hours). Please wait before posting again.'
            });
        }

        const query = 'INSERT INTO requests (user_id, part_name, details, category, phone, location, image) VALUES (?, ?, ?, ?, ?, ?, ?)';
        await db.promise().query(query, [userId, part_name, details, category, phone, userAddress, image || null]);
        
        res.status(201).json({ message: 'Request posted successfully' });
    } catch (err) {
        console.error('Error posting request:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

app.delete('/api/requests/:id', (req, res) => {
    const userId = req.userId;
    const requestId = req.params.id;
    
    // Ownership check
    db.query('SELECT user_id FROM requests WHERE id = ?', [requestId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'Request not found' });
        if (results[0].user_id !== userId) return res.status(403).json({ error: 'Forbidden' });

        db.query('DELETE FROM requests WHERE id = ?', [requestId], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Request deleted successfully' });
        });
    });
});

// --- Favorites Endpoints ---

app.get('/api/favorites/:userId', (req, res) => {
    const { userId } = req.params;
    const query = 'SELECT product_id FROM favorites WHERE user_id = ?';
    db.query(query, [userId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results.map(row => row.product_id));
    });
});

app.post('/api/favorites', (req, res) => {
    const { productId } = req.body;
    const userId = req.userId;
    const query = 'INSERT IGNORE INTO favorites (user_id, product_id) VALUES (?, ?)';
    db.query(query, [userId, productId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Added to favorites' });
    });
});

app.delete('/api/favorites/:userId/:productId', (req, res) => {
    const { productId } = req.params;
    const userId = req.userId;
    const query = 'DELETE FROM favorites WHERE user_id = ? AND product_id = ?';
    db.query(query, [userId, productId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Removed from favorites' });
    });
});

// --- Messages (one conversation per pair of people) ---

// The conversation list: everyone the logged-in user has talked to, newest first
app.get('/api/messages/conversations', requireAuth, async (req, res) => {
    const userId = req.userId;
    try {
        const [latest] = await db.promise().query(`
            SELECT other_id, MAX(id) AS last_id
            FROM (
                SELECT id, IF(sender_id = ?, recipient_id, sender_id) AS other_id
                FROM messages
                WHERE sender_id = ? OR recipient_id = ?
            ) pairs
            GROUP BY other_id
        `, [userId, userId, userId]);

        if (latest.length === 0) return res.json([]);

        const lastIds = latest.map(row => row.last_id);
        const [lastMessages] = await db.promise().query(
            'SELECT id, sender_id, recipient_id, body, created_at, read_at, deleted_at FROM messages WHERE id IN (?)',
            [lastIds]
        );

        const [unreadRows] = await db.promise().query(`
            SELECT sender_id AS other_id, COUNT(*) AS unread
            FROM messages
            WHERE recipient_id = ? AND read_at IS NULL AND deleted_at IS NULL
            GROUP BY sender_id
        `, [userId]);

        const otherIds = latest.map(row => row.other_id);
        const [people] = await db.promise().query(
            "SELECT id, full_name, profile_image, verified, COALESCE(account_type, 'individual') AS account_type FROM users WHERE id IN (?)",
            [otherIds]
        );

        const byId = {};
        people.forEach(p => { byId[p.id] = p; });
        const lastById = {};
        lastMessages.forEach(m => { lastById[m.id] = m; });
        const unreadById = {};
        unreadRows.forEach(r => { unreadById[r.other_id] = Number(r.unread); });

        const conversations = latest.map(row => {
            const person = byId[row.other_id] || { id: row.other_id, full_name: 'Unknown' };
            const last = lastById[row.last_id] || {};
            return {
                user: {
                    id: person.id,
                    full_name: person.full_name,
                    profile_image: person.profile_image,
                    verified: person.verified ? 1 : 0,
                    account_type: person.account_type || 'individual'
                },
                last_message: {
                    body: last.deleted_at ? '' : (last.body || ''),
                    deleted: !!last.deleted_at,
                    created_at: last.created_at || null,
                    from_me: Number(last.sender_id) === Number(userId),
                    read: !!last.read_at
                },
                unread: unreadById[row.other_id] || 0
            };
        });

        conversations.sort((a, b) => new Date(b.last_message.created_at || 0) - new Date(a.last_message.created_at || 0));
        res.json(conversations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// How many unread messages the logged-in user has (for the navbar badge)
app.get('/api/messages/unread-count', requireAuth, (req, res) => {
    db.query('SELECT COUNT(*) AS unread FROM messages WHERE recipient_id = ? AND read_at IS NULL AND deleted_at IS NULL', [req.userId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ unread: Number(rows[0].unread) || 0 });
    });
});

// One conversation: every message between me and one other person; opening it marks their messages read
app.get('/api/messages/:userId', requireAuth, (req, res) => {
    const otherId = Number(req.params.userId);
    if (!otherId) return res.status(400).json({ error: 'Invalid user id' });
    const userId = req.userId;

    const query = `
        SELECT m.id, m.sender_id, m.recipient_id, m.body, m.read_at, m.created_at, m.edited_at, m.deleted_at, m.product_id,
               p.name_en AS product_name_en, p.name_ar AS product_name_ar, p.price AS product_price,
               m.reply_to_id, rm.body AS reply_body, rm.sender_id AS reply_sender, rm.deleted_at AS reply_deleted
        FROM messages m LEFT JOIN products p ON p.id = m.product_id
        LEFT JOIN messages rm ON rm.id = m.reply_to_id
        WHERE (m.sender_id = ? AND m.recipient_id = ?) OR (m.sender_id = ? AND m.recipient_id = ?)
        ORDER BY m.id ASC
        LIMIT 500
    `;
    db.query(query, [userId, otherId, otherId, userId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        db.query('UPDATE messages SET read_at = NOW() WHERE recipient_id = ? AND sender_id = ? AND read_at IS NULL', [userId, otherId], () => {});
        db.query("SELECT id, full_name, profile_image, verified, COALESCE(account_type, 'individual') AS account_type FROM users WHERE id = ?", [otherId], (userErr, people) => {
            if (userErr) return res.status(500).json({ error: userErr.message });
            if (people.length === 0) return res.status(404).json({ error: 'User not found' });
            res.json({
                user: {
                    id: people[0].id,
                    full_name: people[0].full_name,
                    profile_image: people[0].profile_image,
                    verified: people[0].verified ? 1 : 0,
                    account_type: people[0].account_type || 'individual'
                },
                messages: rows.map(m => ({
                    id: m.id,
                    body: m.deleted_at ? '' : m.body,
                    created_at: m.created_at,
                    from_me: Number(m.sender_id) === Number(userId),
                    read: !!m.read_at,
                    edited: !!m.edited_at,
                    deleted: !!m.deleted_at,
                    reply: (m.reply_to_id && !m.deleted_at && m.reply_sender !== null) ? { id: m.reply_to_id, from_me: Number(m.reply_sender) === Number(userId), deleted: !!m.reply_deleted, body: m.reply_deleted ? '' : String(m.reply_body || '').slice(0, 140) } : null,
                    product: (m.product_id && !m.deleted_at && m.product_name_en !== null) ? { id: m.product_id, name_en: m.product_name_en, name_ar: m.product_name_ar, price: Number(m.product_price) } : null
                }))
            });
        });
    });
});

// Send a message
app.post('/api/messages', requireAuth, (req, res) => {
    const recipientId = Number(req.body.recipient_id);
    const body = String(req.body.body || '').trim();

    if (!recipientId) return res.status(400).json({ error: 'Missing recipient' });
    if (recipientId === Number(req.userId)) return res.status(400).json({ error: 'You cannot message yourself' });
    if (!body) return res.status(400).json({ error: 'Message is empty' });
    if (body.length > 2000) return res.status(400).json({ error: 'Message too long (max 2000 characters)' });

    const productId = Number(req.body.product_id) || null;
    const replyToId = Number(req.body.reply_to_id) || null;
    db.query('SELECT id FROM users WHERE id = ?', [recipientId], (userErr, people) => {
        if (userErr) return res.status(500).json({ error: userErr.message });
        if (people.length === 0) return res.status(404).json({ error: 'User not found' });
        const doInsert = () => db.query(
            'INSERT INTO messages (sender_id, recipient_id, body, product_id, reply_to_id) VALUES (?, ?, ?, ?, ?)',
            [req.userId, recipientId, body, productId, replyToId],
            async (insertErr, result) => {
                if (insertErr) return res.status(500).json({ error: insertErr.message });
                // Every message gets a protected copy; if the copy cannot be written the message is not sent
                try {
                    const isTest = await pairIsTest(req.userId, recipientId);
                    await db.promise().query('INSERT INTO message_history (message_id, sender_id, recipient_id, kind, body, actor_id, is_test) VALUES (?, ?, ?, ?, ?, ?, ?)',
                        [result.insertId, req.userId, recipientId, 'original', body, req.userId, isTest ? 1 : 0]);
                } catch (histErr) {
                    db.query('DELETE FROM messages WHERE id = ?', [result.insertId], () => {});
                    return res.status(500).json({ error: 'Message could not be saved safely, try again' });
                }
                notifyUser(recipientId, 'message', req.userId, result.insertId, String(body).slice(0, 120));
                res.status(201).json({ message: 'Message sent', id: result.insertId });
            }
        );
        // A reply can only point at a message from this same conversation
        const insertIt = () => {
            if (!replyToId) return doInsert();
            db.query('SELECT id FROM messages WHERE id = ? AND ((sender_id = ? AND recipient_id = ?) OR (sender_id = ? AND recipient_id = ?))',
                [replyToId, req.userId, recipientId, recipientId, req.userId], (rErr, rrows) => {
                    if (rErr) return res.status(500).json({ error: rErr.message });
                    if (rrows.length === 0) return res.status(400).json({ error: 'That message is not in this conversation' });
                    doInsert();
                });
        };
        if (!productId) return insertIt();
        // A listing can be attached when it belongs to one of the two people in this conversation
        db.query('SELECT id FROM products WHERE id = ? AND (user_id = ? OR user_id = ?)', [productId, recipientId, req.userId], (pErr, prows) => {
            if (pErr) return res.status(500).json({ error: pErr.message });
            if (prows.length === 0) return res.status(400).json({ error: 'That listing is not part of this conversation' });
            insertIt();
        });
    });
});

// Small public summary of one listing, used to show "asking about" in a chat
app.get('/api/products/:id/brief', (req, res) => {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid id' });
    db.query("SELECT id, user_id, name_en, name_ar, price, image, status FROM products WHERE id = ? AND status <> 'hidden'", [id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'Listing not found' });
        res.json(rows[0]);
    });
});

// Edit one of my own messages (the other person sees an "edited" mark)
app.put('/api/messages/:id', requireAuth, async (req, res) => {
    const id = Number(req.params.id);
    const body = String(req.body.body || '').trim();
    if (!id) return res.status(400).json({ error: 'Invalid message id' });
    if (!body) return res.status(400).json({ error: 'Message is empty' });
    if (body.length > 2000) return res.status(400).json({ error: 'Message too long (max 2000 characters)' });
    try {
        const [rows] = await db.promise().query('SELECT sender_id, recipient_id, body, created_at, deleted_at FROM messages WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Message not found' });
        const m = rows[0];
        if (Number(m.sender_id) !== Number(req.userId)) return res.status(403).json({ error: 'You can only edit your own messages' });
        if (m.deleted_at) return res.status(409).json({ error: 'This message was deleted' });
        await keepOriginal(id, m);
        await db.promise().query('INSERT INTO message_history (message_id, sender_id, recipient_id, kind, body, actor_id, is_test) SELECT ?, ?, ?, ?, ?, ?, COALESCE(MAX(is_test), 0) FROM message_history WHERE message_id = ?',
            [id, m.sender_id, m.recipient_id, 'edit', body, req.userId, id]);
        await db.promise().query('UPDATE messages SET body = ?, edited_at = NOW() WHERE id = ? AND sender_id = ? AND deleted_at IS NULL', [body, id, req.userId]);
        res.json({ message: 'Message updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const TEST_EMAIL = /^test\.[^@]+@example\.com$/;
// True only when both people are test accounts (their protected copy may be purged by an admin, nobody else's)
async function pairIsTest(a, b) {
    const [rows] = await db.promise().query('SELECT id, email FROM users WHERE id IN (?, ?)', [a, b]);
    return rows.length === 2 && rows.every(r => TEST_EMAIL.test(String(r.email || '')));
}

// The first time a message is changed, its original text is kept in the protected dispute copy
async function keepOriginal(id, m) {
    const [have] = await db.promise().query("SELECT id FROM message_history WHERE message_id = ? AND kind = 'original' LIMIT 1", [id]);
    if (have.length) return;
    const isTest = await pairIsTest(m.sender_id, m.recipient_id);
    await db.promise().query('INSERT INTO message_history (message_id, sender_id, recipient_id, kind, body, actor_id, created_at, is_test) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [id, m.sender_id, m.recipient_id, 'original', m.body, m.sender_id, m.created_at, isTest ? 1 : 0]);
}

// Delete one of my own messages: it disappears for both people and a "deleted" placeholder stays.
// A protected copy is kept for dispute and safety review; ordinary users cannot read it.
app.delete('/api/messages/:id', requireAuth, async (req, res) => {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid message id' });
    try {
        const [rows] = await db.promise().query('SELECT sender_id, recipient_id, body, created_at, deleted_at FROM messages WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Message not found' });
        const m = rows[0];
        if (Number(m.sender_id) !== Number(req.userId)) return res.status(403).json({ error: 'You can only delete your own messages' });
        if (!m.deleted_at) {
            await keepOriginal(id, m);
            await db.promise().query('INSERT INTO message_history (message_id, sender_id, recipient_id, kind, body, actor_id, is_test) SELECT ?, ?, ?, ?, NULL, ?, COALESCE(MAX(is_test), 0) FROM message_history WHERE message_id = ?',
                [id, m.sender_id, m.recipient_id, 'delete', req.userId, id]);
            await db.promise().query("UPDATE messages SET body = '', deleted_at = NOW() WHERE id = ? AND sender_id = ? AND deleted_at IS NULL", [id, req.userId]);
        }
        res.json({ message: 'Message deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Admin (owner) area ---
function requireAdmin(req, res, next) {
    requireAuth(req, res, () => {
        db.query('SELECT role FROM users WHERE id = ?', [req.userId], (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!rows.length || rows[0].role !== 'admin') {
                return res.status(403).json({ error: 'Admins only', code: 'ADMIN_ONLY' });
            }
            next();
        });
    });
}

app.use('/api/admin', requireAdmin);

// Record an admin action so the panel can show who did what and when
function auditLog(req, action, targetType, targetId, details, done) {
    db.query(
        'INSERT INTO admin_audit_log (admin_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
        [req.userId, action, targetType || null, targetId || null, details ? String(details).slice(0, 255) : null],
        (err) => {
            if (err) console.log('[Audit] could not record ' + action + ':', err.message);
            if (done) done();
        }
    );
}

// Everything done in this panel, newest first
app.get('/api/admin/audit', (req, res) => {
    const query = `
        SELECT a.id, a.action, a.target_type, a.target_id, a.details, a.created_at,
               u.full_name AS admin_name, u.email AS admin_email
        FROM admin_audit_log a
        LEFT JOIN users u ON u.id = a.admin_id
        ORDER BY a.id DESC
        LIMIT 200
    `;
    db.query(query, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Site-wide numbers, including how many people are on the site right now
app.get('/api/admin/overview', async (req, res) => {
    const onlineWindow = 5; // minutes
    try {
        const [rows] = await db.promise().query(`
            SELECT
                (SELECT COUNT(*) FROM users) AS users_total,
                (SELECT COUNT(*) FROM users WHERE is_suspended = 1) AS users_suspended,
                (SELECT COUNT(*) FROM users WHERE last_seen_at > DATE_SUB(NOW(), INTERVAL ? MINUTE)) AS users_online,
                (SELECT COUNT(*) FROM users WHERE created_at > DATE_SUB(NOW(), INTERVAL 7 DAY)) AS users_new_week,
                (SELECT COUNT(*) FROM products WHERE status = 'available') AS listings_available,
                (SELECT COUNT(*) FROM products WHERE status = 'sold') AS listings_sold,
                (SELECT COUNT(*) FROM products WHERE status = 'hidden') AS listings_hidden,
                (SELECT COALESCE(SUM(price), 0) FROM products WHERE status = 'available') AS listings_value,
                (SELECT COUNT(*) FROM sold_history) AS listings_archived,
                (SELECT COUNT(*) FROM requests) AS requests_total,
                (SELECT COUNT(*) FROM users WHERE DATE(created_at) = CURDATE()) AS users_new_today,
                (SELECT COUNT(*) FROM deals) AS deals_total,
                (SELECT COUNT(*) FROM verification_requests WHERE status = 'pending') AS verifications_pending,
                (SELECT COUNT(*) FROM deal_ratings) AS ratings_total
        `, [onlineWindow]);

        const [categories] = await db.promise().query(`
            SELECT category, COUNT(*) AS count, COALESCE(SUM(price), 0) AS value
            FROM products WHERE status = 'available'
            GROUP BY category ORDER BY count DESC
        `);

        const [recentDays] = await db.promise().query(`
            SELECT DATE(date) AS day, COUNT(*) AS listings
            FROM products
            WHERE date > DATE_SUB(CURDATE(), INTERVAL 7 DAY)
            GROUP BY DATE(date) ORDER BY day ASC
        `);

        res.json({
            stats: rows[0],
            online_window_minutes: onlineWindow,
            categories: categories,
            recent_days: recentDays
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Every user on the site
app.get('/api/admin/users', (req, res) => {
    const search = String(req.query.search || '').trim();
    const like = '%' + search + '%';
    const query = `
        SELECT u.id, u.full_name, u.email, u.phone, u.address, u.role, u.verified, u.is_suspended, u.account_type, u.shop_name, u.total_sold,
               u.created_at, u.last_seen_at,
               (SELECT COUNT(*) FROM products p WHERE p.user_id = u.id AND p.status = 'available') AS listings_count,
               (SELECT COALESCE(AVG(stars), 0) FROM deal_ratings r WHERE r.ratee_id = u.id AND r.ratee_role = 'seller') AS seller_rating,
               (SELECT COUNT(*) FROM deal_ratings r WHERE r.ratee_id = u.id) AS ratings_count,
               (u.last_seen_at IS NOT NULL AND u.last_seen_at > DATE_SUB(NOW(), INTERVAL 5 MINUTE)) AS is_online
        FROM users u
        WHERE (? = '' OR u.full_name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)
        ORDER BY u.created_at DESC
        LIMIT 300
    `;
    db.query(query, [search, like, like, like], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        // is_owner tells the panel which row is the protected owner account
        res.json(rows.map(r => ({ ...r, is_owner: String(r.email || '').toLowerCase() === OWNER_EMAIL ? 1 : 0 })));
    });
});

// Every listing on the site, whatever its state
app.get('/api/admin/listings', (req, res) => {
    const query = `
        SELECT p.id, p.name_en, p.name_ar, p.price, p.category, p.status, p.date, p.sold_at, p.user_id,
               p.image, u.full_name AS seller_name, u.verified AS seller_verified
        FROM products p
        LEFT JOIN users u ON u.id = p.user_id
        ORDER BY p.date DESC
        LIMIT 400
    `;
    db.query(query, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Every part request on the site
app.get('/api/admin/requests', (req, res) => {
    const query = `
        SELECT r.*, u.full_name AS requester_name
        FROM requests r
        LEFT JOIN users u ON u.id = r.user_id
        ORDER BY r.created_at DESC
        LIMIT 300
    `;
    db.query(query, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Turn the verified badge on or off for a person (the manual check)
app.put('/api/admin/users/:id/verified', (req, res) => {
    const verified = Number(req.body.verified) ? 1 : 0;
    db.query('UPDATE users SET verified = ? WHERE id = ?', [verified, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });
        auditLog(req, verified ? 'user.verify' : 'user.unverify', 'user', Number(req.params.id), null, () => {
            res.json({ message: verified ? 'User verified' : 'Verification removed', verified: verified });
        });
    });
});

// Delete a user account and everything that belongs to it (listings, ratings, messages, photos)
app.delete('/api/admin/users/:id', (req, res) => {
    const targetId = Number(req.params.id);
    if (!targetId) return res.status(400).json({ error: 'Invalid user id' });
    if (targetId === Number(req.userId)) {
        return res.status(400).json({ error: 'You cannot delete your own account' });
    }
    db.query('SELECT id, role, full_name, email FROM users WHERE id = ?', [targetId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
        if (rows[0].role === 'admin') {
            return res.status(400).json({ error: 'Admin accounts cannot be deleted here' });
        }
        const purge = String(req.query.purge_evidence || '') === '1';
        if (purge && !TEST_EMAIL.test(String(rows[0].email || ''))) {
            return res.status(403).json({ error: 'Protected message copies are only purged for test accounts' });
        }
        const afterPurge = (purged) => {
            db.query('DELETE FROM sold_history WHERE user_id = ?', [targetId], () => {
                db.query('DELETE FROM users WHERE id = ?', [targetId], (deleteErr, result) => {
                    if (deleteErr) return res.status(500).json({ error: deleteErr.message });
                    auditLog(req, 'user.delete', 'user', targetId, rows[0].full_name + (purge ? ' (evidence purged: ' + purged + ')' : ' (dispute copy kept)'), () => {
                        res.json({ message: 'User deleted', deleted: result.affectedRows, evidence_purged: purged });
                    });
                });
            });
        };
        // The protected message copy survives account deletion. It is only removed on request, and never for
        // someone who reported anyone or was reported (an open or past dispute).
        if (!purge) return afterPurge(0);
        db.query("SELECT COUNT(*) AS c FROM reports WHERE reporter_id = ? OR (target_type = 'user' AND target_id = ?)", [targetId, targetId], (cErr, cRows) => {
            if (cErr) return res.status(500).json({ error: cErr.message });
            if (Number(cRows[0].c) > 0) return res.status(409).json({ error: 'This person is part of a report, so the dispute copy is kept' });
            // Real trading history means this is not a throwaway test account, whatever its email address looks like
            db.query(
                "SELECT (SELECT COUNT(*) FROM deals WHERE status = 'confirmed' AND (seller_id = ? OR buyer_id = ?)) AS deals, " +
                "(SELECT COUNT(*) FROM deal_ratings WHERE rater_id = ? OR ratee_id = ?) AS deal_ratings, " +
                "(SELECT COUNT(*) FROM ratings WHERE seller_id = ? OR buyer_id = ?) AS plain_ratings",
                [targetId, targetId, targetId, targetId, targetId, targetId], (hErr, hRows) => {
                    if (hErr) return res.status(500).json({ error: hErr.message });
                    const h = hRows[0];
                    if (Number(h.deals) + Number(h.deal_ratings) + Number(h.plain_ratings) > 0) {
                        return res.status(409).json({ error: 'This account has confirmed deals or ratings, so the evidence copy is kept' });
                    }
                    // If this person ever talked to an account that is not a test account, the copies are real evidence
                    db.query("SELECT COUNT(*) AS c FROM message_history WHERE is_test = 0 AND (sender_id = ? OR recipient_id = ?)", [targetId, targetId], (rErr2, rRows2) => {
                        if (rErr2) return res.status(500).json({ error: rErr2.message });
                        if (Number(rRows2[0].c) > 0) {
                            return res.status(409).json({ error: 'This account took part in a real conversation, so the evidence copy is kept' });
                        }
                        db.query('DELETE FROM message_history WHERE is_test = 1 AND (sender_id = ? OR recipient_id = ?)', [targetId, targetId], (pErr, pRes) => {
                            if (pErr) return res.status(500).json({ error: pErr.message });
                            afterPurge(pRes.affectedRows);
                        });
                    });
                });
        });
    });
});

// How much evidence is retained, so cleanup can be checked without touching the rows
app.get('/api/admin/evidence/stats', async (req, res) => {
    try {
        const [rows] = await db.promise().query(
            "SELECT COUNT(*) AS total, COALESCE(SUM(is_test = 1),0) AS test_rows, COALESCE(SUM(is_test = 0),0) AS real_rows FROM message_history");
        const r = rows[0];
        res.json({ total: Number(r.total), test_rows: Number(r.test_rows), real_rows: Number(r.real_rows) });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Protected dispute copy of one conversation. Only reachable through a report (the reporter and the
// reported person are the two people whose conversation is shown), only by an admin, and every view is logged.
app.get('/api/admin/evidence/:reportId', async (req, res) => {
    const reportId = Number(req.params.reportId);
    if (!reportId) return res.status(400).json({ error: 'Invalid report id' });
    try {
        const [reports] = await db.promise().query("SELECT id, reporter_id, target_type, target_id FROM reports WHERE id = ?", [reportId]);
        if (reports.length === 0) return res.status(404).json({ error: 'Report not found' });
        const r = reports[0];
        if (r.target_type !== 'user' || !r.reporter_id) return res.status(400).json({ error: 'Only a report about a person can open a conversation' });
        const a = Number(r.reporter_id), b = Number(r.target_id);
        const [rows] = await db.promise().query(
            `SELECT h.id, h.message_id, h.sender_id, h.recipient_id, h.kind, h.body, h.actor_id, h.created_at
             FROM message_history h
             WHERE (h.sender_id = ? AND h.recipient_id = ?) OR (h.sender_id = ? AND h.recipient_id = ?)
             ORDER BY h.message_id ASC, h.id ASC LIMIT 500`, [a, b, b, a]);
        auditLog(req, 'evidence.view', 'report', reportId, 'conversation ' + a + '-' + b + ', rows ' + rows.length, () => {
            res.json({ report_id: reportId, parties: [a, b], note: 'Every message is kept here with its edit and delete history', versions: rows });
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Verification requests waiting for the owner, with the evidence
app.get('/api/admin/verifications', (req, res) => {
    const query = `
        SELECT v.*, u.full_name AS user_name, u.email AS user_email, u.phone AS user_phone, u.verified AS user_verified
        FROM verification_requests v
        LEFT JOIN users u ON u.id = v.user_id
        ORDER BY (v.status = 'pending') DESC, v.id DESC
        LIMIT 200
    `;
    db.query(query, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Approve (turns the badge on) or reject with a reason the seller will see
app.put('/api/admin/verifications/:id', (req, res) => {
    const id = Number(req.params.id);
    const decision = req.body.decision === 'approve' ? 'approve' : (req.body.decision === 'reject' ? 'reject' : null);
    const reason = String(req.body.reason || '').trim().slice(0, 255);
    if (!id || !decision) return res.status(400).json({ error: 'Invalid decision' });
    if (decision === 'reject' && !reason) {
        return res.status(400).json({ error: 'A reason is required so the seller knows why' });
    }

    db.query('SELECT id, user_id, status, shop_name FROM verification_requests WHERE id = ?', [id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'Request not found' });
        const request = rows[0];
        if (request.status !== 'pending') {
            return res.status(409).json({ error: 'This request was already reviewed' });
        }
        const status = decision === 'approve' ? 'approved' : 'rejected';
        db.query(
            'UPDATE verification_requests SET status = ?, reject_reason = ?, reviewed_by = ?, reviewed_at = NOW() WHERE id = ?',
            [status, decision === 'reject' ? reason : null, req.userId, id],
            (updateErr) => {
                if (updateErr) return res.status(500).json({ error: updateErr.message });
                notifyUser(request.user_id, 'verify_' + status, req.userId, id,
                    status === 'approved' ? 'تم توثيق حسابك بنجاح' : 'تم رفض طلب التوثيق');
                const finish = () => auditLog(req, 'verification.' + status, 'user', request.user_id, reason || null, () => {
                    res.json({ message: status === 'approved' ? 'Seller verified' : 'Request rejected', status: status });
                });
                if (decision === 'approve') {
                    db.query("UPDATE users SET verified = 1, account_type = 'shop', shop_name = COALESCE(?, shop_name) WHERE id = ?", [request.shop_name || null, request.user_id], (badgeErr) => {
                        if (badgeErr) return res.status(500).json({ error: badgeErr.message });
                        finish();
                    });
                } else {
                    finish();
                }
            }
        );
    });
});

// Reports from buyers
app.get('/api/admin/reports', (req, res) => {
    const query = `
        SELECT r.*, u.full_name AS reporter_name, u.email AS reporter_email,
               CASE WHEN r.target_type = 'listing' THEN (SELECT name_ar FROM products p WHERE p.id = r.target_id)
                    ELSE (SELECT full_name FROM users t WHERE t.id = r.target_id) END AS target_label
        FROM reports r
        LEFT JOIN users u ON u.id = r.reporter_id
        ORDER BY (r.status = 'open') DESC, r.id DESC
        LIMIT 200
    `;
    db.query(query, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.put('/api/admin/reports/:id', (req, res) => {
    const id = Number(req.params.id);
    const status = req.body.status === 'closed' ? 'closed' : (req.body.status === 'open' ? 'open' : null);
    if (!id || !status) return res.status(400).json({ error: 'Invalid status' });
    db.query('UPDATE reports SET status = ? WHERE id = ?', [status, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Report not found' });
        auditLog(req, 'report.' + status, 'report', id, null, () => {
            res.json({ message: 'Report updated', status: status });
        });
    });
});

// Everything about one account in one place
app.get('/api/admin/users/:id/detail', async (req, res) => {
    const userId = Number(req.params.id);
    if (!userId) return res.status(400).json({ error: 'Invalid user id' });
    try {
        const dbp = db.promise();
        const [users] = await dbp.query(
            `SELECT id, full_name, shop_name, account_type, email, phone, address, bio, profile_image, role, verified, is_suspended,
                    total_sold, created_at, last_seen_at
             FROM users WHERE id = ?`, [userId]);
        if (users.length === 0) return res.status(404).json({ error: 'User not found' });

        const [listings] = await dbp.query(
            'SELECT id, name_ar, name_en, price, status, date, sold_at FROM products WHERE user_id = ? ORDER BY date DESC', [userId]);
        const [received] = await dbp.query(
            `SELECT r.stars, r.comment, r.ratee_role, r.created_at, u.full_name AS from_name
             FROM deal_ratings r LEFT JOIN users u ON u.id = r.rater_id
             WHERE r.ratee_id = ? ORDER BY r.id DESC LIMIT 100`, [userId]);
        const [given] = await dbp.query(
            `SELECT r.stars, r.comment, r.ratee_role, r.created_at, u.full_name AS to_name
             FROM deal_ratings r LEFT JOIN users u ON u.id = r.ratee_id
             WHERE r.rater_id = ? ORDER BY r.id DESC LIMIT 100`, [userId]);
        const [threads] = await dbp.query(
            'SELECT COUNT(DISTINCT IF(sender_id = ?, recipient_id, sender_id)) AS people, COUNT(*) AS messages FROM messages WHERE sender_id = ? OR recipient_id = ?',
            [userId, userId, userId]);
        const [reports] = await dbp.query(
            "SELECT COUNT(*) AS total FROM reports WHERE target_type = 'user' AND target_id = ?", [userId]);
        const [verification] = await dbp.query(
            `SELECT id, shop_name, shop_phone, location, status, reject_reason, created_at,
                    sign_image, back_image, id_front_image, id_number, id_name
             FROM verification_requests WHERE user_id = ? ORDER BY id DESC LIMIT 1`, [userId]);

        res.json({
            user: users[0],
            listings: listings,
            ratings_received: received,
            ratings_given: given,
            threads: threads[0] || { people: 0, messages: 0 },
            reports_count: (reports[0] || {}).total || 0,
            verification: verification[0] || null
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// A shop can only become an individual again with the owner's approval.
// The other direction is the verification flow, so it is not available here.
app.put('/api/admin/users/:id/account-type', (req, res) => {
    const targetId = Number(req.params.id);
    const wanted = req.body.account_type === 'individual' ? 'individual'
        : (req.body.account_type === 'shop' ? 'shop' : null);
    if (!targetId || !wanted) return res.status(400).json({ error: 'Invalid account type' });
    const shopName = String(req.body.shop_name || '').trim();
    db.query('SELECT id, full_name, account_type FROM users WHERE id = ?', [targetId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
        const current = rows[0].account_type || 'individual';
        if (current === wanted) {
            return res.status(409).json({ error: 'This account already has that type' });
        }
        const sql = wanted === 'shop'
            ? "UPDATE users SET account_type = 'shop', shop_name = ? WHERE id = ?"
            : "UPDATE users SET account_type = 'individual', shop_name = NULL, verified = 0 WHERE id = ?";
        const params = wanted === 'shop'
            ? [shopName || rows[0].full_name, targetId]
            : [targetId];
        db.query(sql, params, (updateErr) => {
            if (updateErr) return res.status(500).json({ error: updateErr.message });
            auditLog(req, 'user.account_type.' + wanted, 'user', targetId, rows[0].full_name, () => {
                res.json({ message: 'Account type updated', account_type: wanted });
            });
        });
    });
});

// Suspend (reversible) or reinstate an account: a suspended user cannot log in or use the site
app.put('/api/admin/users/:id/suspended', (req, res) => {
    const targetId = Number(req.params.id);
    const suspended = Number(req.body.suspended) ? 1 : 0;
    if (!targetId) return res.status(400).json({ error: 'Invalid user id' });
    if (targetId === Number(req.userId)) {
        return res.status(400).json({ error: 'You cannot suspend your own account' });
    }
    db.query('SELECT id, full_name, role FROM users WHERE id = ?', [targetId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
        if (rows[0].role === 'admin') {
            return res.status(400).json({ error: 'Admin accounts cannot be suspended' });
        }
        db.query('UPDATE users SET is_suspended = ? WHERE id = ?', [suspended, targetId], (updateErr) => {
            if (updateErr) return res.status(500).json({ error: updateErr.message });
            auditLog(req, suspended ? 'user.suspend' : 'user.reinstate', 'user', targetId, rows[0].full_name, () => {
                res.json({ message: suspended ? 'User suspended' : 'User reinstated', suspended: suspended });
            });
        });
    });
});

// Give or take away the admin role, but never leave the site without an admin or change the owner
app.put('/api/admin/users/:id/role', (req, res) => {
    const targetId = Number(req.params.id);
    const role = req.body.role === 'admin' ? 'admin' : (req.body.role === 'user' ? 'user' : null);
    if (!targetId || !role) return res.status(400).json({ error: 'Invalid role' });
    if (targetId === Number(req.userId)) {
        return res.status(400).json({ error: 'You cannot change your own role' });
    }
    db.query('SELECT id, full_name, role, email FROM users WHERE id = ?', [targetId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
        const target = rows[0];
        if (String(target.email || '').toLowerCase() === OWNER_EMAIL) {
            return res.status(400).json({ error: 'The owner account always keeps the admin role' });
        }
        if (target.role === role) return res.json({ message: 'Role unchanged', role: role });

        const applyRole = () => {
            db.query('UPDATE users SET role = ? WHERE id = ?', [role, targetId], (updateErr) => {
                if (updateErr) return res.status(500).json({ error: updateErr.message });
                auditLog(req, role === 'admin' ? 'user.make_admin' : 'user.remove_admin', 'user', targetId, target.full_name, () => {
                    res.json({ message: role === 'admin' ? 'Now an admin' : 'Admin role removed', role: role });
                });
            });
        };

        if (role === 'user') {
            db.query("SELECT COUNT(*) AS total FROM users WHERE role = 'admin'", (countErr, countRows) => {
                if (countErr) return res.status(500).json({ error: countErr.message });
                if (Number(countRows[0].total) <= 1) {
                    return res.status(400).json({ error: 'There must always be at least one admin' });
                }
                applyRole();
            });
        } else {
            applyRole();
        }
    });
});

// Delete any listing, whoever owns it
app.delete('/api/admin/listings/:id', (req, res) => {
    const listingId = Number(req.params.id);
    if (!listingId) return res.status(400).json({ error: 'Invalid listing id' });
    db.query('SELECT id, name_ar, name_en FROM products WHERE id = ?', [listingId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'Listing not found' });
        db.query('DELETE FROM products WHERE id = ?', [listingId], (deleteErr) => {
            if (deleteErr) return res.status(500).json({ error: deleteErr.message });
            auditLog(req, 'listing.delete', 'listing', listingId, rows[0].name_ar || rows[0].name_en, () => {
                res.json({ message: 'Listing deleted' });
            });
        });
    });
});

// Delete any part request
app.delete('/api/admin/requests/:id', (req, res) => {
    const requestId = Number(req.params.id);
    if (!requestId) return res.status(400).json({ error: 'Invalid request id' });
    db.query('SELECT id, part_name FROM requests WHERE id = ?', [requestId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'Request not found' });
        db.query('DELETE FROM requests WHERE id = ?', [requestId], (deleteErr) => {
            if (deleteErr) return res.status(500).json({ error: deleteErr.message });
            auditLog(req, 'request.delete', 'request', requestId, rows[0].part_name, () => {
                res.json({ message: 'Request deleted' });
            });
        });
    });
});

// Hide or restore a listing without deleting it
app.put('/api/admin/listings/:id/status', (req, res) => {
    const status = String(req.body.status || '');
    if (['available', 'hidden', 'sold'].indexOf(status) === -1) {
        return res.status(400).json({ error: 'Unknown status' });
    }
    const query = status === 'sold'
        ? 'UPDATE products SET status = ?, sold_at = NOW() WHERE id = ?'
        : 'UPDATE products SET status = ?, sold_at = NULL WHERE id = ?';
    db.query(query, [status, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Listing not found' });
        auditLog(req, 'listing.status.' + status, 'listing', Number(req.params.id), null, () => {
            res.json({ message: 'Listing updated', status: status });
        });
    });
});

// --- Seller verification: the badge is never self-served ---

// A seller sends the evidence (shop name, photo of the shop sign, a shop phone and a location)
app.post('/api/verification-request', requireAuth, (req, res) => {
    const shopName = String(req.body.shop_name || '').trim();
    const signImage = String(req.body.sign_image || '');
    const shopPhone = String(req.body.shop_phone || '').trim();
    const location = String(req.body.location || '').trim();

    const backImage = String(req.body.back_image || '');
    const idFrontImage = String(req.body.id_front_image || '');
    const idNumber = String(req.body.id_number || '').replace(/\s+/g, '');
    const idName = String(req.body.id_name || '').trim().slice(0, 255);

    if (!shopName || !signImage || !shopPhone) {
        return res.status(400).json({ error: 'A name, a photo and a phone number are required' });
    }
    if (idFrontImage && (idFrontImage.length < 100 || !/^data:image\//.test(idFrontImage))) {
        return res.status(400).json({ error: 'The national ID photo could not be read. Please upload a JPG or PNG image.' });
    }
    if (idFrontImage.length > MAX_IMAGE_CHARS) {
        return res.status(413).json({
            error: 'Image too large',
            code: 'IMAGE_TOO_LARGE',
            message_ar: 'الصورة كبيرة أوي. اختار صورة أصغر (أقل من 300 كيلوبايت) وجرب تاني.',
            message_en: 'That photo is too large. Please choose one under 300 KB and try again.'
        });
    }
    if (idNumber && !/^[0-9]{14}$/.test(idNumber)) {
        return res.status(400).json({
            error: 'National ID must be 14 digits',
            message_ar: 'رقم البطاقة القومية لازم يكون ١٤ رقم من غير حروف.',
            message_en: 'The national ID number must be 14 digits.'
        });
    }
    if (backImage && (backImage.length < 100 || !/^data:image\//.test(backImage))) {
        return res.status(400).json({ error: 'The second photo could not be read. Please upload a JPG or PNG image.' });
    }
    if (backImage.length > MAX_IMAGE_CHARS) {
        return res.status(413).json({
            error: 'Image too large',
            code: 'IMAGE_TOO_LARGE',
            message_ar: 'الصورة كبيرة أوي. اختار صورة أصغر (أقل من 300 كيلوبايت) وجرب تاني.',
            message_en: 'That photo is too large. Please choose one under 300 KB and try again.'
        });
    }
    if (signImage.length < 100 || !/^data:image\//.test(signImage)) {
        return res.status(400).json({ error: 'The photo could not be read. Please upload a JPG or PNG image.' });
    }
    if (signImage.length > MAX_IMAGE_CHARS) {
        return res.status(413).json({
            error: 'Image too large',
            code: 'IMAGE_TOO_LARGE',
            message_ar: 'الصورة كبيرة أوي. اختار صورة أصغر (أقل من 300 كيلوبايت) وجرب تاني.',
            message_en: 'That photo is too large. Please choose one under 300 KB and try again.'
        });
    }

    db.query('SELECT account_type FROM users WHERE id = ?', [req.userId], (typeErr, typeRows) => {
    if (typeErr) return res.status(500).json({ error: typeErr.message });
    const isShopAccount = String((typeRows[0] || {}).account_type || '') === 'shop';
    // A shop must send the owner's national ID details so a human reviewer can check them (this alone does not prove ownership)
    if (isShopAccount && (!idFrontImage || !backImage || !idNumber || !idName)) {
        return res.status(400).json({
            error: 'Shop verification needs the owner national ID: front photo, back photo, the ID number and the name on the card',
            code: 'ID_REQUIRED',
            message_ar: 'توثيق المحل محتاج بطاقة الرقم القومي للمالك: صورة الوش، صورة الظهر، رقم البطاقة، والاسم زي ما هو مكتوب فيها.',
            message_en: 'Shop verification needs the owner national ID: front photo, back photo, the ID number and the name on the card.'
        });
    }
    db.query("SELECT id FROM verification_requests WHERE user_id = ? AND status = 'pending' LIMIT 1", [req.userId], (err, pending) => {
        if (err) return res.status(500).json({ error: err.message });
        if (pending.length) {
            return res.status(409).json({ error: 'You already have a verification request waiting for review' });
        }
        db.query(
            'INSERT INTO verification_requests (user_id, shop_name, sign_image, back_image, id_front_image, id_number, id_name, shop_phone, location, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [req.userId, shopName, signImage, backImage || null, idFrontImage || null, idNumber || null, idName || null, shopPhone, location || null, 'pending'],
            (insertErr, result) => {
                if (insertErr) return res.status(500).json({ error: insertErr.message });
                db.query(
                    "INSERT INTO notifications (user_id, type, actor_id, ref_id, text) SELECT id, 'verify_new', ?, ?, ? FROM users WHERE role = 'admin'",
                    [req.userId, result.insertId, 'طلب توثيق جديد: ' + String(shopName).slice(0, 80)],
                    (nErr) => { if (nErr) console.error('[notify verify_new]', nErr.message); }
                );
                res.status(201).json({ message: 'Verification request sent', id: result.insertId, status: 'pending' });
            }
        );
    });
    });
});

// The seller's own request and where it stands
app.get('/api/verification-request', requireAuth, (req, res) => {
    db.query(
        `SELECT id, shop_name, shop_phone, location, status, reject_reason, created_at, reviewed_at
         FROM verification_requests WHERE user_id = ? ORDER BY id DESC LIMIT 1`,
        [req.userId],
        (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows[0] || null);
        }
    );
});

// Anyone logged in can flag a listing or a person
app.post('/api/reports', requireAuth, (req, res) => {
    const targetType = req.body.target_type === 'user' ? 'user' : (req.body.target_type === 'listing' ? 'listing' : null);
    const targetId = Number(req.body.target_id);
    const reason = String(req.body.reason || '').trim().slice(0, 500);

    if (!targetType || !targetId) return res.status(400).json({ error: 'Invalid report target' });
    if (!reason) return res.status(400).json({ error: 'Please write a short reason' });
    if (targetType === 'user' && targetId === Number(req.userId)) {
        return res.status(400).json({ error: 'You cannot report your own account' });
    }

    const table = targetType === 'user' ? 'users' : 'products';
    db.query('SELECT id FROM ' + table + ' WHERE id = ?', [targetId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'The reported item no longer exists' });
        db.query(
            "SELECT id FROM reports WHERE reporter_id = ? AND target_type = ? AND target_id = ? AND status = 'open' LIMIT 1",
            [req.userId, targetType, targetId],
            (openErr, openRows) => {
                if (openErr) return res.status(500).json({ error: openErr.message });
                if (openRows.length) {
                    return res.status(409).json({
                        error: 'You already reported this and the owner is looking at it',
                        message_ar: 'إنت بلّغت عن الحاجة دي قبل كده والمالك بيراجعها.',
                        message_en: 'You already reported this and the owner is looking at it.'
                    });
                }
                db.query(
                    'INSERT INTO reports (reporter_id, target_type, target_id, reason, status) VALUES (?, ?, ?, ?, ?)',
                    [req.userId, targetType, targetId, reason, 'open'],
                    (insertErr, result) => {
                        if (insertErr) return res.status(500).json({ error: insertErr.message });
                        res.status(201).json({ message: 'Report sent', id: result.insertId });
                    }
                );
            }
        );
    });
});

// --- Public Profile, Ratings and Shop Photos ---

// Everything a profile page needs for one user
app.get('/api/profile/:id', async (req, res) => {
    const userId = Number(req.params.id);
    if (!userId) return res.status(400).json({ error: 'Invalid user id' });
    try {
        const [users] = await db.promise().query(
            'SELECT id, full_name, shop_name, account_type, bio, address, profile_image, total_sold, verified, created_at FROM users WHERE id = ?',
            [userId]
        );
        if (users.length === 0) return res.status(404).json({ error: 'User not found' });

        const [photos] = await db.promise().query(
            'SELECT id, image, caption, position FROM shop_photos WHERE user_id = ? ORDER BY position ASC, id ASC',
            [userId]
        );

        const [summary] = await db.promise().query(
            'SELECT ratee_role, AVG(stars) AS avg_stars, COUNT(*) AS rating_count FROM deal_ratings WHERE ratee_id = ? GROUP BY ratee_role',
            [userId]
        );

        const [recent] = await db.promise().query(
            'SELECT r.stars, r.comment, r.ratee_role, r.created_at, u.full_name AS rater_name ' +
            'FROM deal_ratings r LEFT JOIN users u ON u.id = r.rater_id ' +
            'WHERE r.ratee_id = ? ORDER BY r.updated_at DESC LIMIT 20',
            [userId]
        );

        const [listings] = await db.promise().query(
            'SELECT id, name_en, name_ar, price, category, `condition`, location, image, date, status ' +
            'FROM products WHERE user_id = ? AND status = \'available\' ORDER BY date DESC LIMIT 50',
            [userId]
        );

        const seller = summary.find(r => r.ratee_role === 'seller') || { avg_stars: null, rating_count: 0 };
        const buyer = summary.find(r => r.ratee_role === 'buyer') || { avg_stars: null, rating_count: 0 };

        res.json({
            user: users[0],
            shop_photos: photos,
            ratings: {
                seller: { average: seller.avg_stars ? Number(seller.avg_stars) : 0, count: Number(seller.rating_count || 0) },
                buyer: { average: buyer.avg_stars ? Number(buyer.avg_stars) : 0, count: Number(buyer.rating_count || 0) },
                recent: recent
            },
            listings: listings
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Deals: both people confirm a deal, then each can rate the other once for that deal ---

const DEAL_MAX_PRICE = 10000000;

async function dealParties(dealId) {
    const [rows] = await db.promise().query('SELECT * FROM deals WHERE id = ?', [dealId]);
    return rows[0] || null;
}

// Propose a deal inside a conversation (the other person has to confirm it)
app.post('/api/deals', requireAuth, async (req, res) => {
    const otherId = Number(req.body.other_id);
    const myRole = req.body.my_role === 'buyer' ? 'buyer' : (req.body.my_role === 'seller' ? 'seller' : null);
    const item = String(req.body.item_name || '').trim();
    const price = Number(req.body.agreed_price);
    if (!otherId || otherId === Number(req.userId)) return res.status(400).json({ error: 'Invalid other person' });
    if (!myRole) return res.status(400).json({ error: 'Choose whether you are the seller or the buyer' });
    if (item.length < 2 || item.length > 160) return res.status(400).json({ error: 'Item name must be 2 to 160 characters' });
    if (!Number.isFinite(price) || price <= 0 || price > DEAL_MAX_PRICE) return res.status(400).json({ error: 'Agreed price must be more than 0' });
    try {
        const [people] = await db.promise().query('SELECT id FROM users WHERE id = ?', [otherId]);
        if (people.length === 0) return res.status(404).json({ error: 'User not found' });
        const [talk] = await db.promise().query(
            'SELECT 1 FROM messages WHERE (sender_id = ? AND recipient_id = ?) OR (sender_id = ? AND recipient_id = ?) LIMIT 1',
            [req.userId, otherId, otherId, req.userId]);
        if (talk.length === 0) return res.status(400).json({ error: 'Chat with this person first' });
        const [pending] = await db.promise().query(
            "SELECT COUNT(*) AS c FROM deals WHERE status = 'pending' AND ((seller_id = ? AND buyer_id = ?) OR (seller_id = ? AND buyer_id = ?))",
            [req.userId, otherId, otherId, req.userId]);
        if (Number(pending[0].c) >= 5) return res.status(400).json({ error: 'Too many deals waiting for an answer with this person' });
        const sellerId = myRole === 'seller' ? req.userId : otherId;
        const buyerId = myRole === 'seller' ? otherId : req.userId;
        const [result] = await db.promise().query(
            'INSERT INTO deals (seller_id, buyer_id, proposed_by, item_name, agreed_price) VALUES (?, ?, ?, ?, ?)',
            [sellerId, buyerId, req.userId, item, price.toFixed(2)]);
        notifyUser(otherId, 'deal_new', req.userId, result.insertId, item);
        res.status(201).json({ message: 'Deal proposed', id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Deals between me and one other person, with my rating state for each
app.get('/api/deals/with/:userId', requireAuth, async (req, res) => {
    const otherId = Number(req.params.userId);
    if (!otherId) return res.status(400).json({ error: 'Invalid user id' });
    try {
        const [rows] = await db.promise().query(
            `SELECT d.id, d.seller_id, d.buyer_id, d.proposed_by, d.item_name, d.agreed_price, d.status, d.created_at, d.responded_at,
                    (SELECT stars FROM deal_ratings r WHERE r.deal_id = d.id AND r.rater_id = ?) AS my_stars,
                    (SELECT comment FROM deal_ratings r WHERE r.deal_id = d.id AND r.rater_id = ?) AS my_comment
             FROM deals d
             WHERE (d.seller_id = ? AND d.buyer_id = ?) OR (d.seller_id = ? AND d.buyer_id = ?)
             ORDER BY d.id DESC LIMIT 30`,
            [req.userId, req.userId, req.userId, otherId, otherId, req.userId]);
        res.json(rows.map(d => ({
            id: d.id,
            item_name: d.item_name,
            agreed_price: Number(d.agreed_price),
            status: d.status,
            my_role: Number(d.seller_id) === Number(req.userId) ? 'seller' : 'buyer',
            proposed_by_me: Number(d.proposed_by) === Number(req.userId),
            created_at: d.created_at,
            responded_at: d.responded_at,
            my_stars: d.my_stars === null ? null : Number(d.my_stars),
            my_comment: d.my_comment || ''
        })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// The other person confirms or declines; the proposer can cancel while it is still waiting
app.put('/api/deals/:id/respond', requireAuth, async (req, res) => {
    const dealId = Number(req.params.id);
    const action = req.body.action;
    if (!dealId || ['confirm', 'decline', 'cancel'].indexOf(action) === -1) return res.status(400).json({ error: 'Invalid request' });
    try {
        const deal = await dealParties(dealId);
        if (!deal) return res.status(404).json({ error: 'Deal not found' });
        const me = Number(req.userId);
        if (me !== Number(deal.seller_id) && me !== Number(deal.buyer_id)) return res.status(403).json({ error: 'Not your deal' });
        if (deal.status !== 'pending') return res.status(409).json({ error: 'This deal already has an answer' });
        const proposer = Number(deal.proposed_by) === me;
        if (action === 'cancel' && !proposer) return res.status(403).json({ error: 'Only the person who proposed it can cancel' });
        if (action !== 'cancel' && proposer) return res.status(403).json({ error: 'The other person has to answer' });
        const next = action === 'confirm' ? 'confirmed' : (action === 'decline' ? 'declined' : 'cancelled');
        const [result] = await db.promise().query(
            "UPDATE deals SET status = ?, responded_at = NOW() WHERE id = ? AND status = 'pending'", [next, dealId]);
        if (!result.affectedRows) return res.status(409).json({ error: 'This deal already has an answer' });
        const otherParty = Number(deal.proposed_by) === me
            ? (me === Number(deal.seller_id) ? deal.buyer_id : deal.seller_id)
            : deal.proposed_by;
        notifyUser(otherParty, 'deal_' + next, me, dealId, deal.item_name || '');
        res.json({ message: 'Deal ' + next, status: next });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Rate the other person for one confirmed deal (saving again edits your own rating for that deal)
app.post('/api/ratings', requireAuth, async (req, res) => {
    const dealId = Number(req.body.deal_id);
    const starsValue = Number(req.body.stars);
    const comment = String(req.body.comment || '').trim().slice(0, 500);
    if (!dealId) return res.status(400).json({ error: 'Ratings belong to a confirmed deal' });
    if (!Number.isFinite(starsValue) || starsValue < 1 || starsValue > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    try {
        const deal = await dealParties(dealId);
        if (!deal) return res.status(404).json({ error: 'Deal not found' });
        const me = Number(req.userId);
        const isSeller = me === Number(deal.seller_id);
        if (!isSeller && me !== Number(deal.buyer_id)) return res.status(403).json({ error: 'Not your deal' });
        if (deal.status !== 'confirmed') return res.status(409).json({ error: 'Both people must confirm the deal before rating' });
        const rateeId = isSeller ? Number(deal.buyer_id) : Number(deal.seller_id);
        const rateeRole = isSeller ? 'buyer' : 'seller';
        await db.promise().query(
            'INSERT INTO deal_ratings (deal_id, rater_id, ratee_id, ratee_role, stars, comment) VALUES (?, ?, ?, ?, ?, ?) ' +
            'ON DUPLICATE KEY UPDATE stars = VALUES(stars), comment = VALUES(comment)',
            [dealId, me, rateeId, rateeRole, Math.round(starsValue), comment || null]);
        res.json({ message: 'Rating saved' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Public numbers: totals only, no names, items or prices of individual deals
app.get('/api/analytics/deals', requireAuth, async (req, res) => {
    try {
        const [t] = await db.promise().query("SELECT COUNT(*) AS deals, COALESCE(SUM(agreed_price),0) AS value, COALESCE(AVG(agreed_price),0) AS avg_price FROM deals WHERE status = 'confirmed'");
        res.json({ totals: { deals: Number(t[0].deals), value: Number(t[0].value), avg_price: Number(t[0].avg_price) } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Owner report (admin only): rankings and latest deals, from CONFIRMED deals only
app.get('/api/admin/analytics/deals', async (req, res) => {
    try {
        const q = (sql, p) => db.promise().query(sql, p || []).then(r => r[0]);
        const [totals] = await q("SELECT COUNT(*) AS deals, COALESCE(SUM(agreed_price),0) AS value, COALESCE(AVG(agreed_price),0) AS avg_price FROM deals WHERE status = 'confirmed'");
        const [pending] = await q("SELECT COUNT(*) AS c FROM deals WHERE status = 'pending'");
        const topSellers = await q(
            `SELECT u.id, COALESCE(NULLIF(u.shop_name,''), u.full_name) AS name, COALESCE(u.account_type,'individual') AS account_type,
                    COUNT(*) AS deals, SUM(d.agreed_price) AS value
             FROM deals d JOIN users u ON u.id = d.seller_id WHERE d.status = 'confirmed'
             GROUP BY u.id, name, account_type ORDER BY deals DESC, value DESC LIMIT 5`);
        const topBuyers = await q(
            `SELECT u.id, u.full_name AS name, COUNT(*) AS deals, SUM(d.agreed_price) AS value
             FROM deals d JOIN users u ON u.id = d.buyer_id WHERE d.status = 'confirmed'
             GROUP BY u.id, u.full_name ORDER BY deals DESC, value DESC LIMIT 5`);
        const recent = await q(
            `SELECT d.id, d.item_name, d.agreed_price, d.responded_at,
                    COALESCE(NULLIF(s.shop_name,''), s.full_name) AS seller_name, b.full_name AS buyer_name
             FROM deals d JOIN users s ON s.id = d.seller_id JOIN users b ON b.id = d.buyer_id
             WHERE d.status = 'confirmed' ORDER BY d.responded_at DESC, d.id DESC LIMIT 10`);
        res.json({
            totals: { deals: Number(totals.deals), value: Number(totals.value), avg_price: Number(totals.avg_price), pending: Number(pending.c) },
            top_sellers: topSellers.map(r => ({ id: r.id, name: r.name, account_type: r.account_type, deals: Number(r.deals), value: Number(r.value) })),
            top_buyers: topBuyers.map(r => ({ id: r.id, name: r.name, deals: Number(r.deals), value: Number(r.value) })),
            recent: recent.map(r => ({ id: r.id, item_name: r.item_name, agreed_price: Number(r.agreed_price), responded_at: r.responded_at, seller_name: r.seller_name, buyer_name: r.buyer_name }))
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// My own numbers: what I sold and what I bought (confirmed deals)
app.get('/api/analytics/deals/me', requireAuth, async (req, res) => {
    try {
        const [rows] = await db.promise().query(
            `SELECT
               (SELECT COUNT(*) FROM deals WHERE seller_id = ? AND status = 'confirmed') AS sold_count,
               (SELECT COALESCE(SUM(agreed_price),0) FROM deals WHERE seller_id = ? AND status = 'confirmed') AS sold_value,
               (SELECT COUNT(*) FROM deals WHERE buyer_id = ? AND status = 'confirmed') AS bought_count,
               (SELECT COALESCE(SUM(agreed_price),0) FROM deals WHERE buyer_id = ? AND status = 'confirmed') AS bought_value,
               (SELECT COUNT(*) FROM deals WHERE (seller_id = ? OR buyer_id = ?) AND status = 'pending') AS pending_count`,
            [req.userId, req.userId, req.userId, req.userId, req.userId, req.userId]);
        const r = rows[0];
        res.json({ sold_count: Number(r.sold_count), sold_value: Number(r.sold_value), bought_count: Number(r.bought_count), bought_value: Number(r.bought_value), pending_count: Number(r.pending_count) });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Shop Photos ---

app.get('/api/shop-photos/:userId', (req, res) => {
    db.query(
        'SELECT id, image, caption, position FROM shop_photos WHERE user_id = ? ORDER BY position ASC, id ASC',
        [req.params.userId],
        (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);
        }
    );
});

app.post('/api/shop-photos', requireAuth, (req, res) => {
    const { image, caption } = req.body;
    if (!image) return res.status(400).json({ error: 'Missing image' });
    db.query('SELECT COUNT(*) AS total FROM shop_photos WHERE user_id = ?', [req.userId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (Number(rows[0].total) >= 12) return res.status(400).json({ error: 'Shop photo limit reached (12 photos)' });
        db.query(
            'INSERT INTO shop_photos (user_id, image, caption, position) VALUES (?, ?, ?, ?)',
            [req.userId, image, caption || null, Number(rows[0].total)],
            (insertErr, result) => {
                if (insertErr) return res.status(500).json({ error: insertErr.message });
                res.status(201).json({ message: 'Photo added', id: result.insertId });
            }
        );
    });
});

app.delete('/api/shop-photos/:id', requireAuth, (req, res) => {
    db.query('SELECT user_id FROM shop_photos WHERE id = ?', [req.params.id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'Photo not found' });
        if (Number(rows[0].user_id) !== Number(req.userId)) return res.status(403).json({ error: 'Forbidden' });
        db.query('DELETE FROM shop_photos WHERE id = ?', [req.params.id], (deleteErr) => {
            if (deleteErr) return res.status(500).json({ error: deleteErr.message });
            res.json({ message: 'Photo deleted' });
        });
    });
});

// --- Sales Analytics Endpoint ---
app.get('/api/analytics/sales/:userId', requireAuth, async (req, res) => {
    const { userId } = req.params;
    if (Number(userId) !== Number(req.userId)) return res.status(403).json({ error: 'You can only see your own sales numbers' });
    try {
        // 1. Monthly Trends (Revenue and Count)
        const monthlyQuery = `
            SELECT 
                DATE_FORMAT(sold_at, '%Y-%m') as month, 
                COUNT(*) as count,
                SUM(price) as revenue
            FROM (
                SELECT sold_at, price FROM products WHERE user_id = ? AND status = 'sold' AND sold_at IS NOT NULL
                UNION ALL
                SELECT sold_at, price FROM sold_history WHERE user_id = ? AND sold_at IS NOT NULL
            ) combined_sales
            GROUP BY month
            ORDER BY month ASC
            LIMIT 12
        `;
        const [monthlyData] = await db.promise().query(monthlyQuery, [userId, userId]);

        // 2. Category Distribution
        const categoryQuery = `
            SELECT 
                category, 
                COUNT(*) as count,
                SUM(price) as revenue
            FROM (
                SELECT category, price FROM products WHERE user_id = ? AND status = 'sold'
                UNION ALL
                SELECT category, price FROM sold_history WHERE user_id = ?
            ) cat_sales
            GROUP BY category
            ORDER BY revenue DESC
        `;
        const [categoryData] = await db.promise().query(categoryQuery, [userId, userId]);

        // 3. Lifetime Stats
        const statsQuery = `
            SELECT 
                COUNT(*) as total_sold,
                SUM(price) as total_revenue,
                AVG(price) as avg_price
            FROM (
                SELECT price FROM products WHERE user_id = ? AND status = 'sold'
                UNION ALL
                SELECT price FROM sold_history WHERE user_id = ?
            ) lifetime
        `;
        const [statsRows] = await db.promise().query(statsQuery, [userId, userId]);
        const lifetimeStats = statsRows[0] || { total_sold: 0, total_revenue: 0, avg_price: 0 };

        res.json({
            monthly: monthlyData,
            categories: categoryData,
            stats: lifetimeStats
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Serve static files, but never the backend source, the dev scripts or the project
// config. express.static serves this whole directory, which is how /server.js and
// the dev scripts stayed downloadable even after vercel.json stopped publishing them.
const PRIVATE_FILES = new Set([
    '/server.js', '/package.json', '/package-lock.json', '/vercel.json',
    '/.gitignore', '/.env', '/database_structure.md', '/run_server.bat',
    '/check_db.js', '/check_requests.js', '/clear-data.js',
    '/reset_db_v3.js', '/reset_users.js', '/test_bcrypt.js'
]);
app.use((req, res, next) => {
    const p = String(req.path || '').toLowerCase();
    if (PRIVATE_FILES.has(p) || p.startsWith('/.') || p === '/node_modules' || p.startsWith('/node_modules/')) {
        return res.status(404).type('text/plain').send('Not found');
    }
    next();
});

app.use(express.static(path.join(__dirname, '.')));

// Root Route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// For any other non-API route, try to serve the HTML file
app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    
    const cleanPath = req.path.split('?')[0];
    const filePath = path.join(__dirname, cleanPath.endsWith('.html') ? cleanPath : `${cleanPath}.html`);
    
    res.sendFile(filePath, (err) => {
        if (err) {
            // If it's a sub-path that doesn't exist, just fallback to index.html
            res.sendFile(path.join(__dirname, 'index.html'));
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('[GLOBAL ERROR]:', err);
    res.status(500).json({ 
        error: 'Internal Server Error',
        message: err.message
    });
});

// Test Database Connection Route
app.get('/api/test-db', async (req, res) => {
    try {
        const connection = await db.promise().getConnection();
        await connection.query('SELECT 1');
        connection.release();
        res.json({ message: 'Database is connected!', status: 'success' });
    } catch (err) {
        res.status(500).json({ error: 'Database connection failed' });
    }
});

// Last line of defence: answer as JSON, never crash the instance
app.use((err, req, res, next) => {
    console.error('[Unhandled route error]', req.method, req.originalUrl, err && err.message);
    if (res.headersSent) return next(err);
    const busy = isTransientDbError(err);
    res.status(busy ? 503 : 500).json({
        error: busy ? 'The site is busy for a moment, please try again' : 'Something went wrong on our side',
        code: err && err.code ? err.code : 'INTERNAL'
    });
});

// Export for Vercel
module.exports = app;

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}
