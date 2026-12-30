function homeSections() {
  return `<section class="home-research">
    <div class="section-label">Research</div><h2 class="home-title">Research Areas</h2>
    <div class="areas">${researchTopics
      .map(
        (t, i) => `<a href="#research/${t.id}">
      ${researchFigure(t)}<h3>${e(t.title)}</h3><small>Theme #${i + 1}</small>
      <div class="area-more">${e(t.tagline)}<b>Read more →</b></div></a>`,
      )
      .join('')}</div>
  </section>
  <section class="home-contact">
    <h2 class="home-title">Contact</h2>
    <div class="visit-grid"><div><dl>
      <dt>Address</dt><dd>Building 114, 50, UNIST-gil, Ulsan, Republic of Korea</dd>
      <dt>Email</dt><dd><a href="mailto:srompark@unist.ac.kr">srompark@unist.ac.kr</a></dd>
    </dl>
    </div>
    <iframe title="UNIST Business Administration Building (Building 114)" loading="lazy" src="https://www.google.com/maps?cid=5876543110773713342&z=18&output=embed" allowfullscreen></iframe></div>
  </section><button type="button" class="return-top" aria-label="Back to top">↑</button>`;
}
const renderHome = () =>
  `<section class="hero"><canvas aria-hidden="true"></canvas><div class="hero-content"><h1>${e(home.titleFirstLine)} <span>${e(home.titleSecondLine).replace(/^Safe AI\b/, '<em>Safe</em> <em>AI</em>')}</span></h1><p>${e(home.subtitle).replaceAll('\n', ' <br>')}</p></div><button class="scroll" type="button">Scroll down <span>↓</span></button></section><section class="home-intro"><div><h2 class="home-title">About</h2><h3>${e(home.introTitle).replaceAll('\n', '<br>')}</h3><p>${e(home.introText)}</p><a class="text-link" href="#research">${e(home.researchLinkText)}</a></div>${home.bannerImage ? `<img class="hero-image" src="${e(home.bannerImage)}" alt="${e(home.bannerAlt)}" style="object-position:${e(home.bannerPosition || 'center center')}">` : ''}</section>${homeSections()}`;
