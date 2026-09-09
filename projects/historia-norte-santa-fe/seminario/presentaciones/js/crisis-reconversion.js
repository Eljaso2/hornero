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

// ---- Section TOC scroll-spy ----
setupSectionToc('sD');
