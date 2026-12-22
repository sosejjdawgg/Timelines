// The expanded view when a scene is tapped.

import { NARRATIVES } from './data/narratives.js';
import { SOURCES } from './data/sources.js';
import { sourceLine } from './cite.js';
import { creditFor } from './credit.js';
import { createViewer } from './viewer.js';
import { CATEGORIES, DATING, DATING_MEANS } from './data/categories.js';
import { PLAIN, GUIDES } from './data/study.js';
import { sameTime } from './sametime.js';

export const KINDS = {
  accepted: 'Accepted',
  scholarship: 'Scholarship',
  tradition: 'Another tradition',
  myth: 'Myth',
  legend: 'Legend & apocrypha',
  heresy: 'Heresy',
  polemic: 'Rival account',
};

function sourceText(s) {
  return [s.author, s.title, s.publisher, s.year].filter(Boolean).join(', ');
}

export function createDetail({ events, lanes, base, getManifest, onShow, isShown = () => true }) {
  const root = document.getElementById('detail');
  const $ = (id) => document.getElementById(id);
  const hero = root.querySelector('.detail-hero');
  const viewer = createViewer();
  let current = -1;
  let cameFrom = null; // the event whose "same time" list led here

  function show(i, from = null) {
    cameFrom = from;
    current = (i + events.length) % events.length;
    const ev = events[current];
    const lane = lanes[ev.lane];
    const m = getManifest()[ev.id];

    root.style.setProperty('--glow', lane.glow);
    $('dLane').textContent = `${lane.name} \u00b7 ${CATEGORIES[ev.category]}`;
    $('dLane').style.color = lane.glow;
    $('dTitle').textContent = ev.title;
    $('dPlain').textContent = PLAIN[ev.id] || '';
    $('dDate').textContent = ev.date;
    $('dDating').textContent = DATING[ev.dating] || '';
    $('dMeans').textContent = DATING_MEANS[ev.dating] || '';
    $('dBack').hidden = !from;
    $('dBack').textContent = from ? `\u2039 Back to ${from.title}` : '';
    renderNarratives(ev);
    renderSameTime(ev);
    renderStudy(ev);

    const painting = $('dPainting');
    const cutout = $('dCutout');
    if (m) {
      painting.src = `${base}${m.painting}`;
      // a painting that couldn't be cut out cleanly is shown whole and sharp, not as a blurred vignette
      const whole = !!m.soft;
      cutout.hidden = whole;
      if (!whole) cutout.src = `${base}${m.cutout}`;
      hero.classList.toggle('whole', whole);
      hero.classList.remove('no-cutout');
      hero.hidden = false;
    } else {
      hero.hidden = true;
    }
    painting.alt = `${ev.painting.title}${ev.painting.artist ? `, ${ev.painting.artist}` : ''}`;
    cutout.alt = '';

    const credit = $('dCredit');
    credit.textContent = '';
    const { title, artist, year } = creditFor(ev, m);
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

  function go(ev, from) {
    show(events.indexOf(ev), from);
    $('dTitle').focus({ preventScroll: true });
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // The other lanes around this moment, in time order, with this scene marked where it falls.
  function renderSameTime(ev) {
    const near = sameTime(ev, events);
    const list = $('dSameList');
    list.textContent = '';
    $('dSame').hidden = !near.length;
    if (!near.length) return;
    const here = el('li', 'same-here');
    here.append(el('strong', '', 'This scene'), document.createTextNode(` ${ev.date}`));
    const rows = near.map(({ ev: other, gap }) => {
      const li = el('li');
      li.style.setProperty('--lane', lanes[other.lane].glow);
      const b = el('button');
      b.type = 'button';
      if (getManifest()[other.id]) {
        const img = el('img');
        img.src = `${base}thumbs/${other.id}.webp`;
        img.alt = '';
        img.loading = 'lazy';
        b.append(img);
      } else b.append(el('span', 'same-blank'));
      const text = el('span', 'same-text');
      const where = el('span', 'same-where');
      where.append(el('b', '', lanes[other.lane].name), document.createTextNode(` ${other.date}`));
      text.append(el('span', 'same-gap', gap), el('span', 'same-title', other.title), where);
      b.append(text);
      b.onclick = () => go(other, ev);
      li.append(b);
      return li;
    });
    const at = near.findIndex((n) => n.ev.year >= ev.year);
    rows.splice(at < 0 ? rows.length : at, 0, here);
    list.append(...rows);
  }

  function renderStudy(ev) {
    const links = [
      ...GUIDES.filter((g) => g.events.includes(ev.id)).map((g) => [`study/${g.id}/`, `${g.title}: study guide`]),
      [`events/${ev.id}/`, 'Page to print, share or cite'],
    ];
    $('dGuides').replaceChildren(...links.map(([path, text]) => {
      const li = el('li');
      const a = el('a', '', text);
      a.href = base + path;
      li.append(a);
      return li;
    }));
  }

  // Citations are numbered per event, one number per source + location.
  function renderNarratives(ev) {
    const entry = NARRATIVES[ev.id] || {};
    const claims = entry.claims || {};
    const order = [];
    const index = new Map();
    const sourcesList = $('dSources');

    function marker(cites) {
      const sup = document.createElement('sup');
      sup.className = 'cite';
      (cites || []).forEach(([key, loc, phrase]) => {
        if (!SOURCES[key]) return;
        const id = `${key}|${loc || ''}`;
        if (!index.has(id)) { order.push([key, loc, phrase]); index.set(id, order.length); } else if (phrase) order[index.get(id) - 1][2] ||= phrase;
        const n = index.get(id);
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = n;
        b.title = sourceText(SOURCES[key]) + (loc ? ` \u2014 ${loc}` : '');
        b.onclick = () => {
          const li = sourcesList.children[n - 1];
          li.scrollIntoView({ behavior: 'smooth', block: 'center' });
          li.classList.remove('flash');
          void li.offsetWidth;
          li.classList.add('flash');
        };
        sup.append(b);
      });
      return sup.childElementCount ? sup : document.createTextNode('');
    }

    function fill(el, text, cites) {
      el.textContent = text || '';
      if (text && cites) el.append(marker(cites));
    }
    fill($('dSummary'), ev.summary, claims.summary);
    fill($('dNote'), ev.dateNote, claims.dateNote);
    fill($('dRefs'), ev.refs, claims.refs);
    $('dRefsWrap').hidden = !ev.refs;

    const list = $('dAccountList');
    const filter = $('dFilter');
    list.textContent = '';
    filter.textContent = '';
    const narratives = entry.narratives || [];
    const cards = narratives.map((n) => {
      const card = document.createElement('article');
      card.className = `account kind-${n.kind}`;
      card.dataset.kind = n.kind;
      const head = document.createElement('div');
      head.className = 'account-head';
      const kind = document.createElement('span');
      kind.className = 'account-kind';
      kind.textContent = KINDS[n.kind] || n.kind;
      const who = document.createElement('span');
      who.className = 'account-who';
      who.textContent = n.tradition;
      head.append(kind, who);
      const h = document.createElement('h3');
      h.textContent = n.title;
      const p = document.createElement('p');
      fill(p, n.text, n.cites);
      card.append(head, h, p);
      list.append(card);
      return card;
    });

    // Filter chips, only for kinds this event has.
    const present = Object.keys(KINDS).filter((k) => narratives.some((n) => n.kind === k));
    if (present.length > 2) {
      const chips = ['all', ...present].map((k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `chip kind-${k}`;
        b.textContent = k === 'all' ? 'All' : KINDS[k];
        b.setAttribute('aria-pressed', String(k === 'all'));
        b.onclick = () => {
          chips.forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
          cards.forEach((c) => { c.hidden = k !== 'all' && c.dataset.kind !== k; });
        };
        filter.append(b);
        return b;
      });
    }
    $('dAccounts').hidden = narratives.length === 0;

    sourcesList.textContent = '';
    order.forEach(([key, loc, phrase]) => sourcesList.append(sourceLine(document.createElement('li'), key, loc, phrase)));
    $('dSourcesWrap').hidden = order.length === 0;
    // the card scrolls on a phone, the text beside the picture on a wider screen
    for (const c of ['.detail-card', '.detail-body']) root.querySelector(c).scrollTop = 0;
  }

  // before and after skip whatever is switched off on the board
  function step(dir) {
    for (let n = 1; n <= events.length; n++) {
      const i = (current + dir * n + events.length * n) % events.length;
      if (isShown(events[i])) return show(i);
    }
  }

  // tapping the floating cut-out opens the painting it was cut from
  // (the tap that opened the event can end in a click here too, so only a press that began here counts)
  let pressed = false;
  $('dOpen').addEventListener('pointerdown', () => { pressed = true; });
  $('dOpen').onclick = (e) => {
    const meant = pressed || e.detail === 0; // 0: from the keyboard or a screen reader
    pressed = false;
    if (!meant) return;
    const ev = events[current];
    const m = getManifest()[ev.id];
    if (m) viewer.open({ src: `${base}${m.painting}`, page: m.page, ...creditFor(ev, m) });
  };

  function close() {
    root.hidden = true;
    current = -1;
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) close();
  });
  $('dBack').onclick = () => { if (cameFrom) go(cameFrom); };
  $('dPrev').onclick = () => step(-1);
  $('dNext').onclick = () => step(1);
  window.addEventListener('keydown', (e) => {
    if (root.hidden || viewer.isOpen()) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  return {
    open: (ev) => show(events.indexOf(ev)),
    isOpen: () => !root.hidden,
  };
}
