// Year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Smooth scroll for internal links
for (const a of document.querySelectorAll('a[href^="#"]')) {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
  })
}

// Light/Dark toggle (simple)
const btn = document.getElementById('themeToggle');
btn?.addEventListener('click', () => {
  document.body.classList.toggle('light');
});
