#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Génère un paquet Deep Zoom (.dzi + dossier *_files) à partir d’une image haute
définition (PNG ou JPG).  Dépendance unique : Pillow.
Usage :
    python make_dzi.py source.png sortie/nom_base  [--tile 256]
"""
import os, math, argparse
from pathlib import Path
from PIL import Image
Image.MAX_IMAGE_PIXELS = None

def deepzoom(src_path, out_base, tile=256, overlap=1, fmt="png", quality=90):
    img  = Image.open(src_path)
    w, h = img.size
    max_dim = max(w, h)
    levels  = int(math.ceil(math.log(max_dim, 2))) + 1  # niveaux pyramidaux

    dzi_xml = f"""<Image TileSize="{tile}" Overlap="{overlap}" Format="{fmt}" ServerFormat="Default" xmlns="http://schemas.microsoft.com/deepzoom/2008">
  <Size Width="{w}" Height="{h}"/>
</Image>"""
    dzidir = Path(f"{out_base}_files")
    dzidir.mkdir(parents=True, exist_ok=True)

    # pour chaque niveau (0 = zoom mini)
    for level in range(levels):
        scale = 2 ** (levels - level - 1)
        lvl_w, lvl_h = int(math.ceil(w / scale)), int(math.ceil(h / scale))
        level_img = img.resize((lvl_w, lvl_h), Image.Resampling.LANCZOS)

        cols = int(math.ceil(lvl_w / tile))
        rows = int(math.ceil(lvl_h / tile))
        level_dir = dzidir / str(level)
        level_dir.mkdir(parents=True, exist_ok=True)

        for y in range(rows):
            for x in range(cols):
                left   = x * tile
                upper  = y * tile
                right  = min(left + tile, lvl_w)
                lower  = min(upper + tile, lvl_h)
                tile_img = level_img.crop((left, upper, right, lower))
                tile_path = level_dir / f"{x}_{y}.{fmt}"
                tile_img.save(tile_path, quality=quality)

    with open(f"{out_base}.dzi", "w", encoding="utf-8") as f:
        f.write(dzi_xml)
    print(f"✔ Deep Zoom prêt ➜  {out_base}.dzi  (+ dossier *_files)")

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("src",  help="image source haute définition (PNG/JPG)")
    ap.add_argument("out",  help="base de sortie (ex : public/maquette)")
    ap.add_argument("--tile", type=int, default=256, help="taille de tuile")
    args = ap.parse_args()
    deepzoom(args.src, args.out, tile=args.tile)
