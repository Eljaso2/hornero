/* politica-forestal.js — thesis carousels */

function initCarousel(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const track = el.querySelector('.thesis-track');
  const slides = el.querySelectorAll('.thesis-card');
  const dots = el.querySelectorAll('.thesis-dot');
  const btnPrev = el.querySelector('.thesis-btn.prev');
  const btnNext = el.querySelector('.thesis-btn.next');
  let current = 0;

  function goTo(n) {
    current = ((n % slides.length) + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  if (btnPrev) btnPrev.addEventListener('click', () => goTo(current - 1));
  if (btnNext) btnNext.addEventListener('click', () => goTo(current + 1));
  dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.slide))));

  // Touch swipe support
  let startX = 0;
  el.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  // Store for global access
  el._goTo = goTo;
  el._current = () => current;
}

document.addEventListener('DOMContentLoaded', () => {
  initCarousel('zarrilliCarousel');
  initCarousel('ross-carousel');
  initCarousel('harteneck-carousel');
  initCarousel('deguello-carousel');
  initCarousel('zarrilliDatosCarousel');
});

// ---- Section TOC scroll-spy ----
setupSectionToc('sB');
