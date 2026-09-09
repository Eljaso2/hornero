/* politica-forestal.js — thesis carousel */

// ---- Thesis carousel (Zarrilli) ----
(function() {
  const el = document.getElementById('zarrilliCarousel');
  if (!el) return;
  const track = el.querySelector('.thesis-track');
  const slides = el.querySelectorAll('.thesis-card');
  const dots = el.querySelectorAll('.thesis-dot');
  let current = 0;
  function goTo(n) {
    current = ((n % slides.length) + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }
  el.querySelector('.thesis-btn.prev').addEventListener('click', () => goTo(current - 1));
  el.querySelector('.thesis-btn.next').addEventListener('click', () => goTo(current + 1));
  dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.slide))));
})();

// ---- Section TOC scroll-spy ----
setupSectionToc('sB');
