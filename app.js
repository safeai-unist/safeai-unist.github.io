// Render first, then bind controls to the new page.
const pages = {
  home: { render: renderHome },
  professor: { render: renderProfessor },
  members: { render: renderMembers },
  alumni: { render: renderAlumni },
  research: { render: renderResearch },
  projects: { render: projectPage, setup: setupProjects },
  publications: { render: archivePage, setup: setupArchive },
  courses: { render: renderCourses, setup: setupCourses },
  memories: { render: renderMemories, setup: setupAlbums },
};
function closeMenus() {
  document.querySelectorAll('.drop>button').forEach((b) => {
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls')).hidden = true;
  });
}
function updateNavigation(id) {
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle(
      'active',
      a.hash === `#${id}` ||
        (['members', 'alumni'].includes(id) && a.matches('.split-nav > a[href="#professor"]')),
    );
    if (a.hash === `#${id}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.querySelectorAll('.drop>button').forEach((b) =>
    b.classList.toggle(
      'active',
      [...b.nextElementSibling.querySelectorAll('a')].some((a) => a.hash === `#${id}`),
    ),
  );
  closeMenus();
}
function route() {
  if (location.hash === '#contact') history.replaceState(null, '', '#home');
  const [id, topic] = (location.hash.slice(1) || 'home').split('/');
  const selectedTopic = id === 'research' ? researchTopics.find((t) => t.id === topic) : undefined;
  const page = Object.hasOwn(pages, id) ? pages[id] : pages.home;
  reveal.disconnect();
  document.querySelector('#main').innerHTML = page.render(selectedTopic);
  document.title = selectedTopic
    ? `${selectedTopic.title} | Research | UNIST Safe AI Lab`
    : `${id === 'home' ? '' : id.charAt(0).toUpperCase() + id.slice(1) + ' | '}UNIST Safe AI Lab`;
  updateNavigation(id);
  window.scrollTo(0, 0);
  page.setup?.();
  setupMotion();
  if (selectedTopic) document.querySelector('.page-heading').focus({ preventScroll: true });
}
document.querySelectorAll('.drop>button').forEach(
  (b) =>
    (b.onclick = () => {
      const was = b.getAttribute('aria-expanded') === 'true';
      closeMenus();
      b.setAttribute('aria-expanded', String(!was));
      b.nextElementSibling.hidden = was;
    }),
);
document.addEventListener('click', (event) => {
  if (!event.target.closest('.drop') || event.target.closest('.drop a')) closeMenus();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const open = document.querySelector('.drop>button[aria-expanded="true"]');
    closeMenus();
    open?.focus();
  }
});
const siteHeader = document.querySelector('header');
function updateHeader() {
  siteHeader.classList.toggle('scrolled', scrollY > 12);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
document.querySelector('#year').textContent = new Date().getFullYear();
window.addEventListener('hashchange', route);
route();
