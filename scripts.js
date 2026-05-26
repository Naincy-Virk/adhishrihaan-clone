/* EVENTS SECTION */

const slides = document.querySelectorAll(".event-slide");
const dots = document.querySelectorAll(".dot");

const nextArrows = document.querySelectorAll(".right-arrow");
const prevArrows = document.querySelectorAll(".left-arrow");

const pastBtn = document.querySelector(".event-tabs button:first-child");
const upcomingBtn = document.querySelector(".event-tabs button:last-child");

const eventsSlider = document.querySelector(".events-slider");
const eventDots = document.querySelector(".event-dots");
const upcomingEvents = document.querySelector(".upcoming-events");

let currentSlide = 0;


/* SHOW SLIDE */

function showSlide(index){

    slides.forEach((slide)=>{
        slide.style.display = "none";
    });

    dots.forEach((dot)=>{
        dot.classList.remove("active-dot");
    });

    slides[index].style.display = "flex";
    dots[index].classList.add("active-dot");
}


/* INITIAL SLIDE */

showSlide(currentSlide);


/* NEXT BUTTON */

nextArrows.forEach((btn)=>{

    btn.addEventListener("click", ()=>{

        currentSlide++;

        if(currentSlide >= slides.length){
            currentSlide = 0;
        }

        showSlide(currentSlide);
    });

});


/* PREVIOUS BUTTON */

prevArrows.forEach((btn)=>{

    btn.addEventListener("click", ()=>{

        currentSlide--;

        if(currentSlide < 0){
            currentSlide = slides.length - 1;
        }

        showSlide(currentSlide);
    });

});


/* AUTO SLIDE */

setInterval(()=>{

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);

},4000);


/* TABS */

upcomingBtn.addEventListener("click", ()=>{

    upcomingBtn.classList.add("active-tab");
    pastBtn.classList.remove("active-tab");

    eventsSlider.style.display = "none";
    eventDots.style.display = "none";

    upcomingEvents.style.display = "block";

});


pastBtn.addEventListener("click", ()=>{

    pastBtn.classList.add("active-tab");
    upcomingBtn.classList.remove("active-tab");

    eventsSlider.style.display = "block";
    eventDots.style.display = "flex";

    upcomingEvents.style.display = "none";

});

const grantImages = document.querySelectorAll(".grant-slider img");

let currentGrant = 0;

setInterval(() => {

    grantImages[currentGrant].classList.remove("active");

    currentGrant++;

    if(currentGrant >= grantImages.length){
        currentGrant = 0;
    }

    grantImages[currentGrant].classList.add("active");

}, 3000);
const heroCarousel = new bootstrap.Carousel(
    document.querySelector("#heroCarousel"),
    {
        interval: 3000,
        ride: "carousel",
        pause: false,
        wrap: true
    }
);
/* SCROLL REVEAL */

const reveals = document.querySelectorAll(".scroll-reveal");

window.addEventListener("scroll", () => {

    reveals.forEach((section) => {

        const sectionTop = section.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if(sectionTop < windowHeight - 100){

            section.classList.add("active");

        }

    });

});