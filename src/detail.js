// The expanded view when a scene is tapped.

const DATING = {
  primeval: 'Undated story',
  traditional: 'Traditional date',
  approximate: 'Approximate',
  historical: 'Historically attested',
};

export function createDetail({ events, lanes, base, getManifest, onShow }) {
  const root = document.getElementById('detail');
  const $ = (id) => document.getElementById(id);
  const hero = root.querySelector('.detail-hero');
  let current = -1;

  function show(i) {
    current = (i + events.length) % events.length;
    const ev = events[current];
    const lane = lanes[ev.lane];
    const m = getManifest()[ev.id];

    root.style.setProperty('--glow', lane.glow);
    $('dLane').textContent = lane.name;
    $('dLane').style.color = lane.glow;
    $('dTitle').textContent = ev.title;
    $('dDate').textContent = ev.date;
    $('dDating').textContent = DATING[ev.dating] || '';
    $('dSummary').textContent = ev.summary;
    $('dRefs').textContent = ev.refs;
    $('dNote').textContent = ev.dateNote;

    const painting = $('dPainting');
    const cutout = $('dCutout');
    if (m) {
      painting.src = `${base}${m.painting}`;
      cutout.src = `${base}${m.cutout}`;
      cutout.hidden = false;
      hero.classList.remove('no-cutout');
      hero.hidden = false;
    } else {
      hero.hidden = true;
    }
    painting.alt = `${ev.painting.title}${ev.painting.artist ? `, ${ev.painting.artist}` : ''}`;
    cutout.alt = '';

    const credit = $('dCredit');
    credit.textContent = '';
    const p = ev.painting;
    // when the pipeline had to search for an image, credit what it actually found
    const found = m && m.match === 'search';
    const title = found ? m.file.replace(/^File:/, '').replace(/\.[a-z]+$/i, '') : p.title;
    const artist = found ? m.artist : (m && m.artist) || p.artist;
    const year = found ? m.date : p.year;
    const line = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = title;
    line.append(name, document.createTextNode([artist, year].filter(Boolean).map((x) => ` · ${x}`).join('')));
    credit.append(line);
    if (m) {
      const src = document.createElement('div');
      src.append(document.createTextNode(`${m.license || 'Public domain'} · `));
      const a = document.createElement('a');
      a.href = m.page;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Wikimedia Commons';
      src.append(a);
      credit.append(src);
    }

    root.hidden = false;
    onShow?.(ev);
  }

  function close() {
    root.hidden = true;
    current = -1;
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) close();
  });
  $('dPrev').onclick = () => show(current - 1);
  $('dNext').onclick = () => show(current + 1);
  window.addEventListener('keydown', (e) => {
    if (root.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  return {
    open: (ev) => show(events.indexOf(ev)),
    isOpen: () => !root.hidden,
  };
}
