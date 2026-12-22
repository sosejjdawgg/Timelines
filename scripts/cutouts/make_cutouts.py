"""Turn each event's public-domain painting into a transparent cut-out PNG.

For every event in the timeline:
  1. find the painting on Wikimedia Commons (exact file title, else a search),
  2. save the full painting to public/paintings/<id>.jpg for the detail view,
  3. cut the main subject out with a background-removal model (BiRefNet via rembg),
     corrected by the event's entry in recipes.json, if it has one (see segment.py),
  4. save it, trimmed, to public/cutouts/<id>.webp (older ones are .png),
  5. record credit and licence in public/cutouts/manifest.json.

Existing cut-outs are kept unless FORCE=1 or the id is listed in ONLY.
Runs in GitHub Actions (see .github/workflows/cutouts.yml), split into parts that work side by side:
SHARD=2/8 makes every eighth missing scene and writes public/cutouts/part-2.json, which
merge_parts.py then folds into the manifest.
"""
import io, json, os, re, subprocess, sys, time
import requests
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from segment import recipes, subject_mask  # noqa: E402
from touchup import touchup  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CUT_DIR = os.path.join(ROOT, 'public', 'cutouts')
PAINT_DIR = os.path.join(ROOT, 'public', 'paintings')
MANIFEST = os.path.join(CUT_DIR, 'manifest.json')
API = 'https://commons.wikimedia.org/w/api.php'
FORCE = os.environ.get('FORCE') == '1'
ONLY = {s.strip() for s in os.environ.get('ONLY', '').split(',') if s.strip()}
REDO_FILE = os.path.join(ROOT, 'scripts', 'cutouts', 'redo.txt')
# ids listed in redo.txt are remade on the next run, then the file is emptied
REDO = set()
if os.path.exists(REDO_FILE):
    REDO = {l.split('#')[0].strip() for l in open(REDO_FILE) if l.split('#')[0].strip()}
SHARD, SHARDS = (int(n) for n in os.environ.get('SHARD', '0/1').split('/'))

http = requests.Session()
http.headers['User-Agent'] = 'timeline-cutouts/0.1 (open-source art pipeline; python-requests)'


def get(url, **kw):
    for attempt in range(6):
        r = http.get(url, timeout=60, **kw)
        if r.status_code in (429, 503):
            time.sleep(5 * (attempt + 1))
            continue
        r.raise_for_status()
        return r
    r.raise_for_status()


def api(params):
    """Ask Commons. When it is busy it answers 200 with an error inside, so wait and ask again."""
    for attempt in range(7):
        r = get(API, params=params).json()
        if 'error' not in r:
            return r
        print(f'   Commons says {r["error"].get("code")}, waiting', flush=True)
        time.sleep(4 * (attempt + 1))
    return r


def strip_html(s):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s or '')).strip()


def imageinfo(title):
    r = api({
        'action': 'query', 'format': 'json', 'formatversion': 2, 'redirects': 1,
        'titles': title, 'prop': 'imageinfo',
        'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': 1280,
    })
    pages = r.get('query', {}).get('pages', [])
    if not pages or pages[0].get('missing') or 'imageinfo' not in pages[0]:
        return None
    return pages[0]['title'], pages[0]['imageinfo'][0]


def search(q):
    r = api({
        'action': 'query', 'format': 'json', 'formatversion': 2, 'list': 'search',
        'srnamespace': 6, 'srlimit': 10, 'srsearch': q,
    })
    for hit in r.get('query', {}).get('search', []):
        if re.search(r'\.(jpe?g|png|tiff?)$', hit['title'], re.I):
            yield hit['title']


def resolve(painting):
    info = imageinfo(painting['file']) if painting.get('file') else None
    if info:
        return info + ('exact',)
    queries = painting.get('search') or []
    if isinstance(queries, str):
        queries = [queries]
    for q in queries:
        for variant in (f'{q} filetype:bitmap', q):
            for title in search(variant):
                info = imageinfo(title)
                if info and info[1].get('width', 0) >= 600 and is_free(info[1].get('extmetadata', {})):
                    return info + ('search',)
            time.sleep(0.5)
    return None


def is_free(meta):
    lic = (meta.get('LicenseShortName', {}).get('value') or '').lower()
    return any(k in lic for k in ('public domain', 'pd', 'cc0', 'cc by', 'no restrictions'))


def soft_cutout(img, seed):
    """An organic, feathered vignette for scenes (landscapes, crowds) that have no single subject."""
    import math, random
    from PIL import ImageDraw, ImageFilter
    rnd = random.Random(seed)
    W, H = img.size
    scale = 4
    mw, mh = W // scale, H // scale
    mask = Image.new('L', (mw, mh), 0)
    waves = [(rnd.randint(2, 6), rnd.uniform(0, 6.28), rnd.uniform(0.02, 0.05)) for _ in range(4)]
    pts = []
    for i in range(360):
        a = i / 360 * 2 * math.pi
        r = 0.86 + sum(amp * math.sin(f * a + ph) for f, ph, amp in waves)
        pts.append((mw / 2 + math.cos(a) * r * mw / 2, mh / 2 + math.sin(a) * r * mh / 2))
    ImageDraw.Draw(mask).polygon(pts, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(max(mw, mh) * 0.035)).resize((W, H), Image.BILINEAR)
    out = img.convert('RGBA')
    out.putalpha(mask)
    return out


def cut_out(src, eid, soft=False):
    """The finished cut-out of a painting, and whether it is a soft-edged one with no clean subject."""
    cut = None
    if not soft:
        recipe = recipes().get(eid, {})
        mask = subject_mask(src, recipe)
        cov = (mask > 128).mean()
        if not recipe and (cov < 0.06 or cov > 0.93):
            print(f'   subject coverage {cov:.2f}, using soft edge instead', flush=True)
            soft = True
        else:
            cut = touchup(src, mask, **{k: recipe[k] for k in ('keep', 'holes') if k in recipe})
    if soft:
        cut = soft_cutout(src, eid)
        bbox = cut.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()
        cut = cut.crop(bbox) if bbox else cut
    cut.thumbnail((760, 760))
    return cut, soft


def main():
    events = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'scripts/cutouts/export-events.mjs')], cwd=ROOT))
    manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
    os.makedirs(CUT_DIR, exist_ok=True)
    os.makedirs(PAINT_DIR, exist_ok=True)

    made = {}
    missing = 0

    for ev in events:
        eid = ev['id']
        out = os.path.join(CUT_DIR, f'{eid}.webp')
        old = os.path.join(CUT_DIR, f'{eid}.png')
        done = os.path.exists(out) or os.path.exists(old)
        todo = FORCE or eid in ONLY or eid in REDO or not done
        if ONLY and eid not in ONLY:
            todo = False
        if not todo:
            continue
        missing += 1
        if missing % SHARDS != SHARD:
            continue
        print(f'— {eid}', flush=True)
        try:
            res = resolve(ev['painting'])
            if not res:
                print('   no image found', flush=True)
                continue
            title, info, how = res
            meta = info.get('extmetadata', {})
            if not is_free(meta):
                print(f'   skipped, licence: {meta.get("LicenseShortName", {}).get("value")}', flush=True)
                continue
            crop = ev['painting'].get('crop')  # optional [x, y, w, h] as fractions
            url = info.get('thumburl') or info['url']
            ow, oh = info.get('width', 0), info.get('height', 0)
            if not crop and oh and ow / oh > 2.4:  # a long scroll: keep a 3:2 window from its middle
                f = 1.5 * oh / ow
                crop = [0.5 - f / 2, 0, f, 1]
            # long hand scrolls: a 1280px thumbnail is only a few dozen pixels tall, so ask for
            # one wide enough that the cropped part still has detail
            if crop and info.get('thumburl') and ow > 1280 and '/1280px-' in url:
                want = min(ow, int(1600 / max(crop[2], crop[3] * oh / ow if ow else 1)), 12000)
                # Wikimedia only serves a few fixed widths; past the largest, take the original
                size = next((w for w in (1920, 3840) if want <= w < ow), None)
                url = url.replace('/1280px-', f'/{size}px-') if size else info['url']
            img = Image.open(io.BytesIO(get(url).content)).convert('RGB')
            trim = ev['painting'].get('trim')  # optional [x, y, w, h]: the only part the site ever keeps
            if trim:
                W, H = img.size
                img = img.crop((int(trim[0] * W), int(trim[1] * H), int((trim[0] + trim[2]) * W), int((trim[1] + trim[3]) * H)))
            src = img
            if crop:
                W, H = img.size
                src = img.crop((int(crop[0] * W), int(crop[1] * H), int((crop[0] + crop[2]) * W), int((crop[1] + crop[3]) * H)))
            # the site crops an explicit crop itself, so keep the whole painting; only an automatic
            # scroll crop is saved cropped
            shown = (img if ev['painting'].get('crop') else src).copy()
            shown.thumbnail((1600, 1600))
            shown.save(os.path.join(PAINT_DIR, f'{eid}.jpg'), quality=86)
            src.thumbnail((1600, 1600))

            cut, soft = cut_out(src, eid, soft=ev['painting'].get('mode') == 'soft')
            cut.save(out, quality=88, method=6)

            made[eid] = {
                'file': title, 'match': how,
                'page': info.get('descriptionurl'),
                'artist': strip_html(meta.get('Artist', {}).get('value')),
                'date': strip_html(meta.get('DateTimeOriginal', {}).get('value')),
                'license': strip_html(meta.get('LicenseShortName', {}).get('value')),
                'credit': strip_html(meta.get('Credit', {}).get('value'))[:300],
                'painting': f'paintings/{eid}.jpg',
                'cutout': f'cutouts/{eid}.webp',
                'size': list(cut.size),
                'soft': soft,  # no clean subject: the site shows the whole painting in a frame
            }
            print(f'   {how}: {title}', flush=True)
        except Exception as e:  # keep going; one bad painting shouldn't stop the run
            print(f'   failed: {e}', flush=True)
        time.sleep(1)

    if SHARDS > 1:
        with open(os.path.join(CUT_DIR, f'part-{SHARD}.json'), 'w') as f:
            json.dump(made, f, ensure_ascii=False)
        return
    finish(manifest, made)


def finish(manifest, made):
    """Save the manifest, drop any .png a new .webp replaces, and empty the redo list."""
    manifest.update(made)
    for eid in made:
        old = os.path.join(CUT_DIR, f'{eid}.png')
        if os.path.exists(old):
            os.remove(old)
    if REDO:
        with open(REDO_FILE, 'w') as f:
            f.write('# Event ids to remake on the next run, one per line.\n')
    with open(MANIFEST, 'w') as f:
        json.dump(manifest, f, indent=1, ensure_ascii=False, sort_keys=True)


if __name__ == '__main__':
    sys.exit(main())
