const projectPage = () =>
  researchHeading(true) +
  `
  <div class="project-tabs" role="group" aria-label="Project status">
    ${['All', 'Ongoing', 'Completed'].map((status) => `<button type="button" aria-pressed="${status === 'All'}" data-status="${status}">${status}</button>`).join('')}
  </div>
  <p class="project-count" id="project-count" aria-live="polite"></p>
  <div id="project-results"></div></div>`;
function renderProjects(status = 'All') {
  const items = projects.filter((p) => status === 'All' || p.status === status);
  document
    .querySelectorAll('.project-tabs button')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.status === status)));
  document.querySelector('#project-count').textContent =
    `${items.length} project${items.length === 1 ? '' : 's'}`;
  document.querySelector('#project-results').innerHTML = items
    .map((p) => {
      const parts = (p.description || '').split(' · ');
      const role = parts.pop(),
        sponsor = parts.join(' · ');
      return `<article class="project-card">
      ${p.image ? `<img src="${e(p.image)}" alt="" width="508" height="252" loading="lazy">` : ''}
      <span class="project-state" data-state="${e(p.status)}">${e(p.status)}</span>
      <h3>${e(p.title)}</h3>
      <dl>
        <dt>Period</dt><dd>${e(p.period)}</dd>
        ${sponsor ? `<dt>Sponsor</dt><dd>${e(sponsor)}</dd>` : ''}
        ${role ? `<dt>Role</dt><dd>${e(role)}</dd>` : ''}
      </dl>
    </article>`;
    })
    .join('');
}
function setupProjects() {
  renderProjects();
  document.querySelectorAll('.project-tabs button').forEach(
    (b) =>
      (b.onclick = () => {
        if (b.getAttribute('aria-pressed') === 'true') return;
        document.querySelectorAll('.project-card').forEach((card) => reveal.unobserve(card));
        renderProjects(b.dataset.status);
        setupResearchReveal();
      }),
  );
}
