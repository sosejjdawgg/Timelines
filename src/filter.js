// Filter: light only the scenes of some kinds, or whose dates are only so certain. The rest of
// the board stays where it is and fades back, so what is lit keeps its place in time.
// Choices in one group widen the filter; the two groups narrow each other.

import { CATEGORIES, CATEGORY_NOTES, DATING, DATING_NOTES } from './data/categories.js';

const KEY = 'timelines.filter'; // kept for the visit only, so nobody comes back to a dim board
const GROUPS = {
  category: { el: 'filterThemes', names: CATEGORIES, notes: CATEGORY_NOTES },
  dating: { el: 'filterDating', names: DATING, notes: DATING_NOTES },
};

/** isShown: whether an event is on the board at all. onChange runs after every change of filter.
 *  mustLight: an event linked to directly; a kept filter that would fade it is dropped. */
export function createFilter({ events, isShown, onChange, mustLight }) {
  const $ = (id) => document.getElementById(id);
  const chosen = Object.fromEntries(Object.keys(GROUPS).map((g) => [g, new Set()]));
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) || 'null') || {};
    for (const g in GROUPS) for (const id of saved[g] || []) if (Object.hasOwn(GROUPS[g].names, id)) chosen[g].add(id);
  } catch { /* private mode */ }

  const inGroup = (g, ev) => !chosen[g].size || chosen[g].has(ev[g]);
  const matches = (ev) => inGroup('category', ev) && inGroup('dating', ev);
  if (mustLight && !matches(mustLight)) for (const g in GROUPS) chosen[g].clear();
  const isOn = () => chosen.category.size + chosen.dating.size > 0;
  const names = () => Object.keys(GROUPS).flatMap((g) => Object.keys(GROUPS[g].names).filter((id) => chosen[g].has(id)).map((id) => GROUPS[g].names[id]));

  const rows = [];
  for (const [g, { el, names: all, notes }] of Object.entries(GROUPS)) {
    for (const [id, name] of Object.entries(all)) {
      const lab = document.createElement('label');
      lab.className = 'toggle opt';
      lab.innerHTML = `<input type="checkbox"><span class="sw"></span><span class="tname">${name}</span><span class="tcount"></span><span class="tnote">${notes[id]}</span>`;
      const input = lab.querySelector('input');
      input.onchange = () => {
        if (input.checked) chosen[g].add(id); else chosen[g].delete(id);
        changed();
      };
      $(el).appendChild(lab);
      rows.push({ g, id, lab, input, count: lab.querySelector('.tcount') });
    }
  }

  /** Recount and redraw. Call when the scenes on the board change. */
  function refresh() {
    const here = events.filter(isShown);
    for (const r of rows) {
      const other = r.g === 'category' ? 'dating' : 'category';
      const n = here.filter((ev) => ev[r.g] === r.id && inGroup(other, ev)).length;
      r.input.checked = chosen[r.g].has(r.id);
      r.count.textContent = n;
      r.lab.classList.toggle('none', !n);
    }
    for (const g in GROUPS) $(GROUPS[g].el).classList.toggle('any', !chosen[g].size);
    const on = isOn();
    const lit = here.filter(matches).length;
    const away = on ? events.filter((ev) => !isShown(ev) && matches(ev)).length : 0;
    $('filterCount').textContent = `${on ? `${lit} of ${here.length}` : `All ${here.length}`} scenes lit${away ? `, ${away} more switched off in Settings` : ''}`;
    $('filterClear').hidden = !on;
    $('filterBtn').classList.toggle('active', on);
    const picked = names();
    $('nowFilter').hidden = !on;
    $('nowFilterName').textContent = !lit ? 'No scenes match' : picked.length === 1 ? picked[0] : `${picked.length} filters`;
    $('nowFilterPrev').hidden = $('nowFilterNext').hidden = !lit;
  }
  function changed() {
    try { sessionStorage.setItem(KEY, JSON.stringify({ category: [...chosen.category], dating: [...chosen.dating] })); } catch { /* private mode */ }
    refresh();
    onChange();
  }
  function clear() {
    for (const g in GROUPS) chosen[g].clear();
    changed();
  }

  return { matches, isOn, names, clear, refresh };
}
