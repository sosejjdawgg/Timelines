"""Decide which parts of a painting belong in its cut-out.

The background-removal model picks one main subject, which is wrong for many paintings: it drops
a head in shadow, half of a crowd, or the cross behind Christ. recipes.json corrects it, per event:

  "crucifixion": {
    "add":    [{"poly": [[0.02, 0.08], ...]}],     # an exact outline
    "remove": [{"box": [0.8, 0.5, 1, 1]}],
    "why":    "the cross belongs in the scene"
  }

Every number is a fraction of the painting (of the cropped part, if the event has a `crop`).
`add` and `remove` are applied in order, `add` first. Each entry is one of:

  box     [x0, y0, x1, y1]     everything inside the rectangle
  poly    [[x, y], ...]        everything inside the outline, with straight edges
  curve   [[x, y], ...]        the same with a smooth line through the points, for people and crowds
  focus   [x0, y0, x1, y1]     run the background-removal model again on just this part
  pick    [x0, y0, x1, y1]     the one object in this rectangle (Segment Anything); with
          "on"/"off" [[x, y], ...]  points that must / must not be part of it

`"grow": 0.002` on any of them widens it by that share of the painting's longer side; use it when
removing sky, so that no bright rim is left around the figures.

Other keys:
  base    "model" (default), or "none" to start from nothing and build it up from `add`
  keep    smallest separate piece to keep, as a share of the largest one (default 0.04)
  holes   largest gap to paint back in, as a share of the subject (default 0.0005)
"""
import hashlib, json, os
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
RECIPES = os.path.join(HERE, 'recipes.json')
CACHE = os.path.join(HERE, '.cache')  # model output, so that adjusting a recipe is quick
MODEL = os.environ.get('MODEL', 'birefnet-general')
SAM = 'sam_vit_b_01ec64'
SAM_MD5 = {'encoder': 'a780f8ba09bceceaa1435724ed354848', 'decoder': 'c4218b16ec1cb09889fcd6eb7a42a7c9'}
SAM_URL = 'https://github.com/danielgatis/rembg/releases/download/v0.0.0'

_sessions = {}


def _options():
    """Give memory back after every painting; by default it is kept, and a long run is killed for it."""
    import onnxruntime
    opts = onnxruntime.SessionOptions()
    opts.enable_cpu_mem_arena = False
    opts.enable_mem_pattern = False
    return opts


def _hold(name, make):
    """Load a model once. Only one big one is kept at a time: together they need over 12 GB."""
    if name not in _sessions:
        for other in ('model', 'encoder'):
            if name != 'decoder':
                _sessions.pop(other, None)
        _sessions[name] = make()
    return _sessions[name]


def recipes():
    return json.load(open(RECIPES)) if os.path.exists(RECIPES) else {}


def _cached(img, key, make):
    digest = hashlib.sha1(img.tobytes() + key.encode()).hexdigest()[:20]
    path = os.path.join(CACHE, digest + '.npy')
    if os.path.exists(path):
        return np.load(path)
    out = make()
    os.makedirs(CACHE, exist_ok=True)
    np.save(path, out)
    return out


def model_mask(img):
    """The background-removal model's soft mask (0-255) for an image."""
    def make():
        from rembg import new_session, remove
        session = _hold('model', lambda: new_session(MODEL, sess_opts=_options()))
        return np.asarray(remove(img, session=session, only_mask=True, post_process_mask=True).convert('L'))
    return _cached(img, MODEL, make)


def _download(part):
    name = f'{SAM}.{part}.onnx'
    path = os.path.join(os.path.expanduser('~/.u2net'), name)
    if not os.path.exists(path):
        import requests
        r = requests.get(f'{SAM_URL}/{name}', timeout=600)
        r.raise_for_status()
        if hashlib.md5(r.content).hexdigest() != SAM_MD5[part]:
            raise RuntimeError(f'{name} does not match its checksum')
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'wb') as f:
            f.write(r.content)
    return path


def _sam_session(part):
    import onnxruntime
    return _hold(part, lambda: onnxruntime.InferenceSession(_download(part), _options(), providers=['CPUExecutionProvider']))


def pick_mask(img, box, on=(), off=()):
    """Segment Anything's mask for the object in `box` (pixels)."""
    W, H = img.size
    # look only at the box and its surroundings, so that a small object is seen in detail
    mx, my = (box[2] - box[0]) * 0.3, (box[3] - box[1]) * 0.3
    x0, y0 = int(max(0, box[0] - mx)), int(max(0, box[1] - my))
    x1, y1 = int(min(W, box[2] + mx)), int(min(H, box[3] + my))
    part = img.crop((x0, y0, x1, y1))
    # this export of the model only places masks correctly on a 1024 x 684 canvas
    scale = min(1024 / part.width, 684 / part.height)
    size = (max(1, round(part.width * scale)), max(1, round(part.height * scale)))
    canvas = Image.new('RGB', (1024, 684))
    canvas.paste(part.resize(size, Image.LANCZOS), (0, 0))

    points = [box[:2], box[2:], *on, *off]
    labels = [2, 3] + [1] * len(on) + [0] * len(off)
    masks = _sam_session('decoder').run(None, {
        'image_embeddings': _cached(canvas, SAM, lambda: _sam_session('encoder').run(
            None, {'input_image': np.asarray(canvas, dtype=np.float32)})[0]),
        'point_coords': (np.array([points], dtype=np.float32) - [x0, y0]).astype(np.float32) * np.float32(scale),
        'point_labels': np.array([labels], dtype=np.float32),
        'mask_input': np.zeros((1, 1, 256, 256), dtype=np.float32),
        'has_mask_input': np.zeros(1, dtype=np.float32),
        'orig_im_size': np.array([684, 1024], dtype=np.float32),
    })[0]
    # the model's raw score, scaled so that its zero line falls on the edge
    score = np.clip(masks[0, 0][:size[1], :size[0]] * 32 + 128, 0, 255).astype(np.uint8)
    out = np.zeros((H, W), dtype=np.uint8)
    out[y0:y1, x0:x1] = np.asarray(Image.fromarray(score).resize(part.size, Image.BILINEAR))
    return out


def _bleed(points):
    """Push points on the painting's edge past it, so that rounding does not eat into the corners."""
    out = lambda v: -0.03 if v <= 0 else 1.03 if v >= 1 else v
    return [(out(x), out(y)) for x, y in points]


def _smooth(points, steps=10):
    """A closed centripetal Catmull-Rom curve, which passes through every point without loops."""
    pts = [np.array(p, dtype=float) for p in points]
    line = []
    for i in range(len(pts)):
        a, b, c, d = (pts[(i + j) % len(pts)] for j in (-1, 0, 1, 2))
        t1 = max(np.hypot(*(b - a)) ** 0.5, 1e-6)
        t2 = t1 + max(np.hypot(*(c - b)) ** 0.5, 1e-6)
        t3 = t2 + max(np.hypot(*(d - c)) ** 0.5, 1e-6)
        for t in np.linspace(t1, t2, steps, endpoint=False):
            u = a * (t1 - t) / t1 + b * t / t1
            v = b * (t2 - t) / (t2 - t1) + c * (t - t1) / (t2 - t1)
            w = c * (t3 - t) / (t3 - t2) + d * (t - t2) / (t3 - t2)
            p = u * (t2 - t) / t2 + v * t / t2
            q = v * (t3 - t) / (t3 - t1) + w * (t - t1) / (t3 - t1)
            line.append(tuple(p * (t2 - t) / (t2 - t1) + q * (t - t1) / (t2 - t1)))
    return line


def _region(img, part):
    mask = _shape(img, part)
    if part.get('grow'):
        from PIL import ImageFilter
        r = max(1, round(part['grow'] * max(img.size)))
        mask = np.asarray(Image.fromarray(mask).filter(ImageFilter.MaxFilter(2 * r + 1)))
    return mask


def _shape(img, part):
    W, H = img.size
    px = lambda p: (p[0] * W, p[1] * H)
    if 'poly' in part or 'curve' in part or 'box' in part:
        # drawn four times too big, then shrunk, so that the edge is smooth
        k = 4
        mask = Image.new('L', (W * k, H * k), 0)
        draw = ImageDraw.Draw(mask)
        if 'poly' in part:
            draw.polygon([(x * k, y * k) for x, y in map(px, part['poly'])], fill=255)
        elif 'curve' in part:
            draw.polygon([(x * k, y * k) for x, y in _smooth([px(p) for p in _bleed(part['curve'])])], fill=255)
        else:
            x0, y0, x1, y1 = part['box']
            draw.rectangle([x0 * W * k, y0 * H * k, x1 * W * k, y1 * H * k], fill=255)
        return np.asarray(mask.resize((W, H), Image.BOX))
    if 'focus' in part:
        x0, y0, x1, y1 = part['focus']
        x0, y0, x1, y1 = int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)
        out = np.zeros((H, W), dtype=np.uint8)
        out[y0:y1, x0:x1] = model_mask(img.crop((x0, y0, x1, y1)))
        return out
    if 'pick' in part:
        x0, y0, x1, y1 = part['pick']
        return pick_mask(img, [x0 * W, y0 * H, x1 * W, y1 * H],
                         [px(p) for p in part.get('on', [])], [px(p) for p in part.get('off', [])])
    raise ValueError(f'unknown recipe part: {part}')


def subject_mask(img, recipe=None):
    """The mask (0-255) of everything the cut-out should show."""
    recipe = recipe or {}
    W, H = img.size
    mask = np.zeros((H, W), dtype=np.uint8) if recipe.get('base') == 'none' else model_mask(img)
    for part in recipe.get('add', []):
        mask = np.maximum(mask, _region(img, part))
    for part in recipe.get('remove', []):
        mask = np.minimum(mask, 255 - _region(img, part))
    return mask
