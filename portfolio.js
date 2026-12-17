const projects = window.ZDP4_PROJECTS || [];
const grid = document.querySelector('#portfolio-grid');
const empty = document.querySelector('#portfolio-empty');
const filters = document.querySelector('#portfolio-filters');
if (grid) {
  const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];
  if (filters && projects.length) {
    filters.innerHTML = categories.map((c,i) => `<button class="btn btn-outline filter-btn ${i===0?'selected':''}" data-filter="${c}">${c}</button>`).join('');
    filters.addEventListener('click', e => {
      const b = e.target.closest('[data-filter]');
      if (!b) return;
      filters.querySelectorAll('button').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
      render(b.dataset.filter);
    });
  }
  function render(category='All') {
    const shown = projects.filter(p => category === 'All' || p.category === category);
    grid.innerHTML = shown.map(p => `
      <article class="card portfolio-card">
        <a href="project.html?id=${encodeURIComponent(p.id)}" aria-label="View ${p.title}">
          <div class="portfolio-visual" ${p.image ? `style="background-image:linear-gradient(#0b132144,#0b132144),url('${p.image}');background-size:cover;background-position:center"` : ''}>
            ${p.image ? '' : `<span>${p.title}</span>`}
          </div>
        </a>
        <div class="portfolio-body">
          <span class="tag">${p.category || 'Project'}</span>
          <h3>${p.title}</h3><p>${p.summary || ''}</p>
          <a class="card-link" href="project.html?id=${encodeURIComponent(p.id)}">View project ↗</a>
        </div>
      </article>`).join('');
    if (empty) empty.hidden = shown.length > 0;
  }
  render();
}
