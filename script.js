
// Typing Animation

const words = [
    "Web Developer",
    "Designer",
    "Creative Thinker",
    "Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const typing = document.getElementById("typing");
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// Scroll Reveal Animation

function revealAnimation() {

    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealAnimation);
revealAnimation();


// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".navbar ul");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


// Explore Button

document.getElementById("exploreBtn").addEventListener("click", () => {

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

});


// Contact Button

document.getElementById("contactBtn").addEventListener("click", () => {

    alert("Hello! Thank you for visiting my website.");

});
