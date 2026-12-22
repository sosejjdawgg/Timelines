// "Read as one story": every event in date order, as one long scroll, with the
// accounts and the sources behind them and links to the page scans.

import { NARRATIVES } from './data/narratives.js';
import { CHAPTERS } from './data/timeline.js';
import { KINDS } from './detail.js';
import { isMinor } from './data/categories.js';
import { sourceLine } from './cite.js';

export function createStory({ events, lanes, base, getManifest, onOpen, filter: only, getFocus = () => ({}) }) {
  const root = document.getElementById('story');
  const body = document.getElementById('storyBody');
  const chipsEl = document.getElementById('storyLanes');
  const btn = document.getElementById('storyBtn');
  const byId = Object.fromEntries(events.map((e) => [e.id, e]));
  const note = document.getElementById('storyFilter'); // says so when the board's filter is on
  const off = new Set();
  let minorOn = {}; // lanes whose minor events are switched off in Settings leave them out here too
  let built = false;

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function chapter(ev) {
    const lane = lanes[ev.lane];
    const m = getManifest()[ev.id];
    const entry = NARRATIVES[ev.id] || {};
    const art = el('article', 'story-event');
    art.dataset.lane = ev.lane;
    art.dataset.id = ev.id;
    if (isMinor(ev)) art.dataset.minor = '';
    art.style.setProperty('--glow', lane.glow);

    const head = el('header', 'story-head');
    head.append(el('span', 'story-lane', lane.name), el('span', 'story-date', ev.date));
    art.append(head, el('h3', '', ev.title));

    if (m) {
      const img = el('img', 'story-art');
      img.loading = 'lazy';
      img.src = `${base}${m.painting}`;
      img.alt = `${ev.painting.title}${ev.painting.artist ? `, ${ev.painting.artist}` : ''}`;
      art.append(img);
    }
    art.append(el('p', 'story-summary', ev.summary));
    if (ev.refs) art.append(el('p', 'story-refs', ev.refs));

    const narratives = (entry.narratives || []).filter((n) => n.kind !== 'accepted');
    if (narratives.length) {
      const list = el('div', 'story-accounts');
      narratives.forEach((n) => {
        const p = el('p', `story-account kind-${n.kind}`);
        p.append(el('span', 'account-kind', KINDS[n.kind]), el('strong', '', ` ${n.title}. `), document.createTextNode(n.text));
        list.append(p);
      });
      art.append(list);
    }

    // every distinct source for this event, page scans first
    const seen = new Map();
    const all = [...Object.values(entry.claims || {}).flat(), ...(entry.narratives || []).flatMap((n) => n.cites || [])];
    all.forEach(([key, loc, phrase]) => {
      const id = `${key}|${loc || ''}`;
      if (!seen.has(id) || (phrase && !seen.get(id)[2])) seen.set(id, [key, loc, phrase]);
    });
    if (seen.size) {
      const det = el('details', 'story-sources');
      det.append(el('summary', '', `Sources (${seen.size})`));
      const ol = el('ol');
      [...seen.values()].forEach(([key, loc, phrase]) => ol.append(sourceLine(el('li'), key, loc, phrase)));
      det.append(ol);
      art.append(det);
    }

    const go = el('button', 'story-go', 'See it on the timeline');
    go.type = 'button';
    go.onclick = () => { close(); onOpen(ev); };
    art.append(go);
    return art;
  }

  const chips = {};
  function build() {
    built = true;
    const marks = CHAPTERS.filter((c) => c.year !== undefined);
    let ci = -1;
    let before = false;
    [...events].sort((a, b) => a.year - b.year).forEach((ev) => {
      while (ci + 1 < marks.length && ev.year >= marks[ci + 1].year) {
        ci += 1;
        body.append(el('h2', 'story-chapter', marks[ci].name));
      }
      if (ci === -1 && !before) { before = true; body.append(el('h2', 'story-chapter', 'Before history')); }
      body.append(chapter(ev));
    });

    Object.values(lanes).forEach((lane) => {
      const b = el('button', 'chip', lane.short || lane.name);
      b.type = 'button';
      b.style.setProperty('--k', lane.glow);
      b.setAttribute('aria-pressed', 'true');
      chips[lane.id] = b;
      b.onclick = () => {
        if (off.has(lane.id)) off.delete(lane.id); else off.add(lane.id);
        b.setAttribute('aria-pressed', String(!off.has(lane.id)));
        filter();
      };
      chipsEl.append(b);
    });
  }

  function filter() {
    note.hidden = !only.isOn();
    note.firstElementChild.textContent = `Only ${only.names().join(', ')}.`;
    body.querySelectorAll('.story-event').forEach((a) => { a.hidden = off.has(a.dataset.lane) || !only.matches(byId[a.dataset.id]) || ('minor' in a.dataset && minorOn[a.dataset.lane] === false); });
    // hide chapter headings with nothing showing under them
    body.querySelectorAll('.story-chapter').forEach((h) => {
      let n = h.nextElementSibling;
      let any = false;
      while (n && !n.classList.contains('story-chapter')) { if (!n.hidden) any = true; n = n.nextElementSibling; }
      h.hidden = !any;
    });
  }

  function open() {
    if (!built) build();
    // read the same lanes the board shows, opened at the scene in view
    const { id, lanesOn, minorOn: minors } = getFocus();
    if (minors) minorOn = minors;
    if (lanesOn) {
      off.clear();
      for (const l of Object.keys(lanes)) if (!lanesOn[l]) off.add(l);
      for (const [l, b] of Object.entries(chips)) b.setAttribute('aria-pressed', String(!off.has(l)));
      filter();
    }
    root.hidden = false;
    body.querySelectorAll('.story-event.current').forEach((a) => a.classList.remove('current'));
    const at = id && body.querySelector(`.story-event[data-id="${CSS.escape(id)}"]`);
    if (at && !at.hidden) {
      at.classList.add('current');
      requestAnimationFrame(() => at.scrollIntoView({ block: 'start' }));
    } else root.scrollTop = 0;
    btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('reading');
  }
  function close() {
    root.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('reading');
  }

  note.querySelector('button').onclick = () => only.clear();
  btn.onclick = () => (root.hidden ? open() : close());
  document.getElementById('storyClose').onclick = close;
  window.addEventListener('keydown', (e) => { if (!root.hidden && e.key === 'Escape') close(); });

  return { open, close, isOpen: () => !root.hidden, refilter: () => { if (built) filter(); } };
}
