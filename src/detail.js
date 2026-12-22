// The expanded view when a scene is tapped.

import { NARRATIVES } from './data/narratives.js';
import { SOURCES } from './data/sources.js';
import { sourceLine } from './cite.js';
import { creditFor } from './credit.js';
import { createViewer } from './viewer.js';
import { CATEGORIES } from './data/categories.js';
import { overText } from './data/battles.js';

export const DATING = {
  primeval: 'Undated story',
  traditional: 'Traditional date',
  approximate: 'Approximate',
  historical: 'Historically attested',
};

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

  function show(i) {
    current = (i + events.length) % events.length;
    const ev = events[current];
    const lane = lanes[ev.lane];
    const m = getManifest()[ev.id];

    root.style.setProperty('--glow', lane.glow);
    $('dLane').textContent = `${lane.name} \u00b7 ${CATEGORIES[ev.category]}`;
    $('dLane').style.color = lane.glow;
    $('dTitle').textContent = ev.title;
    $('dDate').textContent = ev.date;
    $('dDating').textContent = DATING[ev.dating] || '';
    renderBattle(ev.battle);
    renderNarratives(ev);
    $('dStudy').href = `${base}events/${ev.id}/`;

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
    const { title, artist, year, photo } = creditFor(ev, m);
    const line = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = title;
    line.append(name, document.createTextNode([artist, year].filter(Boolean).map((x) => ` · ${x}`).join('')));
    credit.append(line);
    if (m) {
      const src = document.createElement('div');
      src.append(document.createTextNode(`${photo ? `Photo: ${photo} · ` : ''}${m.license || 'Public domain'} · `));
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

  // who fought, what for, and who won
  function renderBattle(battle) {
    const dl = $('dBattle');
    dl.textContent = '';
    dl.hidden = !battle;
    if (!battle) return;
    for (const [k, v] of [['Sides', battle.sides.join(' against ')], ['Fought over', overText(battle.over)], ['Won by', battle.won]]) {
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = k;
      dd.textContent = v;
      dl.append(dt, dd);
    }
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
    fill($('dRefs'), ev.refs, claims.refs);
    fill($('dNote'), ev.dateNote, claims.dateNote);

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
    root.querySelector('.detail-card').scrollTop = 0;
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
