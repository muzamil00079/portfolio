const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const progressBar = document.getElementById("progressBar");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
document.getElementById("year").textContent = new Date().getFullYear();

// Change the picture to match the text block you are reading
const steps = [...document.querySelectorAll(".step")];
const scenes = [...document.querySelectorAll(".scene")];
function updateScene() {
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  const line = window.innerHeight * (mobile ? 0.75 : 0.55);
  let current = 0;
  steps.forEach((step, i) => { if (step.getBoundingClientRect().top < line) current = i; });
  steps.forEach((step, i) => step.classList.toggle("active", i === current));
  scenes.forEach((scene, i) => {
    scene.classList.toggle("active", i === current);
    scene.classList.toggle("past", i < current);
  });
}
window.addEventListener("scroll", updateScene, { passive: true });
window.addEventListener("resize", updateScene);
updateScene();
