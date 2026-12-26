"""Work out how near each part of a painting is, for the experimental version (/next/).

Writes public/depth/<id>.webp: a small grey picture, white near and black far, made from
public/paintings/<id>.jpg by Depth Anything V2 Small (Apache-2.0). It is a guess by a model
trained on photographs, used only to move the picture as the reader looks around in it.

Only missing ones are made. ONLY=id,id redoes those.
"""
import json, os

import numpy as np
import onnxruntime as ort
from huggingface_hub import hf_hub_download
from PIL import Image, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public')
OUT = os.path.join(ROOT, 'depth')
LONG = 518  # the size the model was trained at
KEEP = 512  # the size saved
MEAN = np.array([0.485, 0.456, 0.406], np.float32)
STD = np.array([0.229, 0.224, 0.225], np.float32)


def depth_of(session, img):
    w, h = img.size
    k = LONG / max(w, h)
    size = [max(14, round(s * k / 14) * 14) for s in (w, h)]
    x = np.asarray(img.resize(size, Image.LANCZOS), np.float32) / 255
    x = ((x - MEAN) / STD).transpose(2, 0, 1)[None]
    d = session.run(None, {session.get_inputs()[0].name: x})[0].squeeze()
    lo, hi = np.percentile(d, [1, 99])
    d = np.clip((d - lo) / max(hi - lo, 1e-6), 0, 1)
    k = KEEP / max(w, h)
    out = Image.fromarray((d * 255).astype(np.uint8)).resize((round(w * k), round(h * k)), Image.BICUBIC)
    # widen near things a little, so an edge moves with its figure and not with the wall behind it
    return out.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.2))


def main():
    os.makedirs(OUT, exist_ok=True)
    manifest = json.load(open(os.path.join(ROOT, 'cutouts', 'manifest.json')))
    only = {s.strip() for s in os.environ.get('ONLY', '').split(',') if s.strip()}
    todo = [i for i in sorted(manifest) if i in only or not os.path.exists(os.path.join(OUT, f'{i}.webp'))]
    print(len(todo), 'to do')
    if not todo:
        return
    model = hf_hub_download('onnx-community/depth-anything-v2-small', 'onnx/model.onnx')
    session = ort.InferenceSession(model, providers=['CPUExecutionProvider'])
    for n, i in enumerate(todo):
        img = Image.open(os.path.join(ROOT, manifest[i]['painting'])).convert('RGB')
        depth_of(session, img).save(os.path.join(OUT, f'{i}.webp'), quality=82)
        if n % 25 == 0:
            print(n, i, flush=True)


if __name__ == '__main__':
    main()
