"""Clean up a cut-out: drop stray fragments, fill pin-holes, smooth the edge.

Used by make_cutouts.py after segmentation, and runnable on its own:
    python scripts/cutouts/touchup.py public/cutouts/hadrian.png [...]
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage


def touchup(rgba, keep_ratio=0.18, edge_blur=0.8):
    a = np.asarray(rgba.getchannel('A'), dtype=np.uint8)
    solid = a > 110
    if not solid.any():
        return rgba
    labels, n = ndimage.label(solid)
    if n > 1:
        sizes = ndimage.sum(solid, labels, range(1, n + 1))
        keep_ids = [i + 1 for i, s in enumerate(sizes) if s >= sizes.max() * keep_ratio]
        solid = np.isin(labels, keep_ids)
    # fill small holes (specks inside the figure), leave real gaps between limbs
    filled = ndimage.binary_fill_holes(solid)
    holes, hn = ndimage.label(filled & ~solid)
    if hn:
        hs = ndimage.sum(np.ones_like(solid), holes, range(1, hn + 1))
        small = [i + 1 for i, s in enumerate(hs) if s < solid.sum() * 0.004]
        solid = solid | np.isin(holes, small)
    # keep the model's soft edge only around what we kept
    near = ndimage.binary_dilation(solid, iterations=3)
    alpha = np.where(solid, 255, np.where(near, a, 0)).astype(np.uint8)
    alpha_img = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(edge_blur))
    out = rgba.copy()
    out.putalpha(alpha_img)
    bbox = alpha_img.point(lambda v: 255 if v > 24 else 0).getbbox()
    return out.crop(bbox) if bbox else out


if __name__ == '__main__':
    for p in sys.argv[1:]:
        touchup(Image.open(p).convert('RGBA')).save(p)
        print('touched up', p)
