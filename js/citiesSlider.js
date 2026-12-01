 const citiesSwiper = new Swiper(".another-slide-content", {
    slidesPerView: 3,
    spaceBetween: 25,
    loop: true,
    centerSlide: 'true',
    fade: 'true',
    pagination: {
      clickable: true,
      dynamicBullets: true,
    },
    navigation: {
      nextEl: "#slide-container .my-next",
      prevEl: "#slide-container .my-prev",
    },

    breakpoints:{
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
