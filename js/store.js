const productsData = [
    {
        id: 1,
        category: "bags",
        categoryAr: "حقيبة",
        categoryEn: "bag",
        titleAr: "الحب من سوريا",
        titleEn: "Love from Syria",
        image: "./images/products/handbag_01.png"
    },
    {
        id: 2,
        category: "bags",
        categoryAr: "حقيبة",
        categoryEn: "bag",
        titleAr: "الياسمين الدمشقي",
        titleEn: "Damascene Jasmine",
        image: "./images/products/handbag_02.png"
    },
    {
        id: 3,
        category: "bags",
        categoryAr: "حقيبة",
        categoryEn: "bag",
        titleAr: "عبق الشرق",
        titleEn: "Scent of the East",
        image: "./images/products/handbag_03.png"
    },
    {
        id: 4,
        category: "sweaters",
        categoryAr: "كنزة",
        categoryEn: "Sweater",
        titleAr: "تراث الشام",
        titleEn: "Heritage of Sham",
        image: "./images/products/Sweater_01.jpg"
    },
    {
        id: 5,
        category: "sweaters",
        categoryAr: "كنزة",
        categoryEn: "Sweater",
        titleAr: "شتاء دمشق",
        titleEn: "Winter in Damascus",
        image: "./images/products/Sweater_02.jpg"
    },
    {
        id: 6,
        category: "prints",
        categoryAr: "مطبوعات",
        categoryEn: "Prints",
        titleAr: "لوحة باب شرقي",
        titleEn: "Bab Sharqi Painting",
        image: "./images/products/handbag_04.png"
    },
    {
        id: 7,
        category: "bags",
        categoryAr: "حقيبة",
        categoryEn: "bag",
        titleAr: "الحب من سوريا",
        titleEn: "Love from Syria",
        image: "./images/products/handbag_01.png"
    },
    {
        id: 8,
        category: "bags",
        categoryAr: "حقيبة",
        categoryEn: "bag",
        titleAr: "الحب من سوريا",
        titleEn: "Love from Syria",
        image: "./images/products/handbag_01.png"
    },
    {
        id: 9,
        category: "bags",
        categoryAr: "حقيبة",
        categoryEn: "bag",
        titleAr: "الحب من سوريا",
        titleEn: "Love from Syria",
        image: "./images/products/handbag_01.png"
    },
    {
        id: 10,
        category: "bags",
        categoryAr: "حقيبة",
        categoryEn: "bag",
        titleAr: "الحب من سوريا",
        titleEn: "Love from Syria",
        image: "./images/products/handbag_01.png"
    },
    {
        id: 11,
        category: "bags",
        categoryAr: "حقيبة",
        categoryEn: "bag",
        titleAr: "الحب من سوريا",
        titleEn: "Love from Syria",
        image: "./images/products/handbag_01.png"
    },
];


window.renderProducts = function (filterCategory) {
    const productsContainer = document.getElementById("products-container");
    if (!productsContainer) return;

    const currentLang = document.documentElement.lang === "en" ? "en" : "ar";

    if (!filterCategory) {
        const activeBtn = document.querySelector(".btn-filter.active");
        filterCategory = activeBtn ? activeBtn.getAttribute("data-filter") : "all";
    }

    productsContainer.innerHTML = "";

    const filteredProducts = filterCategory === "all"
        ? productsData
        : productsData.filter(product => product.category === filterCategory);

    filteredProducts.forEach(product => {
        const title = currentLang === "ar" ? product.titleAr : product.titleEn;
        const categoryName = currentLang === "ar" ? product.categoryAr : product.categoryEn;

        const productHTML = `
            <div class="col-12 col-md-6 col-lg-4 fade-in-card">
                <article class="product-card">
                    <div class="product-img-wrapper position-relative d-flex justify-content-center align-items-center mb-4">
                        <img src="${product.image}"
                             class="img-fluid position-relative"
                             alt="${title}"
                             ar-alt="${product.titleAr}"
                             en-alt="${product.titleEn}"
                             loading="lazy">
                    </div>
                    <p class="m-0 ar-font"
                       ar-content="${product.categoryAr}"
                       en-content="${product.categoryEn}">${categoryName}</p>
                    <h3 class="mb-4 ar-font ar-h3"
                        ar-content="${product.titleAr}"
                        en-content="${product.titleEn}">${title}</h3>
                </article>
            </div>
        `;
        productsContainer.insertAdjacentHTML("beforeend", productHTML);
    });
};

document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".btn-filter");

    window.renderProducts();

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const selectedFilter = button.getAttribute("data-filter");
            window.renderProducts(selectedFilter);
        });
    });

    document.addEventListener("site-language-change", () => {
        window.renderProducts();
    });
});