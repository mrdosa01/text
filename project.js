const params = new URLSearchParams(location.search);
const id = params.get('id');
const project = (window.ZDP4_PROJECTS || []).find(p => p.id === id);
const root = document.querySelector('#project-content');
if (root && project) {
  root.innerHTML = `
    <div class="eyebrow">${project.category || 'Selected work'}</div>
    <h1>${project.title}</h1>
    <p class="lead">${project.summary || ''}</p>
    ${project.image ? `<img src="${project.image}" alt="${project.title} project preview" style="width:100%;border-radius:22px;margin:34px 0;border:1px solid #ffffff22">` : ''}
    <div class="grid grid-2">
      <div class="card"><h3>What we delivered</h3><ul class="check-list">${(project.services || []).map(s=>`<li>${s}</li>`).join('')}</ul></div>
      <div class="card"><h3>Project link</h3><p class="muted">Visit the published project, if it is publicly available.</p>${project.liveUrl ? `<a class="btn btn-primary" href="${project.liveUrl}" target="_blank" rel="noopener">Visit live website ↗</a>` : '<p class="muted">A public link has not been added.</p>'}</div>
    </div>`;
} else if (root) {
  root.innerHTML = `<div class="empty-state"><div class="card-icon">↗</div><h2>Project not found</h2><p>This project may have been moved or is not yet published in the portfolio.</p><a class="btn btn-primary" href="portfolio.html">Back to portfolio</a></div>`;
}
