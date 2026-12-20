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
