function renderMemories() {
  const years = memories.map((m) => m.date.match(/\d{4}/)?.[0] || '');
  return (
    heading('Memories') +
    `
    <div class="album-bar">
      <div class="album-years" role="group" aria-label="Filter albums by year">
        ${['All', ...new Set(years.filter(Boolean).sort().reverse())].map((y) => `<button data-year="${y}" aria-pressed="${y === 'All'}">${y}</button>`).join('')}
      </div>
      <span id="album-count" aria-live="polite">${memories.length} albums</span>
    </div>
    <div class="album-grid">${memories
      .map(
        (m, i) => `
      <article class="album-card" data-date="${years[i]}">
        <button class="album-photo" aria-label="Enlarge ${e(m.title)}">
          <img src="${e(m.photos[0])}" alt="${e(m.title)} — photo 1" loading="lazy">
          <span aria-hidden="true">⤢</span>
        </button>
        <div class="album-info">
          <div class="album-meta"><span>${e(m.date)}</span>
            <div class="album-controls">
              <button data-step="-1" aria-label="Previous photo">‹</button>
              <span aria-live="polite"></span>
              <button data-step="1" aria-label="Next photo">›</button>
            </div>
          </div>
          <h2>${e(m.title)}</h2><p>${e(m.description)}</p>
        </div>
      </article>`,
      )
      .join('')}
    </div>
    <dialog class="album-view" aria-labelledby="album-caption">
      <button class="album-close" aria-label="Close">×</button>
      <img alt="">
      <div class="album-meta"><strong id="album-caption"></strong>
        <div class="album-controls"><button data-step="-1" aria-label="Previous photo">‹</button><span aria-live="polite"></span><button data-step="1" aria-label="Next photo">›</button></div>
      </div>
    </dialog></div>`
  );
}
function setupAlbums() {
  const cards = [...document.querySelectorAll('.album-card')];
  const dialog = document.querySelector('.album-view');
  const indices = cards.map(() => 0);
  let active = 0;
  function step(i, delta) {
    const m = memories[i],
      total = m.photos.length;
    const n = (indices[i] = (indices[i] + delta + total) % total);
    for (const root of dialog.open ? [cards[i], dialog] : [cards[i]]) {
      const img = root.querySelector('img');
      img.src = m.photos[n];
      img.alt = m.title + ' — photo ' + (n + 1);
      root.querySelector('.album-controls span').textContent = n + 1 + ' / ' + total;
    }
  }
  function bind(root, index) {
    root
      .querySelectorAll('[data-step]')
      .forEach((b) => (b.onclick = () => step(index(), Number(b.dataset.step))));
    root.onkeydown = (ev) => {
      if (['ArrowLeft', 'ArrowRight'].includes(ev.key)) {
        ev.preventDefault();
        step(index(), ev.key === 'ArrowRight' ? 1 : -1);
      }
    };
    const img = root.querySelector('img');
    let start;
    img.ontouchstart = (ev) => (start = ev.touches[0]);
    img.ontouchend = (ev) => {
      const end = ev.changedTouches[0],
        dx = end.clientX - start.clientX;
      if (Math.abs(dx) > Math.max(40, Math.abs(end.clientY - start.clientY))) {
        if (ev.cancelable) ev.preventDefault();
        step(index(), dx < 0 ? 1 : -1);
      }
    };
  }
  cards.forEach((card, i) => {
    bind(card, () => i);
    step(i, 0);
    card.querySelector('.album-photo').onclick = () => {
      active = i;
      dialog.querySelector('strong').textContent = memories[i].title;
      dialog.showModal();
      step(i, 0);
    };
  });
  bind(dialog, () => active);
  dialog.querySelector('.album-close').onclick = () => dialog.close();
  dialog.onclick = (ev) => {
    if (ev.target === dialog) dialog.close();
  };
  const filters = document.querySelectorAll('.album-years button');
  filters.forEach(
    (button) =>
      (button.onclick = () => {
        filters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        const year = button.dataset.year;
        cards.forEach((card) => (card.hidden = year !== 'All' && card.dataset.date !== year));
        const count = cards.filter((card) => !card.hidden).length;
        document.querySelector('#album-count').textContent = count + (count === 1 ? ' album' : ' albums');
      }),
  );
}
