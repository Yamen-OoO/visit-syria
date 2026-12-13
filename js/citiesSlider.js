//  const citiesSwiper = new Swiper(".another-slide-content", {
//     slidesPerView: 3,
//     spaceBetween: 25,
//     loop: true,
//     centerSlide: 'true',
//     fade: 'true',
//     pagination: {
//       clickable: true,
//       dynamicBullets: true,
//     },
//     navigation: {
//       nextEl: "#slide-container .my-next",
//       prevEl: "#slide-container .my-prev",
//     },

//     breakpoints:{
//         0: {
//             slidesPerView: 1,
//         },
//         520: {
//             slidesPerView: 2,
//         },
//         950: {
//             slidesPerView: 3,
//         },
//     },
//   });


let citiesSwiper;

function initCitiesSwiper() {
    // إذا كان السلايدر موجوداً مسبقاً، نقوم بتدميره نظيفاً قبل إعادة بنائه بالاتجاه الجديد
    if (citiesSwiper) {
        citiesSwiper.destroy(true, true);
    }

    citiesSwiper = new Swiper(".another-slide-content", {
        slidesPerView: 3,
        spaceBetween: 25,
        loop: true,
        centerSlide: true,
        fade: true,
        pagination: {
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: "#slide-container .my-next",
            prevEl: "#slide-container .my-prev",
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            520: {
                slidesPerView: 2,
            },
            950: {
                slidesPerView: 3,
            },
        },
    });
}

// 1. تشغيل السلايدر لأول مرة عند فتح الصفحة
initCitiesSwiper();

