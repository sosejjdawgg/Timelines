"""Turn each event's public-domain painting into a transparent cut-out PNG.

For every event in the timeline:
  1. find the painting on Wikimedia Commons (exact file title, else a search),
  2. save the full painting to public/paintings/<id>.jpg for the detail view,
  3. cut the main subject out with a background-removal model (BiRefNet via rembg),
  4. save it, trimmed, to public/cutouts/<id>.png,
  5. record credit and licence in public/cutouts/manifest.json.

Existing cut-outs are kept unless FORCE=1 or the id is listed in ONLY.
Runs in GitHub Actions (see .github/workflows/cutouts.yml).
"""
import io, json, os, re, subprocess, sys, time
import requests
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CUT_DIR = os.path.join(ROOT, 'public', 'cutouts')
PAINT_DIR = os.path.join(ROOT, 'public', 'paintings')
MANIFEST = os.path.join(CUT_DIR, 'manifest.json')
API = 'https://commons.wikimedia.org/w/api.php'
FORCE = os.environ.get('FORCE') == '1'
ONLY = {s.strip() for s in os.environ.get('ONLY', '').split(',') if s.strip()}
MODEL = os.environ.get('MODEL', 'birefnet-general')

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


def strip_html(s):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s or '')).strip()


def imageinfo(title):
    r = get(API, params={
        'action': 'query', 'format': 'json', 'formatversion': 2, 'redirects': 1,
        'titles': title, 'prop': 'imageinfo',
        'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': 1280,
    }).json()
    pages = r.get('query', {}).get('pages', [])
    if not pages or pages[0].get('missing') or 'imageinfo' not in pages[0]:
        return None
    return pages[0]['title'], pages[0]['imageinfo'][0]


def search(q):
    r = get(API, params={
        'action': 'query', 'format': 'json', 'formatversion': 2, 'list': 'search',
        'srnamespace': 6, 'srlimit': 10, 'srsearch': f'{q} filetype:bitmap',
    }).json()
    for hit in r.get('query', {}).get('search', []):
        if re.search(r'\.(jpe?g|png|tiff?)$', hit['title'], re.I):
            yield hit['title']


def resolve(painting):
    info = imageinfo(painting['file']) if painting.get('file') else None
    if info:
        return info + ('exact',)
    for title in search(painting['search']):
        info = imageinfo(title)
        if info and info[1].get('width', 0) >= 600:
            return info + ('search',)
    return None


def is_free(meta):
    lic = (meta.get('LicenseShortName', {}).get('value') or '').lower()
    return any(k in lic for k in ('public domain', 'pd', 'cc0', 'cc by'))


def main():
    events = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'scripts/cutouts/export-events.mjs')], cwd=ROOT))
    manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
    os.makedirs(CUT_DIR, exist_ok=True)
    os.makedirs(PAINT_DIR, exist_ok=True)

    from rembg import new_session, remove
    session = new_session(MODEL)

    for ev in events:
        eid = ev['id']
        out = os.path.join(CUT_DIR, f'{eid}.png')
        todo = FORCE or eid in ONLY or not os.path.exists(out)
        if ONLY and eid not in ONLY:
            todo = False
        if not todo:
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
            img = Image.open(io.BytesIO(get(info.get('thumburl') or info['url']).content)).convert('RGB')
            img.thumbnail((1600, 1600))
            img.save(os.path.join(PAINT_DIR, f'{eid}.jpg'), quality=86)

            crop = ev['painting'].get('crop')  # optional [x, y, w, h] as fractions
            src = img
            if crop:
                W, H = img.size
                src = img.crop((int(crop[0] * W), int(crop[1] * H), int((crop[0] + crop[2]) * W), int((crop[1] + crop[3]) * H)))

            cut = remove(src, session=session, post_process_mask=True)
            bbox = cut.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()
            if bbox:
                cut = cut.crop(bbox)
            cut.thumbnail((1024, 1024))
            cut.save(out)

            manifest[eid] = {
                'file': title, 'match': how,
                'page': info.get('descriptionurl'),
                'artist': strip_html(meta.get('Artist', {}).get('value')),
                'date': strip_html(meta.get('DateTimeOriginal', {}).get('value')),
                'license': strip_html(meta.get('LicenseShortName', {}).get('value')),
                'credit': strip_html(meta.get('Credit', {}).get('value'))[:300],
                'painting': f'paintings/{eid}.jpg',
                'cutout': f'cutouts/{eid}.png',
                'size': list(cut.size),
            }
            print(f'   {how}: {title}', flush=True)
        except Exception as e:  # keep going; one bad painting shouldn't stop the run
            print(f'   failed: {e}', flush=True)
        time.sleep(1)

    with open(MANIFEST, 'w') as f:
        json.dump(manifest, f, indent=1, ensure_ascii=False, sort_keys=True)


if __name__ == '__main__':
    sys.exit(main())
