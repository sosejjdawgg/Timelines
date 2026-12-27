// Vite plugin: adds the study pages, their thumbnails and the sitemap to the build, and serves
// them while developing.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { CONTACT } from '../../src/data/site.js';
import { renderPages, EVENTS, LANES, LANE_PAGES, manifest } from './render.js';

const THUMB = 640; // wide enough for a phone's hero image
const file = (p) => fileURLToPath(new URL(p, import.meta.url));

async function buildFiles(site) {
  const files = { 'pages.css': readFileSync(file('./pages.css'), 'utf8') };
  const sizes = {};
  await Promise.all(EVENTS.filter((e) => manifest[e.id]).map(async (e) => {
    const src = sharp(file(`../../public/${manifest[e.id].painting}`));
    const { width: w, height: h } = await src.metadata();
    const { data, info } = await src.resize({ width: THUMB, withoutEnlargement: true }).webp({ quality: 74 }).toBuffer({ resolveWithObject: true });
    files[`thumbs/${e.id}.webp`] = data;
    sizes[e.id] = { w, h, tw: info.width, th: info.height };
  }));
  return Object.assign(files, renderPages(site, sizes));
}

/** The experimental version's page (/next/) is the main one, a folder down and out of the search engines. */
function experimental(html) {
  const swap = (from, to) => {
    if (!html.match(from)) throw new Error(`/next/: ${from} is no longer in index.html`);
    html = html.replace(from, to);
  };
  swap('<html lang="en">', '<html lang="en" data-base="../">');
  swap(/<title>.*?<\/title>/, '<title>Timelines, experimental version</title>');
  swap(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />');
  swap(/ *<script type="application\/ld\+json">.*?<\/script>\n/, '');
  swap(/ *<meta name="claude:search"[^>]*>\n/, '');
  swap(/href="(study|trade|videos)\//g, 'href="../$1/');
  swap('/src/main.js', '/src/next/main.js');
  return html;
}

export function studyPages({ site }) {
  return {
    name: 'study-pages',
    transformIndexHtml: { order: 'pre', handler(html, { path }) {
      return (path.startsWith('/next/') ? experimental(readFileSync(file('../../index.html'), 'utf8')) : html)
        .replaceAll('%SITE%', site)
        .replaceAll('%CONTACT%', CONTACT)
        .replace('%LANE_LINKS%', LANES.map((l) => `<a href="${path.startsWith('/next/') ? '../' : ''}timeline/${l.id}/">${LANE_PAGES[l.id].title}</a>`).join(''));
    } },
    async generateBundle() {
      for (const [fileName, source] of Object.entries(await buildFiles(site))) this.emitFile({ type: 'asset', fileName, source });
    },
    configureServer(server) {
      let files;
      const types = { html: 'text/html; charset=utf-8', css: 'text/css', xml: 'application/xml', webp: 'image/webp' };
      server.middlewares.use(async (req, res, next) => {
        const path = req.url.split('?')[0].slice(1);
        const key = path.endsWith('/') ? `${path}index.html` : path;
        if (!/^(study|events|timeline|trade|videos|thumbs)\/|^(pages\.css|sitemap\.xml)$/.test(key)) return next();
        try {
          files ||= buildFiles(site);
          const body = (await files)[key];
          if (body === undefined) return next();
          res.setHeader('Content-Type', types[key.split('.').pop()]);
          res.end(body);
        } catch (err) { next(err); }
      });
    },
  };
}
