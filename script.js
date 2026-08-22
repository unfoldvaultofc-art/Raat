/* ================= TYPING ANIMATION ================= */

const words = [
  "Freelancer",
  "AI Automation Specialist",
  "Writer",
  "Translator"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing");

function typingAnimation() {

  const currentWord = words[wordIndex];

  if (!deleting) {

    typingElement.textContent =
      currentWord.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typingAnimation, 1500);
      return;
    }

  } else {

    typingElement.textContent =
      currentWord.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      wordIndex++;

      if (wordIndex >= words.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(
    typingAnimation,
    deleting ? 50 : 100
  );
}

typingAnimation();


/* ================= SCROLL REVEAL ================= */

function revealOnScroll() {

  const elements = document.querySelectorAll(".reveal");

  elements.forEach(element => {

    const windowHeight = window.innerHeight;

    const elementTop =
      element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 80) {
      element.classList.add("active");
    }

  });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* ================= MOBILE MENU ================= */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});


/* CLOSE MENU AFTER CLICK */

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });

});
