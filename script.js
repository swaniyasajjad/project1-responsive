// ===== Mobile navigation toggle (with accessibility) =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked (mobile UX)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== CTA button state management =====
const ctaBtn = document.getElementById('ctaBtn');
let clicked = false;

ctaBtn.addEventListener('click', () => {
  clicked = !clicked;
  ctaBtn.textContent = clicked ? "Let's Go! 🚀" : "Get Started";
  ctaBtn.setAttribute('aria-pressed', clicked);
});

// ===== Highlight active nav link based on scroll position =====
const sections = document.querySelectorAll('main section, footer');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navAnchors.forEach(link => {
    link.removeAttribute('aria-current');
    if (link.getAttribute('href') === `#${current}`) {
      link.setAttribute('aria-current', 'page');
    }
  });
});