// The page of a trade route: what crossed, how its date is known, what is uncertain, and the
// scenes at either end.

import { ROUTES, KINDS, wayOf } from './data/routes.js';
import { DATING } from './data/categories.js';
import { citations } from './cite.js';

export function createCrossing({ events, lanes, base, getManifest, isLaneOn, showLane, isShown, onShow, onScene }) {
  const root = document.getElementById('crossing');
  const $ = (id) => document.getElementById(id);
  const byId = Object.fromEntries(events.map((e) => [e.id, e]));
  let current = null;
  let cameFrom = null; // the scene whose page led here

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function show(route, from = null) {
    current = route;
    cameFrom = from;
    const kind = KINDS[route.kind];
    root.style.setProperty('--glow', kind.color);
    $('cKind').textContent = `Trade routes \u00b7 ${kind.name}`;
    $('cKind').style.color = kind.color;
    $('cTitle').textContent = route.title;
    $('cWay').textContent = wayOf(route);
    $('cDate').textContent = route.date;
    $('cDating').textContent = DATING[route.dating];
    $('cBack').hidden = !from;
    $('cBack').textContent = from ? `\u2039 Back to ${from.title}` : '';
    renderLanes(route);

    const { fill, finish } = citations($('cSources'));
    fill($('cSummary'), route.summary, route.cites.summary);
    fill($('cNote'), route.dateNote, route.cites.dateNote);
    fill($('cDoubt'), route.doubt, route.cites.doubt);
    finish();

    $('cScenes').replaceChildren(...route.scenes.map((id) => byId[id]).sort((a, b) => a.year - b.year).map((ev) => {
      const li = el('li');
      li.style.setProperty('--lane', lanes[ev.lane].glow);
      const b = el('button');
      b.type = 'button';
      if (getManifest()[ev.id]) {
        const img = el('img');
        img.src = `${base}thumbs/${ev.id}.webp`;
        img.alt = '';
        img.loading = 'lazy';
        b.append(img);
      } else b.append(el('span', 'same-blank'));
      const text = el('span', 'same-text');
      const where = el('span', 'same-where');
      where.append(el('b', '', lanes[ev.lane].name), document.createTextNode(` ${ev.date}`));
      text.append(el('span', 'same-title', ev.title), where);
      b.append(text);
      b.onclick = () => { close(); onScene(ev, route); };
      li.append(b);
      return li;
    }));

    $('cStudy').replaceChildren(...[[`trade/${route.id}/`, 'Page to print, share or cite'], ['trade/', 'Every trade route, in order']].map(([path, text]) => {
      const li = el('li');
      const a = el('a', '', text);
      a.href = base + path;
      li.append(a);
      return li;
    }));

    root.hidden = false;
    for (const c of ['.detail-card', '.detail-body']) root.querySelector(c).scrollTop = 0;
    $('cTitle').focus({ preventScroll: true });
    onShow(route);
  }

  // an end whose lane is switched off can be switched on from here
  function renderLanes(route) {
    const off = [route.from.lane, route.to.lane].filter((id) => id && !isLaneOn(id));
    $('cLanes').replaceChildren(...off.map((id) => {
      const b = el('button', '', `Show the ${lanes[id].name} lane`);
      b.type = 'button';
      b.style.setProperty('--lane', lanes[id].glow);
      b.onclick = () => { showLane(id); renderLanes(route); $('cTitle').focus({ preventScroll: true }); };
      return b;
    }));
  }

  // before and after skip the routes that are not on the board
  function step(dir) {
    const at = ROUTES.indexOf(current);
    for (let n = 1; n < ROUTES.length; n++) {
      const r = ROUTES[(at + dir * n + ROUTES.length * n) % ROUTES.length];
      if (isShown(r)) return show(r);
    }
  }

  function close() {
    root.hidden = true;
    current = null;
  }

  root.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
  $('cBack').onclick = () => {
    const ev = cameFrom;
    close();
    onScene(ev, null);
  };
  $('cPrev').onclick = () => step(-1);
  $('cNext').onclick = () => step(1);
  window.addEventListener('keydown', (e) => {
    if (root.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  return { open: show, isOpen: () => !root.hidden };
}
