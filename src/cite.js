// One bibliography line, with links to the source's page scans.

import { SOURCES } from './data/sources.js';
import { scanLinks } from './data/scans.js';

function link(href, text, cls) {
  const a = document.createElement('a');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = text;
  if (cls) a.className = cls;
  return a;
}

const sourceText = (s) => [s.author, s.title, s.publisher, s.year].filter(Boolean).join(', ');

/** Numbers a page's citations, one number per source and location, and lists them in `list` (an
 *  <ol>). `fill` puts text in an element with its citations after it; `finish` writes the list and
 *  returns how many there are. */
export function citations(list) {
  const order = [];
  const index = new Map();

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
        const li = list.children[n - 1];
        li.scrollIntoView({ behavior: 'smooth', block: 'center' });
        li.classList.remove('flash');
        void li.offsetWidth;
        li.classList.add('flash');
      };
      sup.append(b);
    });
    return sup.childElementCount ? sup : document.createTextNode('');
  }

  return {
    fill(el, text, cites) {
      el.textContent = text || '';
      if (text && cites) el.append(marker(cites));
    },
    finish() {
      list.textContent = '';
      order.forEach(([key, loc, phrase]) => list.append(sourceLine(document.createElement('li'), key, loc, phrase)));
      return order.length;
    },
  };
}

export function sourceLine(el, key, loc, phrase) {
  const s = SOURCES[key];
  if (!s) return el;
  if (s.author) el.append(document.createTextNode(`${s.author}, `));
  const t = document.createElement('cite');
  t.textContent = s.title;
  el.append(t, document.createTextNode(`, ${[s.publisher, s.year].filter(Boolean).join(', ')}`));
  if (loc) el.append(document.createTextNode(` \u2014 ${loc}`));
  if (s.url) el.append(document.createTextNode(' \u00b7 '), link(s.url, 'online'));
  const scans = scanLinks(key, loc, phrase);
  if (scans.length) {
    const row = document.createElement('span');
    row.className = 'scan-links';
    scans.forEach((l) => {
      const a = link(l.url, l.text, 'scan-link');
      a.title = l.title;
      row.append(a);
    });
    el.append(row);
  }
  return el;
}
