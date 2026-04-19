// DARK MODE
const toggle = document.getElementById("darkModeToggle");
toggle.onclick = () => {
  document.body.classList.toggle("light");
};

// TYPING EFFECT
const text = ["Frontend Developer", "UI Designer", "Founder of Sul Tech"];
let i = 0, j = 0;
let current = "";
let isDeleting = false;

function type() {
  current = text[i];
  document.getElementById("typing").textContent =
    current.substring(0, j);

  if (!isDeleting && j < current.length) {
    j++;
  } else if (isDeleting && j > 0) {
    j--;
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) i = (i + 1) % text.length;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}
type();

// SCROLL ANIMATION
const elements = document.querySelectorAll(".card, .hero, .contact");

window.addEventListener("scroll", () => {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add("show");
    }
  });
});