"""Cut events out again from the paintings already in public/paintings (no download needed).

    python scripts/cutouts/recut.py kublai sermon     # these events
    python scripts/cutouts/recut.py --out /tmp/try kublai    # write there instead, to compare

Use it after changing recipes.json, or a painting's `mode` in the event data.
"""
import argparse, json, os, subprocess
from PIL import Image
from make_cutouts import CUT_DIR, MANIFEST, PAINT_DIR, ROOT, cut_out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('ids', nargs='+')
    ap.add_argument('--out', help='write the cut-outs to this folder and leave the site alone')
    args = ap.parse_args()
    events = {e['id']: e for e in json.loads(subprocess.check_output(
        ['node', os.path.join(ROOT, 'scripts/cutouts/export-events.mjs')], cwd=ROOT))}
    folder = args.out or CUT_DIR
    os.makedirs(folder, exist_ok=True)

    for eid in args.ids:
        painting = events[eid]['painting']
        img = Image.open(os.path.join(PAINT_DIR, f'{eid}.jpg')).convert('RGB')
        if painting.get('crop'):
            x, y, w, h = painting['crop']
            W, H = img.size
            img = img.crop((int(x * W), int(y * H), int((x + w) * W), int((y + h) * H)))
        cut, soft = cut_out(img, eid, soft=painting.get('mode') == 'soft')
        # written under another name first, so that stopping a run never leaves half a picture
        path = os.path.join(folder, f'{eid}.webp')
        cut.save(path + '.part', 'WEBP', quality=88, method=6)
        os.replace(path + '.part', path)
        print(eid, cut.size, 'whole painting' if soft else '', flush=True)
        if args.out:
            continue
        manifest = json.load(open(MANIFEST))
        manifest[eid].update(cutout=f'cutouts/{eid}.webp', size=list(cut.size), soft=soft)
        with open(MANIFEST + '.part', 'w') as f:
            json.dump(manifest, f, indent=1, ensure_ascii=False, sort_keys=True)
        os.replace(MANIFEST + '.part', MANIFEST)
        old = os.path.join(CUT_DIR, f'{eid}.png')
        if os.path.exists(old):
            os.remove(old)


if __name__ == '__main__':
    main()
