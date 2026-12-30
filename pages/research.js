function researchFigure(t) {
  return `<svg viewBox="0 0 320 128" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="15" y="32" width="72" height="65" rx="12" opacity=".4"/><rect x="124" y="20" width="72" height="89" rx="12"/><rect x="233" y="32" width="72" height="65" rx="12" opacity=".4"/><path d="M88 64h34m75 0h34"/><path d="m116 59 6 5-6 5m109-10 6 5-6 5"/></g>${t.id === 'privacy' ? '<g fill="currentColor"><circle cx="39" cy="54" r="4"/><circle cx="62" cy="54" r="4"/><circle cx="39" cy="75" r="4"/><circle cx="62" cy="75" r="4"/></g><g fill="none" stroke="currentColor" stroke-width="2"><rect x="144" y="57" width="32" height="25" rx="4"/><path d="M149 57V47a11 11 0 0 1 22 0v10m-11 12v7M249 65l12 10 26-28"/></g>' : t.id === 'fairness' ? '<g stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M36 53h30M36 76h30M144 54h32M144 76h32M253 54h32M253 76h32"/></g>' : t.id === 'security' ? '<g fill="none" stroke="currentColor" stroke-width="2"><path d="m37 49 27 30m0-30L37 79M160 38l22 8v21q0 16-22 26-22-10-22-26V46Z M149 65l8 8 15-19 M249 65l12 10 26-28"/></g>' : '<g fill="currentColor"><circle cx="35" cy="52" r="4"/><circle cx="52" cy="80" r="4"/><circle cx="68" cy="62" r="4"/><circle cx="148" cy="48" r="5"/><circle cx="174" cy="61" r="5"/><circle cx="148" cy="83" r="5"/><circle cx="252" cy="55" r="4"/><circle cx="275" cy="72" r="4"/><circle cx="283" cy="47" r="4"/></g><path d="m148 48 26 13-26 22Z" fill="none" stroke="currentColor"/>'}</svg>`;
}
function researchHeading(projects = false, topic) {
  const tabs = [
    ['research', 'Research Topic'],
    ['projects', 'Research Projects'],
  ];
  const current = projects ? 1 : 0;
  return heading('Research', {
    tabs,
    active: tabs[current][0],
    pageClass: topic ? 'area-page topic-detail' : 'area-page'
  }) + `${topic ? '<a class="text-link topic-back" href="#research">← All research topics</a>' : ''}
    <h2 class="area-title">${topic ? e(topic.title) : tabs[current][1]}</h2>`;
}
const methodIcons = {
  'Encrypted computation':
    '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/><circle cx="12" cy="14.5" r=".8"/>',
  'Differential privacy':
    '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.4" stroke-dasharray="1 3.27"/><path d="M12 12h.1"/>',
  'Federated learning':
    '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18.5" r="2.5"/><circle cx="19" cy="18.5" r="2.5"/><path d="M12 7.5V11m-5 6 5-4 5 4"/><circle cx="12" cy="12" r="1.5"/>',
  'Machine unlearning': '<path d="M3 10a9 9 0 1 1 1.5 7M3 4v6h6M9 14h6"/>',
  'Fairness verification':
    '<path d="M12 3v18m-5 0h10M3 7l9-2 9 2M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7Zm14 0-3 7a3.5 3.5 0 0 0 6 0l-3-7ZM2 14h6m8 0h6"/>',
  'Confidential auditing': '<circle cx="10" cy="10" r="7.5"/><path d="m16 16 5 5M7 10l2 2 4-4"/>',
  'Fair learning':
    '<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  'Robustness and backdoors': '<path d="M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5L12 2Zm-4 10 3 3 5-6"/>',
  'Model extraction': '<path d="m3 7 8-4 8 4-8 4-8-4Zm0 0v10l8 4v-10m8-4v4m-5 5h8m-3-3 3 3-3 3"/>',
  'Generative model security':
    '<path d="M12 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6M3 17l5-5 4 4 3-3 6 6M18 2q0 5-5 5 5 0 5 5 0-5 5-5-5 0-5-5Z"/><circle cx="8" cy="8" r="1"/>',
  'Representation learning': '<path d="m12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>',
  'Transfer learning': '<path d="M3 7h17l-4-4m4 4-4 4m5 6H4l4 4m-4-4 4-4"/>',
  'Domain adaptation':
    '<circle cx="9" cy="12" r="7"/><circle cx="15" cy="12" r="7" stroke-dasharray="2.4 2"/>',
};
function methodIcon(name) {
  const shape = methodIcons[name];
  return shape
    ? `<svg class="method-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`
    : '';
}

function renderResearch(t) {
  if (t)
    return (
      researchHeading(false, t) +
      `
    <article class="research-body topic-page" style="--topic:${t.color}">
      <p class="topic-lead">${e(t.question)}</p>
      <h3>Research Methods</h3>
      <dl class="research-methods">
        ${t.methods.map(([name, description]) => `<div><dt>${methodIcon(name)}${e(name)}</dt><dd>${e(description)}</dd></div>`).join('')}
      </dl>
      <section class="year-group related-work">
        <h3>Related Work</h3>
        ${relatedPublications(t)
          .map((p) => publicationRow(p, true))
          .join('')}
      </section>
      <a class="text-link" href="#publications" style="margin-top:20px">View publications ↗</a>
    </article>
    <a class="text-link topic-return" href="#research">← All research topics</a>
  </div>`
    );
  return (
    researchHeading() +
    `
    <p class="area-count">Total <strong>${researchTopics.length}</strong></p>
    ${researchTopics
      .map(
        (t) => `
      <a class="area-row" id="research-${t.id}" href="#research/${t.id}">
        <span class="area-photo" aria-hidden="true"></span>
        <span class="area-copy">
          <span class="area-name" role="heading" aria-level="3">${e(t.title)}</span>
          <span>${e(t.intro)}</span>
          <span>${e(t.detail)}</span>
          <span class="area-action">Research methods &amp; related work →</span>
        </span>
      </a>`,
      )
      .join('')}</div>`
  );
}
