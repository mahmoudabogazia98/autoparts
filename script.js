/**
 * AutoParts Hub - Main Script
 * Handles: Navbar Actions, Favorites, Theme, Language, Smart Search, and WhatsApp Buy
 */

// --- Initial Translation Data ---
const translations = {
    en: {
        nav_brand: "AutoParts Hub",
        acct_type_label: "Account type",
        acct_individual_opt: "Individual",
        acct_shop_opt: "Shop",
        shop_name_label: "Shop or workshop name",
        shop_name_ph: "e.g. Al-Naggar Auto Parts Center",
        auth_login_b1: "Search for any part fast",
        auth_login_b2: "Contact the seller directly",
        security_title: "Change password",
        security_desc: "Set a new password for your account. You need your current password first.",
        current_password: "Current password",
        new_password: "New password",
        confirm_new_password: "Confirm new password",
        update_password: "Update password",
        auth_login_b3: "Verified sellers",
        auth_reg_b1: "Individual or shop / workshop",
        auth_reg_b2: "Direct messages between people",
        auth_reg_b3: "Verification after owner review",
        search_placeholder: "Search for car parts...",
        search_btn: "Search",
        categories: "Categories",
        cat_all: "All",
        cat_engine: "Engine",
        cat_lighting: "Lighting",
        cat_brakes: "Brakes",
        cat_suspension: "Suspension",
        cat_body: "Body Parts",
        login: "Login",
        register: "Register",
        hero_title: "Find Your Perfect Car Parts",
        hero_subtitle: "Quality spare parts for all car models at affordable prices.",
        hero_2_title: "Expert Maintenance Guides",
        hero_2_subtitle: "Learn how to take care of your vehicle with our expert tips.",
        hero_3_title: "Sell Your Car Parts",
        hero_3_subtitle: "Join thousands of sellers and reach buyers across the country.",
        shop_now: "Shop Now",
        featured_products: "Featured Products",
        more_link: "Show More Products",
        less_link: "Show Less",
        btn_upload_main: "Upload New Product",
        maintenance_title: "Maintenance & Guides",
        care_hub_title: "Car Care & Buying Hub",
        guides_title: "Expert Guides",
        guide_badge_new: "New",
        guide_1_title: "Choosing the Right Oil Filter",
        guide_1_text: "Don't risk your engine. Learn how to pick the perfect filter for your car model.",
        guide_2_title: "AGM vs Lead-Acid Batteries",
        guide_2_text: "Which one is better for modern cars? We compare performance and lifespan.",
        tips_title: "Maintenance Tips",
        tip_1_head: "Check Oil Regularly",
        tip_1_body: "Check engine oil every 5,000km to ensure smooth performance.",
        tip_2_head: "Tire Pressure",
        tip_2_body: "Maintain correct tire pressure to improve fuel efficiency by up to 3%.",
        tip_3_head: "Brake Inspection",
        tip_3_body: "Listen for squeaks. Replace brake pads early to avoid rotor damage.",
        comp_title: "Experience the Difference",
        comp_badge: "Why Choose Us?",
        comp_subtitle: "We provide a seamless experience for both buyers and sellers",
        comp_feature: "Feature",
        comp_others: "Traditional Apps",
        comp_speed: "Update Speed",
        comp_slow: "Slow/Delayed",
        comp_instant: "Real-time / Instant",
        comp_search: "Search Accuracy",
        comp_basic: "Basic/Limited",
        comp_smart: "AI-Powered / Smart",
        comp_ads: "Ad Experience",
        comp_annoying: "Annoying Ads",
        comp_clean: "Ad-Free / Clean",
        comp_support: "Support",
        comp_24_7: "24/7 Dedicated",
        comp_secure: "100% Secure",
        comp_premium_price: "Premium/Expensive",
        comp_price: "Price",
        comp_affordable: "Affordable / Free",
        read_more: "Read Full Article",
        favorites_modal_title: "Your Favorites",
        upload_product_title: "Upload New Car Part",
        part_name: "Product Name",
        part_price: "Price (EGP)",
        part_contact: "Contact Number (WhatsApp)",
        part_image: "Select Image from Device",
        submit_upload: "Post Product",
        footer_about_title: "About Us",
        footer_about_text: "The most reliable car parts marketplace with instant updates and smart search.",
        footer_contact_title: "Contact Us",
        footer_address: "123 Auto St, Car City",
        footer_terms_title: "Terms",
        footer_terms_text: "Read our terms of service and privacy policy.",
        rights_reserved: "All Rights Reserved.",
        sales_trend: "Market Sales Trend",
        sold_units: "Units Sold",
        market_active: "Market is active",
        btn_buy: "Contact seller",
        analytics_link: "Market Analytics",
        cond_label: "Condition: ",
        date_label: "Published: ",
        no_favorites: "No favorites added yet.",
        no_results: "No products found.",
        auth_error: "Invalid email or password",
        register_success: "Registration successful! Please login.",
        email_exists: "Email already exists",
        pass_mismatch: "Passwords do not match!",
        requests_title: "Part Requests",
        requests_badge: "Customer Needs",
        requests_subtitle: "Can't find a part? Post a request or help others find theirs.",
        post_request_btn: "Post New Request",
        post_request_title: "What part do you need?",
        part_details: "Details / Specifications",
        submit_request: "Post Request",
        contact_buyer: "Contact Buyer",
        search_requests_placeholder: "Search requests...",
        dashboard: "Dashboard",
        my_listings: "My Listings",
        my_requests_sidebar: "My Part Requests",
        my_requests_title: "Manage My Part Requests",
        no_requests: "You haven't posted any part requests yet.",
        logout: "Logout",
        my_listings: "My Listings",
        upload_new: "Upload New Product",
        active_listings: "Your Active Listings",
        sold_history: "Sold Products History",
        no_listings: "No listings yet.",
        profile_settings: "Profile Settings",
        profile_desc: "Update your personal information and profile picture.",
        welcome_user: "Welcome, User!",
        full_name: "Full Name",
        phone: "Phone Number",
        bio: "Bio / About You",
        save_changes: "Save Changes",
        profile_updated: "Profile updated successfully!",
        update_failed: "Failed to update profile.",
        products_all: "All Products",
        all_products_title: "Browse All Car Parts",
        login_title: "Login to Your Account",
        email_label: "Email Address",
        password_label: "Password",
        login_btn: "Login",
        no_account: "Don't have an account?",
        register_link: "Register here",
        register_title: "Create New Account",
        name_label: "Full Name",
        confirm_password_label: "Confirm Password",
        register_btn: "Register",
        have_account: "Already have an account?",
        login_link: "Login here",
        footer_quick_links: "Quick Links",
        privacy_policy: "Privacy Policy",
        part_category: "Category",
        part_condition: "Condition",
        part_location: "Location (City)",
        cond_new: "New",
        cond_used: "Used",
        cond_imported: "Imported (Esterad)",
        please_login_upload: "Please login to upload a product!",
        date_label: "Date: ",
        upload_subtitle: "Fill in the details to list your spare part",
        select_image: "Choose a clear photo",
        daily_limit_info: "Daily Upload Limit: 2",
        remaining_uploads: "Remaining Today: ",
        daily_limit_reached: "Daily limit reached (2 products)! Please wait 24 hours to upload again.",
        remaining_requests: "Requests Remaining: ",
        newsletter_title: "Stay Ahead of the Curve",
        newsletter_subtitle: "Get exclusive car maintenance tips and rare part alerts directly to your inbox.",
        newsletter_btn: "Join Exclusive Club",
        comp_badge: "Elite Comparison",
        comp_title: "Experience the Hub Difference",
        comp_subtitle: "Why the pros choose AutoParts Hub over traditional platforms",
        comp_feature: "Comparison Feature",
        comp_speed: "Sync Speed",
        comp_search: "Smart Search",
        comp_ads: "User Experience",
        comp_support: "Support",
        comp_price: "Service Fee",
        admin_phone: "01093496054",
        admin_email: "mahmoud.hosni.24114@gmail.com",
        feat_support_text: "Contact Mahmoud Hosni for any technical support or inquiries.",
        phone_label: "Mobile Number",
        address_label: "Address / Location",
        otp_method_label: "Send Code via:",
        verify_title: "Verify Your Number",
        verify_desc: "We've sent a 6-digit code to {phone}. Please enter it below.",
        code_expires: "Code expires in:",
        verify_btn: "Verify & Create Account",
        resend_code: "Resend Code",
        change_info: "Change Info",
        otp_sent: "Verification code sent to your phone!",
        otp_error: "Invalid or expired code. Please try again.",
        otp_expired: "Verification code expired. Please request a new one.",
        sales_success: "Sales Success",
        sales_count: "Sold Items",
        sales_analytics_title: "Sales Analytics",
        total_revenue: "Total Revenue",
        items_sold: "Items Sold",
        avg_sale: "Avg. Sale Price",
        analytics_desc: "Detailed insights into your selling performance.",
        sales_trend: "Sales Trend",
        category_dist: "Category Distribution",
        edit_profile_hint: "Click to Edit Profile",
        profile_location: "Location / City",
        shop_photos_manage: "Shop photos",
        shop_photos_desc: "Add photos of your shop or workshop. They show on your public profile.",
        add_shop_photo: "Add photo",
        no_shop_photos: "No shop photos yet.",
        photo_added: "Photo added",
        photo_deleted: "Photo deleted",
        photo_failed: "Could not add the photo",
        shop_photo_limit: "Shop photo limit reached (12 photos)",
        trigger_welcome: "Welcome!",
        details_label: "Details",
        seller_label: "Seller",
        favorites_title: "Favorites",
        edit_product_title: "Edit Product",
        footer_support: "Help & Support",
        how_it_works_badge: "Process",
        how_it_works_title: "How AutoParts Hub Works",
        post_request_subtitle: "Describe the part you need and let anyone who has it contact you.",
        show_less: "Show less",
        step_1_title: "Search Part",
        step_1_desc: "Browse our catalog of verified spare parts with smart filters.",
        step_2_title: "Contact Seller",
        step_2_desc: "Reach the seller straight away on WhatsApp or by phone.",
        step_3_title: "Close Deal",
        step_3_desc: "See the part yourself, check it, and finish the deal safely.",
        trust_verified: "Verified sellers & encrypted data",
        trust_no_fees: "No hidden costs or commissions",
        part_name_ph: "e.g. V8 engine block",
        bio_ph: "Tell us a bit about yourself...",
        name_ph: "e.g. John Doe",
        chat_assistant: "AutoParts Assistant",
        copyright_line: "\u00a9 2026 AutoParts Hub. All rights reserved.",
        photo_credits: "Some part photos are from Wikimedia Commons under a CC licence.",
        load_error: "We could not load this right now. Check your connection and try again.",
        load_retry: "Try again",
        upload_limit_value: "2 products",
        home_title: "Home",
        theme_title: "Toggle theme",
        lang_title: "Toggle language",
        admin_title: "Admin",
        dashboard_title: "Dashboard",
        logout_title: "Logout",
        social_facebook: "Facebook",
        social_twitter: "Twitter",
        social_instagram: "Instagram",
        social_linkedin: "LinkedIn",
        shop_only_listings: "Listings are for shop accounts only.",
    },
    ar: {
        nav_brand: "مركز قطع الغيار",
        acct_type_label: "نوع الحساب",
        acct_individual_opt: "فرد",
        acct_shop_opt: "محل",
        shop_name_label: "اسم المحل أو الورشة",
        shop_name_ph: "مثال: مركز النجار لقطع الغيار",
        auth_login_b1: "ابحث عن أي قطعة بسرعة",
        auth_login_b2: "تواصل مع البائع مباشرة",
        security_title: "تغيير كلمة المرور",
        security_desc: "اختار كلمة مرور جديدة لحسابك. لازم تدخل كلمة المرور الحالية الأول.",
        current_password: "كلمة المرور الحالية",
        new_password: "كلمة المرور الجديدة",
        confirm_new_password: "تأكيد كلمة المرور الجديدة",
        update_password: "تحديث كلمة المرور",
        auth_login_b3: "بائعين موثّقين",
        auth_reg_b1: "فرد أو محل / ورشة",
        auth_reg_b2: "رسائل مباشرة بين الناس",
        auth_reg_b3: "توثيق بعد مراجعة المالك",
        search_placeholder: "ابحث عن قطع الغيار...",
        search_btn: "بحث",
        categories: "الأقسام",
        cat_all: "الكل",
        cat_engine: "المحرك",
        cat_lighting: "الإضاءة",
        cat_brakes: "الفرامل",
        cat_suspension: "العفشة / المساعدين",
        cat_body: "الهيكل / الصاج",
        login: "دخول",
        register: "تسجيل",
        hero_title: "اعثر على قطع الغيار المثالية",
        hero_subtitle: "قطع غيار عالية الجودة لجميع السيارات بأسعار مناسبة.",
        hero_2_title: "أدلة صيانة الخبراء",
        hero_2_subtitle: "تعلم كيفية العناية بسيارتك من خلال نصائح الخبراء لدينا.",
        hero_3_title: "بع قطع غيار سيارتك",
        hero_3_subtitle: "انضم إلى آلاف البائعين وتواصل مع المشترين في جميع أنحاء البلاد.",
        shop_now: "تسوق الآن",
        featured_products: "المنتجات المميزة",
        more_link: "عرض المزيد",
        less_link: "عرض أقل",
        btn_upload_main: "رفع منتج جديد",
        maintenance_title: "الصيانة والدلائل",
        care_hub_title: "مركز العناية بالسيارة ودليل الشراء",
        guides_title: "أدلة الخبراء",
        guide_badge_new: "جديد",
        guide_1_title: "كيفية اختيار فلتر الزيت المناسب",
        guide_1_text: "لا تخاطر بمحركك. تعلم كيف تختار الفلتر المثالي لموديل سيارتك.",
        guide_2_title: "البطاريات الجافة مقابل بطاريات الرصاص",
        guide_2_text: "أيهما أفضل للسيارات الحديثة؟ نقارن بين الأداء والعمر الافتراضي.",
        tips_title: "نصائح الصيانة",
        tip_1_head: "افحص الزيت بانتظام",
        tip_1_body: "افحص زيت المحرك كل 5000 كم لضمان أداء سلس.",
        tip_2_head: "ضغط الإطارات",
        tip_2_body: "حافظ على ضغط الإطارات الصحيح لتحسين استهلاك الوقود بنسبة 3%.",
        tip_3_head: "فحص الفرامل",
        tip_3_body: "استمع للأصوات. استبدل وسادات الفرامل مبكراً لتجنب تلف القرص.",
        comp_title: "تجربة الفرق الحقيقي",
        comp_badge: "مقارنة النخبة",
        comp_subtitle: "لماذا يختار المحترفون مركز قطع الغيار بدلاً من المنصات التقليدية",
        comp_feature: "ميزة المقارنة",
        comp_others: "المنصات الأخرى",
        comp_speed: "سرعة المزامنة",
        comp_slow: "بطيء / يدوي",
        comp_instant: "مزامنة فورية فائقة",
        comp_search: "البحث الذكي",
        comp_basic: "بحث نصي بسيط",
        comp_smart: "بحث مدعوم بالذكاء الاصطناعي",
        comp_ads: "تجربة المستخدم",
        comp_annoying: "إعلانات كثيفة",
        comp_clean: "تجربة نظيفة بدون إعلانات",
        comp_support: "الدعم الفني",
        comp_limited: "ساعات العمل الرسمية",
        comp_24_7: "دعم مميز على مدار الساعة",
        comp_secure: "حماية 100%",
        comp_premium_price: "عمولات مرتفعة",
        comp_price: "رسوم الخدمة",
        comp_affordable: "0% عمولة / مجاني",
        admin_phone: "01093496054",
        admin_email: "mahmoud.hosni.24114@gmail.com",
        feat_support_text: "تواصل مع محمود حسني للحصول على أي دعم فني أو استفسارات.",
        read_more: "اقرأ المقال كاملاً",
        favorites_modal_title: "مفضلاتك",
        upload_product_title: "رفع قطعة غيار جديدة",
        part_name: "اسم القطعة",
        part_price: "السعر (ج.م)",
        part_contact: "رقم التواصل (واتساب)",
        part_image: "اختر صورة من جهازك",
        submit_upload: "نشر المنتج",
        footer_about_title: "من نحن",
        footer_about_text: "سوق قطع الغيار الأكثر موثوقية مع تحديثات فورية وبحث ذكي.",
        footer_contact_title: "اتصل بنا",
        footer_address: "123 شارع السيارات، مدينة السيارات",
        footer_terms_title: "الشروط",
        footer_terms_text: "اقرأ شروط الخدمة وسياسة الخصوصية.",
        rights_reserved: "جميع الحقوق محفوظة.",
        sales_trend: "اتجاه مبيعات السوق",
        sold_units: "وحدة مباعة",
        market_active: "السوق نشط حالياً",
        btn_buy: "تواصل مع البائع",
        analytics_link: "تحليلات السوق",
        cond_label: "الحالة: ",
        date_label: "نشر في: ",
        no_favorites: "لا توجد مفضلات بعد.",
        no_results: "لا يوجد منتجات.",
        auth_error: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
        register_success: "تم التسجيل بنجاح! يرجى تسجيل الدخول.",
        email_exists: "هذا البريد الإلكتروني مسجل بالفعل",
        pass_mismatch: "كلمات المرور غير متطابقة!",
        dashboard: "لوحة التحكم",
        my_listings: "إعلاناتي",
        my_requests_sidebar: "طلباتي لقطع الغيار",
        my_requests_title: "إدارة طلبات قطع الغيار الخاصة بي",
        no_requests: "لم تقم بنشر أي طلبات لقطع غيار بعد.",
        requests_title: "طلبات قطع الغيار",
        requests_badge: "طلبات العملاء",
        requests_subtitle: "مش لاقي قطعة غيار؟ اطلبها هنا وأي حد عنده القطعة هيتواصل معاك.",
        post_request_btn: "إضافة طلب جديد",
        post_request_title: "إيه القطعة اللي محتاجها؟",
        part_details: "التفاصيل والمواصفات",
        submit_request: "نشر الطلب",
        contact_buyer: "تواصل مع المشتري",
        search_requests_placeholder: "ابحث في الطلبات...",
        logout: "خروج",
        my_listings: "منتجاتي",
        upload_new: "رفع منتج جديد",
        active_listings: "منتجاتك المعروضة",
        sold_history: "سجل المنتجات المباعة",
        no_listings: "لم تقم برفع أي منتجات بعد.",
        sales_success: "نجاح المبيعات",
        sales_count: "منتجات مباعة",
        sales_analytics_title: "تحليلات المبيعات",
        profile_settings: "إعدادات الملف الشخصي",
        profile_desc: "قم بتحديث معلوماتك الشخصية وصورة ملفك الشخصي.",
        welcome_user: "مرحباً، مستخدم!",
        full_name: "الاسم الكامل",
        phone: "رقم الهاتف",
        bio: "نبذة عنك",
        save_changes: "حفظ التغييرات",
        profile_updated: "تم تحديث الملف الشخصي بنجاح!",
        update_failed: "فشل تحديث الملف الشخصي.",
        products_all: "كل المنتجات",
        all_products_title: "تصفح جميع قطع الغيار",
        login_title: "تسجيل الدخول إلى حسابك",
        email_label: "البريد الإلكتروني",
        password_label: "كلمة المرور",
        login_btn: "دخول",
        no_account: "ليس لديك حساب؟",
        register_link: "سجل هنا",
        register_title: "إنشاء حساب جديد",
        name_label: "الاسم الكامل",
        confirm_password_label: "تأكيد كلمة المرور",
        register_btn: "تسجيل",
        have_account: "لديك حساب بالفعل؟",
        login_link: "سجل دخول هنا",
        footer_quick_links: "روابط سريعة",
        privacy_policy: "سياسة الخصوصية",
        part_category: "القسم",
        part_condition: "الحالة",
        part_location: "الموقع (المدينة)",
        cond_new: "جديد",
        cond_used: "مستعمل",
        cond_imported: "استيراد",
        part_name_en: "اسم المنتج (إنجليزي)",
        part_name_ar: "اسم المنتج (عربي)",
        please_login_upload: "يرجى تسجيل الدخول لرفع منتج!",
        date_label: "التاريخ: ",
        upload_subtitle: "أدخل التفاصيل لعرض قطعة الغيار الخاصة بك",
        select_image: "اختر صورة واضحة للقطعة",
        daily_limit_info: "الحد اليومي للرفع: 2",
        remaining_uploads: "المتبقي اليوم: ",
        daily_limit_reached: "لقد وصلت للحد الأقصى (منتجان فقط). يرجى الانتظار 24 ساعة للتمكن من الرفع مرة أخرى.",
        remaining_requests: "الطلبات المتبقية: ",
        newsletter_title: "ابقَ دائماً في الصدارة",
        newsletter_subtitle: "احصل على نصائح حصرية لصيانة السيارات وتنبيهات بقطع الغيار النادرة مباشرة في بريدك.",
        newsletter_btn: "انضم للنادي الحصري",
        phone_label: "رقم الموبايل",
        address_label: "العنوان / الموقع",
        otp_method_label: "إرسال الكود عبر:",
        verify_title: "تأكيد رقمك",
        verify_desc: "لقد أرسلنا كود مكون من ٦ أرقام إلى {phone}. يرجى إدخاله بالأسفل.",
        code_expires: "ينتهي الكود خلال:",
        verify_btn: "تأكيد وإنشاء الحساب",
        resend_code: "إعادة إرسال الكود",
        change_info: "تغيير البيانات",
        otp_sent: "تم إرسال كود التحقق لهاتفك!",
        otp_error: "الكود خاطئ أو منتهي الصلاحية. حاول مرة أخرى.",
        otp_expired: "انتهت صلاحية كود التحقق. اطلب كود جديد.",
        total_revenue: "إجمالي الأرباح",
        items_sold: "القطع المباعة",
        avg_sale: "متوسط سعر البيع",
        analytics_desc: "رؤية تفصيلية لأداء مبيعاتك على المنصة.",
        sales_trend: "اتجاه المبيعات",
        category_dist: "توزيع المبيعات حسب الفئة",
        edit_profile_hint: "اضغط لتعديل الملف الشخصي",
        profile_location: "الموقع / المدينة",
        shop_photos_manage: "صور المحل",
        shop_photos_desc: "أضف صور لمحلك أو ورشتك، وتظهر في بروفايلك للناس.",
        add_shop_photo: "إضافة صورة",
        no_shop_photos: "لسه مفيش صور للمحل.",
        photo_added: "تمت إضافة الصورة",
        photo_deleted: "تم حذف الصورة",
        photo_failed: "مش قادر أضيف الصورة",
        shop_photo_limit: "وصلت للحد الأقصى (12 صورة)",
        trigger_welcome: "مرحباً!",
        details_label: "التفاصيل",
        seller_label: "البائع",
        favorites_title: "المفضلة",
        edit_product_title: "تعديل المنتج",
        footer_support: "المساعدة والدعم",
        how_it_works_badge: "الخطوات",
        how_it_works_title: "مركز قطع الغيار بيشتغل إزاي",
        post_request_subtitle: "اكتب القطعة اللي محتاجها وأي حد عنده القطعة هيتواصل معاك.",
        show_less: "اعرض أقل",
        step_1_title: "دوّر على القطعة",
        step_1_desc: "اتفرج على كتالوج قطع الغيار الموثّقة واستخدم الفلاتر الذكية.",
        step_2_title: "كلّم البائع",
        step_2_desc: "تواصل مع البائع على طول على واتساب أو بالتليفون.",
        step_3_title: "اتفق واستلم",
        step_3_desc: "شوف القطعة بنفسك واتأكد منها وخلّص الشراء بأمان.",
        trust_verified: "بائعين موثّقين وبيانات مشفّرة",
        trust_no_fees: "مفيش عمولات ولا مصاريف مخفية",
        part_name_ph: "مثال: ماكينة V8",
        bio_ph: "اكتب حاجة عن نفسك...",
        name_ph: "مثال: محمود محمد أحمد",
        chat_assistant: "مساعد مركز قطع الغيار",
        copyright_line: "\u00a9 ٢٠٢٦ مركز قطع الغيار. جميع الحقوق محفوظة.",
        photo_credits: "بعض صور القطع من ويكيميديا كومنز بترخيص CC.",
        load_error: "مش قادرين نحمل البيانات دلوقتي. اتأكد من الاتصال وحاول تاني.",
        load_retry: "حاول تاني",
        upload_limit_value: "٢ منتجات",
        home_title: "الرئيسية",
        theme_title: "تغيير الوضع",
        lang_title: "تغيير اللغة",
        admin_title: "الإدارة",
        dashboard_title: "لوحة التحكم",
        logout_title: "خروج",
        social_facebook: "فيسبوك",
        social_twitter: "تويتر",
        social_instagram: "إنستجرام",
        social_linkedin: "لينكدإن",
        shop_only_listings: "الإعلانات لحسابات المحلات بس.",
    }
};

// --- Product Data ---
const defaultProducts = [];

let products = []; // Will be fetched from MySQL Backend
let isFetching = false; // Flag to track database fetching status

// --- Backend API Base URL ---
// Smart API URL Detection:
const API_URL = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? (window.location.port === '5003' ? '/api' : 'http://localhost:5003/api')
    : '/api'; // On Vercel or production, always use relative path

console.log(`[System] API base set to: ${API_URL} (Origin: ${window.location.origin})`);

// A request that never answers must not freeze the page: give it a deadline.
function withTimeout(promise, ms, label) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error(`${label || 'request'} timed out after ${ms}ms`)), ms);
        Promise.resolve(promise).then(
            (value) => { clearTimeout(timer); resolve(value); },
            (err) => { clearTimeout(timer); reject(err); }
        );
    });
}

// fetch() with a deadline, so a stalled endpoint fails instead of hanging the page
function fetchWithTimeout(url, options = {}, ms = 10000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
}

// --- Session guard ---
// The server decides who is logged in (signed cookie). If it answers that we are not
// logged in, drop the local copy. Only pages that are private anyway (dashboard, admin,
// analytics) send the visitor to the login page; public pages stay readable, and the
// action the visitor tried shows its own login prompt.
(function () {
    const PRIVATE_PAGES = /^(dashboard|admin|analytics)\.html$/;
    const originalFetch = window.fetch.bind(window);
    window.fetch = async function (...args) {
        const response = await originalFetch(...args);
        if (response.status === 401) {
            try {
                const body = await response.clone().json();
                if (body && body.code === 'AUTH_REQUIRED') {
                    localStorage.removeItem('currentUser');
                    const page = window.location.pathname.split('/').pop() || 'index.html';
                    if (PRIVATE_PAGES.test(page)) {
                        window.location.replace('login.html');
                    }
                }
            } catch (err) { /* response was not JSON, leave it alone */ }
        }
        return response;
    };
})();



// --- Icon set ---
// One consistent line-icon set (Lucide) drawn as inline SVG, so the site does not
// depend on an icon font and every icon inherits the text colour and size.
const LINE_ICONS = {
  'fa-user-plus':'<path d=\'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\' /> <circle cx=\'9\' cy=\'7\' r=\'4\' /> <line x1=\'19\' x2=\'19\' y1=\'8\' y2=\'14\' /> <line x1=\'22\' x2=\'16\' y1=\'11\' y2=\'11\' />',
  'fa-sign-in-alt':'<path d=\'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\' /> <polyline points=\'10 17 15 12 10 7\' /> <line x1=\'15\' x2=\'3\' y1=\'12\' y2=\'12\' />',
  'fa-sign-out-alt':'<path d=\'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\' /> <polyline points=\'16 17 21 12 16 7\' /> <line x1=\'21\' x2=\'9\' y1=\'12\' y2=\'12\' />',
  'fa-moon':'<path d=\'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\' />',
  'fa-sun':'<circle cx=\'12\' cy=\'12\' r=\'4\' /> <path d=\'M12 2v2\' /> <path d=\'M12 20v2\' /> <path d=\'m4.93 4.93 1.41 1.41\' /> <path d=\'m17.66 17.66 1.41 1.41\' /> <path d=\'M2 12h2\' /> <path d=\'M20 12h2\' /> <path d=\'m6.34 17.66-1.41 1.41\' /> <path d=\'m19.07 4.93-1.41 1.41\' />',
  'fa-clipboard-list':'<rect width=\'8\' height=\'4\' x=\'8\' y=\'2\' rx=\'1\' ry=\'1\' /> <path d=\'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\' /> <path d=\'M12 11h4\' /> <path d=\'M12 16h4\' /> <path d=\'M8 11h.01\' /> <path d=\'M8 16h.01\' />',
  'fa-home':'<path d=\'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\' /> <path d=\'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\' />',
  'fa-circle-check':'<path d=\'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\' /> <path d=\'m9 12 2 2 4-4\' />',
  'fa-comment-dots':'<path d=\'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\' />',
  'fa-comments':'<path d=\'M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z\' /> <path d=\'M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1\' />',
  'fa-triangle-exclamation':'<path d=\'m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\' /> <path d=\'M12 9v4\' /> <path d=\'M12 17h.01\' />',
  'fa-tag':'<path d=\'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\' /> <circle cx=\'7.5\' cy=\'7.5\' r=\'.5\' fill=\'currentColor\' />',
  'fa-info-circle':'<circle cx=\'12\' cy=\'12\' r=\'10\' /> <path d=\'M12 16v-4\' /> <path d=\'M12 8h.01\' />',
  'fa-check-circle':'<circle cx=\'12\' cy=\'12\' r=\'10\' /> <path d=\'m9 12 2 2 4-4\' />',
  'fa-star':'<path d=\'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\' />',
  'fa-search':'<circle cx=\'11\' cy=\'11\' r=\'8\' /> <path d=\'m21 21-4.3-4.3\' />',
  'fa-magnifying-glass':'<circle cx=\'11\' cy=\'11\' r=\'8\' /> <path d=\'m21 21-4.3-4.3\' />',
  'fa-handshake':'<path d=\'m11 17 2 2a1 1 0 1 0 3-3\' /> <path d=\'m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\' /> <path d=\'m21 3 1 11h-2\' /> <path d=\'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\' /> <path d=\'M3 4h8\' />',
  'fa-chart-line':'<path d=\'M3 3v16a2 2 0 0 0 2 2h16\' /> <path d=\'m19 9-5 5-4-4-3 3\' />',
  'fa-calendar-alt':'<path d=\'M8 2v4\' /> <path d=\'M16 2v4\' /> <rect width=\'18\' height=\'18\' x=\'3\' y=\'4\' rx=\'2\' /> <path d=\'M3 10h18\' />',
  'fa-calendar':'<path d=\'M8 2v4\' /> <path d=\'M16 2v4\' /> <rect width=\'18\' height=\'18\' x=\'3\' y=\'4\' rx=\'2\' /> <path d=\'M3 10h18\' />',
  'fa-user':'<path d=\'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\' /> <circle cx=\'12\' cy=\'7\' r=\'4\' />',
  'fa-store':'<path d=\'m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\' /> <path d=\'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\' /> <path d=\'M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\' /> <path d=\'M2 7h20\' /> <path d=\'M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\' />',
  'fa-shield-halved':'<path d=\'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\' /> <path d=\'m9 12 2 2 4-4\' />',
  'fa-heart':'<path d=\'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\' />',
  'fa-flag':'<path d=\'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\' /> <line x1=\'4\' x2=\'4\' y1=\'22\' y2=\'15\' />',
  'fa-box':'<path d=\'M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\' /> <path d=\'M12 22V12\' /> <path d=\'m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\' /> <path d=\'m7.5 4.27 9 5.15\' />',
  'fa-bell':'<path d=\'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\' /> <path d=\'M10.3 21a1.94 1.94 0 0 0 3.4 0\' />',
  'fa-inbox':'<polyline points=\'22 12 16 12 14 15 10 15 8 12 2 12\' /> <path d=\'M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\' />',
  'fa-users':'<path d=\'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\' /> <circle cx=\'9\' cy=\'7\' r=\'4\' /> <path d=\'M22 21v-2a4 4 0 0 0-3-3.87\' /> <path d=\'M16 3.13a4 4 0 0 1 0 7.75\' />',
  'fa-user-circle':'<circle cx=\'12\' cy=\'12\' r=\'10\' /> <circle cx=\'12\' cy=\'10\' r=\'3\' /> <path d=\'M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662\' />',
  'fa-tools':'<path d=\'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\' />',
  'fa-signal':'<path d=\'M2 20h.01\' /> <path d=\'M7 20v-4\' /> <path d=\'M12 20v-8\' /> <path d=\'M17 20V8\' /> <path d=\'M22 4v16\' />',
  'fa-shopping-cart':'<circle cx=\'8\' cy=\'21\' r=\'1\' /> <circle cx=\'19\' cy=\'21\' r=\'1\' /> <path d=\'M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\' />',
  'fa-plus-circle':'<circle cx=\'12\' cy=\'12\' r=\'10\' /> <path d=\'M8 12h8\' /> <path d=\'M12 8v8\' />',
  'fa-plus':'<path d=\'M5 12h14\' /> <path d=\'M12 5v14\' />',
  'fa-minus':'<path d=\'M5 12h14\' />',
  'fa-oil-can':'<path d=\'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\' />',
  'fa-map-marker-alt':'<path d=\'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\' /> <circle cx=\'12\' cy=\'10\' r=\'3\' />',
  'fa-location-dot':'<path d=\'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\' /> <circle cx=\'12\' cy=\'10\' r=\'3\' />',
  'fa-lock':'<rect width=\'18\' height=\'11\' x=\'3\' y=\'11\' rx=\'2\' ry=\'2\' /> <path d=\'M7 11V7a5 5 0 0 1 10 0v4\' />',
  'fa-lightbulb':'<path d=\'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\' /> <path d=\'M9 18h6\' /> <path d=\'M10 22h4\' />',
  'fa-layer-group':'<path d=\'m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\' /> <path d=\'m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65\' /> <path d=\'m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65\' />',
  'fa-id-card':'<path d=\'M16 10h2\' /> <path d=\'M16 14h2\' /> <path d=\'M6.17 15a3 3 0 0 1 5.66 0\' /> <circle cx=\'9\' cy=\'11\' r=\'2\' /> <rect x=\'2\' y=\'5\' width=\'20\' height=\'14\' rx=\'2\' />',
  'fa-history':'<path d=\'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\' /> <path d=\'M3 3v5h5\' /> <path d=\'M12 7v5l4 2\' />',
  'fa-headset':'<path d=\'M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\' /> <path d=\'M21 16v2a4 4 0 0 1-4 4h-5\' />',
  'fa-hand-holding-dollar':'<path d=\'M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\' /> <path d=\'m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\' /> <path d=\'m2 16 6 6\' /> <circle cx=\'16\' cy=\'9\' r=\'2.9\' /> <circle cx=\'6\' cy=\'5\' r=\'3\' />',
  'fa-gears':'<path d=\'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\' /> <circle cx=\'12\' cy=\'12\' r=\'3\' />',
  'fa-eye-slash':'<path d=\'M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\' /> <path d=\'M14.084 14.158a3 3 0 0 1-4.242-4.242\' /> <path d=\'M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\' /> <path d=\'m2 2 20 20\' />',
  'fa-coins':'<circle cx=\'8\' cy=\'8\' r=\'6\' /> <path d=\'M18.09 10.37A6 6 0 1 1 10.34 18\' /> <path d=\'M7 6h1v4\' /> <path d=\'m16.71 13.88.7.71-2.82 2.82\' />',
  'fa-circle-stop':'<circle cx=\'12\' cy=\'12\' r=\'10\' /> <rect x=\'9\' y=\'9\' width=\'6\' height=\'6\' rx=\'1\' />',
  'fa-chevron-down':'<path d=\'m6 9 6 6 6-6\' />',
  'fa-check':'<path d=\'M20 6 9 17l-5-5\' />',
  'fa-car-side':'<path d=\'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\' /> <circle cx=\'7\' cy=\'17\' r=\'2\' /> <path d=\'M9 17h6\' /> <circle cx=\'17\' cy=\'17\' r=\'2\' />',
  'fa-wallet':'<path d=\'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\' /> <path d=\'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\' />',
  'fa-paper-plane':'<path d=\'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\' /> <path d=\'m21.854 2.147-10.94 10.939\' />',
  'fa-trash':'<path d=\'M3 6h18\' /> <path d=\'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\' /> <path d=\'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\' /> <line x1=\'10\' x2=\'10\' y1=\'11\' y2=\'17\' /> <line x1=\'14\' x2=\'14\' y1=\'11\' y2=\'17\' />',
  'fa-pen':'<path d=\'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\' /> <path d=\'m15 5 4 4\' />',
  'fa-times':'<path d=\'M18 6 6 18\' /> <path d=\'m6 6 12 12\' />',
  'fa-xmark':'<path d=\'M18 6 6 18\' /> <path d=\'m6 6 12 12\' />',
  'fa-shopping-bag':'<path d=\'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\' /> <path d=\'M3 6h18\' /> <path d=\'M16 10a4 4 0 0 1-8 0\' />',
  'fa-truck':'<path d=\'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\' /> <path d=\'M15 18H9\' /> <path d=\'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\' /> <circle cx=\'17\' cy=\'18\' r=\'2\' /> <circle cx=\'7\' cy=\'18\' r=\'2\' />',
  'fa-clock':'<circle cx=\'12\' cy=\'12\' r=\'10\' /> <polyline points=\'12 6 12 12 16 14\' />',
  'fa-fire':'<path d=\'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\' />',
  'fa-gauge-high':'<path d=\'m12 14 4-4\' /> <path d=\'M3.34 19a10 10 0 1 1 17.32 0\' />',
  'fa-bolt':'<path d=\'M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\' />',
  'fa-phone':'<path d=\'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\' />',
  'fa-envelope':'<rect width=\'20\' height=\'16\' x=\'2\' y=\'4\' rx=\'2\' /> <path d=\'m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\' />',
  'fa-image':'<rect width=\'18\' height=\'18\' x=\'3\' y=\'3\' rx=\'2\' ry=\'2\' /> <circle cx=\'9\' cy=\'9\' r=\'2\' /> <path d=\'m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\' />',
  'fa-camera':'<path d=\'M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\' /> <circle cx=\'12\' cy=\'13\' r=\'3\' />',
  'fa-upload':'<path d=\'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\' /> <polyline points=\'17 8 12 3 7 8\' /> <line x1=\'12\' x2=\'12\' y1=\'3\' y2=\'15\' />',
  'fa-download':'<path d=\'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\' /> <polyline points=\'7 10 12 15 17 10\' /> <line x1=\'12\' x2=\'12\' y1=\'15\' y2=\'3\' />',
  'fa-filter':'<polygon points=\'22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\' />',
  'fa-sort':'<path d=\'m21 16-4 4-4-4\' /> <path d=\'M17 20V4\' /> <path d=\'m3 8 4-4 4 4\' /> <path d=\'M7 4v16\' />',
  'fa-arrow-left':'<path d=\'m12 19-7-7 7-7\' /> <path d=\'M19 12H5\' />',
  'fa-arrow-right':'<path d=\'M5 12h14\' /> <path d=\'m12 5 7 7-7 7\' />',
  'fa-external-link-alt':'<path d=\'M15 3h6v6\' /> <path d=\'M10 14 21 3\' /> <path d=\'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\' />',
  'fa-eye':'<path d=\'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\' /> <circle cx=\'12\' cy=\'12\' r=\'3\' />',
  'fa-ban':'<circle cx=\'12\' cy=\'12\' r=\'10\' /> <path d=\'m4.9 4.9 14.2 14.2\' />',
  'fa-rotate-right':'<path d=\'M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\' /> <path d=\'M21 3v5h-5\' />',
  'fa-circle-exclamation':'<circle cx=\'12\' cy=\'12\' r=\'10\' /> <line x1=\'12\' x2=\'12\' y1=\'8\' y2=\'12\' /> <line x1=\'12\' x2=\'12.01\' y1=\'16\' y2=\'16\' />',
  'fa-magnifying-glass-dollar':'<circle cx=\'11\' cy=\'11\' r=\'8\' /> <path d=\'m21 21-4.3-4.3\' />',
  'fa-comment':'<path d=\'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\' />',
  'fa-chart-simple':'<path d=\'M3 3v16a2 2 0 0 0 2 2h16\' /> <path d=\'M18 17V9\' /> <path d=\'M13 17V5\' /> <path d=\'M8 17v-3\' />',
  'fa-file-lines':'<path d=\'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\' /> <path d=\'M14 2v4a2 2 0 0 0 2 2h4\' /> <path d=\'M10 9H8\' /> <path d=\'M16 13H8\' /> <path d=\'M16 17H8\' />',
  'fa-list':'<path d=\'M3 12h.01\' /> <path d=\'M3 18h.01\' /> <path d=\'M3 6h.01\' /> <path d=\'M8 12h13\' /> <path d=\'M8 18h13\' /> <path d=\'M8 6h13\' />',
  'fa-table':'<path d=\'M12 3v18\' /> <rect width=\'18\' height=\'18\' x=\'3\' y=\'3\' rx=\'2\' /> <path d=\'M3 9h18\' /> <path d=\'M3 15h18\' />',
  'fa-crown':'<path d=\'M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\' /> <path d=\'M5 21h14\' />',
  'fa-cart-shopping':'<circle cx=\'8\' cy=\'21\' r=\'1\' /> <circle cx=\'19\' cy=\'21\' r=\'1\' /> <path d=\'M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\' />',
  'fa-gear':'<path d=\'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\' /> <circle cx=\'12\' cy=\'12\' r=\'3\' />',
  'fa-quote-right':'<path d=\'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\' /> <path d=\'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\' />',
  'fa-star-half-stroke':'<path d=\'M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2\' />',
  'fa-heart-broken':'<path d=\'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\' /> <path d=\'m12 13-1-1 2-2-3-3 2-2\' />',
  'fa-trash-can':'<path d=\'M3 6h18\' /> <path d=\'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\' /> <path d=\'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\' /> <line x1=\'10\' x2=\'10\' y1=\'11\' y2=\'17\' /> <line x1=\'14\' x2=\'14\' y1=\'11\' y2=\'17\' />',
  'fa-spinner':'<path d=\'M12 2v4\' /> <path d=\'m16.2 7.8 2.9-2.9\' /> <path d=\'M18 12h4\' /> <path d=\'m16.2 16.2 2.9 2.9\' /> <path d=\'M12 18v4\' /> <path d=\'m4.9 19.1 2.9-2.9\' /> <path d=\'M2 12h4\' /> <path d=\'m4.9 4.9 2.9 2.9\' />',
  'fa-circle-notch':'<path d=\'M21 12a9 9 0 1 1-6.219-8.56\' />',
  'fa-grip':'<circle cx=\'12\' cy=\'5\' r=\'1\' /> <circle cx=\'19\' cy=\'5\' r=\'1\' /> <circle cx=\'5\' cy=\'5\' r=\'1\' /> <circle cx=\'12\' cy=\'12\' r=\'1\' /> <circle cx=\'19\' cy=\'12\' r=\'1\' /> <circle cx=\'5\' cy=\'12\' r=\'1\' /> <circle cx=\'12\' cy=\'19\' r=\'1\' /> <circle cx=\'19\' cy=\'19\' r=\'1\' /> <circle cx=\'5\' cy=\'19\' r=\'1\' />',
  'fa-ellipsis':'<circle cx=\'12\' cy=\'12\' r=\'1\' /> <circle cx=\'19\' cy=\'12\' r=\'1\' /> <circle cx=\'5\' cy=\'12\' r=\'1\' />',
  'fa-arrows-up-down':'<path d=\'m21 16-4 4-4-4\' /> <path d=\'M17 20V4\' /> <path d=\'m3 8 4-4 4 4\' /> <path d=\'M7 4v16\' />',
  'fa-battery-full':'<rect width=\'16\' height=\'10\' x=\'2\' y=\'7\' rx=\'2\' ry=\'2\' /> <line x1=\'22\' x2=\'22\' y1=\'11\' y2=\'13\' /> <line x1=\'6\' x2=\'6\' y1=\'11\' y2=\'13\' /> <line x1=\'10\' x2=\'10\' y1=\'11\' y2=\'13\' /> <line x1=\'14\' x2=\'14\' y1=\'11\' y2=\'13\' />',
  'fa-bolt-lightning':'<path d=\'M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\' />',
  'fa-brain':'<path d=\'M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z\' /> <path d=\'M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z\' /> <path d=\'M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4\' /> <path d=\'M17.599 6.5a3 3 0 0 0 .399-1.375\' /> <path d=\'M6.003 5.125A3 3 0 0 0 6.401 6.5\' /> <path d=\'M3.477 10.896a4 4 0 0 1 .585-.396\' /> <path d=\'M19.938 10.5a4 4 0 0 1 .585.396\' /> <path d=\'M6 18a4 4 0 0 1-1.967-.516\' /> <path d=\'M19.967 17.484A4 4 0 0 1 18 18\' />',
  'fa-robot':'<path d=\'M12 8V4H8\' /> <rect width=\'16\' height=\'12\' x=\'4\' y=\'8\' rx=\'2\' /> <path d=\'M2 14h2\' /> <path d=\'M20 14h2\' /> <path d=\'M15 13v2\' /> <path d=\'M9 13v2\' />',
  'fa-face-smile':'<circle cx=\'12\' cy=\'12\' r=\'10\' /> <path d=\'M8 14s1.5 2 4 2 4-2 4-2\' /> <line x1=\'9\' x2=\'9.01\' y1=\'9\' y2=\'9\' /> <line x1=\'15\' x2=\'15.01\' y1=\'9\' y2=\'9\' />',
  'fa-thumbs-up':'<path d=\'M7 10v12\' /> <path d=\'M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z\' />',
  'fa-language':'<path d=\'m5 8 6 6\' /> <path d=\'m4 14 6-6 2-3\' /> <path d=\'M2 5h12\' /> <path d=\'M7 2h1\' /> <path d=\'m22 22-5-10-5 10\' /> <path d=\'M14 18h6\' />',
  'fa-wand-magic-sparkles':'<path d=\'M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\' /> <path d=\'M20 3v4\' /> <path d=\'M22 5h-4\' /> <path d=\'M4 17v2\' /> <path d=\'M5 18H3\' />'
};

function upgradeIcons(root) {
    const scope = root || document;
    if (!scope.querySelectorAll) return;
    scope.querySelectorAll('i[class*="fa-"]').forEach((el) => {
        const classes = String(el.className || '').split(/\s+/);
        const key = classes.find((c) => LINE_ICONS[c]);
        if (!key) return;
        const keep = classes.filter((c) => c && !/^fa[srbl]?$/.test(c) && !/^fa-/.test(c));
        el.className = keep.concat(['icon']).join(' ');
        el.setAttribute('aria-hidden', 'true');
        el.innerHTML = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' + LINE_ICONS[key] + '</svg>';
    });
}
window.upgradeIcons = upgradeIcons;

// --- File inputs ---
// Every upload control becomes the same designed dropzone: an icon, the field name,
// a hint, and the chosen file name. The real input stays in place, just invisible.
function styleFileInputs(root) {
    const scope = root || document;
    if (!scope.querySelectorAll) return;
    scope.querySelectorAll('input[type="file"]:not([data-drop-ready])').forEach((input) => {
        input.setAttribute('data-drop-ready', '1');
        // Hidden pickers (the avatar button) keep their own trigger; they get no dropzone
        if (input.hidden || input.hasAttribute('hidden') || input.closest('.profile-img-container')) return;
        const isEn = (localStorage.getItem('lang') || 'ar') === 'en';
        const label = input.id ? document.querySelector('label[for="' + input.id + '"]') : null;
        const title = (label && label.textContent.trim()) || (isEn ? 'Choose a photo' : 'اختار صورة');
        if (label) label.classList.add('file-drop-source-label');
        const wrap = document.createElement('label');
        wrap.className = 'file-drop';
        wrap.setAttribute('for', input.id || '');
        input.parentNode.insertBefore(wrap, input);
        wrap.appendChild(input);
        const body = document.createElement('span');
        body.className = 'file-drop-body';
        body.innerHTML =
            '<span class="file-drop-icon"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
            '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>' +
            '</svg></span>' +
            '<span class="file-drop-title"></span>' +
            '<span class="file-drop-hint"></span>';
        body.querySelector('.file-drop-title').textContent = title;
        body.querySelector('.file-drop-hint').textContent = isEn
            ? 'Click to choose a photo, or drop it here · JPG or PNG, under 300 KB'
            : 'اضغط لاختيار صورة أو اسحبها هنا · JPG أو PNG، أقل من 300 كيلوبايت';
        wrap.appendChild(body);
        const name = document.createElement('span');
        name.className = 'file-drop-name';
        wrap.appendChild(name);
        input.addEventListener('change', () => {
            const file = input.files && input.files[0];
            name.textContent = file ? file.name : '';
            wrap.classList.toggle('has-file', !!file);
        });
    });
}
window.styleFileInputs = styleFileInputs;

function watchIcons() {
    upgradeIcons(document);
    styleFileInputs(document);
    const start = () => {
        if (!document.body || typeof MutationObserver === 'undefined') return;
        let queued = false;
        const obs = new MutationObserver(() => {
            if (queued) return;
            queued = true;
            setTimeout(() => { queued = false; upgradeIcons(document); styleFileInputs(document); }, 120);
        });
        obs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start);
}
watchIcons();

// --- State ---
let currentLang = localStorage.getItem('lang') || 'ar'; // Default to Arabic for Egyptian users

// Arabic mode writes numbers with Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩), English mode with Latin ones
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
function localizeDigits(value) {
    const text = String(value);
    if (currentLang !== 'ar') return text;
    return text.replace(/[0-9]/g, (d) => ARABIC_DIGITS[Number(d)]);
}

// Prices are shown in Egyptian pounds (EGP) everywhere on the site
function formatPrice(value) {
    const amount = Number(value) || 0;
    const whole = Math.abs(amount * 100 % 100) < 0.005 || Math.abs(amount * 100 % 100) > 99.995;
    const text = amount.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 });
    return currentLang === 'en' ? `EGP ${text}` : `${localizeDigits(text)} ج.م`;
}
let currentTheme = localStorage.getItem('theme') || 'light';
// A stored value can be missing, or the literal string "undefined" from an older build.
// Parsing it must never throw: that used to kill the whole script, and every page that
// touches currentUser (requests, messages) then failed with "currentUser is not defined".
function readStoredJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw || raw === 'undefined' || raw === 'null') return fallback;
        const parsed = JSON.parse(raw);
        return parsed === undefined ? fallback : parsed;
    } catch (e) {
        return fallback;
    }
}
let currentUser = readStoredJSON('currentUser', null);
let favorites = currentUser ? (readStoredJSON(`favorites_${currentUser.id}`, []) || []) : [];
let displayCount = 9;
let showAllMode = false; // Add this state
let timerInterval; // Timer for OTP expiry

// Set initial document attributes
document.documentElement.lang = currentLang;
document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

// --- DOM Elements ---
const el = {
    langToggle: document.getElementById('langToggle'),
    themeToggle: document.getElementById('themeToggle'),
    langText: document.getElementById('langText'),
    themeIcon: document.getElementById('themeIcon'),
    productsGrid: document.getElementById('productsGrid'),
    searchInput: document.getElementById('searchInput'),
    mobileSearchInput: document.getElementById('mobileSearchInput'),
    searchSuggestions: document.getElementById('searchSuggestions'),
    mobileSearchSuggestions: document.getElementById('mobileSearchSuggestions'),
    favoritesCount: document.getElementById('favoritesCount'),
    favoritesModal: document.getElementById('favoritesModal'),
    favoritesList: document.getElementById('favoritesList'),
    articleModal: document.getElementById('articleModal'),
    articleContent: document.getElementById('articleContent'),
    openFavorites: document.getElementById('openFavoritesModal'),
    closeFavorites: document.getElementById('closeFavorites'),
    closeArticle: document.getElementById('closeArticle'),
    uploadModal: document.getElementById('uploadModal'),
    imagePreview: document.getElementById('imagePreview'),
    openUpload: document.querySelectorAll('#openUploadBtn'), // Using querySelectorAll for all buttons
    closeUpload: document.getElementById('closeUpload'),
    uploadForm: document.getElementById('uploadForm'),
    remainingUploads: document.getElementById('remainingUploads'),
    showAllBtn: document.getElementById('showAllBtn'),
    userListings: document.getElementById('userListings'),
    authButtons: document.querySelectorAll('.auth-buttons'),
    welcomeUser: document.getElementById('welcomeUser'),
    userAvatar: document.getElementById('userAvatar'),
    userSoldListings: document.getElementById('userSoldListings'),
    profileImgInput: document.getElementById('profileImgInput'),
    profileForm: document.getElementById('profileForm'),
    showProfileBtn: document.getElementById('showProfileBtn'),
    showListingsBtn: document.getElementById('showListingsBtn'),
    showRequestsBtn: document.getElementById('showRequestsBtn'),
    profileSection: document.getElementById('profileSection'),
    listingsSection: document.getElementById('listingsSection'),
    requestsSection: document.getElementById('requestsSection'),
    userRequestsList: document.getElementById('userRequestsList'),
    userEmailSub: document.getElementById('userEmailSub'),
    editModal: document.getElementById('editModal'),
    editForm: document.getElementById('editForm'),
    closeEdit: document.getElementById('closeEdit'),
    editImagePreview: document.getElementById('editImagePreview')
};

// --- Utilities ---
function sanitizeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function(m) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[m];
    });
}

// --- Toast Notifications ---
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    };

    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('active'), 10);

    // Remove toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// --- Guest prompt ---
// A signed-out visitor who tries something that needs an account gets one clear Arabic
// prompt with login/register buttons, instead of a silent redirect or a dead end.
// Signed-out visitors browse freely. When they tap something that needs an account
// they go straight to the sign-up page; the server keeps rejecting them with a 401 too.
function showLoginPrompt() {
    window.location.href = 'register.html';
}
window.showLoginPrompt = showLoginPrompt;


// --- Initialization ---
// --- Limit Logic ---
async function syncUserLimit() {
    if (!currentUser) {
        const badges = document.querySelectorAll('.upload-limit-badge, .upload-limit-info');
        badges.forEach(b => b.style.display = 'none');
        return;
    }

    // Show current local state immediately
    updateLimitUI();

    try {
        const response = await fetch(`${API_URL}/users/me/${currentUser.id}`);
        
        if (response.status === 429) {
            console.warn('Too many requests while syncing user limit');
            return;
        }

        const userData = await response.json();
        
        if (response.ok) {
            currentUser = { ...currentUser, ...userData };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateLimitUI();
        }
    } catch (err) {
        console.error('Failed to sync user limit:', err);
    }
}

function updateLimitUI() {
    if (!currentUser) return;
    
    // Get Today's Date in YYYY-MM-DD format (local to the device)
    const today = new Date().toLocaleDateString('en-CA');
    
    // Extract date part from last_upload_date safely
    let lastDate = '';
    if (currentUser.last_upload_date) {
        lastDate = new Date(currentUser.last_upload_date).toLocaleDateString('en-CA');
    }
    
    console.log(`[Limit Sync UI] Today: ${today}, Last Upload: ${lastDate}, Count: ${currentUser.upload_count_today}`);

    let remaining = 2;
    if (lastDate === today) {
        remaining = Math.max(0, 2 - (currentUser.upload_count_today || 0));
    } else {
        console.log('[Limit Sync UI] Reset detected in UI (Date Mismatch).');
    }

    // Update all limit counts in UI
    const countElements = document.querySelectorAll('.limit-count');
    countElements.forEach(el => {
        el.textContent = localizeDigits(remaining);
        el.style.transform = 'scale(1.2)';
        setTimeout(() => el.style.transform = 'scale(1)', 200);
    });

    // Disable/Enable Upload Buttons based on limit
    const uploadButtons = [
        document.getElementById('openUploadBtnHome'),
        document.getElementById('openUploadBtn'),
        document.querySelector('#uploadForm button[type="submit"]')
    ];

    uploadButtons.forEach(btn => {
        if (btn) {
            if (remaining <= 0) {
                btn.disabled = true;
                btn.classList.add('btn-disabled');
                if (btn.tagName === 'BUTTON') {
                    btn.title = translations[currentLang].daily_limit_reached;
                }
            } else {
                btn.disabled = false;
                btn.classList.remove('btn-disabled');
                btn.title = '';
            }
        }
    });

    // The upload counters belong to shops only. An individual never uploads, so never show them.
    const canUpload = !!(currentUser && currentUser.account_type === 'shop');
    const homeBadge = document.getElementById('homeUploadLimit');
    const dashBadge = document.getElementById('dashboardUploadLimit');
    const modalInfo = document.getElementById('uploadLimitInfo');

    if (homeBadge) homeBadge.style.display = canUpload ? 'flex' : 'none';
    if (dashBadge) dashBadge.style.display = canUpload ? 'flex' : 'none';
    if (modalInfo) modalInfo.style.display = canUpload ? 'flex' : 'none';

    // The upload entry points follow the same rule
    document.querySelectorAll('#openUploadBtn, #openUploadBtnHome, .open-upload-btn, .upload-btn-group').forEach((node) => {
        if (currentUser) node.style.display = canUpload ? '' : 'none';
    });
}

// Global Storage Listener: Sync limits and auth state across multiple tabs
window.addEventListener('storage', (e) => {
    if (e.key === 'currentUser') {
        currentUser = e.newValue ? JSON.parse(e.newValue) : null;
        updateAuthUI();
        if (currentUser) {
            updateLimitUI();
        }
    }
});

// Update updateAuthUI to include limit sync
const originalUpdateAuthUI = updateAuthUI;
updateAuthUI = function() {
    originalUpdateAuthUI();
    applyRoleUi();
    if (currentUser) {
        syncUserLimit();
    } else {
        const homeBadge = document.getElementById('homeUploadLimit');
        const dashBadge = document.getElementById('dashboardUploadLimit');
        const modalInfo = document.getElementById('uploadLimitInfo');
        if (homeBadge) homeBadge.style.display = 'none';
        if (dashBadge) dashBadge.style.display = 'none';
        if (modalInfo) modalInfo.style.display = 'none';
    }
};

window.setCategory = (cat) => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = cat;
        renderProducts(cat);
        document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
    }
};

// --- Product Detail Logic ---
function openProductDetail(id) {
    const p = products.find(prod => Number(prod.id) === Number(id));
    if (!p) return;

    const name = currentLang === 'en' ? p.name_en : p.name_ar;
    const modal = document.getElementById('productDetailModal');
    if (!modal) return;

    document.getElementById('detailImg').src = p.image || 'https://via.placeholder.com/400x300?text=No+Image';
    document.getElementById('detailName').textContent = name;
    document.getElementById('detailPrice').textContent = formatPrice(p.price);
    document.getElementById('detailCategory').textContent = translations[currentLang][`cat_${p.category}`] || p.category;
    document.getElementById('detailCondition').textContent = translations[currentLang][`cond_${p.condition.toLowerCase()}`] || p.condition;
    document.getElementById('detailSeller').textContent = p.seller_name || 'Guest';
    document.getElementById('detailDate').textContent = p.date ? new Date(p.date).toLocaleDateString(currentLang === 'en' ? 'en-US' : 'ar-EG') : '';

    const actionsBox = document.getElementById('detailActions');
    const isSold = p.status === 'sold';
    
    actionsBox.innerHTML = `
        <button class="btn btn-primary btn-buy btn-block ${isSold ? 'btn-disabled' : ''}" 
            onclick="${isSold ? '' : `handleProductBuy(${p.id})`}" 
            ${isSold ? 'disabled' : ''}>
            <i class="fas fa-comments"></i> ${isSold ? (currentLang === 'en' ? 'SOLD OUT' : 'تم البيع') : translations[currentLang].btn_buy}
        </button>
        <button class="btn btn-outline btn-block" style="margin-top:8px;" onclick="reportTarget('listing', ${p.id})">
            <i class="fas fa-flag"></i> ${currentLang === 'en' ? 'Report this listing' : 'بلّغ عن الإعلان'}
        </button>
    `;

    modal.style.display = 'block';
}

function setupDetailListeners() {
    const closeBtn = document.getElementById('closeProductDetail');
    if (closeBtn) {
        closeBtn.onclick = () => document.getElementById('productDetailModal').style.display = 'none';
    }
    const modal = document.getElementById('productDetailModal');
    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = 'none';
        const ratingModal = document.getElementById('ratingModal');
        if (event.target == ratingModal) ratingModal.style.display = 'none';
    };
}

// Signed-in members can flag a listing or a person; the report lands in the owner's panel.
// Signed-out visitors cannot report at all - the server rejects them too (401).
async function reportTarget(targetType, targetId) {
    if (!currentUser) {
        showLoginPrompt();
        return;
    }
    const ask = currentLang === 'en'
        ? 'Why are you reporting this? A short reason:'
        : 'سبب البلاغ؟ اكتب سبب قصير:';
    const reason = window.prompt(ask, '');
    if (!reason || !reason.trim()) return;
    try {
        const res = await fetch(`${API_URL}/reports`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ target_type: targetType, target_id: Number(targetId), reason: reason.trim() })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
            window.alert(data.message_ar || data.error || (currentLang === 'en' ? 'Could not send the report' : 'البلاغ مابعتش'));
            return;
        }
        window.alert(currentLang === 'en' ? 'Thanks, the report reached the owner.' : 'شكرًا، البلاغ وصل للمالك.');
    } catch (e) {
        window.alert(currentLang === 'en' ? 'Could not send the report' : 'البلاغ مابعتش');
    }
}
window.reportTarget = reportTarget;

window.openProductDetail = openProductDetail;

// Role rules: individuals post part requests, shops post listings.
function roleNoteFor(kind) {
    if (String(kind).indexOf('individual') === 0) {
        return currentLang === 'en'
            ? 'Your account is an individual, so listing parts on the home page is for shop accounts. You can post a part request instead, and anyone who has the part can contact you.'
            : '\u062d\u0633\u0627\u0628\u0643 \u0645\u0633\u062c\u0644 \u0643\u0641\u0631\u062f\u060c \u0641\u0631\u0641\u0639 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u0641\u064a \u0627\u0644\u0647\u0648\u0645 \u0645\u062a\u0627\u062d \u0644\u062d\u0633\u0627\u0628\u0627\u062a \u0627\u0644\u0645\u062d\u0644\u0627\u062a \u0628\u0633. \u062a\u0642\u062f\u0631 \u062a\u0646\u0634\u0631 \u0637\u0644\u0628 \u0642\u0637\u0639\u0629 \u0648\u0623\u064a \u062d\u062f \u0639\u0646\u062f\u0647 \u0627\u0644\u0642\u0637\u0639\u0629 \u0647\u064a\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0627\u0643.';
    }
    return currentLang === 'en'
        ? 'Your account is a shop, so posting part requests is for individual accounts. Add your listings and contact the people who posted requests instead.'
        : '\u062d\u0633\u0627\u0628\u0643 \u0645\u0633\u062c\u0644 \u0643\u0645\u062d\u0644\u060c \u0641\u0646\u0634\u0631 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0645\u062a\u0627\u062d \u0644\u062d\u0633\u0627\u0628\u0627\u062a \u0627\u0644\u0623\u0641\u0631\u0627\u062f \u0628\u0633. \u0646\u0632\u0644 \u0645\u0646\u062a\u062c\u0627\u062a\u0643 \u0648\u062a\u0648\u0627\u0635\u0644 \u0645\u0639 \u0623\u0635\u062d\u0627\u0628 \u0627\u0644\u0637\u0644\u0628\u0627\u062a.';
}

function roleNoteAnchor(kind) {
    if (kind === 'individual_no_listings_home') return document.getElementById('openUploadBtnHome');
    if (kind === 'individual_no_listings') return document.getElementById('openUploadBtn');
    return document.getElementById('openRequestModal');
}

// The verification section asks a shop for a shop sign and an individual for an ID card
function applyVerificationCopy() {
    const intro = document.getElementById('verifIntro');
    if (!intro) return;
    const isShop = !!(currentUser && currentUser.account_type === 'shop');
    const nameLabel = document.getElementById('verifNameLabel');
    const phoneLabel = document.getElementById('verifPhoneLabel');
    const signLabel = document.getElementById('verifSignLabel');
    const nameInput = document.getElementById('verifShopName');
    if (isShop) {
        intro.textContent = 'توثيق المحل بيحتاج بيانات المالك عشان المراجع يتأكد بنفسه: صورة لافتة المحل، وصورة بطاقة الرقم القومي للمالك (وش وظهر)، ورقم البطاقة، والاسم زي ما هو مكتوب فيها، ورقم تليفون المحل. صورة اللافتة مع البطاقة بتساعد المراجع، بس لوحدها مش دليل إن المحل ملكك. المالك بيراجع الطلب بإيده، ولو وافق بيفعّل علامة التوثيق على بروفايلك.';
        if (nameLabel) nameLabel.textContent = 'اسم المحل';
        if (phoneLabel) phoneLabel.textContent = 'رقم تليفون المحل (أرضي أو موبايل المحل)';
        if (signLabel) signLabel.textContent = 'صورة لافتة المحل';
        if (nameInput) nameInput.placeholder = 'مثال: مركز النجار لقطع الغيار';
        const backGroupShop = document.getElementById('verifBackGroup');
        if (backGroupShop) backGroupShop.style.display = '';
        const backLabelShop = document.getElementById('verifBackLabel');
        if (backLabelShop) backLabelShop.textContent = 'صورة ظهر بطاقة الرقم القومي للمالك';
        ['verifIdNumberGroup', 'verifIdNameGroup', 'verifIdFrontGroup'].forEach(function (id) {
            const el = document.getElementById(id);
            if (el) el.style.display = '';
        });
        const idNumberInput = document.getElementById('verifIdNumber');
        if (idNumberInput) idNumberInput.required = true;
        const idNameInput = document.getElementById('verifIdName');
        if (idNameInput) idNameInput.required = true;
        const idFrontInputEl = document.getElementById('verifIdFrontInput');
        if (idFrontInputEl) idFrontInputEl.required = true;
        const locShop = document.getElementById('verifLocationLabel');
        if (locShop) locShop.textContent = 'مكان المحل';
        const linkShop = document.getElementById('verifLinkText');
        if (linkShop) linkShop.textContent = 'طلب توثيق البائع';
    } else {
        intro.textContent = 'لو حسابك فردي، ابعت صورة بطاقة الرقم القومي (وش البطاقة اللي فيه صورتك) ورقم تليفونك، والمالك هيراجع الطلب ويفعّل علامة التوثيق على بروفايلك.';
        if (nameLabel) nameLabel.textContent = 'الاسم بالكامل (زي ما هو مكتوب في البطاقة)';
        if (phoneLabel) phoneLabel.textContent = 'رقم تليفونك';
        if (signLabel) signLabel.textContent = 'صورة بطاقة الرقم القومي (وش)';
        if (nameInput) nameInput.placeholder = 'مثال: محمود محمد أحمد';
        const backGroup = document.getElementById('verifBackGroup');
        if (backGroup) backGroup.style.display = '';
        const backLabelInd = document.getElementById('verifBackLabel');
        if (backLabelInd) backLabelInd.textContent = 'صورة بطاقة الرقم القومي (ظهر)';
        ['verifIdNumberGroup', 'verifIdNameGroup', 'verifIdFrontGroup'].forEach(function (id) {
            const el = document.getElementById(id);
            if (el) el.style.display = 'none';
        });
        const idNumberInput = document.getElementById('verifIdNumber');
        if (idNumberInput) idNumberInput.required = false;
        const idNameInput = document.getElementById('verifIdName');
        if (idNameInput) idNameInput.required = false;
        const idFrontInputEl = document.getElementById('verifIdFrontInput');
        if (idFrontInputEl) idFrontInputEl.required = false;
        const locLabel = document.getElementById('verifLocationLabel');
        if (locLabel) locLabel.textContent = 'المكان (المحافظة والمدينة)';
        const linkText = document.getElementById('verifLinkText');
        if (linkText) linkText.textContent = 'توثيق الحساب';
    }
}
window.applyVerificationCopy = applyVerificationCopy;

function applyRoleUi() {
    const path = window.location.pathname;
    const file = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    const signedIn = !!(currentUser && currentUser.id);
    const isShop = !!(currentUser && currentUser.account_type === 'shop');

    // Every note belongs to exactly one page, so clear them all first. This is what
    // keeps a note from ever landing in another page's markup.
    ['individual_no_listings_home', 'individual_no_listings', 'shop_no_requests'].forEach((kind) => {
        const old = document.getElementById('roleNote-' + kind);
        if (old) old.remove();
    });

    const placeNote = (kind) => {
        const anchor = roleNoteAnchor(kind);
        if (!anchor || !anchor.parentNode) return;
        const note = document.createElement('div');
        note.id = 'roleNote-' + kind;
        note.setAttribute('dir', currentLang === 'en' ? 'ltr' : 'rtl');
        note.style.cssText = 'margin:10px 0;padding:10px 14px;border-radius:12px;font-size:13px;line-height:1.7;'
            + 'background:var(--card-bg);color:var(--secondary-color);border:1px solid var(--border-color);';
        note.textContent = roleNoteFor(kind);
        anchor.parentNode.insertBefore(note, anchor.nextSibling);
    };

    const setVisible = (id, visible) => {
        const el = document.getElementById(id);
        if (el) el.style.display = visible ? '' : 'none';
    };

    if (file === 'dashboard.html') applyVerificationCopy();

    // Home page: listings are for shops. An individual gets the mirror note, a shop sees nothing.
    if (file === 'index.html') {
        setVisible('openUploadBtnHome', !signedIn || isShop);
        if (signedIn && !isShop) {
            setVisible('homeUploadLimit', false);
            // The upload group is hidden for an individual, so put the note where it is seen:
            // at the top of the main content, not inside the hidden group.
            const mainEl = document.querySelector('main.container') || document.querySelector('main');
            const oldNote = document.getElementById('roleNote-individual_no_listings_home');
            if (oldNote) oldNote.remove();
            if (mainEl) {
                const note = document.createElement('div');
                note.id = 'roleNote-individual_no_listings_home';
                note.setAttribute('dir', currentLang === 'en' ? 'ltr' : 'rtl');
                note.style.cssText = 'margin:18px 0 0;padding:12px 16px;border-radius:12px;font-size:14px;line-height:1.7;'
                    + 'background:var(--card-bg);color:var(--secondary-color);border:1px solid var(--border-color);';
                note.textContent = roleNoteFor('individual_no_listings_home');
                mainEl.insertBefore(note, mainEl.firstChild);
            }
        }
    }

    // Dashboard: the sidebar upload entry follows the same rule.
    if (file === 'dashboard.html') {
        // Shop photos and the shop-sign verification are for shops only
        setVisible('shopPhotosEditor', !signedIn || isShop);
        setVisible('openUploadBtn', !signedIn || isShop);
        if (signedIn && !isShop) {
            setVisible('dashboardUploadLimit', false);
            placeNote('individual_no_listings');
        }
    }

    // Requests page: posting is for individuals. A shop gets the mirror note, an individual sees nothing.
    if (file === 'requests.html') {
        setVisible('openRequestModal', !signedIn || !isShop);
        if (signedIn && isShop) {
            setVisible('requestLimitBox', false);
            placeNote('shop_no_requests');
        }
    }
}
window.applyRoleUi = applyRoleUi;
// Run it on its own too: some pages never reach the auth-UI path during init
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyRoleUi);
} else {
    applyRoleUi();
}

// --- Notifications (the bell) -------------------------------------------------
// Every page shows the same bell: it is injected here so the markup lives in one place.
let notifPollTimer = null;
let notifPanelOpen = false;

function notifIcon(type) {
    if (type === 'message') return 'fa-inbox';
    if (type === 'listing') return 'fa-box-open';
    if (type.indexOf('deal_') === 0) return 'fa-handshake';
    if (type.indexOf('verify_') === 0) return 'fa-circle-check';
    return 'fa-bell';
}

function notifLink(n) {
    if (n.type === 'listing' && n.ref_id) return 'product.html?id=' + n.ref_id;
    if (n.type === 'message' || n.type.indexOf('deal_') === 0) return 'messages.html';
    if (n.type.indexOf('verify_') === 0) return 'dashboard.html';
    return 'index.html';
}

function notifText(n) {
    const actor = n.actor_name || (currentLang === 'en' ? 'Someone' : 'مستخدم');
    const item = n.text || '';
    const ar = currentLang !== 'en';
    const map = {
        message: ar ? 'رسالة جديدة من ' + actor : 'New message from ' + actor,
        listing: ar ? 'إعلان جديد: ' + item : 'New listing: ' + item,
        deal_new: ar ? 'عرض جديد على ' + item : 'New offer on ' + item,
        deal_confirmed: ar ? 'تم تأكيد الاتفاق على ' + item : 'Deal confirmed: ' + item,
        deal_declined: ar ? 'تم رفض العرض على ' + item : 'Offer declined: ' + item,
        deal_cancelled: ar ? 'تم إلغاء العرض على ' + item : 'Offer cancelled: ' + item,
        verify_new: ar ? 'طلب توثيق جديد: ' + item : 'New verification request',
        verify_approved: ar ? 'تم توثيق حسابك بنجاح' : 'Your account was verified',
        verify_rejected: ar ? 'تم رفض طلب التوثيق' : 'Your verification was rejected'
    };
    return map[n.type] || item;
}

function notifWhen(value) {
    if (!value) return '';
    const when = new Date(value);
    if (isNaN(when.getTime())) return '';
    const mins = Math.floor((Date.now() - when.getTime()) / 60000);
    const ar = currentLang !== 'en';
    if (mins < 1) return ar ? 'الآن' : 'now';
    if (mins < 60) return ar ? 'منذ ' + localizeDigits(mins) + ' دقيقة' : mins + 'm ago';
    if (mins < 1440) return ar ? 'منذ ' + localizeDigits(Math.floor(mins / 60)) + ' ساعة' : Math.floor(mins / 60) + 'h ago';
    return when.toLocaleDateString(ar ? 'ar-EG' : 'en-US');
}

function buildNotifBell() {
    const tools = document.querySelector('.header-tools');
    if (!tools || document.getElementById('notifBell')) return;
    const wrap = document.createElement('div');
    wrap.className = 'notif-wrap';
    wrap.innerHTML =
        '<button type="button" class="badge-container btn-icon" id="notifBell" title="الإشعارات" aria-label="الإشعارات" aria-expanded="false">' +
        '<span id="notifBadge" class="badge notif-badge" style="display:none">0</span>' +
        '<i class="fas fa-bell"></i>' +
        '</button>' +
        '<div class="notif-panel" id="notifPanel" hidden>' +
        '<div class="notif-head"><strong data-i18n="notif_title">الإشعارات</strong>' +
        '<button type="button" class="notif-mark-all" id="notifMarkAll" data-i18n="notif_mark_all">تعليم الكل كمقروء</button></div>' +
        '<div class="notif-list" id="notifList"></div>' +
        '</div>';
    const fav = document.getElementById('openFavoritesModal');
    if (fav && fav.parentElement === tools) tools.insertBefore(wrap, fav); else tools.appendChild(wrap);

    const bell = document.getElementById('notifBell');
    const panel = document.getElementById('notifPanel');
    bell.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPanelOpen = !notifPanelOpen;
        panel.hidden = !notifPanelOpen;
        bell.setAttribute('aria-expanded', notifPanelOpen ? 'true' : 'false');
        if (notifPanelOpen) fetchNotifications();
    });
    document.addEventListener('click', (e) => {
        if (!notifPanelOpen) return;
        if (wrap.contains(e.target)) return;
        notifPanelOpen = false;
        panel.hidden = true;
        bell.setAttribute('aria-expanded', 'false');
    });
    document.getElementById('notifMarkAll').addEventListener('click', async (e) => {
        e.stopPropagation();
        try {
            await fetch(`${API_URL}/notifications/read`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: '{}' });
        } catch (err) { /* ignore */ }
        fetchNotifications();
    });
}

function renderNotifications(data) {
    const badge = document.getElementById('notifBadge');
    const list = document.getElementById('notifList');
    if (!badge || !list) return;
    const unread = Number(data && data.unread) || 0;
    badge.textContent = unread > 99 ? '99+' : localizeDigits(unread);
    badge.style.display = unread > 0 ? 'inline-block' : 'none';
    const items = (data && data.items) || [];
    if (!items.length) {
        list.innerHTML = '<p class="notif-empty" data-i18n="notif_empty">' + (currentLang === 'en' ? 'Nothing yet' : 'لا يوجد إشعارات') + '</p>';
        return;
    }
    list.innerHTML = items.map(n => {
        const unreadRow = !n.read_at;
        return '<a class="notif-item' + (unreadRow ? ' unread' : '') + '" href="' + notifLink(n) + '" data-id="' + n.id + '">' +
            '<span class="notif-icon"><i class="fas ' + notifIcon(n.type) + '"></i></span>' +
            '<span class="notif-body"><span class="notif-text">' + notifText(n) + '</span>' +
            '<span class="notif-time">' + notifWhen(n.created_at) + '</span></span>' +
            (unreadRow ? '<span class="notif-dot"></span>' : '') +
            '</a>';
    }).join('');
    list.querySelectorAll('.notif-item').forEach(a => {
        a.addEventListener('click', () => {
            const id = a.dataset.id;
            try {
                fetch(`${API_URL}/notifications/read`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ id: Number(id) }) });
            } catch (err) { /* ignore */ }
        });
    });
}

async function fetchNotifications() {
    if (!currentUser || !currentUser.id) return;
    try {
        const res = await fetchWithTimeout(`${API_URL}/notifications`, { credentials: 'same-origin' }, 10000);
        if (!res.ok) return;
        renderNotifications(await res.json());
    } catch (err) { /* a slow poll must never break the page */ }
}

function initNotifications() {
    if (!currentUser || !currentUser.id) return;
    buildNotifBell();
    fetchNotifications();
    if (!notifPollTimer) {
        notifPollTimer = setInterval(() => {
            if (document.hidden) return;
            fetchNotifications();
        }, 25000);
    }
}
window.fetchNotifications = fetchNotifications;

async function init() {
    // The dashboard is for signed-in users only: send visitors to the login page
    if (window.location.pathname.includes('dashboard.html') && !currentUser) {
        window.location.replace('login.html');
        return;
    }

    // Initialize Hero Carousel
    const heroCarouselEl = document.getElementById('heroCarousel');
    if (heroCarouselEl && typeof bootstrap !== 'undefined') {
        new bootstrap.Carousel(heroCarouselEl, {
            interval: 2500,
            ride: 'carousel',
            pause: 'hover'
        });
    }

    // Paint the header from the saved user first, so a slow check never shows a guest navbar
    if (currentUser && currentUser.id) updateAuthUI();

    // Set the page up before any network call. A slow or stuck endpoint used to leave the
    // language switch, the theme toggle and the dashboard tabs without their click handlers.
    updateTradingIndicator();
    fixDashboardDOM(); // Inject missing Favorites Modal to Dashboard
    fixGlobalDOM();    // Inject Loading Spinner and Mobile Auth container
    updateTheme();
    updateLanguage();
    updateAuthUI();
    initNotifications();
    setupEventListeners();
    setupDetailListeners();
    initUploadLogic();
    initChatbot();      // Initialize the chatbot
    initScrollReveal(); // Initialize scroll reveal animations

    // A saved user in this browser is not a login, but only a clear "no session" answer from
    // the server may sign someone out. A slow or failed check leaves the current UI alone.
    if (currentUser && currentUser.id) {
        const askSession = async () => {
            const res = await fetchWithTimeout(`${API_URL}/session`, { credentials: 'same-origin' }, 8000);
            if (res.status === 401) return { signedOut: true };
            if (!res.ok) throw new Error('session check failed with status ' + res.status);
            const data = await res.json();
            return { signedOut: !(data && data.user) };
        };
        try {
            let answer;
            try {
                answer = await askSession();
            } catch (firstErr) {
                await new Promise((resolve) => setTimeout(resolve, 1200));
                answer = await askSession(); // one retry before deciding anything
            }
            if (answer.signedOut) {
                console.log('[Session] The server says there is no session, signing out locally');
                localStorage.removeItem('currentUser');
                currentUser = null;
                updateAuthUI();
            }
        } catch (err) {
            console.warn('[Session] Could not verify the session, keeping the saved user:', err);
        }
    }

    // Keep "last seen" fresh while the page is open, so the site can show who is online
    if (currentUser && currentUser.id) {
        fetch(`${API_URL}/presence`, { method: 'POST' }).catch(() => {});
        if (!window.__unreadTimer) {
            window.__unreadTimer = setInterval(refreshUnreadBadge, 60000);
        }
        if (!window.__presenceTimer) {
            window.__presenceTimer = setInterval(() => {
                if (currentUser && currentUser.id) {
                    fetch(`${API_URL}/presence`, { method: 'POST' }).catch(() => {});
                }
            }, 120000);
        }
    }

    // Check if we need to sync user data from server (to fix missing fields like address).
    // Bounded and not awaited: this endpoint was the one that used to freeze init().
    if (currentUser && currentUser.id) {
        const syncUser = async () => {
            try {
                const response = await fetchWithTimeout(`${API_URL}/users/me/${currentUser.id}`, {}, 10000);
                if (response.ok) {
                    const updatedUser = await response.json();
                    currentUser = { ...currentUser, ...updatedUser };
                    localStorage.setItem('currentUser', JSON.stringify(currentUser));
                    console.log('✅ User data synced from server');
                    updateAuthUI(); // Update UI with latest sales count
                }
            } catch (err) {
                console.warn('⚠️ Could not sync user data:', err.message);
            }
        };
        syncUser();
    }

    // SYNC LIMITS: First thing if logged in (never blocks the page setup below)
    if (currentUser) {
        try { await withTimeout(syncUserLimit(), 12000, 'syncUserLimit'); } catch (err) { console.warn('⚠️ User limit sync skipped:', err.message); }
        try { await withTimeout(syncFavoritesWithDB(), 12000, 'syncFavorites'); } catch (err) { console.warn('⚠️ Favorites sync skipped:', err.message); }
    }

    // Fetch products (this also implicitly checks server connection)
    try { await withTimeout(fetchProducts(), 15000, 'fetchProducts'); } catch (err) { console.warn('⚠️ Products load skipped:', err.message); }
    updateFavoritesUI();
}

// checkServerConnection is redundant now as fetchProducts handles it
/*
async function checkServerConnection() {
    ...
}
*/

// --- DOM Fixer ---
function fixGlobalDOM() {
    // 1. Inject Loading Spinner
    if (!document.getElementById('loaderOverlay')) {
        const loaderHTML = `
            <div id="loaderOverlay" class="loader-overlay">
                <div class="loader"></div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', loaderHTML);
    }

    // 3. Inject Chatbot UI
    if (!document.getElementById('chatbotContainer')) {
        const chatbotHTML = `
            <div id="chatbotContainer" class="chatbot-container">
                <div id="chatbotWindow" class="chatbot-window">
                    <div class="chatbot-header">
                        <div class="chatbot-header-info">
                            <span class="status-dot"></span>
                            <span>🤖 ${translations[currentLang].chat_assistant}</span>
                        </div>
                        <button id="closeChat" class="chatbot-close-btn">×</button>
                    </div>
                    <div id="chatBody" class="chatbot-body">
                        <div class="chat-msg bot">${currentLang === 'en' ? "Hi! I'm the AutoParts assistant. How can I help you today?" : "مرحباً! أنا مساعدك الذكي المطور، كيف يمكنني مساعدتك اليوم؟"}</div>
                    </div>
                    <div class="chatbot-input">
                        <input type="text" id="chatInput" placeholder="${currentLang === 'en' ? 'Type your question here...' : 'اكتب سؤالك هنا...'}">
                        <button id="chatSend">➤</button>
                    </div>
                </div>
                <button id="chatbotToggle" class="chatbot-toggle">
                    <span class="toggle-icon">💬</span>
                </button>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }

    // 4. Inject CSS for Loader, Mobile Auth, and Chatbot
    if (!document.getElementById('injectedStyles')) {
        const styles = `
            /* Toast Styles */
            .toast-container {
                position: fixed;
                top: auto;
                bottom: calc(24px + env(safe-area-inset-bottom, 0px));
                left: 50%;
                transform: translateX(-50%);
                z-index: 10000;
                display: flex;
                flex-direction: column-reverse;
                align-items: center;
                gap: 10px;
                pointer-events: none;
                max-width: calc(100vw - 24px);
            }
            .toast {
                background: var(--card-bg);
                color: var(--text-color);
                padding: 12px 25px;
                border-radius: 12px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                display: flex;
                align-items: center;
                gap: 12px;
                min-width: 300px;
                max-width: 90vw;
                opacity: 0;
                transform: translateY(20px);
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                border-left: 4px solid var(--primary-color);
                pointer-events: auto;
            }
            [dir="rtl"] .toast {
                border-left: none;
                border-right: 4px solid var(--primary-color);
            }
            .toast.active {
                opacity: 1;
                transform: translateY(0);
            }
            .toast.error { border-color: #ff4757; }
            .toast.success { border-color: #2ed573; }
            .toast.info { border-color: #70a1ff; }
            .toast-icon { font-size: 1.2rem; }
            .toast-message { font-weight: 600; font-size: 0.95rem; }

            .loader-overlay {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.7); display: none; justify-content: center;
                align-items: center; z-index: 9999; backdrop-filter: blur(3px);
            }
            .loader {
                width: 50px; height: 50px; border: 5px solid #f3f3f3;
                border-top: 5px solid var(--primary-color); border-radius: 50%;
                animation: spin 1s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite;
            }
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            
            /* Chatbot Styles */
            .chatbot-container { position: fixed; bottom: 20px; right: 20px; z-index: 9999; font-family: 'Cairo', sans-serif; transition: opacity 0.25s ease, transform 0.25s ease; }
            .chatbot-container.is-scrolling { opacity: 0; transform: translateY(8px); pointer-events: none; }
            @media (max-width: 480px) {
                .chatbot-container { bottom: 14px; right: 14px; }
                .messages-page .chatbot-container { bottom: 96px; }
                .chatbot-toggle { width: 42px; height: 42px; font-size: 1.05rem; box-shadow: 0 6px 18px rgba(255, 107, 0, 0.22); }
            }
            .chatbot-toggle {
                width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, var(--primary-color), var(--accent-orange));
                color: white; border: none; font-size: 1.8rem; cursor: pointer;
                box-shadow: 0 8px 25px rgba(255, 107, 0, 0.3); transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                display: flex; align-items: center; justify-content: center;
            }
            .chatbot-toggle:hover { transform: scale(1.1) rotate(5deg); }
            .chatbot-window {
                position: absolute; bottom: 80px; right: 0; width: 350px; height: 500px;
                background: var(--card-bg); border-radius: 20px; box-shadow: 0 15px 50px rgba(0,0,0,0.25);
                display: none; flex-direction: column; overflow: hidden; border: 1px solid var(--border-color);
                animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            }
            @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            
            .chatbot-header {
                padding: 18px; background: var(--primary-color); color: white;
                display: flex; justify-content: space-between; align-items: center; font-weight: 700;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .chatbot-header-info { display: flex; align-items: center; gap: 10px; }
            .status-dot { width: 10px; height: 10px; background: #2ed573; border-radius: 50%; display: inline-block; box-shadow: 0 0 10px #2ed573; }
            
            .chatbot-body { flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 15px; background: var(--bg-color); scroll-behavior: smooth; }
            .chat-msg { padding: 12px 18px; border-radius: 18px; max-width: 85%; font-size: 0.95rem; line-height: 1.5; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
            .chat-msg.bot { background: var(--card-bg); color: var(--text-color); align-self: flex-start; border-bottom-left-radius: 2px; border: 1px solid var(--border-color); }
            .chat-msg.user { background: linear-gradient(135deg, var(--primary-color), #4834d4); color: white; align-self: flex-end; border-bottom-right-radius: 2px; }
            
            .typing span { animation: blink 1.4s infinite; font-size: 1.5rem; line-height: 0; }
            .typing span:nth-child(2) { animation-delay: 0.2s; }
            .typing span:nth-child(3) { animation-delay: 0.4s; }
            @keyframes blink { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }

            .quick-replies-container { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
            .quick-reply-btn {
                background: var(--nav-bg); border: 1px solid var(--border-color); color: var(--primary-color);
                padding: 8px 15px; border-radius: 20px; font-size: 0.85rem; cursor: pointer;
                transition: 0.3s; font-weight: 600;
            }
            .quick-reply-btn:hover { background: var(--primary-color); color: white; border-color: var(--primary-color); transform: translateY(-2px); }

            .chatbot-input { padding: 15px; border-top: 1px solid var(--border-color); display: flex; gap: 10px; background: var(--card-bg); }
            .chatbot-input input {
                flex: 1; padding: 12px 20px; border: 1px solid var(--border-color); border-radius: 25px;
                outline: none; background: var(--nav-bg); color: var(--text-color); transition: 0.3s;
            }
            .chatbot-input input:focus { border-color: var(--primary-color); box-shadow: 0 0 0 3px rgba(72, 52, 212, 0.1); }
            .chatbot-input button {
                width: 45px; height: 45px; border-radius: 50%; background: var(--primary-color);
                color: white; border: none; cursor: pointer; transition: 0.3s; display: flex; align-items: center; justify-content: center;
            }
            .chatbot-input button:hover { transform: scale(1.1); background: var(--accent-orange); }
            
            @media (max-width: 768px) {
                .chatbot-window { width: calc(100vw - 40px); bottom: 70px; right: 0; }
            }

            /* Smooth Transitions */
            .product-card, .btn, .modal-content, .dashboard-sidebar, .chatbot-window {
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            /* ... (Rest of dashboard styles) */

            /* Dashboard Mobile Optimization */
            @media (max-width: 768px) {
                .dashboard-container {
                    display: block;
                    padding: 0;
                }
                .dashboard-sidebar {
                    position: fixed;
                    top: 0;
                    left: -100%;
                    width: 85%;
                    max-width: 300px;
                    height: 100%;
                    z-index: 3001;
                    border-radius: 0 20px 20px 0;
                    box-shadow: 10px 0 30px rgba(0,0,0,0.2);
                    background: var(--nav-bg);
                }
                [dir="rtl"] .dashboard-sidebar { left: auto; right: -100%; border-radius: 20px 0 0 20px; }
                
                .dashboard-sidebar.active { left: 0; }
                [dir="rtl"] .dashboard-sidebar.active { right: 0; }

                .sidebar-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.6);
                    backdrop-filter: blur(4px);
                    display: none;
                    z-index: 3000;
                    opacity: 0;
                    transition: opacity 0.3s;
                }
                .sidebar-overlay.active { display: block; opacity: 1; }

                .dashboard-content {
                    padding: 20px 15px;
                    margin-top: 20px;
                }
                
                /* New Mobile Profile Trigger Styles */
                .mobile-profile-trigger {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin-bottom: 30px;
                    padding: 20px;
                    background: var(--card-bg);
                    border-radius: 15px;
                    box-shadow: var(--shadow);
                    cursor: pointer;
                    transition: transform 0.2s;
                }
                .mobile-profile-trigger:active { transform: scale(0.98); }
                
                .trigger-avatar-container {
                    position: relative;
                    width: 100px;
                    height: 100px;
                    margin-bottom: 10px;
                    border-radius: 50%;
                    overflow: hidden;
                    border: 3px solid var(--primary-color);
                }
                #triggerAvatar {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .trigger-overlay {
                    position: absolute;
                    top: 0; left: 0; width: 100%; height: 100%;
                    background: rgba(0,0,0,0.4);
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.7rem;
                    text-align: center;
                    opacity: 0;
                    transition: 0.3s;
                }
                .mobile-profile-trigger:hover .trigger-overlay { opacity: 1; }
                #triggerWelcome { font-size: 1.2rem; margin: 0; }
            }

            /* Profile Page Styles */
            .section-card {
                background: var(--card-bg);
                padding: 30px;
                border-radius: 15px;
                box-shadow: var(--shadow);
            }
            .section-desc {
                margin-bottom: 25px;
                opacity: 0.8;
                font-size: 0.95rem;
            }
            .profile-edit-grid {
                display: flex;
                flex-direction: column;
                gap: 20px;
            }
            .input-with-icon {
                position: relative;
                display: flex;
                align-items: center;
            }
            .input-icon {
                position: absolute;
                left: 12px;
                font-size: 1.1rem;
                pointer-events: none;
            }
            [dir="rtl"] .input-icon { left: auto; right: 12px; }
            .input-with-icon input, .input-with-icon textarea {
                width: 100%;
                padding: 12px 12px 12px 40px;
                border: 1px solid var(--border-color);
                border-radius: 10px;
                background: var(--nav-bg);
                color: var(--text-color);
                font-size: 1rem;
                transition: 0.3s;
            }
            [dir="rtl"] .input-with-icon input { padding: 12px 40px 12px 12px; }
            .input-with-icon input:focus {
                border-color: var(--primary-color);
                box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
                outline: none;
            }
            .input-with-icon.disabled input {
                opacity: 0.6;
                cursor: not-allowed;
                background: rgba(0,0,0,0.05);
            }
            .form-actions {
                margin-top: 10px;
                display: flex;
                justify-content: flex-end;
            }
            .profile-img-container {
                position: relative;
                width: 110px;
                height: 110px;
                margin-bottom: 15px;
            }
            #userAvatar {
                width: 100%;
                height: 100%;
                border-radius: 50%;
                object-fit: cover;
                border: 3px solid var(--primary-color);
                padding: 3px;
                background: white;
            }
            .edit-avatar-btn {
                position: absolute;
                bottom: 5px;
                right: 5px;
                background: var(--primary-color);
                color: white;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                border: 2px solid white;
                box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                font-size: 0.9rem;
                transition: 0.3s;
            }
            .edit-avatar-btn:hover { transform: scale(1.1); }
            .user-profile-header {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 20px 10px;
                border-bottom: 1px solid var(--border-color);
                margin-bottom: 20px;
            }
            #profileBio {
                width: 100%;
                min-height: 100px;
                padding: 12px;
                border: 1px solid var(--border-color);
                border-radius: 10px;
                background: var(--nav-bg);
                color: var(--text-color);
                resize: vertical;
            }
        `;
        const styleSheet = document.createElement("style");
        styleSheet.id = 'injectedStyles';
        styleSheet.innerText = styles;
        document.head.appendChild(styleSheet);
    }
}

// --- Dashboard Fixer ---
function fixDashboardDOM() {
    // If we are on dashboard.html and the favoritesModal is missing, inject it
    if (window.location.pathname.includes('dashboard.html')) {
        // 1. Favorites Modal (Existing)
        if (!document.getElementById('favoritesModal')) {
            const modalHTML = `
                <div id="favoritesModal" class="modal">
                    <div class="modal-content">
                        <span class="close-modal" id="closeFavorites">&times;</span>
                        <h2 data-i18n="favorites_modal_title">${translations[currentLang].favorites_modal_title || 'Your Favorites'}</h2>
                        <div id="favoritesList" class="favorites-list">
                            <!-- Favorited items will appear here -->
                        </div>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHTML);
            
            el.favoritesModal = document.getElementById('favoritesModal');
            el.closeFavorites = document.getElementById('closeFavorites');
            el.favoritesList = document.getElementById('favoritesList');
            
            if (el.closeFavorites) {
                el.closeFavorites.addEventListener('click', () => el.favoritesModal.style.display = 'none');
            }
        }

        // 2. Sidebar Overlay for Mobile (Keep overlay logic but without floating toggle button)
        const sidebar = document.querySelector('.dashboard-sidebar');
        if (sidebar) {
            // Add overlay
            const overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            document.body.appendChild(overlay);

            const toggleMenu = () => {
                sidebar.classList.toggle('active');
                overlay.classList.toggle('active');
            };

            overlay.addEventListener('click', toggleMenu);

            // 3. Mobile Profile Header Trigger Logic
            const profileTrigger = document.getElementById('mobileProfileTrigger');
            if (profileTrigger) {
                profileTrigger.addEventListener('click', toggleMenu);
            }

            // Close sidebar when clicking any link inside it
            sidebar.querySelectorAll('a, button').forEach(item => {
                item.addEventListener('click', () => {
                    if (sidebar.classList.contains('active')) toggleMenu();
                });
            });
        }
    }
}

// --- Auth UI ---
function updateAuthUI() {
    const authContainers = document.querySelectorAll('.auth-buttons');
    
    if (currentUser) {
        // Logged In State
        authContainers.forEach(container => {
            container.innerHTML = `
                ${currentUser && currentUser.role === 'admin' ? `<a href="admin.html" class="btn btn-outline" title="${translations[currentLang].admin_title}"><i class="fas fa-shield-halved"></i> <span>${currentLang === 'en' ? 'Admin' : 'الإدارة'}</span></a>` : ''}
                <a href="dashboard.html" class="btn btn-outline" title="${translations[currentLang].dashboard_title}" data-i18n="dashboard"><i class="fas fa-user-circle"></i> <span>${translations[currentLang].dashboard || 'Dashboard'}</span></a>
                <button class="btn btn-primary" onclick="handleLogout()" title="${translations[currentLang].logout_title}" data-i18n="logout"><i class="fas fa-sign-out-alt"></i> <span>${currentLang === 'en' ? 'Logout' : 'خروج'}</span></button>
            `;
        });

        if (el.welcomeUser) {
            el.welcomeUser.textContent = currentLang === 'en' 
                ? `Welcome, ${currentUser.full_name}!` 
                : `مرحباً، ${currentUser.full_name}!`;
        }
        
        if (el.userAvatar && currentUser.profile_image) {
            el.userAvatar.src = currentUser.profile_image;
            el.userAvatar.style.display = '';
            const ini = el.userAvatar.parentElement && el.userAvatar.parentElement.querySelector('.avatar-initials');
            if (ini) ini.remove();
        }

        // Update Mobile Profile Trigger elements if they exist
        const triggerAvatar = document.getElementById('triggerAvatar');
        const triggerWelcome = document.getElementById('triggerWelcome');
        if (triggerAvatar) {
            if (currentUser.profile_image) {
                triggerAvatar.src = currentUser.profile_image;
            } else {
                const ch = String(currentUser.full_name || currentUser.shop_name || currentUser.email || '?').trim().charAt(0).toUpperCase().replace(/[<>&"']/g, '?');
                const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#0984e3"/><text x="50" y="50" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="46" fill="#fff">' + ch + '</text></svg>';
                triggerAvatar.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
            }
        }
        if (triggerWelcome) triggerWelcome.textContent = currentLang === 'ar' ? `مرحباً، ${currentUser.full_name}!` : `Welcome, ${currentUser.full_name}!`;
        
        if (el.userEmailSub) {
            el.userEmailSub.textContent = currentUser.email;
        }

        // Update Sales Performance
        const totalSoldText = document.getElementById('totalSoldText');
        const salesArrowBoxes = document.querySelectorAll('.sales-arrow-box');
        
        if (currentUser.total_sold !== undefined) {
            const soldCount = currentUser.total_sold || 0;
            
            if (totalSoldText) {
                totalSoldText.textContent = `${soldCount} ${translations[currentLang].sales_count}`;
            }
            salesArrowBoxes.forEach(box => {
                const rotationValue = Math.max(90 - (soldCount * 10), 0); 
                box.style.transform = `rotate(${rotationValue}deg)`;
                if (soldCount >= 5) box.style.boxShadow = '0 0 15px rgba(9, 132, 227, 0.6)';
            });
        }

        // Populate Profile Form in Dashboard
        const profileName = document.getElementById('profileName');
        const profileEmail = document.getElementById('profileEmail');
        const profilePhone = document.getElementById('profilePhone');
        const profileBio = document.getElementById('profileBio');
        
        if (profileName) profileName.value = currentUser.full_name || '';
        if (profileEmail) profileEmail.value = currentUser.email || '';
        if (profilePhone) {
            const phoneVal = currentUser.phone ? String(currentUser.phone).trim() : "";
            profilePhone.value = (phoneVal.toLowerCase() === "null") ? "" : phoneVal;
            
            // Lock phone number if it's already set (Trading Style Security)
            if (phoneVal !== "" && phoneVal.toLowerCase() !== "null") {
                profilePhone.disabled = true;
                const phoneContainer = profilePhone.closest('.input-with-icon');
                if (phoneContainer) {
                    phoneContainer.classList.add('disabled');
                    // Add lock icon if not already there
                    if (!phoneContainer.querySelector('.lock-badge')) {
                        const lock = document.createElement('span');
                        lock.className = 'lock-badge';
                        lock.innerHTML = `<i class="fas fa-lock"></i> ${currentLang === 'ar' ? 'مؤمن' : 'Secured'}`;
                        phoneContainer.appendChild(lock);
                    }
                }
            } else {
                profilePhone.disabled = false;
                const phoneContainer = profilePhone.closest('.input-with-icon');
                if (phoneContainer) {
                    phoneContainer.classList.remove('disabled');
                    const lock = phoneContainer.querySelector('.lock-badge');
                    if (lock) lock.remove();
                }
            }
        }
        
        if (profileBio) profileBio.value = currentUser.bio || '';
        injectMessagesNav();
        const profileAddress = document.getElementById('profileAddress');
        if (profileAddress) profileAddress.value = currentUser.address || '';

    } else {
        // Logged Out State - Reset to default
        injectMessagesNav();
        authContainers.forEach(container => {
            container.innerHTML = `
                <a href="login.html" class="btn btn-outline" title="Login" data-i18n="login"><i class="fas fa-sign-in-alt"></i> <span>${translations[currentLang].login}</span></a>
                <a href="register.html" class="btn btn-primary" title="Register" data-i18n="register"><i class="fas fa-user-plus"></i> <span>${translations[currentLang].register}</span></a>
            `;
        });
    }
}

// --- Messages link in the navbar, with an unread count ---
async function refreshUnreadBadge() {
    const badge = document.getElementById('navMessagesBadge');
    if (!badge || !currentUser) return;
    try {
        const response = await fetch(`${API_URL}/messages/unread-count`);
        if (!response.ok) return;
        const data = await response.json();
        const unread = Number(data.unread) || 0;
        badge.textContent = unread > 99 ? '99+' : String(unread);
        badge.style.display = unread > 0 ? 'inline-block' : 'none';
    } catch (err) { /* ignore */ }
}
window.refreshUnreadBadge = refreshUnreadBadge;

function injectMessagesNav() {
    const existing = document.getElementById('navMessagesLink');
    if (!currentUser) {
        if (existing) existing.remove();
        return;
    }
    if (existing) {
        refreshUnreadBadge();
        return;
    }
    const tools = document.querySelector('.header-tools');
    if (!tools) return;
    const link = document.createElement('a');
    link.href = 'messages.html';
    link.id = 'navMessagesLink';
    link.className = 'btn-icon nav-messages';
    link.title = currentLang === 'en' ? 'Messages' : 'الرسائل';
    // Inline SVG (an inbox tray) so the icon never depends on the icon font loading
    link.innerHTML = '<svg class="nav-chat-svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg><span class="badge" id="navMessagesBadge" style="display:none;">0</span>';
    const favoritesBtn = document.getElementById('openFavoritesModal');
    if (favoritesBtn && favoritesBtn.parentElement === tools) {
        tools.insertBefore(link, favoritesBtn);
    } else {
        tools.appendChild(link);
    }
    refreshUnreadBadge();
}
window.injectMessagesNav = injectMessagesNav;

// --- Loading Logic ---
function showLoading() {
    const loader = document.getElementById('loaderOverlay');
    if (loader) loader.style.display = 'flex';
}

function hideLoading() {
    const loader = document.getElementById('loaderOverlay');
    if (loader) loader.style.display = 'none';
}

function handleLogout() {
    // End the server session as well, so the cookie cannot be reused
    fetch(`${API_URL}/logout`, { method: 'POST' }).catch(() => {});
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
window.handleLogout = handleLogout;

// --- MySQL Fetch Products ---
let productsLoadFailed = false;

async function fetchProducts() {
    if (isFetching) return;
    isFetching = true;
    let failed = false;
    try {
        console.log('Fetching products from DB...');
        for (let attempt = 0; attempt < 2; attempt++) {
            try {
                const response = await fetch(`${API_URL}/products`);

                if (response.status === 429) {
                    const errorData = await response.json();
                    throw new Error(errorData.message_ar || 'Too many requests');
                }

                if (!response.ok) throw new Error('Failed to fetch from MySQL');
                const dbProducts = await response.json();

                // MySQL is the ONLY source of truth
                products = dbProducts;
                failed = false;
                console.log('✅ Products loaded from DB:', products.length);

                // Sync Favorites after products are loaded
                if (currentUser) {
                    await syncFavoritesWithDB();
                }
                break;
            } catch (err) {
                console.error('❌ Database error (attempt ' + (attempt + 1) + '):', err);
                failed = true;
                if (attempt === 0) await new Promise(r => setTimeout(r, 1200));
            }
        }
    } finally {
        // A failed load keeps the page recoverable: the grid shows a retry block, not an empty section
        productsLoadFailed = failed;
        if (failed) products = [];
        isFetching = false;
        renderProducts();
        renderDashboard();
        updateTradingIndicator(); // Update trading indicator after fetch
        openDeepLinkedProduct();
    }
}

// A link like product.html?id=12 opens that listing's detail once the feed has arrived
let deepLinkOpened = false;
function openDeepLinkedProduct() {
    if (deepLinkOpened || productsLoadFailed || !products.length) return;
    const deepId = new URLSearchParams(window.location.search).get('id');
    if (!deepId) return;
    if (!document.getElementById('productDetailModal')) return;
    if (!products.some(p => Number(p.id) === Number(deepId))) return;
    deepLinkOpened = true;
    openProductDetail(deepId);
}

window.retryProductsLoad = function () {
    productsLoadFailed = false;
    fetchProducts();
};

// --- Theme & Language ---
function updateTheme() {
    document.body.className = currentTheme === 'light' ? 'light-mode' : 'dark-mode';
    if (el.themeIcon) {
        el.themeIcon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
    localStorage.setItem('theme', currentTheme);
}

function updateLanguage() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    if (el.langText) el.langText.textContent = currentLang === 'en' ? 'AR' : 'EN';
    
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) element.textContent = translations[currentLang][key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) element.placeholder = translations[currentLang][key];
    });

    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        const key = element.getAttribute('data-i18n-title');
        if (translations[currentLang][key]) element.title = translations[currentLang][key];
    });

    // Role notes are written in the current language, so redraw them too
    if (typeof applyRoleUi === 'function') applyRoleUi();
    if (typeof updateLimitUI === 'function' && currentUser) updateLimitUI();

    localStorage.setItem('lang', currentLang);
    renderProducts();
    updateFavoritesUI(); // Update count and modal content
}

// --- Image Compression ---
function compressImage(base64Str, maxWidth = 800, quality = 0.7) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = base64Str;
        img.onerror = () => reject(new Error('Failed to load image for compression'));
        img.onload = () => {
            try {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = (maxWidth / width) * height;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            } catch (err) {
                reject(err);
            }
        };
    });
}

// --- Product Rendering ---

// --- Search: matches Arabic and English names, category, place and seller; every typed word must match; Arabic spelling variants are treated alike ---
function normalizeSearch(text) {
    return String(text || '').toLowerCase()
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[\u0623\u0625\u0622]/g, '\u0627')
        .replace(/\u0649/g, '\u064A')
        .replace(/\u0629/g, '\u0647')
        .replace(/\s+/g, ' ').trim();
}
function productMatchesQuery(p, query) {
    const words = normalizeSearch(query).split(' ').filter(Boolean);
    if (!words.length) return true;
    const hay = normalizeSearch([p.name_en, p.name_ar, p.category, translations.ar['cat_' + p.category], translations.en['cat_' + p.category], p.location, p.seller_name].join(' '));
    return words.every(w => hay.includes(w));
}
window.productMatchesQuery = productMatchesQuery;

function renderRealStats() {
    // Only numbers we can actually read from the API; no invented scale
    const n = document.getElementById('statListings');
    if (!n) return;
    if (!n.dataset.loaded) {
        // Count from the unfiltered listing feed. If the feed errors, keep the dash and retry instead of showing a false 0
        const load = (attempt) => fetch(API_URL + '/products')
            .then(r => r.ok ? r.json() : null)
            .then(list => {
                if (!Array.isArray(list)) {
                    if (attempt < 3) return setTimeout(() => load(attempt + 1), 2500);
                    return;
                }
                const total = list.filter(p => !p.status || p.status === 'available').length;
                n.dataset.loaded = '1';
                n.textContent = total.toLocaleString(currentLang === 'en' ? 'en-US' : 'ar-EG');
            })
            .catch(() => { if (attempt < 3) setTimeout(() => load(attempt + 1), 2500); });
        load(0);
    }
    const set = (id, en, ar) => { const e = document.getElementById(id); if (e) e.textContent = currentLang === 'en' ? en : ar; };
    set('statListingsLabel', 'Listings available now', 'إعلانات متاحة دلوقتي');
    set('statUsers', '5K+', 'أكثر من خمسة آلاف');
    set('statUsersLabel', 'Happy Users', 'مستخدم مبسوط');
    set('statSupport', '24/7', '٢٤/٧');
    set('statSupportLabel', 'Fast Support', 'دعم سريع');
}

const PRODUCT_CATEGORIES = ['all', 'engine', 'lighting', 'brakes', 'suspension', 'body'];
const CATEGORY_ICONS = {
    all: 'fa-layer-group',
    engine: 'fa-gears',
    lighting: 'fa-lightbulb',
    brakes: 'fa-circle-stop',
    suspension: 'fa-arrows-up-down',
    body: 'fa-car-side'
};
// The chosen category survives a language switch, a search and a data refresh
let activeCategory = 'all';

function categoryCount(cat) {
    if (!Array.isArray(products)) return 0;
    if (cat === 'all') return products.length;
    return products.filter(p => p.category === cat).length;
}

function updateCategoryCounts() {
    document.querySelectorAll('#categoryRow .chip-count').forEach(span => {
        const n = categoryCount(span.dataset.count);
        // a row of zeros next to one listing looks broken, so only show a real number
        span.textContent = localizeDigits(n);
        span.style.display = n > 0 ? '' : 'none';
    });
}

function renderCategoryRow() {
    const row = document.getElementById('categoryRow');
    if (!row) return;
    if (!row.dataset.built) {
        row.dataset.built = '1';
        row.innerHTML = PRODUCT_CATEGORIES.map(cat => {
            const label = translations[currentLang]['cat_' + cat] || cat;
            const icon = CATEGORY_ICONS[cat] || 'fa-tag';
            const on = cat === activeCategory;
            return '<button type="button" class="category-chip' + (on ? ' active' : '') + '" data-cat="' + cat + '" role="tab" aria-selected="' + on + '">'
                + '<i class="fas ' + icon + '" aria-hidden="true"></i>'
                + '<span class="chip-label" data-i18n="cat_' + cat + '">' + label + '</span>'
                + '<span class="chip-count" data-count="' + cat + '"></span>'
                + '</button>';
        }).join('');
        row.querySelectorAll('.category-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                const cat = btn.dataset.cat;
                activeCategory = cat;
                row.querySelectorAll('.category-chip').forEach(b => {
                    const on = b.dataset.cat === cat;
                    b.classList.toggle('active', on);
                    b.setAttribute('aria-selected', on ? 'true' : 'false');
                });
                const grid = document.getElementById('productsGrid');
                if (grid) renderProducts('', cat);
                if (grid) grid.scrollIntoView({ block: 'start', behavior: 'smooth' });
            });
        });
    }
    updateCategoryCounts();
    // Phones get one select instead of a row that can be scrolled half out of view
    const select = document.getElementById('categorySelect');
    if (select) {
        select.innerHTML = PRODUCT_CATEGORIES.map(cat => {
            const n = categoryCount(cat);
            const label = translations[currentLang]['cat_' + cat] || cat;
            const count = n > 0 ? ' (' + localizeDigits(n) + ')' : '';
            return '<option value="' + cat + '">' + label + count + '</option>';
        }).join('');
        select.value = activeCategory;
        if (!select.dataset.wired) {
            select.dataset.wired = '1';
            select.addEventListener('change', () => {
                activeCategory = select.value;
                const grid = document.getElementById('productsGrid');
                if (grid) renderProducts('', select.value);
                if (grid) grid.scrollIntoView({ block: 'start', behavior: 'smooth' });
            });
        }
    }
    // the highlighted chip always follows the category actually being shown
    row.querySelectorAll('.category-chip').forEach(b => {
        const on = b.dataset.cat === activeCategory;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
}

function renderProducts(filterQuery = '', category = activeCategory) {
    activeCategory = category;
    renderCategoryRow();
    if (!el.productsGrid) return;
    renderRealStats();
    
    // Show loading state in grid only while fetching
    if (isFetching && products.length === 0 && !filterQuery) {
        el.productsGrid.innerHTML = `
            <div class="grid-loader">
                <div class="loader"></div>
                <p>${currentLang === 'en' ? 'Loading products...' : 'جاري تحميل المنتجات...'}</p>
            </div>
        `;
        return;
    }

    // A failed feed gets an explicit block with a retry button instead of an empty grid
    if (productsLoadFailed && products.length === 0) {
        const msg = translations[currentLang].load_error || 'Could not load. Try again.';
        const btn = translations[currentLang].load_retry || 'Try again';
        el.productsGrid.innerHTML = `
            <div class="load-error">
                <i class="fas fa-triangle-exclamation"></i>
                <p>${msg}</p>
                <button type="button" class="btn btn-primary" onclick="retryProductsLoad()">${btn}</button>
            </div>
        `;
        if (el.showAllBtn) el.showAllBtn.style.display = 'none';
        return;
    }

    el.productsGrid.innerHTML = '';
    
    let filtered = products.filter(p => {
        const matchesSearch = productMatchesQuery(p, filterQuery);
        const matchesCategory = category === 'all' || p.category === category;
        return matchesSearch && matchesCategory;
    });

    if (filtered.length === 0) {
        el.productsGrid.innerHTML = `<p class="no-results" data-i18n="no_results">${translations[currentLang].no_results}</p>`;
        if (el.showAllBtn) el.showAllBtn.style.display = 'none';
        return;
    }

    // Show/Hide "Show All" button based on count
    if (el.showAllBtn) {
        if (filtered.length > 9) {
            el.showAllBtn.style.display = 'inline-block';
            el.showAllBtn.textContent = showAllMode ? translations[currentLang].less_link : translations[currentLang].more_link;
            el.showAllBtn.setAttribute('data-i18n', showAllMode ? 'less_link' : 'more_link');
        } else {
            el.showAllBtn.style.display = 'none';
        }
    }

    const itemsToShow = showAllMode ? filtered : filtered.slice(0, 9);

    itemsToShow.forEach((p, index) => {
        const name = currentLang === 'en' ? p.name_en : p.name_ar;
        const card = document.createElement('div');
        card.className = `product-card ${p.isNew ? 'just-added' : ''}`;
        card.style.animationDelay = `${index * 0.1}s`; // Staggered animation
        
        const isFavorite = favorites.some(fav => fav.id === p.id);
        
        // Fallback for missing images
        const imageSrc = p.image || 'https://via.placeholder.com/400x300?text=No+Image';
        
        // Format date
        const productDate = p.date ? new Date(p.date).toLocaleDateString(currentLang === 'en' ? 'en-US' : 'ar-EG') : '';

        const conditionClass = p.condition.toLowerCase() === 'new' ? 'badge-new' : 'badge-used';
        const conditionText = currentLang === 'en' ? p.condition : (p.condition === 'New' ? 'جديد' : p.condition === 'Used' ? 'مستعمل' : 'استيراد');

        const isSold = p.status === 'sold';
        const soldBadge = isSold ? `<div class="product-badge badge-sold">${currentLang === 'en' ? 'SOLD' : 'تم البيع'}</div>` : '';

        // Seller badge + rating (comes with each product from the API)
        const sellerVerified = Number(p.seller_verified) === 1;
        const sellerRatingCount = Number(p.seller_rating_count) || 0;
        const sellerRatingAvg = Number(p.seller_rating_avg) || 0;
        const verifiedMark = sellerVerified
            ? `<span class="verified-badge"><i class="fas fa-circle-check"></i> ${currentLang === 'en' ? 'Verified' : 'موثّق'}</span>`
            : '';
        const ratingMark = sellerRatingCount > 0
            ? `<span class="seller-rating"><i class="fas fa-star"></i> ${localizeDigits(sellerRatingAvg.toFixed(1))} <span class="rating-count">(${localizeDigits(sellerRatingCount)})</span></span>`
            : '';
        const sellerName = sanitizeHTML(p.seller_name) || 'Guest';
        const accountType = p.seller_account_type === 'shop' ? 'shop' : 'individual';
        const accountTypeMark = `<span class="account-type-chip ${accountType}">${accountType === 'shop'
            ? (currentLang === 'en' ? 'Shop' : 'محل')
            : (currentLang === 'en' ? 'Individual' : 'فرد')}</span>`;
        const sellerAvatarUrl = (p.seller_profile_image && String(p.seller_profile_image).trim())
            ? sanitizeHTML(p.seller_profile_image)
            : 'https://via.placeholder.com/64?text=%20';
        const sellerAvatar = `<img class="seller-avatar" src="${sellerAvatarUrl}" alt="${sellerName}" loading="lazy" onerror="this.src='https://via.placeholder.com/64?text=%20'">`;
        const sellerMarkup = p.user_id
            ? `<a class="seller-info" href="profile.html?user=${p.user_id}" title="${currentLang === 'en' ? 'Open profile' : 'افتح الملف الشخصي'}">${sellerAvatar}<span class="seller-name">${sellerName}</span></a>${accountTypeMark}`
            : `<span class="seller-info">${sellerAvatar}<span class="seller-name">${sellerName}</span></span>${accountTypeMark}`;

        card.innerHTML = `
            <div class="product-image-container" onclick="openProductDetail(${p.id})">
                <div class="product-badge ${conditionClass}">${conditionText}</div>
                ${soldBadge}
                <img src="${imageSrc}" alt="${sanitizeHTML(name)}" class="product-image" onerror="this.src='https://via.placeholder.com/400x300?text=Image+Error'">
            </div>
            <div class="product-info">
                <div class="product-header-new" onclick="openProductDetail(${p.id})" style="cursor:pointer;">
                    <h3 class="product-name-new">${sanitizeHTML(name)}</h3>
                    <span class="product-category-new"><i class="fas fa-tag"></i> ${translations[currentLang][`cat_${p.category}`] || sanitizeHTML(p.category)}</span>
                </div>
                <div class="product-date-new">${productDate}</div>
                
                <div class="product-meta-extra">
                    ${sellerMarkup}
                    ${ratingMark}
                    ${verifiedMark}
                </div>

                <div class="product-price-row">
                    <span class="product-price">${formatPrice(p.price)}</span>
                    <button class="btn-fav ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${p.id})">
                        ${isFavorite ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>'}
                    </button>
                </div>
                <button class="btn btn-primary btn-buy btn-block ${isSold ? 'btn-disabled' : ''}" 
                    onclick="${isSold ? '' : `handleProductBuy(${p.id})`}" 
                    data-i18n="btn_buy" 
                    ${isSold ? 'disabled' : ''}>
                    ${isSold ? (currentLang === 'en' ? 'SOLD OUT' : 'تم البيع') : translations[currentLang].btn_buy}
                </button>
            </div>
        `;
        el.productsGrid.appendChild(card);
        
        // Remove highlight class after animation
        if (p.isNew) {
            setTimeout(() => {
                p.isNew = false;
                card.classList.remove('just-added');
            }, 3000);
        }
    });
}

let salesChart = null;

async function renderDashboard() {
    if (!el.userListings) return;
    initShopPhotoUpload();
    el.userListings.innerHTML = '<div class="loader-mini"></div>';
    if (el.userSoldListings) el.userSoldListings.innerHTML = '';

    if (!currentUser) {
        el.userListings.innerHTML = `<p data-i18n="no_listings">${currentLang === 'en' ? 'Please sign in to view your listings.' : 'سجّل الدخول لعرض منتجاتك.'}</p>`;
        return;
    }

    // Populate profile form if on profile section
    if (el.profileForm) {
        document.getElementById('profileName').value = currentUser.full_name || '';
        document.getElementById('profilePhone').value = currentUser.phone || '';
        document.getElementById('profileBio').value = currentUser.bio || '';
        if (currentUser.profile_image) el.userAvatar.src = currentUser.profile_image;
    }

    try {
        // Fetch all user products (including old sold ones) from specialized endpoint, once retried
        let response = null;
        for (let attempt = 0; attempt < 2; attempt++) {
            response = await fetch(`${API_URL}/products/user/${currentUser.id}`);
            if (response.ok) break;
            if (attempt === 0) await new Promise(r => setTimeout(r, 1200));
        }
        if (!response || !response.ok) throw new Error('Failed to fetch user listings');
        const userProducts = await response.json();

        el.userListings.innerHTML = '';
        if (el.userSoldListings) el.userSoldListings.innerHTML = '';

        const activeProducts = userProducts.filter(p => p.status !== 'sold');
        const soldProducts = userProducts.filter(p => p.status === 'sold');

        // Render Active Products
        if (activeProducts.length === 0) {
            el.userListings.innerHTML = `<p data-i18n="no_listings">${translations[currentLang].no_listings || 'No listings yet.'}</p>`;
        } else {
            activeProducts.forEach(p => {
                const name = currentLang === 'en' ? p.name_en : p.name_ar;
                const item = document.createElement('div');
                item.className = 'fav-item';
                item.innerHTML = `
                    <img src="${p.image}" alt="${sanitizeHTML(name)}" style="width:80px; height:80px; border-radius:8px; object-fit:cover;">
                    <div class="fav-item-info" style="flex:1; margin:0 15px;">
                        <h4 style="margin:0;">${sanitizeHTML(name)}</h4>
                        <p style="color:var(--accent-orange); font-weight:600; margin:5px 0;">${formatPrice(p.price)}</p>
                        ${p.status === 'hidden' ? `<span class="hidden-badge" style="font-size:0.7rem; color:var(--text-muted); display:block;">${currentLang === 'ar' ? '(مخفي من الموقع)' : '(Hidden from site)'}</span>` : ''}
                    </div>
                    <div class="dashboard-actions" style="display:flex; flex-direction:column; gap:8px;">
                        <button class="btn btn-primary btn-sm" onclick="openEditModal(${p.id})">${currentLang === 'ar' ? 'تعديل البيانات' : 'Edit Details'}</button>
                        <button class="btn btn-outline btn-sm" onclick="markAsSold(${p.id})">${currentLang === 'ar' ? 'تحديد كمباع' : 'Mark as Sold'}</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})">${currentLang === 'ar' ? 'حذف الإعلان' : 'Delete Listing'}</button>
                    </div>
                `;
                el.userListings.appendChild(item);
            });
        }

        // Render Sold Products
        if (el.userSoldListings) {
            if (soldProducts.length === 0) {
                el.userSoldListings.innerHTML = `<p style="opacity:0.6; text-align:center; padding:20px;">${currentLang === 'ar' ? 'لا توجد منتجات مباعة بعد.' : 'No sold products yet.'}</p>`;
            } else {
                soldProducts.forEach(p => {
                    const name = currentLang === 'en' ? p.name_en : p.name_ar;
                    const item = document.createElement('div');
                    item.className = 'fav-item sold-item';
                    
                    // Check if it's "expired" from public view
                    const isPubliclyHidden = p.sold_at && (new Date() - new Date(p.sold_at)) > (47 * 60 * 60 * 1000);

                    item.innerHTML = `
                        <img src="${p.image}" alt="${name}" style="width:80px; height:80px; border-radius:8px; object-fit:cover; filter: grayscale(1);">
                        <div class="fav-item-info" style="flex:1; margin:0 15px;">
                            <h4 style="margin:0; opacity:0.7;">${name}</h4>
                            <p style="color:var(--text-muted); font-weight:600; margin:5px 0;">${formatPrice(p.price)}</p>
                            <span class="sold-badge">${currentLang === 'ar' ? 'مباع' : 'Sold'}</span>
                            ${isPubliclyHidden ? `<span class="hidden-badge" style="font-size:0.7rem; color:var(--text-muted); display:block;">${currentLang === 'ar' ? '(مخفي من العرض العام)' : '(Hidden from public view)'}</span>` : ''}
                        </div>
                        <div class="dashboard-actions">
                            <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})">${currentLang === 'ar' ? 'حذف من السجل' : 'Delete from History'}</button>
                        </div>
                    `;
                    el.userSoldListings.appendChild(item);
                });
            }
        }

        // --- Render Sales Chart ---
        renderSalesChart();

    } catch (err) {
        console.error('Error rendering dashboard:', err);
        const msg = translations[currentLang].load_error || 'Could not load. Try again.';
        const btn = translations[currentLang].load_retry || 'Try again';
        el.userListings.innerHTML = `<div class="load-error"><i class="fas fa-triangle-exclamation"></i><p>${msg}</p>` +
            `<button type="button" class="btn btn-primary" onclick="renderDashboard()">${btn}</button></div>`;
    }
}

async function renderSalesChart() {
    const canvas = document.getElementById('salesChart');
    if (!canvas) return;

    console.log('[Analytics] Initializing Advanced Sales Analytics...');

    try {
        const response = await fetch(`${API_URL}/analytics/sales/${currentUser.id}`);
        const data = await response.json();
        
        console.log('[Analytics] Full Data Received:', data);

        // Update Stats Grid
        const { stats, monthly } = data;
        if (stats) {
            document.getElementById('statTotalRevenue').textContent = formatPrice(stats.total_revenue || 0);
            document.getElementById('statItemsSold').textContent = stats.total_sold || 0;
            document.getElementById('statAvgPrice').textContent = formatPrice(stats.avg_price || 0);
        }

        if (salesChart) salesChart.destroy();

        // Prepare chart data
        const labels = monthly && monthly.length ? monthly.map(d => {
            const date = new Date(d.month + '-01');
            return date.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { month: 'short', year: '2-digit' });
        }) : [currentLang === 'ar' ? 'لا توجد بيانات' : 'No Data'];

        const revenueData = monthly && monthly.length ? monthly.map(d => d.revenue) : [0];
        const countData = monthly && monthly.length ? monthly.map(d => d.count) : [0];

        const ctx = canvas.getContext('2d');
        
        // Create Gradient for Revenue Line
        const gradientRevenue = ctx.createLinearGradient(0, 0, 0, 400);
        gradientRevenue.addColorStop(0, 'rgba(9, 132, 227, 0.3)');
        gradientRevenue.addColorStop(1, 'rgba(9, 132, 227, 0)');

        salesChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: currentLang === 'ar' ? 'الأرباح (ج.م)' : 'Revenue (EGP)',
                        data: revenueData,
                        borderColor: '#0984e3',
                        backgroundColor: gradientRevenue,
                        fill: true,
                        tension: 0.4,
                        borderWidth: 4,
                        pointRadius: 6,
                        pointBackgroundColor: '#fff',
                        pointBorderColor: '#0984e3',
                        pointHoverRadius: 9,
                        yAxisID: 'yRevenue'
                    },
                    {
                        label: currentLang === 'ar' ? 'عدد المبيعات' : 'Sales Count',
                        data: countData,
                        borderColor: '#00b894',
                        backgroundColor: 'transparent',
                        borderDash: [5, 5],
                        borderWidth: 2,
                        pointRadius: 4,
                        pointBackgroundColor: '#fff',
                        pointBorderColor: '#00b894',
                        tension: 0.4,
                        yAxisID: 'yCount'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { 
                        display: true,
                        position: 'top',
                        labels: {
                            font: { family: 'Cairo', size: 12 },
                            usePointStyle: true,
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0,0,0,0.85)',
                        titleFont: { size: 14, family: 'Cairo', weight: 'bold' },
                        bodyFont: { size: 13, family: 'Cairo' },
                        padding: 15,
                        cornerRadius: 15,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) label += ': ';
                                if (context.datasetIndex === 0) {
                                    label += currentLang === 'ar' ? localizeDigits(context.parsed.y.toLocaleString('en-US')) + ' ج.م' : 'EGP ' + context.parsed.y.toLocaleString('en-US');
                                } else {
                                    label += context.parsed.y;
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    yRevenue: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: currentLang === 'ar' ? 'الأرباح' : 'Revenue',
                            font: { family: 'Cairo', weight: '700' }
                        },
                        ticks: { 
                            font: { family: 'Cairo' },
                            callback: value => currentLang === 'ar' ? localizeDigits(value) : value
                        },
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    },
                    yCount: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: currentLang === 'ar' ? 'الكمية' : 'Count',
                            font: { family: 'Cairo', weight: '700' }
                        },
                        ticks: { 
                            stepSize: 1,
                            font: { family: 'Cairo' }
                        },
                        grid: { display: false }
                    },
                    x: {
                        ticks: { 
                            font: { family: 'Cairo' },
                            color: '#636e72'
                        },
                        grid: { display: false }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index',
                }
            }
        });
        console.log('[Analytics] Advanced Sales Chart Rendered Successfully.');
    } catch (err) {
        console.error('[Analytics Error] Failed to render advanced sales chart:', err);
    }
}

async function deleteProduct(id) {
    if (!confirm(currentLang === 'en' ? 'Are you sure?' : 'هل أنت متأكد؟')) return;
    
    try {
        const response = await fetch(`${API_URL}/products/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: currentUser.id })
        });
        
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Delete failed');
        
        // --- Sync MySQL: Re-fetch is safest ---
        await fetchProducts();
        
        // --- Sync Favorites ---
        favorites = favorites.filter(fav => fav.id !== id);
        localStorage.setItem(`favorites_${currentUser.id}`, JSON.stringify(favorites));
        updateFavoritesUI();
        
        showToast(currentLang === 'en' ? 'Product deleted from Database!' : 'تم حذف المنتج من قاعدة البيانات!', 'success');
    } catch (err) {
        console.error('❌ MySQL Delete Error:', err);
        showToast(currentLang === 'en' ? 'Error deleting from MySQL' : 'خطأ في الحذف من قاعدة البيانات', 'error');
    }
}
window.deleteProduct = deleteProduct;

async function markAsSold(id) {
    if (!confirm(currentLang === 'en' ? 'Mark this product as sold? It will be hidden from the main page.' : 'هل أنت متأكد من تحديد هذا المنتج كمباع؟ سيتم إخفاؤه من الصفحة الرئيسية.')) return;
    
    try {
        const response = await fetch(`${API_URL}/products/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'sold', userId: currentUser.id })
        });
        
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to update status');
        
        // Update local currentUser to reflect new sales count
        if (currentUser) {
            currentUser.total_sold = (currentUser.total_sold || 0) + 1;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateAuthUI(); // Refresh the UI (Arrow and Stats)
        }
        
        // --- Sync MySQL: Re-fetch to ensure consistency ---
        await fetchProducts();
        
        // Refresh Analytics specifically
        renderSalesChart();
        
        showToast(currentLang === 'en' ? 'Product marked as sold in Database!' : 'تم تحديد المنتج كمباع في قاعدة البيانات!', 'success');
    } catch (err) {
        console.error('❌ Error updating status:', err);
        showToast(currentLang === 'en' ? 'Error updating product status' : 'خطأ في تحديث حالة المنتج', 'error');
    }
}
window.markAsSold = markAsSold;

async function openEditModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('editProductId').value = product.id;
    document.getElementById('editPartName').value = currentLang === 'en' ? product.name_en : product.name_ar;
    document.getElementById('editPartPrice').value = product.price;
    document.getElementById('editPartCategory').value = product.category;
    document.getElementById('editPartCondition').value = product.condition;
    
    if (el.editImagePreview) {
        el.editImagePreview.innerHTML = `<img src="${product.image}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;">`;
    }
    
    if (el.editModal) el.editModal.style.display = 'block';
}
window.openEditModal = openEditModal;

// Initialize Edit Modal Listeners
if (el.closeEdit) {
    el.closeEdit.onclick = () => el.editModal.style.display = 'none';
}

const editPartImage = document.getElementById('editPartImage');
if (editPartImage) {
    editPartImage.onchange = async function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = async (e) => {
                const compressed = await compressImage(e.target.result);
                el.editImagePreview.innerHTML = `<img src="${compressed}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;">`;
            };
            reader.readAsDataURL(file);
        }
    };
}

if (el.editForm) {
    el.editForm.onsubmit = async (e) => {
        e.preventDefault();
        const id = document.getElementById('editProductId').value;
        const submitBtn = el.editForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="loader-mini"></span>';

        const updatedData = {
            userId: currentUser.id,
            name_en: document.getElementById('editPartName').value,
            name_ar: currentLang === 'ar' ? document.getElementById('editPartName').value : null,
            price: document.getElementById('editPartPrice').value,
            category: document.getElementById('editPartCategory').value,
            condition: document.getElementById('editPartCondition').value,
            image: el.editImagePreview.querySelector('img') ? el.editImagePreview.querySelector('img').src : null
        };

        try {
            const response = await fetch(`${API_URL}/products/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData)
            });

            if (response.ok) {
                showToast(currentLang === 'en' ? 'Product updated!' : 'تم تحديث المنتج بنجاح!', 'success');
                el.editModal.style.display = 'none';
                await fetchProducts();
            } else {
                const err = await response.json();
                showToast(err.error || 'Update failed', 'error');
            }
        } catch (err) {
            showToast('Server error', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    };
}

// --- Article Data ---
const articles = {
    guide_1: {
        title_en: "Choosing the Right Oil Filter",
        title_ar: "كيفية اختيار فلتر الزيت المناسب",
        image: "./assets/guide1.png",
        content_en: "Your engine's health depends on clean oil. An oil filter removes contaminants from your car engine's oil that can accumulate over time. Choosing the right one means looking at the filter media quality, the bypass valve, and the build material. Always check your car's manual for the specific micron rating required.",
        content_ar: "تعتمد صحة محركك على نظافة الزيت. يقوم فلتر الزيت بإزالة الملوثات من زيت محرك سيارتك التي يمكن أن تتراكم بمرور الوقت. اختيار الفلتر الصحيح يعني النظر في جودة مادة الفلترة، وصمام الأمان، ومواد التصنيع. تحقق دائماً من دليل سيارتك لمعرفة تصنيف الميكرون المحدد المطلوب."
    },
    guide_2: {
        title_en: "AGM vs Lead-Acid Batteries",
        title_ar: "البطاريات الجافة مقابل بطاريات الرصاص",
        image: "./assets/guide2.png",
        content_en: "AGM (Absorbent Glass Mat) batteries are more expensive but offer higher performance, faster charging, and better vibration resistance compared to standard Lead-Acid batteries. If your car has a Start-Stop system, an AGM battery is almost always required to handle the high electrical demand.",
        content_ar: "تعد بطاريات AGM أكثر تكلفة ولكنها توفر أداءً أعلى وشحناً أسرع ومقاومة أفضل للاهتزاز مقارنة ببطاريات الرصاص القياسية. إذا كانت سيارتك تحتوي على نظام Start-Stop، فإن بطارية AGM مطلوبة دائماً تقريباً للتعامل مع الطلب الكهربائي العالي."
    },
    tips: {
        title_en: "Expert Maintenance Tips",
        title_ar: "نصائح صيانة الخبراء",
        image: "./assets/threa.png",
        content_en: "Maintaining your car doesn't have to be hard. Regularly check your engine oil, monitor tire pressure, and never ignore warning lights. Proper maintenance can increase your vehicle's lifespan by up to 50% and save you from costly breakdowns.",
        content_ar: "صيانة سيارتك لا يجب أن تكون صعبة. تحقق بانتظام من زيت المحرك، وراقب ضغط الإطارات، ولا تتجاهل أبداً أضواء التحذير. يمكن للصيانة المناسبة أن تزيد من عمر سيارتك بنسبة تصل إلى 50٪ وتوفر عليك من الأعطال المكلفة."
    }
};

// --- WhatsApp Logic ---
function buyOnWhatsApp(phone, productName) {
    const message = currentLang === 'en' 
        ? `Hello, I am interested in buying: ${productName}` 
        : `مرحباً، أنا مهتم بشراء: ${productName}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

function handleProductBuy(productId) {
    if (!currentUser) {
        showLoginPrompt();
        return;
    }
    const p = (typeof products !== 'undefined' ? products : []).find(x => Number(x.id) === Number(productId))
        || (typeof favorites !== 'undefined' ? favorites : []).find(x => Number(x.id) === Number(productId));
    if (!p || !p.user_id) {
        showToast(currentLang === 'en' ? 'Seller not found for this listing' : 'مش لاقي البائع بتاع الإعلان ده', 'error');
        return;
    }
    if (Number(p.user_id) === Number(currentUser.id)) {
        showToast(currentLang === 'en' ? 'This is your own listing' : 'ده إعلانك انت', 'info');
        return;
    }
    // Opens the in-site chat with this seller; the listing travels with the message and nothing is sent automatically
    window.location.href = 'messages.html?user=' + p.user_id + '&product=' + p.id;
}
window.handleProductBuy = handleProductBuy;

// --- Article Logic ---
function showArticle(articleId) {
    const article = articles[articleId];
    if (!article) return;

    const title = currentLang === 'en' ? article.title_en : article.title_ar;
    const content = currentLang === 'en' ? article.content_en : article.content_ar;

    el.articleContent.innerHTML = `
        <img src="${article.image}" alt="${title}">
        <h2>${title}</h2>
        <p>${content}</p>
        <button class="btn btn-primary" onclick="el.articleModal.style.display='none'">
            ${currentLang === 'en' ? 'Close' : 'إغلاق'}
        </button>
    `;
    el.articleModal.style.display = 'block';
}
window.showArticle = showArticle;

// --- Favorites Logic ---
async function syncFavoritesWithDB() {
    if (!currentUser) {
        favorites = [];
        updateFavoritesUI();
        return;
    }
    
    try {
        console.log(`[Favorites] Syncing for user ${currentUser.id}...`);
        const response = await fetch(`${API_URL}/favorites/${currentUser.id}`);
        if (!response.ok) throw new Error('Failed to fetch favorites');
        const favoriteIds = await response.json();
        
        console.log(`[Favorites] IDs from DB:`, favoriteIds);
        
        // Map IDs to actual product objects from the global products list
        // Use Number() to ensure type matching
        favorites = favoriteIds.map(id => products.find(p => Number(p.id) === Number(id))).filter(p => p !== undefined);
        
        console.log(`[Favorites] Matched products:`, favorites.length);
        
        // Update LocalStorage for immediate use across tabs
        localStorage.setItem(`favorites_${currentUser.id}`, JSON.stringify(favorites));
        updateFavoritesUI();
    } catch (err) {
        console.error('Error syncing favorites:', err);
        // Fallback to LocalStorage if DB fails
        favorites = readStoredJSON(`favorites_${currentUser.id}`, []) || [];
        updateFavoritesUI();
    }
}

async function toggleFavorite(id) {
    if (!currentUser) {
        showLoginPrompt();
        return;
    }

    // Ensure id is a number for comparison
    const targetId = Number(id);
    const index = favorites.findIndex(f => Number(f.id) === targetId);
    const isAdding = index === -1;
    
    console.log(`[Favorite] ${isAdding ? 'Adding' : 'Removing'} product ID: ${targetId} for user: ${currentUser.id}`);
    
    try {
        if (isAdding) {
            // Adding: Call API
            const response = await fetch(`${API_URL}/favorites`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: currentUser.id, productId: targetId })
            });
            if (!response.ok) throw new Error('Failed to add favorite');
            
            const product = products.find(p => Number(p.id) === targetId);
            if (product) favorites.push(product);
        } else {
            // Removing: Call API
            const response = await fetch(`${API_URL}/favorites/${currentUser.id}/${targetId}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to remove favorite');
            
            favorites.splice(index, 1);
        }

        // Update storage and refresh BOTH Grid and Modal UI
        localStorage.setItem(`favorites_${currentUser.id}`, JSON.stringify(favorites));
        updateFavoritesUI();
        
        // Re-render current view to update heart icon state
        if (el.userListings && (window.location.pathname.includes('dashboard.html') || document.getElementById('userListings'))) {
            renderDashboard();
        } else if (el.productsGrid) {
            renderProducts(el.searchInput ? el.searchInput.value : '');
        }

        showToast(isAdding ? 
            (currentLang === 'en' ? 'Added to favorites' : 'تمت الإضافة للمفضلة') : 
            (currentLang === 'en' ? 'Removed from favorites' : 'تم الحذف من المفضلة'), 'success');

    } catch (err) {
        console.error('Error toggling favorite:', err);
        showToast(currentLang === 'en' ? 'Error updating favorites' : 'خطأ في تحديث المفضلات', 'error');
    }
}

// Make globally accessible for onclick events
window.toggleFavorite = toggleFavorite;
window.syncFavoritesWithDB = syncFavoritesWithDB;

function updateFavoritesUI() {
    if (el.favoritesCount) {
        const count = favorites.length;
        el.favoritesCount.textContent = count;
        // Make sure it's always flex and visible
        el.favoritesCount.style.display = 'flex';
        // Optional: add a class if count is 0 to style it differently
        if (count === 0) {
            el.favoritesCount.style.opacity = '0.7';
        } else {
            el.favoritesCount.style.opacity = '1';
        }
    }
    renderFavorites();
    updateTradingIndicator(); // Also update trading indicator
}

async function updateTradingIndicator() {
    const salesVal = document.getElementById('totalSalesCount');
    const arrow = document.getElementById('tradingArrow');
    if (!salesVal || !arrow) return;

    try {
        let total = 0;
        
        // If we are on dashboard, show user-specific sales
        if (window.location.pathname.includes('dashboard.html') && currentUser) {
            total = currentUser.total_sold || 0;
        } else {
            // Otherwise show global sales
            const response = await fetch(`${API_URL}/sales/total`);
            const data = await response.json();
            total = data.total || 0;
        }

        // Animate counter
        const current = parseInt(salesVal.textContent) || 0;
        if (total > current) {
            let start = current;
            const duration = 1500;
            const startTime = performance.now();

            function animate(now) {
                const progress = Math.min((now - startTime) / duration, 1);
                const value = Math.floor(progress * (total - start) + start);
                salesVal.textContent = value;
                if (progress < 1) requestAnimationFrame(animate);
            }
            requestAnimationFrame(animate);
        } else {
            salesVal.textContent = total;
        }

        // Update Arrow width: 1% per sale as requested ("point by point")
        const maxWidth = 100;
        const widthPerSale = 1; // 1% per sale
        const finalWidth = Math.min(total * widthPerSale, maxWidth);
        arrow.style.width = `${finalWidth}%`;

        // Update last sale time text
        const timeEl = document.getElementById('lastSaleTime');
        if (timeEl) {
            if (window.location.pathname.includes('dashboard.html')) {
                timeEl.textContent = currentLang === 'ar' ? 'تحديث تلقائي' : 'Real-time update';
            } else {
                timeEl.textContent = currentLang === 'ar' ? 'تم التحديث الآن' : 'Just updated';
            }
        }
    } catch (err) {
        console.error('Failed to update trading indicator:', err);
    }
}

function renderFavorites() {
    if (!el.favoritesList) return;
    el.favoritesList.innerHTML = '';

    if (favorites.length === 0) {
        el.favoritesList.innerHTML = `<p class="no-favorites" data-i18n="no_favorites">${translations[currentLang].no_favorites}</p>`;
        return;
    }

    favorites.forEach(f => {
        const name = currentLang === 'en' ? f.name_en : f.name_ar;
        const item = document.createElement('div');
        item.className = 'fav-item';
        item.innerHTML = `
            <img src="${f.image}" alt="${name}">
            <div class="fav-item-info">
                <h4>${name}</h4>
                <p class="product-price">${formatPrice(f.price)}</p>
                <div class="fav-item-meta">
                    <span>👤 ${f.seller_name || 'Guest'}</span>
                </div>
            </div>
            <div class="fav-item-actions">
                <button class="btn btn-primary btn-sm" onclick="handleProductBuy(${f.id})" data-i18n="btn_buy">
                    ${translations[currentLang].btn_buy}
                </button>
                <button class="btn-icon delete-fav" onclick="toggleFavorite(${f.id})">🗑️</button>
            </div>
        `;
        el.favoritesList.appendChild(item);
    });
}

// --- Search & Autocomplete ---
function handleSearch(input, suggestionsBox) {
    if (!input || !suggestionsBox) return;
    
    const query = input.value.trim();
    if (!query) {
        suggestionsBox.style.display = 'none';
        renderProducts();
        return;
    }

    const matches = products.filter(p => productMatchesQuery(p, query)).slice(0, 5);

    if (matches.length > 0) {
        suggestionsBox.innerHTML = matches.map(p => {
            const name = currentLang === 'en' ? p.name_en : p.name_ar;
            return `<div class="suggestion-item" onclick="selectSuggestion('${name}', '${input.id}')">${name}</div>`;
        }).join('');
        suggestionsBox.style.display = 'block';
    } else {
        suggestionsBox.style.display = 'none';
    }
    renderProducts(query);
}

window.selectSuggestion = (name, inputId) => {
    const input = document.getElementById(inputId);
    if (input) input.value = name;
    
    if (el.searchSuggestions) el.searchSuggestions.style.display = 'none';
    if (el.mobileSearchSuggestions) el.mobileSearchSuggestions.style.display = 'none';
    
    renderProducts(name);
};

function updateUploadCounter() {
    return;
}

// --- Chatbot Logic ---
function initChatbot() {
    let lastTopic = null;

    const chatbotData = {
        welcomeMessage: `أهلاً بك في مساعد AutoParts Hub! 👋<br>عايزني أساعدك في إيه؟ اكتب الرقم المناسب:<br><br>
            1️⃣ - إزاي أرفع منتج للبيع؟<br>
            2️⃣ - إزاي أشتري قطعة أو أتواصل مع البائع؟<br>
            3️⃣ - إزاي أبحث عن قطع غيار؟<br>
            4️⃣ - الدعم الفني وتواصل مع الإدارة.<br>
            5️⃣ - الأمان وسياسة الموقع.<br>
            6️⃣ - طرق الدفع المتوفرة.`,
        
        menuOptions: {
            "1": {
                answer: "لرفع منتج، سجل دخولك أولاً، ثم اضغط على زر 'رفع منتج جديد' في الصفحة الرئيسية أو لوحة التحكم، واملاً بيانات القطعة وصورتها.",
                detail: "تأكد من اختيار صورة واضحة وكتابة سعر مناسب ورقم واتساب صحيح لسهولة التواصل. سيظهر منتجك في الصفحة الرئيسية فوراً بعد الرفع."
            },
            "2": {
                answer: "عند الضغط على 'شراء الآن'، سيتم فتح محادثة واتساب مباشرة مع البائع مع رسالة مجهزة باسم القطعة.",
                detail: "هذه الميزة تسهل عليك التفاوض المباشر مع صاحب المنتج دون وسيط. تأكد من وجود تطبيق واتساب مثبت على جهازك."
            },
            "3": {
                answer: "استخدم شريط البحث في الأعلى واكتب اسم القطعة، أو يمكنك سؤالي هنا مباشرة بكتابة 'بحث عن' وبعدها اسم القطعة.",
                detail: "نظام البحث لدينا ذكي ويقترح عليك الكلمات بمجرد البدء في الكتابة. جرب كتابة اسم القطعة باللغة العربية أو الإنجليزية."
            },
            "4": {
                answer: "يمكنك التواصل مع إدارة الموقع مباشرة عبر البريد الإلكتروني mahmoud.hosni.24114@gmail.com أو الاتصال بنا على 01093496054.",
                detail: "تواصل مع محمود حسني للحصول على أي دعم فني أو استفسارات. نحن متاحون للرد على استفساراتكم على مدار الساعة."
            },
            "5": {
                answer: "نحن نولي أهمية قصوى للأمان. جميع بياناتك مشفرة، وكلمات المرور لا تُخزن بشكل نصي، واتصالك بالموقع محمي بالكامل.",
                detail: "نستخدم بروتوكولات حماية متطورة (Helmet & Bcrypt) لضمان عدم وصول أي شخص لبياناتك الشخصية."
            },
            "6": {
                answer: "الدفع يتم بالاتفاق المباشر بينك وبين البائع (غالباً كاش عند الاستلام). الموقع لا يتدخل في عملية الدفع حالياً.",
                detail: "نحن مجرد وسيط يربط البائع بالمشتري. ننصح دائماً بمعاينة القطعة جيداً قبل دفع ثمنها لضمان حقك."
            }
        },

        greetings: ["اهلا", "مرحبا", "سلام", "hi", "hello", "hey", "صباح الخير", "مساء الخير", "يا بوت", "يا ذكي"],
        followups: ["وضح", "اكتر", "explain", "more", "عيد", "تاني", "اعدها", "عدها"],
        fallbacks: [
            "أنا متخصص في الرد بالأرقام لتسهيل الخدمة! اختر رقم من القائمة أو اسألني سؤالاً واضحاً.",
            "عذراً، لم أفهم ذلك. هل تود رؤية القائمة الرئيسية مرة أخرى؟ اكتب 'قائمة'.",
        ]
    };

    const chatWindow = document.getElementById('chatbotWindow');
    const chatInput = document.getElementById('chatInput');
    const chatBody = document.getElementById('chatBody');
    const sendBtn = document.getElementById('chatSend');
    const toggleBtn = document.getElementById('chatbotToggle');

    const closeChatBtn = document.getElementById('closeChat');

    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const isVisible = chatWindow.style.display === 'flex';
        chatWindow.style.display = isVisible ? 'none' : 'flex';
        if (!isVisible) {
            chatInput.focus();
            if (chatBody.children.length <= 1) {
                addMessage(chatbotData.welcomeMessage, 'bot', true);
            }
        }
    });

    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            chatWindow.style.display = 'none';
        });
    }

    function addMessage(text, type, isHtml = false) {
        const msg = document.createElement('div');
        msg.className = `chat-msg ${type}`;
        if (isHtml) msg.innerHTML = text;
        else msg.textContent = text;
        chatBody.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function showTypingIndicator() {
        const typing = document.createElement('div');
        typing.className = 'chat-msg bot typing';
        typing.id = 'typingIndicator';
        typing.innerHTML = '<span>.</span><span>.</span><span>.</span>';
        chatBody.appendChild(typing);
        chatBody.scrollTop = chatBody.scrollHeight;
        return typing;
    }

    async function handleChat() {
        const rawText = chatInput.value.trim();
        if (!rawText) return;
        const text = rawText.toLowerCase();

        addMessage(rawText, 'user');
        chatInput.value = '';

        const indicator = showTypingIndicator();

        setTimeout(async () => {
            indicator.remove();
            let response = "";

            // 1. Check for Number-based Menu Input
            if (chatbotData.menuOptions[text]) {
                response = chatbotData.menuOptions[text].answer;
                lastTopic = text;
            } 
            // 2. Check for Greetings or Menu Request
            else if (chatbotData.greetings.some(g => text.includes(g)) || text.includes("قائمة") || text.includes("menu")) {
                response = chatbotData.welcomeMessage;
            }
            // 3. Product Search Integration (Live Search)
            else if (text.includes("بحث عن") || text.includes("search for") || text.includes("عندكم") || text.includes("فين")) {
                const query = text.replace(/بحث عن|search for|عندكم|فين|عايز|موجود/g, "").trim();
                if (query.length > 2) {
                    try {
                        const res = await fetch(`${API_URL}/products`);
                        const products = await res.json();
                        const found = products.filter(p => 
                            p.name_en.toLowerCase().includes(query) || 
                            p.name_ar.toLowerCase().includes(query)
                        );
                        if (found.length > 0) {
                            const count = found.length;
                            const items = found.slice(0, 2).map(p => `• ${currentLang === 'ar' ? p.name_ar : p.name_en} (${p.price}$)`).join('<br>');
                            response = `لقد وجدت ${count} منتجاً يطابق بحثك لـ "${query}":<br>${items}${count > 2 ? '<br>...والمزيد متوفر في الموقع' : ''}`;
                        } else {
                            response = `عذراً، لم أجد قطع غيار مطابقة لـ "${query}". هل تريد رؤية القائمة؟`;
                        }
                    } catch (e) { response = "حدث خطأ أثناء البحث. جرب مرة أخرى."; }
                } else {
                    response = "اكتب اسم القطعة التي تبحث عنها بعد كلمة 'بحث عن'.";
                }
            }
            // 4. Follow-up Logic
            else if (chatbotData.followups.some(f => text.includes(f)) && lastTopic) {
                const topic = chatbotData.menuOptions[lastTopic];
                response = `بالتأكيد! إليك توضيح أكثر: ${topic.detail}`;
            }
            // 5. Default Fallback + Show Menu
            else {
                response = chatbotData.fallbacks[Math.floor(Math.random() * chatbotData.fallbacks.length)] + "<br><br>" + chatbotData.welcomeMessage;
            }

            addMessage(response, 'bot', true);
        }, 800);
    }

    sendBtn.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });
}

// --- Event Listeners ---
function setupEventListeners() {
    console.log('--- Setting up Event Listeners ---');
    
    if (el.langToggle) {
        el.langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            updateLanguage();
        });
    }

    if (el.themeToggle) {
        el.themeToggle.addEventListener('click', () => {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            updateTheme();
        });
    }

    if (el.searchInput) {
        el.searchInput.addEventListener('input', () => handleSearch(el.searchInput, el.searchSuggestions));
    }
    
    if (el.mobileSearchInput) {
        el.mobileSearchInput.addEventListener('input', () => handleSearch(el.mobileSearchInput, el.mobileSearchSuggestions));
    }

    if (el.openFavorites) el.openFavorites.addEventListener('click', () => el.favoritesModal.style.display = 'block');
    if (el.closeFavorites) el.closeFavorites.addEventListener('click', () => el.favoritesModal.style.display = 'none');
    if (el.closeArticle) el.closeArticle.addEventListener('click', () => el.articleModal.style.display = 'none');

    // Open Upload Modal Buttons (Unified)
    const attachOpenUpload = () => {
        const btns = document.querySelectorAll('#openUploadBtn, #openUploadBtnHome, .open-upload-btn');
        btns.forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                console.log('Open Upload Clicked');
                if (!currentUser) {
                    showToast(translations[currentLang].please_login_upload, 'info');
                    setTimeout(() => window.location.href = 'login.html', 1500);
                    return;
                }

                // Listings belong to shops. An individual browses only.
                if (currentUser.account_type !== 'shop') {
                    showToast(translations[currentLang].shop_only_listings, 'info');
                    return;
                }

                // Check Daily Limit before opening
                const today = new Date().toLocaleDateString('en-CA');
                const lastDate = currentUser.last_upload_date ? new Date(currentUser.last_upload_date).toLocaleDateString('en-CA') : '';
                const count = (lastDate === today) ? (currentUser.upload_count_today || 0) : 0;

                if (count >= 5) {
                    showToast(translations[currentLang].daily_limit_reached, 'error');
                    return;
                }

                if (el.uploadModal) {
                    el.uploadModal.style.display = 'block';
                    updateUploadCounter();
                }
            };
        });
    };
    attachOpenUpload();

    if (el.closeUpload) {
        el.closeUpload.addEventListener('click', () => {
            el.uploadModal.style.display = 'none';
            const preview = document.getElementById('imagePreview');
            if (preview) {
                preview.style.display = 'none';
                preview.innerHTML = '';
            }
        });
    }

    // Dashboard Tabs
    if (el.showProfileBtn) {
        el.showProfileBtn.addEventListener('click', (e) => {
            e.preventDefault();
            el.profileSection.style.display = 'block';
            el.listingsSection.style.display = 'none';
            if (el.requestsSection) el.requestsSection.style.display = 'none';
            el.showProfileBtn.classList.add('active');
            el.showListingsBtn.classList.remove('active');
            if (el.showRequestsBtn) el.showRequestsBtn.classList.remove('active');
            initShopPhotoUpload();
            loadShopPhotos();
        });
    }

    if (el.showListingsBtn) {
        el.showListingsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            el.profileSection.style.display = 'none';
            el.listingsSection.style.display = 'block';
            if (el.requestsSection) el.requestsSection.style.display = 'none';
            el.showListingsBtn.classList.add('active');
            el.showProfileBtn.classList.remove('active');
            if (el.showRequestsBtn) el.showRequestsBtn.classList.remove('active');
        });
    }

    if (el.showRequestsBtn) {
        el.showRequestsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (el.requestsSection) el.requestsSection.style.display = 'block';
            el.listingsSection.style.display = 'none';
            el.profileSection.style.display = 'none';
            el.showRequestsBtn.classList.add('active');
            el.showListingsBtn.classList.remove('active');
            el.showProfileBtn.classList.remove('active');
            renderUserRequests();
        });
    }

    async function renderUserRequests() {
        if (!el.userRequestsList) return;
        el.userRequestsList.innerHTML = '<div class="loader-mini"></div>';
        
        try {
            const response = await fetch(`${API_URL}/requests`);
            const allRequests = await response.json();
            const userRequests = allRequests.filter(r => r.user_id === currentUser.id);
            
            el.userRequestsList.innerHTML = '';
            if (userRequests.length === 0) {
                el.userRequestsList.innerHTML = `<p style="padding:20px; text-align:center; opacity:0.7;">${translations[currentLang].no_requests}</p>`;
                return;
            }

            userRequests.forEach(r => {
                const item = document.createElement('div');
                item.className = 'fav-item';
                item.innerHTML = `
                    <div class="fav-item-info" style="flex:1;">
                        <h4 style="margin:0;">${r.part_name}</h4>
                        <p style="color:var(--primary-color); font-size:0.8rem; margin:5px 0;">${translations[currentLang][`cat_${r.category}`] || r.category}</p>
                        <p style="font-size:0.9rem; color:var(--text-muted); margin:0;">${r.details}</p>
                    </div>
                    <div class="dashboard-actions">
                        <button class="btn btn-danger btn-sm" onclick="deleteUserRequest(${r.id})">${currentLang === 'ar' ? 'حذف الطلب' : 'Delete Request'}</button>
                    </div>
                `;
                el.userRequestsList.appendChild(item);
            });
        } catch (err) {
            console.error('Error rendering user requests:', err);
            el.userRequestsList.innerHTML = '<p>Error loading requests.</p>';
        }
    }

    window.deleteUserRequest = async (id) => {
        if (!confirm(currentLang === 'ar' ? 'هل تريد حذف هذا الطلب؟' : 'Delete this request?')) return;
        try {
            const response = await fetch(`${API_URL}/requests/${id}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: currentUser.id })
            });
            if (response.ok) {
                showToast(currentLang === 'ar' ? 'تم الحذف' : 'Deleted', 'success');
                renderUserRequests();
            }
        } catch (err) {
            showToast('Error deleting', 'error');
        }
    };

    // Profile Image Update
    if (el.profileImgInput) {
        el.profileImgInput.addEventListener('change', async function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = async (e) => {
                    try {
                        showLoading();
                        const compressed = await compressImage(e.target.result, 400, 0.7);
                        if (el.userAvatar) el.userAvatar.src = compressed;
                        await saveProfile(compressed);
                    } catch (err) {
                        console.error('Avatar update error:', err);
                    } finally {
                        hideLoading();
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Profile Form Submit
    if (el.profileForm) {
        el.profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await saveProfile();
        });
    }

    // Change password (dashboard > profile settings)
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const currentPwdEl = document.getElementById('currentPassword');
            const newPwdEl = document.getElementById('newPassword');
            const confirmPwdEl = document.getElementById('confirmNewPassword');
            const msgEl = document.getElementById('passwordMsg');
            const currentPwd = currentPwdEl ? currentPwdEl.value : '';
            const newPwd = newPwdEl ? newPwdEl.value : '';
            const confirmPwd = confirmPwdEl ? confirmPwdEl.value : '';

            const showMsg = (text, ok) => {
                if (!msgEl) return;
                msgEl.textContent = text;
                msgEl.className = ok ? 'profile-success' : 'profile-error';
                msgEl.style.display = 'block';
            };

            if (newPwd.length < 6) {
                return showMsg(currentLang === 'en' ? 'Password must be at least 6 characters.' : 'كلمة المرور لازم تكون 6 حروف على الأقل.', false);
            }
            if (newPwd !== confirmPwd) {
                return showMsg(currentLang === 'en' ? 'The two passwords do not match.' : 'كلمتا المرور غير متطابقتين.', false);
            }

            const me = JSON.parse(localStorage.getItem('currentUser') || 'null');
            if (!me || !me.id) {
                return showMsg(currentLang === 'en' ? 'Please log in again.' : 'سجّل الدخول تاني.', false);
            }

            try {
                const res = await fetch(`${API_URL}/users/${me.id}/password`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ current_password: currentPwd, new_password: newPwd })
                });
                const data = await res.json().catch(() => ({}));
                if (!res.ok) {
                    throw new Error(data.error || (currentLang === 'en' ? 'Could not update password.' : 'مش قادرين نحدّث كلمة المرور.'));
                }
                showMsg(currentLang === 'en' ? 'Password updated.' : 'تم تحديث كلمة المرور.', true);
                passwordForm.reset();
            } catch (err) {
                const raw = err.message || '';
                const friendly = raw === 'Current password is incorrect'
                    ? (currentLang === 'en' ? 'Current password is incorrect.' : 'كلمة المرور الحالية غلط.')
                    : raw;
                showMsg(friendly, false);
            }
        });
    }

    // Auth Forms
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        console.log('[Auth] Login form found and listener attached.');
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            console.log('[Auth] Login form submitted.');
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            
            const email = emailInput ? emailInput.value.trim() : "";
            const password = passwordInput ? passwordInput.value : "";

            try {
                showLoading();
                const payload = { email, password };
                console.log('[Auth] Attempting login with:', email);
                
                const response = await fetch(`${API_URL}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                console.log(`[Auth] Login status: ${response.status}`);
                
                const contentType = response.headers.get("content-type");
                let data;
                if (contentType && contentType.indexOf("application/json") !== -1) {
                    data = await response.json();
                } else {
                    const text = await response.text();
                    console.error('[Auth] Server returned non-JSON response:', text);
                    throw new Error(currentLang === 'ar' ? 'حدث خطأ في السيرفر (رد غير صالح)' : 'Server error (Invalid response)');
                }
                
                if (!response.ok) {
                    console.error('[Auth] Login failed:', data.error);
                    throw new Error(data.error || 'Login failed');
                }

                console.log('[Auth] Login successful. Saving user data.');
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                showToast(currentLang === 'en' ? 'Login successful!' : 'تم تسجيل الدخول بنجاح!', 'success');
                setTimeout(() => window.location.href = 'index.html', 1000);
            } catch (err) {
                console.error('[Auth] Login error caught:', err);
                showToast(err.message, 'error');
            } finally {
                hideLoading();
            }
        });
    }

    const accountTypeSelect = document.getElementById('regAccountType');
    if (accountTypeSelect) {
        const shopGroup = document.getElementById('regShopNameGroup');
        const syncShopField = () => {
            if (shopGroup) shopGroup.style.display = accountTypeSelect.value === 'shop' ? 'block' : 'none';
        };
        accountTypeSelect.addEventListener('change', syncShopField);
        syncShopField();
    }

    if (registerForm) {
        console.log('[Auth] Register form found and listener attached.');
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            console.log('[Auth] Register form submitted.');
            const nameInput = document.getElementById('regName');
            const emailInput = document.getElementById('regEmail');
            const phoneInput = document.getElementById('regPhone');
            const passwordInput = document.getElementById('regPassword');
            const confirmInput = document.getElementById('confirmPassword');

            const full_name = nameInput ? nameInput.value.trim() : "";
            const email = emailInput ? emailInput.value.trim() : "";
            const phone = phoneInput ? phoneInput.value.trim() : "";
            const password = passwordInput ? passwordInput.value : "";
            const confirm = confirmInput ? confirmInput.value : "";
            const typeSelect = document.getElementById('regAccountType');
            const shopNameInput = document.getElementById('regShopName');
            const account_type = typeSelect ? typeSelect.value : 'individual';
            const shop_name = shopNameInput ? shopNameInput.value.trim() : "";

            if (account_type === 'shop' && !shop_name) {
                showToast(currentLang === 'ar' ? 'اكتب اسم المحل أو الورشة.' : 'Please write the shop name.', 'error');
                return;
            }

            console.log(`[Auth] Register attempt: Name="${full_name}", Email="${email}", Phone="${phone}"`);

            if (!full_name || !email || !password) {
                showToast(currentLang === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة!' : 'Please fill all required fields!', 'error');
                return;
            }

            if (password !== confirm) {
                showToast(translations[currentLang]?.pass_mismatch || 'Passwords do not match', 'error');
                return;
            }

            try {
                showLoading();
                const payload = { full_name, email, phone, password, account_type, shop_name };
                console.log('[Auth] Sending registration payload:', payload);
                
                const response = await fetch(`${API_URL}/register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                console.log(`[Auth] Register status: ${response.status}`);
                
                const contentType = response.headers.get("content-type");
                let data;
                if (contentType && contentType.indexOf("application/json") !== -1) {
                    data = await response.json();
                } else {
                    const text = await response.text();
                    console.error('[Auth] Server returned non-JSON response during registration:', text);
                    throw new Error(currentLang === 'ar' ? 'حدث خطأ في السيرفر أثناء التسجيل' : 'Server error during registration');
                }
                
                if (!response.ok) {
                    console.error('[Auth] Registration failed:', data.error);
                    throw new Error(data.error || 'Registration failed');
                }

                console.log('[Auth] Registration successful.');
                showToast(currentLang === 'en' ? 'Registration successful! Redirecting...' : 'تم التسجيل بنجاح! جاري التحويل...', 'success');
                setTimeout(() => window.location.href = 'login.html', 1500);
            } catch (err) {
                console.error('[Auth] Register error caught:', err);
                showToast(err.message, 'error');
            } finally {
                hideLoading();
            }
        });
    }


    if (el.showAllBtn) {
        el.showAllBtn.addEventListener('click', () => {
            showAllMode = !showAllMode;
            renderProducts();
            if (!showAllMode) {
                document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    window.addEventListener('click', (e) => {
        if (el.favoritesModal && e.target === el.favoritesModal) el.favoritesModal.style.display = 'none';
        if (el.uploadModal && e.target === el.uploadModal) el.uploadModal.style.display = 'none';
    });
}

// --- Shop Photos (profile pictures of the shop/workshop) ---
async function loadShopPhotos() {
    const grid = document.getElementById('shopPhotosEditorGrid');
    if (!grid || !currentUser) return;
    try {
        const response = await fetch(`${API_URL}/shop-photos/${currentUser.id}`);
        const photos = await response.json();
        if (!Array.isArray(photos) || photos.length === 0) {
            grid.innerHTML = `<p class="muted" data-i18n="no_shop_photos">${translations[currentLang].no_shop_photos || 'No shop photos yet.'}</p>`;
            return;
        }
        grid.innerHTML = photos.map(photo => `
            <div class="shop-photo" style="position:relative;">
                <img src="${photo.image}" alt="${photo.caption || ''}">
                <button type="button" class="btn btn-danger btn-sm" style="position:absolute; top:6px; left:6px; padding:2px 8px;" onclick="deleteShopPhoto(${photo.id})">&times;</button>
            </div>
        `).join('');
    } catch (err) {
        console.warn('Could not load shop photos:', err);
    }
}
window.loadShopPhotos = loadShopPhotos;

async function deleteShopPhoto(photoId) {
    if (!confirm(currentLang === 'en' ? 'Delete this photo?' : 'تحذف الصورة دي؟')) return;
    try {
        const response = await fetch(`${API_URL}/shop-photos/${photoId}`, { method: 'DELETE' });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed');
        showToast(translations[currentLang].photo_deleted, 'success');
        loadShopPhotos();
    } catch (err) {
        showToast(err.message, 'error');
    }
}
window.deleteShopPhoto = deleteShopPhoto;

function initShopPhotoUpload() {
    const input = document.getElementById('shopPhotoInput');
    if (!input || input.dataset.wired === '1') return;
    input.dataset.wired = '1';
    input.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file || !currentUser) return;
        const reader = new FileReader();
        reader.onload = async () => {
            try {
                showLoading();
                const compressed = await compressImage(reader.result, 900, 0.7);
                const response = await fetch(`${API_URL}/shop-photos`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ image: compressed })
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.error || translations[currentLang].photo_failed);
                showToast(translations[currentLang].photo_added, 'success');
                loadShopPhotos();
            } catch (err) {
                showToast(err.message, 'error');
            } finally {
                hideLoading();
                input.value = '';
            }
        };
        reader.readAsDataURL(file);
    });
}
window.initShopPhotoUpload = initShopPhotoUpload;

// --- Profile Update ---
async function saveProfile(newImg = null) {
    if (!currentUser) return;
    
    const nameEl = document.getElementById('profileName');
    const phoneEl = document.getElementById('profilePhone');
    const bioEl = document.getElementById('profileBio');
    const addressEl = document.getElementById('profileAddress');
    
    const updatedData = {
        userId: currentUser.id,
        full_name: nameEl ? nameEl.value.trim() : currentUser.full_name,
        phone: phoneEl ? phoneEl.value.trim() : currentUser.phone,
        address: addressEl ? addressEl.value.trim() : currentUser.address,
        bio: bioEl ? bioEl.value.trim() : (currentUser.bio || ""),
        profile_image: newImg || (el.userAvatar ? el.userAvatar.src : currentUser.profile_image)
    };

    try {
        showLoading();
        const response = await fetch(`${API_URL}/users/${currentUser.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Update failed');

        // Update state with verified data from server
        currentUser = { ...data.user };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Re-lock fields if they were updated
        const profilePhone = document.getElementById('profilePhone');
        if (profilePhone && profilePhone.value.trim() !== "") profilePhone.disabled = true;

        updateAuthUI();
        if (el.userListings) renderDashboard();
        syncUserLimit();
        
        showToast(translations[currentLang].profile_updated, 'success');
    } catch (err) {
        console.error('Profile update error:', err);
        showToast(translations[currentLang].update_failed, 'error');
    } finally {
        hideLoading();
    }
}

// --- Upload Logic ---
// --- Scroll Reveal & Navbar Logic ---
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.section-reveal');
    revealElements.forEach(el => observer.observe(el));

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// --- Upload Logic ---
function initUploadLogic() {
    console.log('--- Initializing Upload Logic ---');
    const partImageInput = document.getElementById('partImage');
    const uploadForm = document.getElementById('uploadForm');
    const imagePreview = document.getElementById('imagePreview');

    if (partImageInput) {
        partImageInput.onchange = function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    if (imagePreview) {
                        imagePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                        imagePreview.style.display = 'block';
                    }
                };
                reader.readAsDataURL(file);
            }
        };
    }

    if (uploadForm) {
        console.log('✅ Upload Form Found, Attaching Listener');
        uploadForm.onsubmit = async (e) => {
            e.preventDefault();
            console.log('--- Upload Form Submitted ---');
            
            if (!currentUser) {
                console.error('Upload Error: No current user found');
                showToast(translations[currentLang].please_login_upload, 'error');
                return;
            }

            // Final check for Daily Limit
            const today = new Date().toLocaleDateString('en-CA');
            const lastDate = currentUser.last_upload_date ? new Date(currentUser.last_upload_date).toLocaleDateString('en-CA') : '';
            const count = (lastDate === today) ? (currentUser.upload_count_today || 0) : 0;

            if (count >= 5) {
                showToast(translations[currentLang].daily_limit_reached, 'error');
                if (el.uploadModal) el.uploadModal.style.display = 'none';
                return;
            }

            const name = document.getElementById('partName').value.trim();
            const price = parseFloat(document.getElementById('partPrice').value);
            const category = document.getElementById('partCategory').value;
            const conditionEl = document.getElementById('partCondition');
            const condition = conditionEl ? conditionEl.value : 'New';

            console.log('Form Data:', { name, price, category, condition });

            if (!name || isNaN(price)) {
                showToast(currentLang === 'en' ? 'Please fill all fields!' : 'يرجى ملء جميع الحقول!', 'error');
                return;
            }

            const submitBtn = uploadForm.querySelector('button[type="submit"]');
            const fileInput = document.getElementById('partImage');
            const file = fileInput.files[0];
            
            if (!file) {
                showToast(currentLang === 'en' ? 'Please select an image!' : 'يرجى اختيار صورة!', 'error');
                return;
            }

            if (submitBtn.disabled) return;
            submitBtn.disabled = true;
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = currentLang === 'en' ? 'Uploading...' : 'جاري الرفع...';

            const reader = new FileReader();
            reader.onload = async function(event) {
                showLoading();
                try {
                    let finalImage = event.target.result;
                    if (!finalImage) {
                        showToast(currentLang === 'en' ? 'Please select an image!' : 'يرجى اختيار صورة!', 'error');
                        submitBtn.disabled = false;
                        submitBtn.textContent = originalBtnText;
                        hideLoading();
                        return;
                    }
                    try {
                        console.log('Compressing image...');
                        finalImage = await compressImage(finalImage, 800, 0.6);
                    } catch (compError) {
                        console.warn("Compression failed", compError);
                    }
                    // The database has a 10 MB cap, so one photo must stay small
                    if (finalImage.length > 300 * 1024) {
                        showToast(currentLang === 'en'
                            ? 'That photo is still too large after compressing. Please choose a smaller one (under 300 KB).'
                            : 'الصورة لسه كبيرة بعد الضغط. اختار صورة أصغر (أقل من 300 كيلوبايت).', 'error');
                        submitBtn.disabled = false;
                        submitBtn.textContent = originalBtnText;
                        hideLoading();
                        return;
                    }
                    
                    const newProduct = {
                        user_id: currentUser.id,
                        name_en: name,
                        name_ar: name,
                        price: price,
                        contact: currentUser.phone, // Auto-take from user account
                        category: category,
                        condition: condition,
                        location: currentUser.address, // Auto-take from user account
                        seller_name: currentUser.full_name, // Auto-take from user account
                        date: new Date().toISOString().split('T')[0],
                        image: finalImage, 
                        isNew: true 
                    };

                    console.log('Sending product with user data:', { 
                        seller: newProduct.seller_name, 
                        phone: newProduct.contact, 
                        loc: newProduct.location 
                    });

                    try {
                        const response = await fetch(`${API_URL}/products`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(newProduct)
                        });

                        const resData = await response.json();
                        if (!response.ok) {
                            if (response.status === 403) {
                                showToast(resData.message, 'error');
                            } else {
                                console.error('Server Error:', resData);
                                throw new Error(resData.error || 'Database failed to save product');
                            }
                            return;
                        }
                        
                        console.log('✅ Product saved successfully in DB');
                        await fetchProducts();
                        
                        // Sync limit after success
                        await syncUserLimit();
                        
                        showToast(currentLang === 'en' ? 'Product added successfully!' : 'تم إضافة المنتج بنجاح!', 'success');
                        
                        if (el.uploadModal) el.uploadModal.style.display = 'none';
                        uploadForm.reset();
                        if (imagePreview) {
                            imagePreview.style.display = 'none';
                            imagePreview.innerHTML = '';
                        }
                    } catch (dbError) {
                        console.error('❌ MySQL Save Failed:', dbError);
                        showToast(dbError.message || 'Error saving to database', 'error');
                    }
                } catch (error) {
                    console.error("Upload Error:", error);
                    showToast(currentLang === 'en' ? 'Error processing upload.' : 'خطأ في معالجة الرفع.', 'error');
                } finally {
                    hideLoading();
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            };
            reader.readAsDataURL(file);
        };
    }
}

// --- Presence heartbeat ---
// "Online now" in the owner panel means "active in the last five minutes", so a
// signed-in page tells the server it is still here, at most once every two minutes.
function startPresenceHeartbeat() {
    if (!currentUser) return;
    const ping = () => {
        if (document.visibilityState === 'hidden') return;
        fetch(API_URL + '/presence', { method: 'POST' }).catch(() => {});
    };
    setTimeout(ping, 5000);
    setInterval(ping, 120000);
}

// Ensure init runs on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('--- DOMContentLoaded ---');
    init().then(startPresenceHeartbeat).catch(err => console.error('Init Error:', err));
});
