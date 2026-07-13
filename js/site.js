/* =========================================================
   CARRUSEL DE MARCAS
========================================================= */

const track = document.querySelector(".categories-track");
const items = document.querySelectorAll(".category");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dots = document.querySelectorAll(".dot");

let index = 0;
const visible = 5;
const total = items.length;

/* =========================================================
   ACTUALIZAR CARRUSEL
========================================================= */

function updateCarousel() {

    const itemWidth = document.querySelector(".category").offsetWidth;

    track.style.transition = "transform 0.5s ease";
    track.style.transform = `translateX(-${index * itemWidth}px)`;

    updateDots();

}

/* =========================================================
   ACTUALIZAR DOTS
========================================================= */

function updateDots() {

    const maxIndex = total - visible;
    const progress = Math.round((index / maxIndex) * (dots.length - 1));

    dots.forEach((d, i) => {

        d.classList.toggle("active", i === progress);

    });

}

/* =========================================================
   BOTÓN SIGUIENTE
========================================================= */

next.addEventListener("click", () => {

    if (index < total - visible)
        index++;
    else
        index = 0;

    updateCarousel();

});

/* =========================================================
   BOTÓN ANTERIOR
========================================================= */

prev.addEventListener("click", () => {

    if (index > 0)
        index--;
    else
        index = total - visible;

    updateCarousel();

});

/* =========================================================
   CLICK EN DOTS
========================================================= */

dots.forEach((dot, i) => {

    dot.addEventListener("click", () => {

        const maxIndex = total - visible;

        index = Math.round((i / (dots.length - 1)) * maxIndex);

        updateCarousel();

    });

});


/* =========================================================
   CARRUSEL PRINCIPAL (BANNER)
========================================================= */

const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {

    let currentSlide = 0;

    /* =====================================================
       MOSTRAR SLIDE
    ===================================================== */

    function showSlide(i) {

        slides.forEach(slide => {

            slide.classList.remove("active");

        });

        slides[i].classList.add("active");

        currentSlide = i;

    }

    /* =====================================================
       SIGUIENTE
    ===================================================== */

    function nextSlide() {

        currentSlide++;

        if (currentSlide >= slides.length)
            currentSlide = 0;

        showSlide(currentSlide);

    }

    /* =====================================================
       ANTERIOR
    ===================================================== */

    function prevSlide() {

        currentSlide--;

        if (currentSlide < 0)
            currentSlide = slides.length - 1;

        showSlide(currentSlide);

    }

    /* =====================================================
       BOTONES
    ===================================================== */

    const btnNext = document.querySelector(".next-slide");
    const btnPrev = document.querySelector(".prev-slide");

    if (btnNext)
        btnNext.addEventListener("click", nextSlide);

    if (btnPrev)
        btnPrev.addEventListener("click", prevSlide);

    /* =====================================================
       CAMBIO AUTOMÁTICO (30 segundos)
    ===================================================== */

    setInterval(nextSlide, 17000);

}


/* =========================================================
   ABOUT DESPLEGABLE
========================================================= */

const aboutButton = document.getElementById("aboutToggle");
const aboutExtra = document.getElementById("aboutExtra");

if (aboutButton && aboutExtra) {

    aboutButton.addEventListener("click", () => {

        aboutExtra.classList.toggle("show");

        if (aboutExtra.classList.contains("show")) {

            aboutButton.innerHTML = "Ocultar información ▲";

        } else {

            aboutButton.innerHTML = "Conocer más ▼";

        }

    });

}