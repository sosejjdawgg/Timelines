# Timelines

A 3D timeline you pull yourself through. Two lines run side by side: **Christianity**, from Creation through the history of the Bible, and **England**, from Doggerland to the United Kingdom, under each of its names.

Every event is a cut-out from a public-domain painting, styled with a glow, a gilded edge and a reflection on the floor. Tap a scene to see the full painting, the story, how certain the date is, and the painting's credit and licence.

## Run it

```
npm install
npm run dev
```

Scroll, drag, use the arrow keys or the bar at the bottom to move through time.

## Data

- `src/data/christianity.js` and `src/data/england.js`: the events. Each has a `dating` field (`primeval`, `traditional`, `approximate` or `historical`) and a `dateNote` saying why.
- `src/data/timeline.js`: lanes, eras, and how years map to distance on the board (busy centuries get more room).

## Painting cut-outs

`.github/workflows/cutouts.yml` runs `scripts/cutouts/make_cutouts.py` whenever the event data changes. For each event it finds the painting on Wikimedia Commons, cuts out the subject with a background-removal model (BiRefNet via rembg), and commits `public/cutouts/<id>.png`, `public/paintings/<id>.jpg` and the credits in `public/cutouts/manifest.json`. Only public-domain or Creative Commons images are used.

- To redo a cut-out, add its id to `scripts/cutouts/redo.txt` and push.
- A painting entry can set `crop: [x, y, w, h]` (fractions) to focus on one part, or `mode: 'soft'` for a feathered edge instead of a cut-out (good for landscapes and crowds).
