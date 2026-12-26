"""Draw the two pictures the globe in /next/ is made from. Run once; the results are committed.

  public/next/coast.webp   how far each point is from the coast (mid-grey), sea dark, land light
  public/next/relief.webp  the shape of the land, lit from the north-west

  python scripts/next/make_map.py land-10m.json earth-topology.png
The coast is Natural Earth's (public domain), from the npm package world-atlas. The heights are
NASA's (public domain), from the npm package three-globe. Both are today's: seas have moved since.
"""
import json, os, sys

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'next')
W, H = 4096, 2048
REACH = 32  # how far from the coast the distances run, in pixels of the finished map


def rings(topo):
    sx, sy = topo['transform']['scale']
    tx, ty = topo['transform']['translate']
    arcs = []
    for arc in topo['arcs']:
        pts = np.cumsum(np.array(arc, np.int64), axis=0)
        arcs.append(pts * [sx, sy] + [tx, ty])
    line = lambda i: arcs[i] if i >= 0 else arcs[~i][::-1]
    for g in topo['objects']['land']['geometries']:
        for poly in (g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]):
            yield [np.concatenate([line(i) for i in ring]) for ring in poly]


def main(land, heights):
    os.makedirs(OUT, exist_ok=True)
    big = Image.new('L', (W * 2, H * 2), 0)
    d = ImageDraw.Draw(big)
    for poly in rings(json.load(open(land))):
        for i, ring in enumerate(poly):
            d.polygon([((x + 180) / 360 * W * 2, (90 - y) / 180 * H * 2) for x, y in ring], fill=0 if i else 255)
    m = np.asarray(big) > 127
    pad = REACH * 2
    m = np.pad(m, ((0, 0), (pad, pad)), mode='wrap')
    dist = (ndimage.distance_transform_edt(m).astype(np.float32) - ndimage.distance_transform_edt(~m).astype(np.float32))[:, pad:-pad] / 2
    sdf = np.clip(0.5 + dist / (2 * REACH), 0, 1)
    Image.fromarray((sdf * 255).astype(np.uint8)).resize((W, H), Image.BOX).save(os.path.join(OUT, 'coast.webp'), quality=92, method=6)

    z = np.asarray(Image.open(heights).convert('F'))
    z = ndimage.gaussian_filter(z, 0.7)
    lat = np.linspace(np.pi / 2, -np.pi / 2, z.shape[0])[:, None]
    gy, gx = np.gradient(z)
    gx = gx / np.maximum(np.cos(lat), 0.2)
    lit = 0.5 + (gx + gy) * 0.028
    low = ndimage.gaussian_filter(z, 1.5) / 255
    Image.fromarray((np.clip(lit + low * 0.18, 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, 'relief.webp'), quality=80, method=6)


main(*sys.argv[1:3])
