/* =============================================
   SRISHTI YADAV — PORTFOLIO JS
   ============================================= */

/* ---------- NAVBAR: shrink on scroll ---------- */
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* ---------- HAMBURGER MENU ---------- */
const hamburger = document.getElementById('hamburger');
const navUl = document.querySelector('nav ul');

hamburger.addEventListener('click', () => {
  navUl.classList.toggle('open');
  const icon = hamburger.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
});

// Close menu when a link is clicked
navUl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navUl.classList.remove('open');
    const icon = hamburger.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-times');
  });
});

/* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

const highlightNav = () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#f0eee8';
    }
  });
};

window.addEventListener('scroll', highlightNav);

/* ---------- TYPING ANIMATION ---------- */
const typedEl = document.getElementById('typed-text');
const phrases = [
  'C++ Developer 🧑‍💻',
  'DSA Enthusiast 🧠',
  'Problem Solver ⚡',
  'Web Developer 🌐',
  'Open to Opportunities 🚀'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 90;

function typeEffect() {
  const current = phrases[phraseIndex];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 45;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 90;
  }

  if (!isDeleting && charIndex === current.length) {
    // Pause at end of word
    typingSpeed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 400;
  }

  setTimeout(typeEffect, typingSpeed);
}

// Start after a short delay
setTimeout(typeEffect, 800);

/* ---------- SCROLL REVEAL ---------- */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Slight stagger for child elements
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach(el => revealObserver.observe(el));

/* ---------- COUNT-UP ANIMATION ---------- */
const countEls = document.querySelectorAll('.ach-num[data-count]');

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        animateCount(el, target);
        countObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

countEls.forEach(el => countObserver.observe(el));

function animateCount(el, target) {
  let current = 0;
  const duration = 1500;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current) + '+';
    }
  }, 16);
}

/* ---------- SMOOTH SCROLL (fallback for older browsers) ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = nav.offsetHeight;
      const targetPosition = target.offsetTop - navHeight - 20;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});

/* ---------- SKILL PILL: click to copy ---------- */
document.querySelectorAll('.skill-pill').forEach(pill => {
  pill.setAttribute('title', 'Click to copy');
  pill.addEventListener('click', () => {
    const text = pill.textContent.trim();
    navigator.clipboard.writeText(text).then(() => {
      const original = pill.innerHTML;
      pill.innerHTML = '<i class="fas fa-check"></i> Copied!';
      pill.style.color = '#6ee7b7';
      pill.style.borderColor = 'rgba(110, 231, 183, 0.4)';
      setTimeout(() => {
        pill.innerHTML = original;
        pill.style.color = '';
        pill.style.borderColor = '';
      }, 1200);
    });
  });
});
