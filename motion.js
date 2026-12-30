const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    reveal.unobserve(entry.target);
  }
});
// Observe untransformed containers so the entry motion never shifts scroll targets.
const homeReveal = new IntersectionObserver(entries => {
  for (const {target,isIntersecting} of entries) {
    if (isIntersecting) {
      target.classList.add('in-view');
      homeReveal.unobserve(target);
    } else if (target.getBoundingClientRect().top >= innerHeight) {
      target.classList.remove('in-view');
    }
  }
}, {rootMargin:'0px 0px -40px 0px'});
function setupHomeReveal(){
  homeReveal.disconnect();
  document.querySelectorAll('.home-intro,.home-research,.areas,.home-contact,.home-contact .visit-grid').forEach(el=>{
    el.classList.add('enter-section');
    homeReveal.observe(el);
  });
  const top=document.querySelector('.return-top');
  if(top)top.onclick=()=>document.querySelector('.brand').click();
}
function setupResearchReveal() {
  if (!reduced.matches) {
    document.querySelectorAll('.area-title,.project-card,.area-row,.topic-page > p,.research-methods,.related-work > h3,.related-work .publication').forEach(el => {
      el.classList.add('reveal');
      reveal.observe(el);
    });
  }
}
let disposeHero;
function revealPapers(results,updating){
  if(reduced.matches)return;
  // Keep visible rows steady while the search results change.
  const observerStart=updating ? innerHeight : 0;
  results.querySelectorAll('.year-group > h2, .publication').forEach(el=>{
    if(updating && el.getBoundingClientRect().top<observerStart)return;
    el.classList.add('reveal');
    reveal.observe(el);
  });
}
function setupMotion() {
  disposeHero?.();
  const banner=document.querySelector('main .hero, main .mast');
  disposeHero=banner && startHero(banner,banner.classList.contains('mast'));
  const intro = document.querySelector('.home-intro');
  setupHomeReveal();
  trackHomeSections(Boolean(intro));
  if (intro) document.querySelector('.scroll').onclick = () =>
    intro.scrollIntoView({behavior: reduced.matches ? 'instant' : 'smooth'});
  setupResearchReveal();
  if (!reduced.matches) {
    document.querySelectorAll(`
      .course-year > h2, .course-entry,
      .faculty, .people-section > h2, .people-section > div > :is(p,.research-tags), .person-card, .alumni-section h2, .alumni-card
    `).forEach(el => {
      el.classList.add('reveal');
      reveal.observe(el);
    });
  }
  document.querySelectorAll('.album-card').forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight * .85) {
      el.classList.add('reveal');
      reveal.observe(el);
    }
  });
}
// Only top-level links on the landing page scroll within the page.
const homeTargets = new Map([
  ['#home', '.hero'],
  ['#research', '.home-research'],
]);
document.querySelector('header').addEventListener('click', event => {
  const link = event.target.closest('.brand, nav > a, .split-nav > a');
  if (!link || !document.querySelector('.hero') || !homeTargets.has(link.hash) ||
      event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  closeMenus();
  const section = document.querySelector(homeTargets.get(link.hash));
  const title = section.querySelector('h1, .home-title');
  title.tabIndex = -1;
  title.focus({preventScroll:true});
  if (link.hash === "#home") return window.scrollTo({top:0,behavior:reduced.matches ? "instant" : "smooth"});
  section.scrollIntoView({behavior:reduced.matches ? 'instant' : 'smooth', block:'start'});
});

let trackedSections = [];
let currentLink;
const sectionResize = new ResizeObserver(updateHomeMenu);

function trackHomeSections(enabled) {
  sectionResize.disconnect();
  currentLink = null;
  trackedSections = enabled ? Array.from(homeTargets, ([hash, selector]) => ({
    section: document.querySelector(selector),
    link: document.querySelector(`nav > a[href="${hash}"], .split-nav > a[href="${hash}"]`)
  })) : [];
  for (const {section} of trackedSections) sectionResize.observe(section);
  updateHomeMenu();
}

function updateHomeMenu() {
  if (!trackedSections.length) return;
  const top=document.querySelector('.return-top');
  if(top)top.classList.toggle('shown',scrollY>300);
  const headerHeight = document.querySelector('header').offsetHeight;
  const marker = scrollY + headerHeight + (innerHeight - headerHeight) * .35;
  const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  // Layout offsets stay stable while the reveal animation moves each section.
  let next = trackedSections[0].link;
  for (const {section, link} of trackedSections) {
    if (atEnd || section.offsetTop <= marker) next = link;
  }
  if (currentLink === next) return;
  currentLink = next;
  for (const {link} of trackedSections) {
    link.classList.toggle('active', link === next);
    if (link === next) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', updateHomeMenu, {passive:true});
addEventListener('resize', updateHomeMenu);
