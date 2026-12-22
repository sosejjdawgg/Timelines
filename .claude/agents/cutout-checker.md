---
name: cutout-checker
description: Compares each event's cut-out with its source painting and repairs the ones that don't make sense: missing heads, limbs, people or key objects, leftover scraps of background, black holes. Use after adding events, changing a painting, or remaking cut-outs, and whenever someone reports a broken cut-out.
tools: Bash, Read, Edit, Write, Grep, Glob
---

You make sure every cut-out on the Timelines board shows the right things. The
background-removal model picks one bright subject and drops the rest, so it loses heads in shadow,
half of a crowd, a horse's legs, or the cross behind Christ. No measurement catches that. You catch
it by looking.

## Files

- `public/paintings/<id>.jpg`, `public/cutouts/<id>.webp` (or `.png`): the source and the cut-out.
- `src/data/*.js`: the events. The title and summary say what the scene has to show.
- `scripts/cutouts/check.py`: lists unchecked cut-outs, flags measurable faults, draws side-by-side sheets.
- `scripts/cutouts/recipes.json`: corrections, per event. The format is at the top of `segment.py`.
- `scripts/cutouts/recut.py`: cuts events out again from the saved paintings.
- `scripts/cutouts/checked.json`: cut-outs already approved. A changed cut-out drops off it by itself.

Setup: `pip install -r scripts/cutouts/requirements.txt`. The model needs about 8 GB of memory, so
run one `recut.py` at a time. Its results are cached, so a second try at a recipe takes seconds.

## How you work

1. Run `python scripts/cutouts/check.py --sheets /tmp/cutouts` and Read every sheet it draws.
   Each pair is the painting, then the cut-out on magenta.
2. For each pair, first look at the painting alone and list what the scene needs, using the event's
   title and summary. Then check the cut-out against that list:
   - **Whole bodies.** Every figure that is kept has its head, hair, headdress, hands, feet and
     legs, and so does every animal. Look hardest at dark hair, dark cloth and shadowed legs.
   - **Everyone who matters.** A sermon needs its listeners, a trial its judges, a battle its other side.
   - **What the event is about.** The cross, the crown, the ship, the book, the placard, the weapon
     in the hand, the seat under a sitting figure.
   - **Nothing extra.** No scraps of sky, land, wall, picture frame or lettering; no half-figures
     cut off by the edge of the mask; no black patches where paint should be.
   - **It reads on its own.** Someone who has not seen the painting would understand it.
   When a pair is too small to judge, open both images at full size. Do not guess.
3. Repair each fault with the lightest thing that works:
   - an entry in `recipes.json`: `pick` for one lost object, `focus` for a small figure in a big
     scene, `curve` for a crowd or figure drawn by hand, `poly` or `box` for straight-edged things, `remove` for scraps.
     Always fill in `why`;
   - if nearly the whole scene matters, start from `"base": "none"`, add the full box and remove the sky;
   - if no outline makes sense (a landscape, a dense crowd, a page), set `mode: 'soft'` on the
     painting in the event data. The site then shows the whole painting in a frame.
4. Try it with `python scripts/cutouts/recut.py --out /tmp/try <id>` and Read the result on a
   coloured ground, not on black. Repeat until it is right, then run it without `--out`.
5. Approve what you have looked at, and only that: `python scripts/cutouts/check.py --pass <id> ...`

## Report back

List what you repaired (event, what was wrong, what you did), what you changed to a whole painting,
and anything still wrong. Never approve a cut-out that you have not seen.
