# Timelines

**Live site: https://sosejjdawgg.github.io/Timelines/**

A 3D timeline you pull yourself through. Christianity runs down the centre, from Creation through the history of the Bible, with **England** (from Doggerland to the United Kingdom, under each of its names) and **Rome** (from Romulus through Byzantium and the Holy Roman Empire to 1806) either side. Five more lanes, **Egypt**, **Mesopotamia & Persia**, **China**, **Ancient Greece** and **Islamic World & Caliphates**, can be switched on from the **Lanes** menu; the busiest lanes sit nearest the centre and the quietest at the edges. The undated stories of Genesis 1–11 sit in their own "Before history" zone at the start, before dated history begins.

Every event is a cut-out from a public-domain painting, styled with a glow, a gilded edge and a reflection on the floor. Tap a scene to see the full painting, the story, how certain the date is, and the painting's credit and licence.

## Run it

```
npm install
npm run dev
```

Scroll, drag, use the arrow keys or the bar at the bottom to move through time.

## Data

- `src/data/<lane>.js`: the events of each lane (`hre.js` holds the later part of the Rome lane). Each has a `dating` field (`primeval`, `traditional`, `approximate` or `historical`) and a `dateNote` saying why.
- `src/data/categories.js`: the kinds of event, what makes one `major` or `minor`, and the wording of the **Filter** menu, which lights scenes by `category` and by `dating`.
- `src/data/narratives.js` and `src/data/narratives/<lane>.js`: for each event, which sources its summary and date rest on, the accepted account, and the rival ones (other faiths, legends, heresies, rival parties, modern scholarship).
- `src/data/sources.js` and `src/data/sources/<lane>.js`: the bibliography those cite. A key may appear only once across all the files. `src/data/scans.js` links some of them to page scans and free texts.
- `src/data/timeline.js`: lanes, eras, and how years map to distance on the board. Busy centuries get more room, and the board stretches so that no two dates crowd each other.

### Adding an event

1. Copy an entry in its lane's file and change it. The order in the file doesn't matter.
2. Give it a `category` (`power`, `war`, `faith`, `culture`, `invention`, `building`, `people`, `travel` or `disaster`) and a `tier`: `major` for a turning point, `minor` for a scene in between. Minor events can be switched off lane by lane in Settings.
3. Name a public-domain painting under `painting`, as an exact Commons `file` or a `search`.
4. Run `npm run check`. It catches missing fields and repeated ids, and counts each lane's events by category.
5. Add its accounts and sources under the same id in the narratives and sources files. `npm run check:narratives` lists the events that still have none.
6. Push. The painting is fetched and cut out automatically (see below), and the event gets its own study page.

- `src/data/routes.js`: the trade routes, drawn as golden trails from lane to lane at the date something arrived, with a small pin at each end (`src/routes.js`). They are not scenes and take no room from them. Each has its date, what is uncertain, and sources in `src/data/sources/routes.js`. A place with no lane of its own, such as India, is marked just off the board's edge. They are switched on and off in Settings.

## Study pages and search

The build also writes plain HTML pages that search engines and students can read without the 3D board (`scripts/pages/`): `/events/<id>/`, `/timeline/<lane>/`, `/study/`, `/trade/`, `/videos/` and `sitemap.xml`. They come from the same event data, so a new event gets its page automatically.

- `src/sametime.js`: picks what happened at the same time in the other lanes, for these pages and for the event page on the board.
- `src/data/study.js`: the study guides, the lane introductions, and the plain search name for scenes with a poetic title.
- `src/data/site.js`: the videos on the Videos page and the public contact address. `#settings` on the main page opens the board with Settings showing.
- `#event/<id>`, `#lane/<id>` and `#route/<id>` on the main page open the board at that scene, lane or trade route.
- The site's public address is set once, in `vite.config.js`. The trailer page (`public/trailer/index.html`) has its own copy.

## Painting cut-outs

`.github/workflows/cutouts.yml` runs `scripts/cutouts/make_cutouts.py` whenever the event data changes. For each event it finds the painting on Wikimedia Commons, cuts out the subject with a background-removal model (BiRefNet via rembg), and commits `public/cutouts/<id>.webp`, `public/paintings/<id>.jpg` and the credits in `public/cutouts/manifest.json`. Only public-domain or Creative Commons images are used.

- Cut-outs are corrected per event in `scripts/cutouts/recipes.json` (parts to add back or take out; the format is at the top of `segment.py`). `python scripts/cutouts/recut.py <id>` applies a change without downloading anything.
- The `cutout-checker` agent (`.claude/agents/cutout-checker.md`) compares cut-outs with their paintings and repairs them. `python scripts/cutouts/check.py` lists the ones nobody has checked yet: new and changed cut-outs appear there by themselves.
- To download a painting again and redo its cut-out, add its id to `scripts/cutouts/redo.txt` and push.
- Cut-outs are touched up automatically (`scripts/cutouts/touchup.py`): stray fragments are dropped, pin-holes filled and edges smoothed.
- A painting entry can set `crop: [x, y, w, h]` (fractions) to focus on one part, or `mode: 'soft'` for a feathered edge instead of a cut-out (good for landscapes and crowds).

## Painting depth

On an event page the painting has depth: its figures stand clear as the reader drags sideways, tilts the phone or moves the mouse (`src/painting.js`, `src/depth.js`, shared with `/next/`). Tapping it still opens the untouched original.

`public/depth/<id>.webp` says how near each part of a painting is. It is a model's guess, made by `scripts/depth/make_depth.py`. For new or changed paintings, run the **Painting depth** workflow with their ids. An event without one shows its cut-out over the painting, as before.

## Timelines Next (experiment)

`/next/` is a separate, experimental version: the same events set on a globe, with paintings the reader can step inside. It is built from `next/index.html` and `src/next/`, reads the same event data, and changes nothing in the main app. It is not linked from the main site and asks search engines to leave it out.

- `src/next/places.js`: where each event happened, and how sure that is. A new event is left off the globe until it has a line here.
- `src/next/threads.js`: chains of scenes, with how one led to the next, how sure that is, and sources.
- `src/next/crossings.js`: where each trade route starts and ends.
- `src/next/dust/`: the armies, ships, fires and floods made of dots. `events.js` says which event gets which, and with what arms. `plays.js` has the pictures, `cast.js` the soldiers, engines, ships and houses, `shapes.js` the solids they are made of, and `dust.js` the light and the drawing. Killings of people who could not fight back get lamps, not a battle.
- `npm run check:next` names anything missing. It is not part of the build, so the experiment can't hold up the main site.
- `scripts/next/make_map.py` drew the map in `public/next/`.
