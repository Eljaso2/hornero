/* inicio-del-fin.js — carousel + map viewer + lightbox */

// ---- Carousel ----
function setupCarousel(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const track = el.querySelector('.carousel-track');
  const slides = el.querySelectorAll('.carousel-slide');
  const dots = el.querySelectorAll('.carousel-dot');
  let current = 0;
  function goTo(n) {
    current = ((n % slides.length) + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }
  el.querySelector('.carousel-btn.prev').addEventListener('click', () => goTo(current - 1));
  el.querySelector('.carousel-btn.next').addEventListener('click', () => goTo(current + 1));
  dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.slide))));
}
setupCarousel('disputaCarousel');

// ---- Map viewer: scroll between maps + click to zoom lightbox ----
document.querySelectorAll('.map-viewer').forEach(viewer => {
  const mapScroll = viewer.querySelector('.map-scroll');
  const items = viewer.querySelectorAll('.map-item');
  const dots = viewer.querySelectorAll('.map-dot');

  function updateDots() {
    const idx = Math.round(mapScroll.scrollLeft / mapScroll.clientWidth);
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }
  mapScroll.addEventListener('scroll', updateDots, { passive: true });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.index);
      mapScroll.scrollTo({ left: idx * mapScroll.clientWidth, behavior: 'smooth' });
    });
  });

  items.forEach(item => {
    item.addEventListener('click', () => {
      const lb = document.getElementById('mapLightbox');
      const img = document.getElementById('mapLightboxImg');
      img.src = item.dataset.map;
      lb.dataset.scale = '1';
      lb.dataset.tx = '0';
      lb.dataset.ty = '0';
      img.style.transform = 'translate(0px,0px) scale(1)';
      lb.classList.add('open');
    });
  });
});

// ---- Lightbox: pan + zoom ----
(function() {
  const lb = document.getElementById('mapLightbox');
  const img = document.getElementById('mapLightboxImg');
  const close = document.getElementById('mapLightboxClose');
  if (!lb || !img || !close) return;
  let scale = 1, tx = 0, ty = 0, dragging = false, startX, startY, startTx, startTy;

  function apply() { img.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`; }

  lb.addEventListener('wheel', e => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.8 : 1.25;
    scale = Math.max(0.5, Math.min(scale * delta, 20));
    apply();
  }, { passive: false });

  lb.addEventListener('mousedown', e => {
    if (e.target === close) return;
    dragging = true; startX = e.clientX; startY = e.clientY; startTx = tx; startTy = ty;
  });
  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    tx = startTx + (e.clientX - startX);
    ty = startTy + (e.clientY - startY);
    apply();
  });
  window.addEventListener('mouseup', () => { dragging = false; });

  lb.addEventListener('touchstart', e => {
    if (e.touches.length === 1) {
      dragging = true; startX = e.touches[0].clientX; startY = e.touches[0].clientY; startTx = tx; startTy = ty;
    }
  }, { passive: true });
  lb.addEventListener('touchmove', e => {
    if (!dragging || e.touches.length !== 1) return;
    tx = startTx + (e.touches[0].clientX - startX);
    ty = startTy + (e.touches[0].clientY - startY);
    apply();
  }, { passive: true });
  lb.addEventListener('touchend', () => { dragging = false; });

  function closeLb() { lb.classList.remove('open'); scale = 1; tx = 0; ty = 0; }
  close.addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
})();

// ---- Section TOC scroll-spy ----
setupSectionToc('sA');
