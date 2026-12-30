const {
  researchTopics,
  highlightedAuthors,
  home,
  professor,
  members: memberGroups,
  projects,
  publications,
  courses,
  memories,
} = window.LAB_DATA;
const escapeHTML = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const e = escapeHTML;

// The page renderer supplies the content and closing div.
function heading(name, {tabs = [], active, pageClass = ''} = {}) {
  const navigation = tabs.length ? `
    <div class="area-tabs" role="navigation" aria-label="${e(name)}">
      ${tabs.map(([route, label]) => `<a href="#${route}" ${active === route ? 'aria-current="page"' : ''}>${e(label)}</a>`).join('')}
    </div>` : '';
  return `<div class="mast"><canvas aria-hidden="true"></canvas><div class="section-label">UNIST Safe AI Lab</div><h1 class="page-heading" tabindex="-1">${e(name)}</h1></div>${navigation}<div class="${pageClass ? 'page ' + pageClass : 'page'}">`;
}
