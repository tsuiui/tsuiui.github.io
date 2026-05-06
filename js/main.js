const navLinks = document.querySelectorAll('nav a[href^="#"]');
const sections = document.querySelectorAll('.section-anchor');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-10% 0px -85% 0px' });

sections.forEach(s => observer.observe(s));

const toggle = document.querySelector('.nav-toggle');
const nav    = document.querySelector('nav');
toggle?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.addEventListener('click', e => { if (e.target.tagName === 'A') nav.classList.remove('open'); });
