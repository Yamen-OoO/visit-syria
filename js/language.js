// 1. قاموس الترجمة (أضف هنا كل نصوص موقعك باللغتين)
const translations = {
    ar: {
        nav_home: "الرئيسية",
        nav_guide: "الدليل السياحي",
        nav_store: "المنتجات",
        nav_programs: "البرامج",
        nav_services: "الخدمات",
        nav_contact: "التواصل",
        welcome_store: "أهلاً بكم في متجرنا",
        hero_title: "اقتنِ ما يميزك",
        home: "الرئيسية",
        store: "المتجر",
        secondary_title: "خذ معك ذكرياتك الجميلة من عندنا",
        details: "لدينا متجر يضم كافة المستلزمات التي تكمل تجربتك عند زيارتك لسوريا. منتجاتنا مصنوعة يدويًا بصناعة محلية عالية الجودة، وتحمل رسومات عصرية مميزة ومتنوعة. تجدونها في متجرنا الواقع في منطقة باب شرقي.",
        click_location: "انقر هنا لعرض موقع المحل.",
        Heartpiece: "قطعة في القلب",
        Heartpiece_title: "خذ قطعة من سوريا معك, تذكاراً لرحلة لا تنسى.",
        BuildStory: "ابني قصة",
        BuildStory_title: "منتجاتنا ليست تذكاراً فقط, بل قصة تحملها معك.",
        products_title: "المنتجات",
        filter_all: "الكل",
        filter_bags: "الحقائب",
        filter_sweaters: "كنزات",
        filter_prints: "مطبوعات"
    },
    en: {
        nav_home: "Home",
        nav_guide: "Guide",
        nav_store: "Store",
        nav_programs: "Programs",
        nav_services: "Services",
        nav_contact: "Contact",
        welcome_store: "Welcome to our Store",
        hero_title: "Own What Makes You Unique",
        home: "Home",
        store: "Store",
        secondary_title: "Take unforgettable memories home with you",
        details: "We have a store featuring everything you need to complete your experience when visiting Syria. Our products are locally handcrafted with high quality, showcasing unique and diverse modern designs. Find them at our shop located in the Bab Sharqi area",
        click_location: "Click here to view store location",
        Heartpiece: "A Piece in the Heart",
        Heartpiece_title: "Take a piece of Syria with you, a souvenir of an unforgettable journey.",
        BuildStory: "Build a Story",
        BuildStory_title: "Not just a keepsake, but a story to take along with you.",
        products_title: "Products",
        filter_all: "All",
        filter_bags: "Handbags",
        filter_sweaters: "Sweaters",
        filter_prints: "Prints"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const langButtons = document.querySelectorAll(".language-btn");
    const bootstrapLink = document.getElementById("bootstrap-css");

    // 2. دالة تطبيق اللغة وتحديث حالة الأزرار
    function applyLanguage(lang) {
        localStorage.setItem("site_lang", lang);

        // تحديث اتجاه ولغة الصفحة
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        // تبديل ملف Bootstrap بين RTL و LTR (إذا كان معرفاً في head)
        if (bootstrapLink) {
            bootstrapLink.href = lang === "ar"
                ? "https://jsdelivr.net"
                : "https://jsdelivr.net";
        }

        // تحديث سمة disabled للزرين (تعطيل زر اللغة النشطة وتفعيل الآخر)
        langButtons.forEach(btn => {
            const btnLang = btn.getAttribute("data-lang");
            btn.disabled = (btnLang === lang);
        });

        // ترجمة كافة النصوص التي تحمل data-i18n
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
    }

    // 3. استرجاع اللغة المحفوظة عند تحميل الصفحة
    const savedLang = localStorage.getItem("site_lang") || "ar";
    applyLanguage(savedLang);

    // 4. الاستماع للنقر على أي من الزرين
    langButtons.forEach(button => {
        button.addEventListener("click", () => {
            const selectedLang = button.getAttribute("data-lang");
            applyLanguage(selectedLang);
        });
    });
});
