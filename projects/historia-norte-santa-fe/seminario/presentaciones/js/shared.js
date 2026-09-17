/* ============================================
   SHARED JS — all pages
   ============================================ */

// === Page context detection ===
const scroller = document.getElementById('scroller');
const isHub = !!scroller;
const scrollRoot = scroller || window;

// === Scroll restoration ===
if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
if (location.hash) { history.replaceState(null, '', location.pathname + location.search); }
if (scroller) { scroller.scrollTop = 0; } else { window.scrollTo(0, 0); }

// === Nav offset ===
const nav = document.getElementById('nav');
const NAV_OFFSET = nav ? nav.offsetHeight + 8 : 0;

// === Hub-only: scroll-to-section navigation ===
if (isHub) {
  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    scroller.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
  }

  function scrollToSubsection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    scroller.style.scrollSnapType = 'none';
    scroller.scrollTo({ top: target.offsetTop - NAV_OFFSET, behavior: 'smooth' });
    clearTimeout(scroller._snapRestoreTimer);
    scroller._snapRestoreTimer = setTimeout(() => {
      scroller.style.scrollSnapType = '';
    }, 600);
  }

  // Main nav links — only intercept anchor links (#), let .html links navigate normally
  document.querySelectorAll('.nav-links a, .nav-brand').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('#')) return; // external links pass through
      e.preventDefault();
      scrollToSection(href.replace('#', ''));
    });
  });

  // Keyboard Home/End
  const sectionIds = ['hero', 'sA', 'sB', 'sC', 'sC-timeline', 'sD', 'sE', 'biblio'];
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.code === 'Home') { e.preventDefault(); scrollToSection(sectionIds[0]); }
    if (e.code === 'End') { e.preventDefault(); scrollToSection(sectionIds[sectionIds.length - 1]); }
  });

  // Active nav tracking
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  function updateActive() {
    let current = '';
    const scrollMid = scroller.scrollTop + scroller.clientHeight * 0.4;
    sections.forEach(s => { if (s.offsetTop <= scrollMid) current = s.id; });
    const hero = document.getElementById('hero');
    if (hero && hero.offsetTop <= scrollMid && current === '') current = 'hero';
    navLinks.forEach(a => { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
  }
  scroller.addEventListener('scroll', updateActive, { passive: true });
}

// === Spoke-only: TOC link handlers (anchor navigation within page) ===
if (!isHub) {
  // TOC section links
  document.querySelectorAll('.toc-section-link').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      const subId = this.dataset.toggleSub;
      if (subId) {
        const subNav = document.getElementById(subId);
        if (subNav) { this.classList.toggle('expanded'); subNav.classList.toggle('expanded'); }
      }
    });
  });

  // TOC sub-links
  document.querySelectorAll('.toc-sub-link').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Hub page also needs TOC links for sections with TOC sidebars
} else {
  document.querySelectorAll('.toc-section-link').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      scrollToSubsection(href.slice(1));
      const subId = this.dataset.toggleSub;
      if (subId) {
        const subNav = document.getElementById(subId);
        if (subNav) { this.classList.toggle('expanded'); subNav.classList.toggle('expanded'); }
      }
    });
  });
  document.querySelectorAll('.toc-sub-link').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      scrollToSubsection(href.slice(1));
    });
  });
  document.querySelectorAll('.toc-float a').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      scrollToSubsection(a.getAttribute('href').replace('#', ''));
    });
  });
}

// === Progress bar ===
const progress = document.getElementById('progress');
if (progress) {
  function updateProgress() {
    const scrollTop = scroller ? scroller.scrollTop : window.scrollY;
    const scrollHeight = scroller ? scroller.scrollHeight : document.documentElement.scrollHeight;
    const clientHeight = scroller ? scroller.clientHeight : window.innerHeight;
    const pct = (scrollTop / (scrollHeight - clientHeight)) * 100;
    progress.style.width = Math.min(pct, 100) + '%';
  }
  (scroller || window).addEventListener('scroll', updateProgress, { passive: true });
}

// === Nav background detection ===
if (nav) {
  function updateNavBg() {
    const mainHero = document.getElementById('hero');
    const sectionCovers = document.querySelectorAll('.section-cover, .section-hero');
    const navH = nav.offsetHeight;
    let overHome = false;
    let overSection = false;
    if (mainHero) {
      const r = mainHero.getBoundingClientRect();
      if (r.top < navH && r.bottom > 0) overHome = true;
    }
    sectionCovers.forEach(sc => {
      const r = sc.getBoundingClientRect();
      if (r.top < navH && r.bottom > 0) overSection = true;
    });
    nav.classList.toggle('over-home', overHome);
    nav.classList.toggle('over-section', overSection && !overHome);
  }
  (scroller || window).addEventListener('scroll', updateNavBg, { passive: true });
  updateNavBg();
}

// === Fade-in observer ===
const fadeEls = document.querySelectorAll('.fade-in');
if (fadeEls.length) {
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); fadeObserver.unobserve(e.target); } });
  }, { root: scroller || null, threshold: 0.1 });
  fadeEls.forEach(el => fadeObserver.observe(el));
}

// === Theme toggle ===
function toggleTheme() {
  const root = document.documentElement;
  const current = root.getAttribute('data-theme');
  const btn = document.getElementById('themeBtn');
  if (current === 'dark') { root.removeAttribute('data-theme'); if (btn) btn.innerHTML = '&#9728;'; }
  else if (current === 'light') { root.setAttribute('data-theme', 'dark'); if (btn) btn.innerHTML = '&#9790;'; }
  else {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) { root.setAttribute('data-theme', 'light'); if (btn) btn.innerHTML = '&#9728;'; }
    else { root.setAttribute('data-theme', 'dark'); if (btn) btn.innerHTML = '&#9790;'; }
  }
  // Persist theme across pages
  try { localStorage.setItem('theme', root.getAttribute('data-theme') || 'system'); } catch(e) {}
}
// Restore persisted theme
(function() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') { document.documentElement.setAttribute('data-theme', 'dark'); }
    else if (saved === 'light') { document.documentElement.setAttribute('data-theme', 'light'); }
    else { document.documentElement.removeAttribute('data-theme'); }
  } catch(e) {}
})();
// Set initial button icon
if (window.matchMedia('(prefers-color-scheme: light)').matches) {
  const btn = document.getElementById('themeBtn');
  if (btn) btn.innerHTML = '&#9790;';
}

// === Section TOC scroll-spy ===
function setupSectionToc(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const tocNav = section.querySelector('.toc-section');
  if (!tocNav) return;
  const links = tocNav.querySelectorAll('.toc-section-link');
  const targets = [...links].map(l => document.getElementById(l.getAttribute('href').slice(1))).filter(Boolean);
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        section.querySelectorAll('.toc-section-link[href="#' + e.target.id + '"]').forEach(l => l.classList.add('active'));
        section.querySelectorAll('.toc-section-link:not([href="#' + e.target.id + '"])').forEach(l => l.classList.remove('active'));
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });
  targets.forEach(t => obs.observe(t));
}
