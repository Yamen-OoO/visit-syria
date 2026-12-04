/*
  منطق العداد (شاشة التحميل 10 ثوانٍ)
  يقوم بالعد التنازلي ثم إخفاء الشاشة وتفعيل تصفح الموقع
 */

(function () {
    const loaderHTML = `
        <div id="loading-screen" class="loading-screen">
            <div class="content">
                <div class="logo-box mb-4">
                    <img src="../images/others/loading-page.png" class="rotating-logo" alt="شعار الموقع">
                </div>
            </div>
        </div>
    `;



    document.addEventListener("DOMContentLoaded", () => {
        document.body.insertAdjacentHTML("afterbegin", loaderHTML);
        document.body.style.overflow = "hidden";


        const loadingScreen = document.getElementById("loading-screen");

        let timeLeft = 5;

        const countdownInterval = setInterval(() => {
            timeLeft--;

            if (timeLeft <= 0) {
                clearInterval(countdownInterval);

                if (loadingScreen) {
                    loadingScreen.classList.add("loading-hidden");
                }
                document.body.style.overflow = "auto";
            }
        }, 1000);
    });
})();

