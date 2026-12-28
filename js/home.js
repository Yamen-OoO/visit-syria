const heroImg = document.getElementById('heroImage');
const slides = [
    { src: './images/others/backgroundHome.png', alt: 'نواعير حماة والقناطر الحجرية القديمة على نهر العاصي' },
    { src: './images/others/horse.png', alt: 'نواعير حماة والقناطر الحجرية القديمة على نهر العاصي' },
    { src: './images/others/backgroundHome.png', alt: 'نواعير حماة والقناطر الحجرية القديمة على نهر العاصي' }
];

let currentSlide = 0;

setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    heroImg.src = slides[currentSlide].src;
    heroImg.alt = slides[currentSlide].alt;
}, 5000);

/* ========Buttons for images in services======== */
const guideTabs = document.querySelectorAll(".service-Row3-tab");
const guideContents = document.querySelectorAll("#guide-panel [data-content]");
const guidePanel = document.querySelector("#guide-panel");

function activateGuideTab(tab) {
    const category = tab.dataset.category;

    guideTabs.forEach(item => {
        const active = item === tab;

        item.classList.toggle("active", active);
        item.setAttribute("tabindex", active ? "0" : "-1");
        item.setAttribute("aria-selected", String(active));
    });

    guideContents.forEach(content => {
        content.hidden = content.dataset.content !== category;
    });

    guidePanel.setAttribute("aria-labelledby", tab.id);
}

guideTabs.forEach(tab => {
    tab.addEventListener("click", () => activateGuideTab(tab));
});

const initialTab = document.querySelector(
    '.service-Row3-tab[data-category="landmarks"]'
);

if (initialTab) activateGuideTab(initialTab);