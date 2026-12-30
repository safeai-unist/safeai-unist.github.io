function peopleHeading(active) {
  return heading('People', {
    tabs: ['Professor', 'Members', 'Alumni'].map(label => [label.toLowerCase(), label]),
    active: active.toLowerCase(),
    pageClass: 'people-page'
  });
}

function renderProfessor() {
  return (
    peopleHeading('Professor') +
    `
    <section class="faculty">
      <img src="${e(professor.photo)}" alt="${e(professor.name)}" width="244" height="358">
      <div>
        <span class="faculty-role">${e(professor.role)}</span>
        <h2>${e(professor.name)}</h2>
        <p>Department of Industrial Engineering, UNIST</p>
        <div class="faculty-contact">
          <a href="mailto:${e(professor.email)}">${e(professor.email)}</a>
        </div>
        <a class="directions" href="${e(professor.website)}" target="_blank" rel="noopener">Personal website ↗</a>
      </div>
    </section>
    <section class="people-section"><h2>Biography</h2><div>${professor.bio.map((p) => `<p>${e(p)}</p>`).join('')}</div></section>
    <section class="people-section"><h2>Research</h2><div><p>Secure and stable machine learning, including stability analysis, adversarially robust training, and privacy-preserving learning through encryption. Other interests include unsupervised transfer learning and secure analytics for fair machine learning.</p><div class="research-tags"><span class="badge">Privacy-Preserving ML</span><span class="badge">Adversarial Robustness</span><span class="badge">Fair Machine Learning</span></div></div></section>
    <section class="people-section"><h2>Education</h2><div><p><strong>Ph.D., Industrial Engineering</strong><br>Seoul National University · February 2018</p><p>Thesis: Density-based Representation Learning with Applications to Sentiment Analysis and Domain Adaptation</p><p><strong>B.S., Industrial Engineering</strong><br>Seoul National University · February 2013</p></div></section>
    <section class="people-section"><h2>Experience</h2><div><p><strong>Assistant Professor · UNIST</strong><br>Department of Industrial Engineering · March 2023 – Present</p><p><strong>Assistant Professor · Sungshin Women’s University</strong><br>Department of Convergence Security Engineering · September 2019 – February 2023</p><p><strong>Researcher · Seoul National University</strong><br>Industrial and Mathematical Data Analytics Research Center · March 2018 – August 2019</p><p><strong>Visiting Scholar · UCLA</strong><br>Institute for Pure and Applied Mathematics · September – December 2018</p></div></section>
  </div>`
  );
}

function renderMembers() {
  const roles = { 'M.S-Ph.D combined': 'Integrated M.S.–Ph.D.', 'M.S': 'M.S.' };
  const cards = memberGroups
    .filter((g) => g.title !== 'Alumni')
    .flatMap((group) =>
      group.people.map(
        (m) => `
    <article class="person-card">
      <div class="person-roles"><span class="person-role">${e(m.role || roles[group.title] || group.title)}</span>${m.labRole ? ` <span class="lab-role">${e(m.labRole)}</span>` : ''}</div>
      ${
        m.photo
          ? `<img src="${e(m.photo)}" alt="${e(m.name)}" loading="lazy">`
          : `<span class="person-initials" aria-hidden="true">${e(
              m.name
                .split(' ')
                .map((s) => s[0])
                .join(''),
            )}</span>`
      }
      <h2>${e(m.name)}</h2>
      <span class="person-period">${e(m.period)}</span>
      ${m.interest ? `<p>${e(m.interest)}</p>` : ''}
      ${m.email ? `<a href="mailto:${e(m.email)}">${e(m.email)} ↗</a>` : ''}
    </article>`,
      ),
    );
  return (
    peopleHeading('Members') +
    `<section class="people-cards" aria-label="Lab members">${cards.join('')}</section>
  </div>`
  );
}

function renderAlumni() {
  const alumni = memberGroups.filter((g) => g.title === 'Alumni').flatMap((g) => g.people);
  return (
    peopleHeading('Alumni') +
    `<section class="alumni-section" aria-labelledby="alumni-title">
      <h2 id="alumni-title">Alumni</h2>
      <div class="alumni-grid">${alumni
        .map(
          (m) => `
        <article class="alumni-card">
          ${
            m.photo
              ? `<img src="${e(m.photo)}" alt="" loading="lazy">`
              : `<span aria-hidden="true">${e(
                  m.name
                    .split(' ')
                    .map((s) => s[0])
                    .join(''),
                )}</span>`
          }
          <div><h3>${e(m.name)}</h3><span class="person-period">${e(m.period)}</span>
            ${m.interest ? `<p>${e(m.interest)}</p>` : ''}
            ${m.email ? `<a href="mailto:${e(m.email)}">${e(m.email)} ↗</a>` : ''}
          </div>
        </article>`,
        )
        .join('')}</div>
    </section></div>`
  );
}
