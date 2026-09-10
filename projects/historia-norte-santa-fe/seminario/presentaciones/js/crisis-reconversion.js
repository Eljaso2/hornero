/* crisis-reconversion.js — policy timeline filter */

// ---- Policy timeline filter/search ----
function setupPolFilter(timelineId) {
  const container = document.getElementById(timelineId);
  if (!container) return;
  const entries = container.querySelectorAll('.pol-entry');
  const btns = container.querySelectorAll('.pol-btn');
  const search = container.querySelector('.pol-search');
  const count = container.querySelector('.pol-count');
  let activeType = 'all';

  function update() {
    let visible = 0;
    const q = search ? search.value.toLowerCase().trim() : '';
    entries.forEach(entry => {
      const matchType = activeType === 'all' || entry.dataset.type === activeType;
      const matchSearch = !q || (entry.dataset.search && entry.dataset.search.toLowerCase().includes(q));
      entry.style.display = matchType && matchSearch ? '' : 'none';
      if (matchType && matchSearch) visible++;
    });
    if (count) count.textContent = visible + ' / ' + entries.length;
  }

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeType = btn.dataset.type;
      update();
    });
  });

  if (search) search.addEventListener('input', update);
  update();
}

setupPolFilter('sDPolTimeline');

// ---- Document image carousel ----
function setupDocCarousel(carouselId) {
  const carousel = document.getElementById(carouselId);
  if (!carousel) return;
  const track = carousel.querySelector('.doc-carousel-track');
  const slides = carousel.querySelectorAll('.doc-carousel-slide');
  const btnPrev = carousel.querySelector('.doc-carousel-btn.prev');
  const btnNext = carousel.querySelector('.doc-carousel-btn.next');
  const dots = carousel.querySelectorAll('.doc-carousel-dot');
  let current = 0;
  const total = slides.length;

  function goTo(idx) {
    current = ((idx % total) + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  if (btnPrev) btnPrev.addEventListener('click', () => goTo(current - 1));
  if (btnNext) btnNext.addEventListener('click', () => goTo(current + 1));
  dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.slide))));

  // Swipe support
  let startX = 0;
  carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  carousel.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(current + (diff > 0 ? 1 : -1));
  });
}
setupDocCarousel('espionaje-carousel');
setupDocCarousel('concesiones-carousel');
setupDocCarousel('guillermina-carousel');
setupDocCarousel('gallareta-carousel');
setupDocCarousel('despoblamiento-carousel');

// ---- Section TOC scroll-spy ----
setupSectionToc('sD');
