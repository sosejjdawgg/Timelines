// Plain HTML pages for readers and search engines: one per event, one per lane, the study guides
// and the study index, all written from the same data as the 3D board.
import { readFileSync } from 'node:fs';
import { EVENTS, LANES, LANE_NAMES, formatYear } from '../../src/data/timeline.js';
import { NARRATIVES } from '../../src/data/narratives.js';
import { SOURCES } from '../../src/data/sources.js';
import { scanLinks } from '../../src/data/scans.js';
import { PLAIN, LANE_PAGES, GUIDES } from '../../src/data/study.js';
import { KINDS } from '../../src/detail.js';
import { creditFor } from '../../src/credit.js';
import { CATEGORIES, DATING, DATING_MEANS } from '../../src/data/categories.js';
import { sameTime, undated } from '../../src/sametime.js';
import { ROUTES, KINDS as ROUTE_KINDS, wayOf } from '../../src/data/routes.js';
import { CONTACT, VIDEOS } from '../../src/data/site.js';

const root = new URL('../../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('public/cutouts/manifest.json', root)));

const byId = Object.fromEntries(EVENTS.map((e) => [e.id, e]));
const laneById = Object.fromEntries(LANES.map((l) => [l.id, l]));
const plainName = (ev) => PLAIN[ev.id] || ev.title;
const inLane = (id) => EVENTS.filter((e) => e.lane === id);

for (const g of GUIDES) for (const id of g.events) if (!byId[id]) throw new Error(`study guide ${g.id}: no event "${id}"`);
for (const id of Object.keys(PLAIN)) if (!byId[id]) throw new Error(`study.js PLAIN: no event "${id}"`);
for (const l of LANES) if (!LANE_PAGES[l.id]) throw new Error(`study.js LANE_PAGES: no entry for "${l.id}"`);

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const clip = (s, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '')}…`);

const LICENCES = {
  'Public domain': 'https://creativecommons.org/publicdomain/mark/1.0/',
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
};
function licenceUrl(name) {
  const cc = /^CC (BY(?:-SA)?) (\d\.\d)$/.exec(name || '');
  return LICENCES[name] || (cc ? `https://creativecommons.org/licenses/${cc[1].toLowerCase()}/${cc[2]}/` : undefined);
}

// the navigation bar's pages; the brand beside them leads to the 3D board
const NAV = [['Study', 'study/'], ['Trade routes', 'trade/'], ['Videos', 'videos/']];

function page({ site, path, title, heading, description, image, imageAlt, type = 'article', crumbs, body, data = [] }) {
  const up = '../'.repeat(path.split('/').length - 1);
  const url = site + path;
  const trail = [['Timelines', ''], ...crumbs];
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [...trail, [heading, path]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site + p })),
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#120f0d">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="max-image-preview:large">
<link rel="canonical" href="${esc(url)}">
<meta property="og:site_name" content="Timelines">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(site + image)}">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;600&display=swap">
<link rel="stylesheet" href="${up}pages.css">
<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': [breadcrumbs, ...data] })}</script>
</head>
<body>
<header class="top">
<a class="brand" href="${up}">Timelines</a>
<nav aria-label="Site">${NAV.map(([name, to]) => `<a href="${up}${to}"${path.startsWith(to) ? ' aria-current="page"' : ''}>${name}</a>`).join('')}<a href="#contact">Contact</a><a href="${up}#settings">Settings</a></nav>
</header>
<main>
<nav class="crumbs" aria-label="Breadcrumb">${crumbs.map(([n, p]) => `<a href="${up}${p}">${esc(n)}</a>`).join('<span aria-hidden="true"> / </span>')}</nav>
${body(up)}
</main>
<footer class="foot">
<p class="contact" id="contact">Contact me: <a href="mailto:${CONTACT}?subject=Timelines">${CONTACT}</a></p>
<nav aria-label="Civilisations">${LANES.map((l) => `<a href="${up}timeline/${l.id}/">${esc(l.name)}</a>`).join('')}</nav>
<p>Paintings are public domain or Creative Commons, from Wikimedia Commons. Each page credits its own.</p>
</footer>
</body>
</html>
`;
}

const publisher = (site) => ({ '@type': 'Organization', name: 'Timelines', url: site });

// a list of scenes, oldest first or in a guide's reading order
function sceneList(events, up, sizes, { lanes = false } = {}) {
  return `<ol class="scenes">${events.map((ev) => {
    const m = manifest[ev.id];
    const s = sizes[ev.id];
    return `<li style="--lane:${laneById[ev.lane].glow}"><a href="${up}events/${ev.id}/">
${m ? `<img src="${up}thumbs/${ev.id}.webp" width="${s.tw}" height="${s.th}" alt="" loading="lazy">` : '<span></span>'}
<div><p class="when">${esc(ev.date)}${lanes ? ` <span>${esc(laneById[ev.lane].name)}</span>` : ''}</p>
<h3>${esc(ev.title)}</h3><p>${esc(ev.summary)}</p></div></a></li>`;
  }).join('\n')}</ol>`;
}

function sourceItem([key, loc, phrase]) {
  const s = SOURCES[key];
  const links = scanLinks(key, loc, phrase).map((l) => ` <a href="${esc(l.url)}" title="${esc(l.title)}">${esc(l.text)}</a>`);
  if (s.url) links.unshift(` <a href="${esc(s.url)}">Online</a>`);
  return `<li>${s.author ? `${esc(s.author)}, ` : ''}<cite>${esc(s.title)}</cite>, ${esc([s.publisher, s.year].filter(Boolean).join(', '))}${loc ? ` — ${esc(loc)}` : ''}${links.length ? `<span class="links">${links.join('')}</span>` : ''}</li>`;
}

// Every distinct source of a page, numbered once, with the little links that point at them.
function citing(all) {
  const cited = new Map();
  for (const c of all) {
    const k = `${c[0]}|${c[1] || ''}`;
    if (!cited.has(k) || (c[2] && !cited.get(k)[2])) cited.set(k, c);
  }
  const order = [...cited.keys()];
  return {
    cited,
    marks: (cites) => (cites || []).map((c) => {
      const n = order.indexOf(`${c[0]}|${c[1] || ''}`) + 1;
      return `<sup><a href="#source-${n}" aria-label="Source ${n}">${n}</a></sup>`;
    }).join(''),
    list: () => `<section class="sources"><h2>Sources</h2><ol>${[...cited.values()].map((c, i) => sourceItem(c).replace('<li>', `<li id="source-${i + 1}">`)).join('\n')}</ol></section>`,
    citation: () => [...new Set([...cited.values()].map(([k]) => k))].map((k) => ({ '@type': 'CreativeWork', name: SOURCES[k].title, ...(SOURCES[k].author && { author: SOURCES[k].author }) })),
  };
}

const citeThis = (title, url, last) => `<section class="citing"><h2>Cite this page</h2>
<dl><dt>MLA</dt><dd>“${esc(title)}.” <i>Timelines</i>, ${esc(url)}.</dd>
<dt>APA</dt><dd><i>${esc(title)}</i>. (n.d.). Timelines. ${esc(url)}</dd>
<dt>Chicago</dt><dd>Timelines. “${esc(title)}.” ${esc(url)}.</dd></dl>
<p class="aside">Add the date you read it if your style asks for one. For an essay, go to the ${last} and cite those too.</p></section>`;

function eventPage(ev, site, sizes) {
  const lane = laneById[ev.lane];
  const m = manifest[ev.id];
  const entry = NARRATIVES[ev.id] || {};
  const narratives = entry.narratives || [];
  const path = `events/${ev.id}/`;
  const plain = plainName(ev);
  const credit = creditFor(ev, m);
  const creditLine = [credit.artist, credit.year].filter(Boolean).join(', ');
  const s = sizes[ev.id];
  const image = m ? m.painting : 'og.jpg';
  const alt = `${credit.title}${credit.artist ? `, by ${credit.artist}` : ''}`;
  const title = `${plain}${undated(ev) ? '' : ` (${ev.date})`} | Timelines`;
  const description = clip(undated(ev) ? ev.summary : `${ev.date}. ${ev.summary}`);

  const { cited, marks, list, citation } = citing([...Object.values(entry.claims || {}).flat(), ...narratives.flatMap((n) => n.cites || [])]);
  const claims = entry.claims || {};

  const lanemates = inLane(ev.lane);
  const at = lanemates.indexOf(ev);
  const near = sameTime(ev, EVENTS);
  const carried = ROUTES.filter((r) => r.scenes.includes(ev.id));
  const guides = GUIDES.filter((g) => g.events.includes(ev.id));
  const url = site + path;

  const data = [{
    '@type': ['Article', 'LearningResource'],
    headline: plain,
    alternativeHeadline: ev.title,
    description: ev.summary,
    url,
    mainEntityOfPage: url,
    inLanguage: 'en',
    isAccessibleForFree: true,
    learningResourceType: 'Reference',
    author: publisher(site),
    publisher: publisher(site),
    ...(m && { image: site + m.painting }),
    ...(cited.size && { citation: citation() }),
  }];
  if (m) {
    data.push({
      '@type': 'ImageObject',
      contentUrl: site + m.painting,
      name: credit.title,
      creditText: [credit.title, credit.artist, 'via Wikimedia Commons'].filter(Boolean).join(', '),
      ...(credit.artist && !/unknown|anonymous|dynasty|centur/i.test(credit.artist) && { creator: { '@type': 'Person', name: credit.artist } }),
      ...(licenceUrl(m.license) && { license: licenceUrl(m.license) }),
      acquireLicensePage: m.page,
    });
  }

  return page({
    site, path, title, heading: ev.title, description, image, imageAlt: alt, data,
    crumbs: [['Study guides', 'study/'], [LANE_PAGES[ev.lane].title, `timeline/${ev.lane}/`]],
    body: (up) => `<article style="--lane:${lane.glow}">
<header class="head">
<h1>${esc(ev.title)}</h1>
${plain === ev.title ? '' : `<p class="plain">${esc(plain)}</p>`}
<p class="when">${esc(ev.date)} <span>${esc(DATING[ev.dating] || '')}</span> <span>${esc(CATEGORIES[ev.category])}</span></p>
</header>
${m ? `<figure class="hero${s.h > s.w ? ' tall' : ''}">
<img src="${up}${m.painting}" srcset="${up}thumbs/${ev.id}.webp ${s.tw}w, ${up}${m.painting} ${s.w}w" sizes="(max-width: 760px) 100vw, 720px" width="${s.w}" height="${s.h}" alt="${esc(alt)}" fetchpriority="high">
<figcaption><cite>${esc(credit.title)}</cite>${creditLine ? `, ${esc(creditLine)}` : ''}. ${esc(m.license || 'Public domain')}, <a href="${esc(m.page)}">Wikimedia Commons</a></figcaption>
</figure>` : ''}
<p class="lead">${esc(ev.summary)}${marks(claims.summary)}</p>
<p><a class="go" href="${up}#event/${ev.id}">See it on the 3D timeline</a></p>
${ev.dateNote ? `<section><h2>How we know the date</h2><p>${esc(ev.dateNote)}${marks(claims.dateNote)}</p><p class="aside">${esc(DATING_MEANS[ev.dating])}</p></section>` : ''}
${near.length ? `<section><h2>What happened at the same time</h2><ul class="near">${near.map(({ ev: e, gap }) => `<li style="--lane:${laneById[e.lane].glow}"><a href="${up}events/${e.id}/">${manifest[e.id] ? `<img src="${up}thumbs/${e.id}.webp" width="${sizes[e.id].tw}" height="${sizes[e.id].th}" alt="" loading="lazy">` : '<span></span>'}<span><span class="where">${esc(gap)}</span><strong>${esc(e.title)}</strong><span class="when">${esc(laneById[e.lane].name)} <span>${esc(e.date)}</span></span></span></a></li>`).join('')}</ul></section>` : ''}
${carried.length ? `<section><h2>Carried along the trade routes</h2>${routeList(carried, up)}</section>` : ''}
${ev.refs ? `<section><h2>Where to read about it</h2><p>${esc(ev.refs)}${marks(claims.refs)}</p></section>` : ''}
${narratives.length ? `<section class="accounts"><h2>Different accounts</h2>
${narratives.map((n) => `<h3>${esc(n.title)}</h3><p class="who">${esc(KINDS[n.kind] || n.kind)}, ${esc(n.tradition)}</p><p>${esc(n.text)}${marks(n.cites)}</p>`).join('\n')}</section>` : ''}
${cited.size ? list() : ''}
${guides.length ? `<section><h2>Study guides with this event</h2><ul>${guides.map((g) => `<li><a href="${up}study/${g.id}/">${esc(g.title)}</a></li>`).join('')}</ul></section>` : ''}
${citeThis(ev.title, url, cited.size ? 'sources above' : ev.refs ? 'texts named above' : 'books and original texts behind this page')}
<nav class="step" aria-label="More in this timeline">
${at > 0 ? `<a rel="prev" href="${up}events/${lanemates[at - 1].id}/"><span>Before</span>${esc(lanemates[at - 1].title)}</a>` : '<span></span>'}
${at < lanemates.length - 1 ? `<a rel="next" href="${up}events/${lanemates[at + 1].id}/"><span>After</span>${esc(lanemates[at + 1].title)}</a>` : ''}
</nav>
</article>`,
  });
}

const itemList = (events, site) => ({
  '@type': 'ItemList',
  itemListElement: events.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: plainName(e), url: `${site}events/${e.id}/` })),
});

function lanePage(lane, site, sizes) {
  const { title, intro } = LANE_PAGES[lane.id];
  const events = inLane(lane.id);
  const dated = events.filter((e) => !undated(e));
  const eras = LANE_NAMES[lane.id] || [];
  const path = `timeline/${lane.id}/`;
  // scenes grouped under the lane's own named ages
  const groups = [];
  const before = events.filter(undated);
  if (before.length) groups.push({ name: 'Before history', note: 'Stories with no date, in the order they are told', events: before });
  let left = dated;
  for (const era of eras) {
    const here = left.filter((e) => e.year < era.to);
    if (here.length) groups.push({ ...era, events: here });
    left = left.filter((e) => e.year >= era.to);
  }
  if (left.length) groups.push({ name: 'Later', events: left });
  const cover = manifest[events.find((e) => !undated(e) && manifest[e.id])?.id];
  return page({
    site, path, title: `${title}: ${events.length} key events with dates | Timelines`, heading: title,
    description: clip(`${intro} ${events.length} events with dates, paintings and how each date is known.`),
    image: cover ? cover.painting : 'og.jpg', imageAlt: title, crumbs: [['Study guides', 'study/']],
    data: [{ '@type': 'CollectionPage', name: title, description: intro, url: site + path, mainEntity: itemList(events, site) }],
    body: (up) => `<header class="head"><h1>${esc(title)}</h1><p class="lead">${esc(intro)}</p>
<p><a class="go" href="${up}#lane/${lane.id}">Travel it in 3D</a></p></header>
${groups.map((g) => `<section class="era"><h2>${esc(g.name)}</h2>${g.from !== undefined || g.note ? `<p class="aside">${g.from !== undefined ? `${formatYear(g.from)} to ${g.to > 2000 ? 'today' : formatYear(g.to)}. ` : ''}${esc(g.note || '')}</p>` : ''}
${sceneList(g.events, up, sizes)}</section>`).join('\n')}`,
  });
}

function guidePage(g, site, sizes) {
  const events = g.events.map((id) => byId[id]);
  const path = `study/${g.id}/`;
  return page({
    site, path, title: `${g.title}: study guide | Timelines`, heading: g.title, description: clip(g.intro),
    image: manifest[events[0].id]?.painting || 'og.jpg', imageAlt: g.title, crumbs: [['Study guides', 'study/']],
    data: [{ '@type': ['CollectionPage', 'LearningResource'], name: g.title, description: g.intro, url: site + path, learningResourceType: 'Study guide', isAccessibleForFree: true, inLanguage: 'en', publisher: publisher(site), mainEntity: itemList(events, site) }],
    body: (up) => `<header class="head"><h1>${esc(g.title)}</h1><p class="lead">${esc(g.intro)}</p></header>
<section><h2>The events</h2>${sceneList(events, up, sizes, { lanes: true })}</section>
<section class="questions"><h2>Questions for an essay or a class</h2><ul>${g.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ul></section>
<section><h2>Other study guides</h2><ul>${GUIDES.filter((o) => o !== g).map((o) => `<li><a href="${up}study/${o.id}/">${esc(o.title)}</a></li>`).join('')}</ul></section>`,
  });
}


function routeList(routes, up) {
  return `<ul class="guides">${routes.map((r) => `<li style="--lane:${ROUTE_KINDS[r.kind].color}"><a href="${up}trade/${r.id}/"><p class="when">${esc(r.date)} <span>${esc(wayOf(r))}</span></p><h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p></a></li>`).join('\n')}</ul>`;
}

const TRADE = {
  title: 'Trade routes and technology',
  intro: 'What crossed from one civilisation to another, when it arrived, and how we know: silk, paper, gunpowder, faiths, plague, and people sold as slaves.',
};

function routePage(r, site, sizes) {
  const path = `trade/${r.id}/`;
  const url = site + path;
  const kind = ROUTE_KINDS[r.kind];
  const way = wayOf(r);
  const { marks, list, citation } = citing(Object.values(r.cites).flat());
  const scenes = r.scenes.map((id) => byId[id]).sort((a, b) => a.year - b.year);
  const cover = manifest[scenes.find((e) => manifest[e.id])?.id];
  const at = ROUTES.indexOf(r);
  return page({
    site, path, title: `${r.title} (${r.date}) | Timelines`, heading: r.title, description: clip(`${r.short}, ${wayOf(r)}, ${r.date}. ${r.summary}`),
    image: cover ? cover.painting : 'og.jpg', imageAlt: r.title, crumbs: [['Study guides', 'study/'], [TRADE.title, 'trade/']],
    data: [{
      '@type': ['Article', 'LearningResource'], headline: r.title, description: r.summary, url, mainEntityOfPage: url, inLanguage: 'en',
      isAccessibleForFree: true, learningResourceType: 'Reference', author: publisher(site), publisher: publisher(site), citation: citation(),
    }],
    body: (up) => `<article style="--lane:${kind.color}">
<header class="head">
<h1>${esc(r.title)}</h1>
<p class="plain">${esc(way)}</p>
<p class="when">${esc(r.date)} <span>${esc(DATING[r.dating])}</span> <span>${esc(kind.name)}</span></p>
</header>
<p class="lead">${esc(r.summary)}${marks(r.cites.summary)}</p>
<p><a class="go" href="${up}#route/${r.id}">See it on the 3D timeline</a></p>
<section><h2>How we know the date</h2><p>${esc(r.dateNote)}${marks(r.cites.dateNote)}</p></section>
<section><h2>What is uncertain</h2><p>${esc(r.doubt)}${marks(r.cites.doubt)}</p></section>
<section><h2>Scenes on this route</h2>${sceneList(scenes, up, sizes, { lanes: true })}</section>
${list()}
${citeThis(r.title, url, 'sources above')}
<nav class="step" aria-label="More trade routes">
${at > 0 ? `<a rel="prev" href="${up}trade/${ROUTES[at - 1].id}/"><span>Before</span>${esc(ROUTES[at - 1].title)}</a>` : '<span></span>'}
${at < ROUTES.length - 1 ? `<a rel="next" href="${up}trade/${ROUTES[at + 1].id}/"><span>After</span>${esc(ROUTES[at + 1].title)}</a>` : ''}
</nav>
</article>`,
  });
}

function tradeIndex(site) {
  const { title, intro } = TRADE;
  const ages = [['The ancient world', -Infinity, 500], ['The Middle Ages', 500, 1492], ['The age of oceans', 1492, Infinity]];
  return page({
    site, path: 'trade/', title: `${title}: ${ROUTES.length} exchanges with dates | Timelines`, heading: title, description: clip(intro),
    image: 'og.jpg', imageAlt: 'The Timelines 3D board with painted scenes', crumbs: [['Study guides', 'study/']],
    data: [{
      '@type': 'CollectionPage', name: title, description: intro, url: `${site}trade/`, isAccessibleForFree: true,
      mainEntity: { '@type': 'ItemList', itemListElement: ROUTES.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.title, url: `${site}trade/${r.id}/` })) },
    }],
    body: (up) => `<header class="head"><h1>${title}</h1><p class="lead">${esc(intro)}</p>
<p>On the 3D timeline these are golden trails from one lane to another, at the date each thing arrived, with a pin at each end. Tap a pin to read about it.</p></header>
${ages.map(([name, from, to]) => `<section><h2>${name}</h2>${routeList(ROUTES.filter((r) => r.year >= from && r.year < to), up)}</section>`).join('\n')}`,
  });
}

function studyIndex(site) {
  const title = 'History and Bible study guides';
  const description = `Free study guides to ancient history and the Bible: ${EVENTS.length} events with dates, how each date is known, paintings, essay questions and ready-made citations.`;
  return page({
    site, path: 'study/', title: `${title} for students | Timelines`, heading: title, description, type: 'website',
    image: 'og.jpg', imageAlt: 'The Timelines 3D board with painted scenes', crumbs: [],
    data: [{ '@type': 'CollectionPage', name: title, description, url: `${site}study/`, isAccessibleForFree: true }],
    body: (up) => `<header class="head"><h1>${title}</h1>
<p class="lead">Free to read, with no account. Every event says how its date is known, and separates what is attested from what is told by tradition.</p></header>
<section><h2>Start from a question</h2><ul class="guides">${GUIDES.map((g) => `<li><a href="${up}study/${g.id}/"><h3>${esc(g.title)}</h3><p>${esc(g.intro)}</p></a></li>`).join('\n')}</ul></section>
<section><h2>Start from a civilisation</h2><ul class="guides">${LANES.map((l) => `<li style="--lane:${l.glow}"><a href="${up}timeline/${l.id}/"><h3>${esc(LANE_PAGES[l.id].title)}</h3><p>${esc(LANE_PAGES[l.id].intro)}</p></a></li>`).join('\n')}
<li><a href="${up}trade/"><h3>${TRADE.title}</h3><p>${TRADE.intro}</p></a></li></ul></section>
<section class="using"><h2>Using it for an essay</h2>
<p>Look at the label beside each date first. “Historically attested” means there is a record or a find that fixes it. “Approximate” means the evidence gives a range. “Traditional date” means a later writer or a religious tradition supplied it. “Undated story” means it cannot be placed in time at all.</p>
<p>Then follow the page to its sources. Where a free scan of an old edition exists, the link opens it. Quote the source itself, and use the citation at the foot of the page for anything you take from Timelines.</p>
<h2>Using it in a class</h2>
<p>Each guide ends with open questions that have more than one defensible answer. Pages print cleanly in black and white. The <a href="${up}">3D timeline</a> works on a projector: scroll or use the arrow keys to move through time.</p></section>
<section><h2>Every event, A to Z</h2><ul class="az">${[...EVENTS].sort((a, b) => plainName(a).replace(/^The /, '').localeCompare(plainName(b).replace(/^The /, ''))).map((e) => `<li><a href="${up}events/${e.id}/">${esc(plainName(e))}</a></li>`).join('')}</ul></section>`,
  });
}

function videosPage(site) {
  const title = 'Videos';
  const description = 'Watch the introduction and the trailer. Pull yourself through eight civilisations in 3D, step inside the paintings, and see what the rest of the world was doing at the same moment.';
  return page({
    site, path: 'videos/', title: 'Timelines videos: history side by side in 3D', heading: title, description, type: 'website',
    image: 'og.jpg', imageAlt: 'The Timelines 3D board with painted scenes', crumbs: [],
    data: VIDEOS.map((v) => ({
      '@type': 'VideoObject', name: v.title, description: v.summary, duration: v.duration, uploadDate: v.published,
      thumbnailUrl: site + v.poster, contentUrl: site + v.src,
    })),
    body: (up) => `<h1 class="sr-only">${title}</h1>
${VIDEOS.map((v) => `<article class="video${v.width > v.height ? ' wide' : ''}" id="${v.id}">
<video src="${up}${v.src}" poster="${up}${v.poster}" width="${v.width}" height="${v.height}" controls playsinline preload="metadata" aria-label="${esc(v.title)}"></video>
<div><h2>${esc(v.title)}</h2><p class="aside">${esc(v.note)}</p><p>${esc(v.summary)}</p>
<p class="acts"><a class="go" href="${up}">Open the timeline</a> <a href="${up}${v.src}" download="${esc(v.file)}">Download the video</a></p></div>
</article>`).join('\n')}`,
  });
}

/** Every page as { 'path/index.html': html }, plus the sitemap. */
export function renderPages(site, sizes) {
  const out = {};
  const urls = [{ path: '' }, { path: 'study/' }, { path: 'videos/' }, { path: 'trailer/' }];
  out['study/index.html'] = studyIndex(site);
  out['videos/index.html'] = videosPage(site);
  for (const g of GUIDES) { out[`study/${g.id}/index.html`] = guidePage(g, site, sizes); urls.push({ path: `study/${g.id}/` }); }
  for (const l of LANES) { out[`timeline/${l.id}/index.html`] = lanePage(l, site, sizes); urls.push({ path: `timeline/${l.id}/` }); }
  out['trade/index.html'] = tradeIndex(site);
  urls.push({ path: 'trade/' });
  for (const r of ROUTES) { out[`trade/${r.id}/index.html`] = routePage(r, site, sizes); urls.push({ path: `trade/${r.id}/` }); }
  for (const e of EVENTS) { out[`events/${e.id}/index.html`] = eventPage(e, site, sizes); urls.push({ path: `events/${e.id}/`, image: manifest[e.id]?.painting }); }
  out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `<url><loc>${site}${u.path}</loc>${u.image ? `<image:image><image:loc>${site}${u.image}</image:loc></image:image>` : ''}</url>`).join('\n')}
</urlset>
`;
  return out;
}

export { EVENTS, LANES, GUIDES, LANE_PAGES, manifest };
