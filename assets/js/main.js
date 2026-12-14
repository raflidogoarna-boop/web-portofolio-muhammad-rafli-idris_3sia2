const root = document.documentElement;
const animalLoader = document.querySelector(".animal-loader");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function hideAnimalLoader() {
  animalLoader?.classList.add("is-hidden");
}

window.addEventListener("load", () => {
  window.setTimeout(hideAnimalLoader, prefersReducedMotion ? 200 : 2100);
});

window.setTimeout(hideAnimalLoader, 4500);

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle?.querySelector("i");
const storedTheme = localStorage.getItem("portfolio-theme");

function applyTheme(theme) {
  root.dataset.theme = theme;
  if (themeIcon) {
    themeIcon.className = theme === "light"
      ? "bi bi-sun-fill"
      : "bi bi-moon-stars-fill";
  }
  themeToggle?.setAttribute("aria-label", theme === "light" ? "Gunakan tema gelap" : "Gunakan tema terang");
}

const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
applyTheme(storedTheme || preferredTheme);

themeToggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
  applyTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.bootstrap && navbarCollapse?.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  event.stopPropagation();

  if (!contactForm.checkValidity()) {
    contactForm.classList.add("was-validated");
    formStatus.textContent = "Lengkapi semua kolom dengan benar.";
    return;
  }

  formStatus.textContent = "Terima kasih! Pesan Anda sudah siap dikirim.";
  contactForm.reset();
  contactForm.classList.remove("was-validated");
});
