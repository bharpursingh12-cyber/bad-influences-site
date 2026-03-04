// Smooth scroll
document.querySelectorAll('.links a, .brand, .pill, .btn').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  });
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((ent) => {
    if (ent.isIntersecting) ent.target.classList.add('is-in');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
