"""Find cut-outs that need a person (or the cutout-checker agent) to look at them, and draw
side-by-side sheets of painting and cut-out for doing so.

    python scripts/cutouts/check.py                  # what is unchecked, and what looks broken
    python scripts/cutouts/check.py --sheets /tmp/c  # also draw sheets of everything unchecked
    python scripts/cutouts/check.py --sheets /tmp/c kublai sermon    # sheets of these events
    python scripts/cutouts/check.py --pass kublai sermon     # record that these were looked at and are right

checked.json remembers each approved cut-out by its contents, so a cut-out that is new or has
changed comes back for checking by itself. No model is needed: only pillow, numpy and scipy.
"""
import argparse, hashlib, json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
PUBLIC = os.path.join(ROOT, 'public')
CHECKED = os.path.join(HERE, 'checked.json')
PER_SHEET, COLS, CELL = 9, 3, 330


def load(path, default):
    return json.load(open(path)) if os.path.exists(path) else default


def digest(path):
    return hashlib.sha1(open(path, 'rb').read()).hexdigest()[:16]


def source(entry, event):
    """The part of the painting that was cut from."""
    img = Image.open(os.path.join(PUBLIC, entry['painting'])).convert('RGB')
    crop = event['painting'].get('crop')
    if crop:
        W, H = img.size
        x, y, w, h = crop
        img = img.crop((int(x * W), int(y * H), int((x + w) * W), int((y + h) * H)))
    return img


def faults(cut):
    """Signs of a bad cut that can be measured. None of them can see a missing head: look as well."""
    a = np.asarray(cut)
    solid = a[..., 3] > 128
    if not solid.any():
        return ['empty']
    found = []
    black = ndimage.binary_opening((a[..., :3].max(-1) <= 3) & (a[..., 3] > 240))
    labels, n = ndimage.label(black)
    if n:
        biggest = ndimage.sum(black, labels, range(1, n + 1)).max()
        if biggest > solid.sum() * 0.002:
            found.append('patches of pure black: paint missing, or a very dark painting')
    labels, n = ndimage.label(solid)
    sizes = ndimage.sum(solid, labels, range(1, n + 1))
    crumbs = int((sizes < sizes.max() * 0.01).sum())
    if crumbs:
        found.append(f'{crumbs} loose crumb(s)')
    if solid.mean() < 0.15:
        found.append('mostly empty: figures may be missing between the pieces')
    return found


def sheet(rows, path):
    def fit(im):
        im = im.copy()
        im.thumbnail((CELL - 6, CELL - 6))
        return im
    lines = (len(rows) + COLS - 1) // COLS
    out = Image.new('RGB', (CELL * 2 * COLS, (CELL + 18) * lines), (60, 60, 70))
    draw = ImageDraw.Draw(out)
    for k, (eid, title, painting, cut) in enumerate(rows):
        x, y = (k % COLS) * CELL * 2, (k // COLS) * (CELL + 18)
        draw.text((x + 4, y + 3), f'{eid} | {title}'.encode('ascii', 'replace').decode()[:90], fill=(255, 255, 0))
        out.paste(fit(painting), (x, y + 18))
        cut = fit(cut)
        ground = Image.new('RGB', cut.size, (200, 0, 200))  # a colour no painting uses, so gaps show
        ground.paste(cut, (0, 0), cut)
        out.paste(ground, (x + CELL, y + 18))
    out.save(path, quality=88)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('ids', nargs='*')
    ap.add_argument('--sheets', metavar='FOLDER', help='draw side-by-side sheets here')
    ap.add_argument('--pass', dest='ok', action='store_true', help='record these events as looked at and right')
    args = ap.parse_args()

    events = {e['id']: e for e in json.loads(subprocess.check_output(
        ['node', os.path.join(HERE, 'export-events.mjs')], cwd=ROOT))}
    manifest = load(os.path.join(PUBLIC, 'cutouts', 'manifest.json'), {})
    checked = load(CHECKED, {})
    unknown = [i for i in args.ids if i not in events]
    if unknown:
        sys.exit(f'no such event: {", ".join(unknown)}')
    if args.ok and not args.ids:
        sys.exit('--pass needs the ids of the events you looked at')

    missing = [i for i in events if i not in manifest or not os.path.exists(os.path.join(PUBLIC, manifest[i]['cutout']))]
    # a painting shown whole has nothing cut away, so there is nothing to check
    cuts = [i for i in events if i not in missing and not manifest[i]['soft']]
    marks = {i: digest(os.path.join(PUBLIC, manifest[i]['cutout'])) for i in cuts}

    if args.ok:
        checked.update({i: marks[i] for i in args.ids if i in marks})
        with open(CHECKED, 'w') as f:
            json.dump({i: checked[i] for i in sorted(checked) if i in marks}, f, indent=1)
            f.write('\n')
        print(f'{len(args.ids)} recorded as right')
        return

    todo = [i for i in (args.ids or cuts) if i in marks and (args.ids or checked.get(i) != marks[i])]
    print(f'{len(cuts)} cut-outs, {len(events) - len(cuts) - len(missing)} paintings shown whole, {len(todo)} to look at')
    for i in missing:
        print(f'  {i}: no cut-out')
    rows = []
    for i in todo:
        try:
            cut = Image.open(os.path.join(PUBLIC, manifest[i]['cutout'])).convert('RGBA')
        except OSError:
            print(f'  {i}: the file is broken, cut it out again')
            continue
        found = faults(cut)
        print(f'  {i}' + (f': {"; ".join(found)}' if found else ''))
        if args.sheets:
            rows.append((i, events[i]['title'], source(manifest[i], events[i]), cut))
    if args.sheets:
        os.makedirs(args.sheets, exist_ok=True)
        for k in range(0, len(rows), PER_SHEET):
            path = os.path.join(args.sheets, f'sheet-{k // PER_SHEET:02d}.jpg')
            sheet(rows[k:k + PER_SHEET], path)
            print(path)


if __name__ == '__main__':
    main()
