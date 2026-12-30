function renderCourses() {
  const seasons = { spring: 1, summer: 2, fall: 3, autumn: 3, winter: 4 };
  const entries = courses
    .map((c) => {
      const [year, season = ''] = c.term.trim().split(/\s+/);
      const code = c.title.match(/^[A-Z]+\d+(?:\s*&\s*[A-Z]+\d+)*\b/)?.[0] || '';
      return { ...c, year, season, code, title: c.title.slice(code.length).trim() };
    })
    .sort(
      (a, b) =>
        b.year - a.year || (seasons[b.season.toLowerCase()] || 0) - (seasons[a.season.toLowerCase()] || 0),
    );
  const levels = ['All', ...new Set(entries.map((c) => c.level))];
  return (
    heading('Courses') +
    `
    <div class="course-bar">
      <div class="course-filters" role="group" aria-label="Course level">
        ${levels.map((level) => `<button data-level="${e(level)}" aria-pressed="${level === 'All'}">${e(level)}</button>`).join('')}
      </div>
      <span id="course-count" aria-live="polite">${entries.length} offerings</span>
    </div>
    ${[...new Set(entries.map((c) => c.year))]
      .map(
        (year) => `
      <section class="course-year">
        <h2>${e(year)}</h2>
        <div>${entries
          .filter((c) => c.year === year)
          .map(
            (c) => `
          <article class="course-entry" data-level="${e(c.level)}">
            <div>
              <div class="course-meta">${e(c.season)}${c.code ? `<span>${e(c.code)}</span>` : ''}</div>
              <h3>${e(c.title)}</h3>
            </div>
            <span class="course-level">${e(c.level)}</span>
          </article>`,
          )
          .join('')}
        </div>
      </section>`,
      )
      .join('')}
  </div>`
  );
}

function setupCourses() {
  const buttons = document.querySelectorAll('.course-filters button');
  buttons.forEach(
    (button) =>
      (button.onclick = () => {
        const level = button.dataset.level;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        let count = 0;
        document.querySelectorAll('.course-year').forEach((group) => {
          group.querySelectorAll('.course-entry').forEach((row) => {
            row.hidden = level !== 'All' && row.dataset.level !== level;
            if (!row.hidden) count++;
          });
          group.hidden = !group.querySelector('.course-entry:not([hidden])');
        });
        document.querySelector('#course-count').textContent =
          count + (count === 1 ? ' offering' : ' offerings');
      }),
  );
}
