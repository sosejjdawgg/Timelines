"""Clean up a cut-out: drop stray fragments, fill pin-holes, smooth the edge.

Used by make_cutouts.py and recut.py on the mask of what to keep.
"""
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage


def touchup(img, mask, keep=0.04, holes=0.0005, edge_blur=0.8):
    """Cut `mask` out of `img`, trimmed to what is left.

    keep: separate pieces smaller than this share of the largest are dropped. Keep it low: a rider,
          a shield or a head on a dark ground is often a separate piece.
    holes: gaps smaller than this share of the subject are filled with the painting. Larger ones
           are real gaps, between legs or under an arm.
    """
    a = np.asarray(mask, dtype=np.uint8)
    solid = a > 110
    out = img.convert('RGBA')
    if not solid.any():
        out.putalpha(Image.fromarray(a))
        return out
    labels, n = ndimage.label(solid)
    if n > 1:
        sizes = ndimage.sum(solid, labels, range(1, n + 1))
        keep_ids = [i + 1 for i, s in enumerate(sizes) if s >= sizes.max() * keep]
        solid = np.isin(labels, keep_ids)
    gaps, gn = ndimage.label(ndimage.binary_fill_holes(solid) & ~solid)
    if gn:
        sizes = ndimage.sum(np.ones_like(solid), gaps, range(1, gn + 1))
        small = [i + 1 for i, s in enumerate(sizes) if s < solid.sum() * holes]
        solid = solid | np.isin(gaps, small)
    # keep the model's soft edge only around what we kept
    near = ndimage.binary_dilation(solid, iterations=3)
    alpha = np.where(solid, 255, np.where(near, a, 0)).astype(np.uint8)
    # the colour comes from the painting itself: the model blanks what it removes, so a filled gap
    # would otherwise be black
    out.putalpha(Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(edge_blur)))
    bbox = out.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
    return out.crop(bbox) if bbox else out
