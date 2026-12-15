
/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen ? "&times;" : "☰";

});

// Close menu after clicking a link

const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

    });

});


/* =================================
   IMAGE CAROUSEL
================================= */

const carousel = document.querySelector(".carousel");
const slide = document.querySelector(".slide");
const images = document.querySelectorAll(".slide img");

const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const dotsContainer = document.getElementById("carousel-dots");

let currentIndex = 0;
let autoSlide;

// Create carousel dots

images.forEach(function (image, index) {

    const dot = document.createElement("button");

    dot.setAttribute("aria-label", "Go to image " + (index + 1));

    dot.addEventListener("click", function () {

        currentIndex = index;
        updateCarousel();
        restartAutoSlide();

    });

    dotsContainer.appendChild(dot);

});

const dots = dotsContainer.querySelectorAll("button");


// Update carousel

function updateCarousel() {

    slide.style.transform =
        `translateX(-${currentIndex * 100}%)`;

    dots.forEach(function (dot, index) {

        dot.classList.toggle(
            "active",
            index === currentIndex
        );

    });

}


// Next image

nextBtn.addEventListener("click", function () {

    currentIndex = (currentIndex + 1) % images.length;

    updateCarousel();

    restartAutoSlide();

});


// Previous image

prevBtn.addEventListener("click", function () {

    currentIndex =
        (currentIndex - 1 + images.length) % images.length;

    updateCarousel();

    restartAutoSlide();

});


// Automatic slideshow

function startAutoSlide() {

    autoSlide = setInterval(function () {

        currentIndex = (currentIndex + 1) % images.length;

        updateCarousel();

    }, 4000);

}


// Restart automatic slideshow

function restartAutoSlide() {

    clearInterval(autoSlide);

    startAutoSlide();

}


// Pause slideshow when mouse enters

carousel.addEventListener("mouseenter", function () {

    clearInterval(autoSlide);

});


// Resume slideshow when mouse leaves

carousel.addEventListener("mouseleave", function () {

    startAutoSlide();

});


// Start carousel

updateCarousel();

startAutoSlide();


/* =================================
   AUTOMATIC FOOTER YEAR
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
