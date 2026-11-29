"""Motos Max Parata, version voxel (OBJ MagicaVoxel + palette PNG) -> GLB à couleurs par sommet, sans simplification : les faces nettes se lisent mieux que les versions lissées (marching cubes), essayées puis écartées.
Usage : convert_vox.py out.glb name=file.obj:longueur ..."""
import sys, numpy as np, trimesh
out = sys.argv[1]; scene = trimesh.Scene()
for arg in sys.argv[2:]:
    name, rest = arg.split('=', 1); path, length = rest.rsplit(':', 1)
    m = trimesh.load(path, process=False, force='mesh')
    col = m.visual.to_color().vertex_colors
    v = m.vertices[:, [0, 1, 2]].copy()
    ext = v.max(0) - v.min(0)
    print(name, 'raw ext', np.round(ext, 2), len(m.faces), 'tris')
    up = int(np.argmin(np.abs(ext - ext[np.argsort(ext)[0]]))) if False else None
    # MagicaVoxel OBJ : y vers le haut déjà ; longueur = plus grand axe horizontal
    if ext[2] > ext[0]: v = v[:, [2, 1, 0]] * np.array([-1, 1, 1])
    ext = v.max(0) - v.min(0)
    v = (v - [(v[:, 0].max() + v[:, 0].min()) / 2, v[:, 1].min(), (v[:, 2].max() + v[:, 2].min()) / 2]) * (float(length) / ext[0])
    mesh = trimesh.Trimesh(v, m.faces, vertex_colors=col, process=False)
    scene.add_geometry(mesh, node_name=name, geom_name=name)
    print(name, np.round(v.max(0) - v.min(0), 2))
scene.export(out)
