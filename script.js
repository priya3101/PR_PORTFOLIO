/* script.js - small helpers for nav, scrolling and UI */

// DOM helpers
const qs = s => document.querySelector(s);
const qsa = s => Array.from(document.querySelectorAll(s));

// Mobile menu
const menuBtn = qs('#menuBtn');
const nav = qs('#nav');
menuBtn && menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuBtn.classList.toggle('open');
});

// Smooth scroll for nav links
qsa('.nav-link').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const id = a.getAttribute('href');
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile nav if open
      nav.classList.remove('open'); menuBtn.classList.remove('open');
    }
  });
});

// Highlight nav on scroll
const sectionElems = qsa('main .panel');
const navLinks = qsa('.nav-link');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = '#' + entry.target.id;
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
    }
  });
}, {threshold: 0.5});
sectionElems.forEach(s => obs.observe(s));

// back to top
const backToTop = qs('#backToTop');
backToTop.style.display = 'none';
window.addEventListener('scroll', () => {
  backToTop.style.display = (window.scrollY > 300) ? 'block' : 'none';
});
backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// theme toggle (keeps simple)
const themeToggle = qs('#themeToggle');
themeToggle && themeToggle.addEventListener('click', () => {
  if (document.documentElement.style.getPropertyValue('--accent') === '') {
    // toggle: very simple visual (you can expand)
  }
  // swap icon
  themeToggle.textContent = themeToggle.textContent === '🌙' ? '☀️' : '🌙';
});

// update year
const yearEl = qs('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
