fetch("../../visit-syria/components/navbar.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("navbar").innerHTML = data;

      const clockScript = document.createElement("script");
      clockScript.src = "../../visit-syria/js/clock.js";
      document.body.appendChild(clockScript);
    });

    fetch("../../visit-syria/components/citiesSlider.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("cities-slider").innerHTML = data;

       const sliderScript = document.createElement("script");
      sliderScript.src = "../../visit-syria/js/citiesSlider.js";
      document.body.appendChild(sliderScript);
    });

    fetch("../../visit-syria/components/footer.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("footer").innerHTML = data;
    });
