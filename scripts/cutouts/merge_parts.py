"""Fold the part-*.json files written by a split run of make_cutouts.py into the manifest."""
import glob, json, os

from make_cutouts import CUT_DIR, MANIFEST, finish

manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
made = {}
for part in glob.glob(os.path.join(CUT_DIR, 'part-*.json')):
    made.update(json.load(open(part)))
    os.remove(part)
finish(manifest, made)
print(f'{len(made)} scenes added or remade')
