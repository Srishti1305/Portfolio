// ===== ELEMENTS =====
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");

// ===== MOBILE MENU =====
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// Close the menu after clicking a link (mobile)
links.forEach((link) =>
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ===== THEME TOGGLE (remembers your choice) =====
function setTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  themeToggle.textContent = theme === "light" ? "☀️" : "🌙";
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("theme") || "dark";
} catch (e) {}
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  setTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
});

// ===== SCROLL EFFECTS: navbar shadow, active link, back-to-top =====
window.addEventListener("scroll", () => {
  const y = window.scrollY;

  navbar.classList.toggle("scrolled", y > 50);
  backToTop.classList.toggle("show", y > 500);

  
  let current = "home";
  sections.forEach((section) => {
    if (y >= section.offsetTop - 150) current = section.id;
  });
  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
});

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== TYPING EFFECT =====
const words = ["web apps.", "full-stack projects.", "clean UIs.", "things that work."];
const typedEl = document.getElementById("typed");
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const word = words[wordIndex];
  typedEl.textContent = word.slice(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(type, 90);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, 50);
  } else {
    deleting = !deleting;
    if (!deleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, deleting ? 1400 : 300);
  }
}
type();


const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));


const MY_EMAIL = "sristiy1301@gmail.com";

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;

  document.getElementById("formStatus").textContent = "Opening your email app…";
  e.target.reset();
});

// ===== FOOTER YEAR =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== CERTIFICATE POPUP =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxMissing = document.getElementById("lightboxMissing");

document.querySelectorAll(".cert-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.getElementById("lightboxTitle").textContent = btn.dataset.title;
    lightboxImg.style.display = "";
    lightboxMissing.style.display = "none";
    lightboxImg.onerror = () => {
      lightboxImg.style.display = "none";
      lightboxMissing.style.display = "block";
    };
    lightboxImg.src = btn.dataset.img;
    lightbox.classList.add("open");
  })
);

function closeLightbox() { lightbox.classList.remove("open"); }
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
