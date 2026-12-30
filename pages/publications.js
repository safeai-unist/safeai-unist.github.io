function resourceURL(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}
function publicationLinks(p) {
  const links = [
    ['Paper', p.paperUrl],
    ['GitHub', p.githubUrl],
  ]
    .map(([label, url]) => {
      const href = resourceURL(url);
      return href
        ? `<a class="pub-resource" href="${e(href)}" target="_blank" rel="noopener noreferrer" aria-label="${label}: ${e(p.title)} (opens in a new tab)">${label} <span aria-hidden="true">↗</span></a>`
        : '';
    })
    .join('');
  return links ? `<div class="pub-resources">${links}</div>` : '';
}
let pendingPublicationTitle = '';
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-publication-title]');
  if (!button) return;
  pendingPublicationTitle = button.dataset.publicationTitle;
  if (location.hash === '#publications') route();
  else location.hash = 'publications';
});
// Newest year first; publications listed earlier win ties within the same year.
function relatedPublications(topic) {
  return publications
    .filter((p) => p.topics?.includes(topic.id))
    .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0))
    .slice(0, 3);
}
function formatAuthors(authors) {
  let text = e(authors);
  for (const name of highlightedAuthors) {
    const safe = e(name);
    text = text.replaceAll(safe, () => '<strong>' + safe + '</strong>');
  }
  return text.replaceAll('†', '<sup class="author-dagger">†</sup>');
}
const archive = [...publications].sort((a, b) => b.year - a.year);
const years = [...new Set(archive.map((p) => p.year))];
function publicationTopics(p) {
  return researchTopics
    .filter((t) => p.topics?.includes(t.id))
    .map(
      (t) => `<a class="paper-topic" href="#research/${t.id}" style="--topic:${t.color}">${t.shortTitle}</a>`,
    )
    .join('');
}
function topicFilters() {
  return `<div class="topic-filters" role="group" aria-label="Research topic">
    <button data-topic="" aria-pressed="true">All topics <span>${archive.length}</span></button>
    ${researchTopics
      .map(
        (t) => `<button data-topic="${t.id}" style="--topic:${t.color}" aria-pressed="false">
      ${methodIcon(t.methods[0][0])}${t.shortTitle}<span>${archive.filter((p) => p.topics?.includes(t.id)).length}</span>
    </button>`,
      )
      .join('')}
  </div>`;
}
function publicationRow(p, related = false) {
  return `<article class="publication">
      <div>${
        related
          ? `<h4><button type="button" class="research-paper-title" data-publication-title="${e(p.title)}">${e(p.title)}<span aria-hidden="true">↗</span></button></h4>`
          : `<h3>${e(p.title)}</h3>`
      }<p>${formatAuthors(p.authors)}</p>
      <div class="pubmeta">${related && p.year ? `<time>${e(String(p.year))}</time>` : ''}<span>${e(p.venue)}</span>${related ? '' : publicationTopics(p)}</div>
      ${publicationLinks(p)}</div></article>`;
}
function archivePage() {
  return (
    heading('Publications') +
    `
    <div class="pub-tabs" role="group" aria-label="Publication type">
      ${['All', 'Journal', 'Conference'].map((t) => `<button data-kind="${t === 'All' ? '' : t}" aria-pressed="${t === 'All'}">${t}</button>`).join('')}
    </div>
    <div class="archive-controls">
      <h2>Publication archive</h2>
      ${topicFilters()}
      <div class="year-list" role="group" aria-label="Publication year">
        ${['All', ...years].map((y) => `<button data-year="${y === 'All' ? '' : y}" aria-pressed="${y === 'All'}">${y}</button>`).join('')}
      </div>
      <div class="filters"><label>Search publications<input id="search" type="search" placeholder="Author, title or venue"></label>
        <div class="scope-filter"><span id="scope-label">Scope</span>
          <div class="scope-options" role="group" aria-labelledby="scope-label">
            ${['All', 'International', 'Domestic'].map((scope) => `<button type="button" data-scope="${scope === 'All' ? '' : scope}" aria-pressed="${scope === 'All'}">${scope}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="resultbar" aria-live="polite">Results <strong id="count"></strong></div>
    </div><div id="pubresults"></div></div>`
  );
}
function renderPubs() {
  const q = document.querySelector('#search').value.trim().toLowerCase();
  const topic = document.querySelector('[data-topic][aria-pressed="true"]').dataset.topic;
  const scope = document.querySelector('[data-scope][aria-pressed="true"]').dataset.scope;
  const kind = document.querySelector('[data-kind][aria-pressed="true"]').dataset.kind;
  const year = document.querySelector('[data-year][aria-pressed="true"]').dataset.year;
  const matches = archive.filter(
    (p) =>
      (!topic || p.topics?.includes(topic)) &&
      (!kind || kind === p.type) &&
      (!scope || scope === p.scope) &&
      `${p.title} ${p.authors} ${p.venue}`.toLowerCase().includes(q),
  );
  document.querySelectorAll('[data-year]').forEach((b) => {
    b.disabled =
      !!b.dataset.year && !matches.some((p) => p.year === Number(b.dataset.year)) && b.dataset.year !== year;
  });
  const result = matches.filter((p) => !year || p.year === Number(year));
  document.querySelector('#count').textContent = result.length;
  const results = document.querySelector('#pubresults');
  const updating = results.childElementCount > 0;
  results.querySelectorAll('.reveal').forEach((el) => reveal.unobserve(el));
  results.innerHTML = result.length
    ? years
        .map((y) => {
          const list = result.filter((p) => p.year === y);
          if (!list.length) return '';
          return `<section class="year-group"><h2>${y}</h2>${list.map((p) => publicationRow(p)).join('')}</section>`;
        })
        .join('')
    : '<p class="empty">No matching publications. Try another search or select All.</p>';
  revealPapers(results, updating);
}
function setupArchive() {
  const search = document.querySelector('#search');
  const setActive = (b) =>
    b.parentElement
      .querySelectorAll('button')
      .forEach((el) => el.setAttribute('aria-pressed', String(el === b)));
  const allYears = document.querySelector('[data-year=""]');
  search.value = pendingPublicationTitle;
  pendingPublicationTitle = '';
  document.querySelectorAll('[data-kind],[data-year],[data-scope],[data-topic]').forEach(
    (b) =>
      (b.onclick = () => {
        setActive(b);
        if (b.hasAttribute('data-kind')) setActive(allYears);
        renderPubs();
      }),
  );
  search.oninput = renderPubs;
  renderPubs();
  if (search.value) document.querySelector('.archive-controls').scrollIntoView();
}
