# Asset Poly Haven -> GLB mobile : python3 tools/ph_prop.py <id> <triangles par variante> [taille texture] [garder cartes 0-1] [agrandir]
# Télécharge le glTF 1k (couleur et alpha seulement), choisit le LOD le plus proche de la cible, allège (décimation pour l'opaque,
# éclaircie des cartes pour le feuillage alpha), ne garde que la couleur de base (et l'alpha), textures réduites, export GLB WebP.
# Chaque variante devient un nœud « <id>__<n> », origine au pied (centre de la base), sans transformation.
import sys, os, json, subprocess, re, random, argparse
ap = argparse.ArgumentParser()
ap.add_argument('id'); ap.add_argument('target', type=int)
ap.add_argument('--tex', type=int, default=512); ap.add_argument('--keep', type=float, default=0.35); ap.add_argument('--grow', type=float, default=1.5)
ap.add_argument('--only', default=None, help='regex : objets gardés'); ap.add_argument('--split', action='store_true', help='chaque objet est une variante')
ap.add_argument('--join', action='store_true', help='tout fusionner en une variante')
A = ap.parse_args(); ID, TARGET, TEX, KEEP, GROW = A.id, A.target, A.tex, A.keep, A.grow
W = '/home/claude/work/ph'
OUT = '/home/claude/apo/assets/props'
meta = json.load(open(f'{W}/meta.json'))[ID]
g = meta['files']['gltf']['1k']['gltf']
d = f'{W}/models/{ID}'; os.makedirs(d + '/textures', exist_ok=True)
def get(url, path):
    if not os.path.exists(path): subprocess.run(['curl', '-sS', '-m', '120', '-o', path, url], check=True)
get(g['url'], f'{d}/{ID}.gltf')
for name, f in g['include'].items():
    if re.search(r'_(nor_gl|nor_dx|arm|rough|disp|ao|metal|spec|bump)_', name, re.I): continue
    get(f['url'], f'{d}/{name}')

import bpy, bmesh
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=f'{d}/{ID}.gltf')
meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
for o in meshes:
    if A.only and not re.search(A.only, o.name): bpy.data.objects.remove(o)
meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
tris = lambda o: sum(len(p.vertices) - 2 for p in o.data.polygons)
# variantes : suffixe d'une lettre (shrub_02_a) ou --split ; sinon les pièces (roues, couvercle) sont fusionnées
strip = lambda n: re.sub(r'[_.]?LOD\d+$', '', n, flags=re.I)
variants = A.split or (not A.join and any(re.search(r'_[a-z]$', strip(o.name)) for o in meshes))
groups = {}
for o in meshes:
    base = strip(o.name) if variants else 'all'
    m = re.search(r'LOD(\d+)', o.name, re.I)
    groups.setdefault(base, []).append((int(m.group(1)) if m else 0, o))
def is_alpha(mat):
    if not mat or not mat.use_nodes: return False
    for n in mat.node_tree.nodes:
        if n.type == 'BSDF_PRINCIPLED' and n.inputs['Alpha'].links: return True
    return False
if not variants: # un seul groupe : on garde par objet le LOD choisi puis on fusionne
    by = {}
    for o in meshes: by.setdefault(strip(o.name), []).append(o)
    for base, os_ in by.items():
        os_.sort(key=lambda o: tris(o)); pick = None
        for o in os_[::-1]:
            pass
    parts = []
    for base, os_ in by.items():
        lods = sorted(os_, key=lambda o: -tris(o)); pick = lods[0]
        for o in lods:
            if tris(o) >= TARGET * 0.6 / max(1, len(by)): pick = o
        for o in lods:
            if o is not pick: bpy.data.objects.remove(o)
        parts.append(pick)
    for o in parts: o.parent = None; o.data = o.data.copy() # maillages partagés entre objets : copie avant d'appliquer
    bpy.context.view_layer.objects.active = parts[0]
    for ob in bpy.context.scene.objects: ob.select_set(ob in parts)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if len(parts) > 1: bpy.ops.object.join()
    groups = {'all': [(0, bpy.context.view_layer.objects.active)]}
keep = []
for base, lods in sorted(groups.items()):
    lods.sort(key=lambda t: t[0])
    pick = None
    for lod, o in lods: # LOD le plus léger encore au-dessus de 60 % de la cible, sinon le plus détaillé
        if tris(o) >= TARGET * 0.6: pick = o
    pick = pick or lods[0][1]
    for lod, o in lods:
        if o is not pick: bpy.data.objects.remove(o)
    keep.append(pick)
random.seed(3)
out = []
for k, o in enumerate(keep):
    bpy.context.view_layer.objects.active = o
    for ob in bpy.context.scene.objects: ob.select_set(ob is o)
    o.parent = None; o.data = o.data.copy()
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    me = o.data
    alpha_idx = {i for i, m in enumerate(me.materials) if is_alpha(m)}
    bm = bmesh.new(); bm.from_mesh(me)
    n_alpha = sum(len(p.vertices) - 2 for p in me.polygons if p.material_index in alpha_idx)
    keep_eff, grow_eff = KEEP, GROW
    if n_alpha and tris(o) > TARGET: # éclaircie calibrée sur la cible, cartes agrandies pour garder la couverture (pas de décimation des cartes)
        keep_eff = max(0.04, min(1.0, (TARGET - (tris(o) - n_alpha)) / n_alpha)); grow_eff = min(2.4, max(1.0, keep_eff ** -0.5 * 0.85))
    if alpha_idx and tris(o) > TARGET:
        seen, kill = set(), []
        bm.faces.ensure_lookup_table()
        for f in bm.faces:
            if f.index in seen or f.material_index not in alpha_idx: continue
            st, isl = [f], []; seen.add(f.index)
            while st:
                q = st.pop(); isl.append(q)
                for e in q.edges:
                    for h in e.link_faces:
                        if h.index not in seen and h.material_index in alpha_idx: seen.add(h.index); st.append(h)
            if random.random() > keep_eff: kill += isl
            else:
                vs = {v for q in isl for v in q.verts}; c = sum((v.co for v in vs), Vector()) / len(vs)
                for v in vs: v.co = c + (v.co - c) * grow_eff
        bmesh.ops.delete(bm, geom=kill, context='FACES')
    bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(me); bm.free()
    n = tris(o)
    if n > TARGET * 1.15 and n_alpha < 0.5 * n: # cartes de feuillage déjà éclaircies ; le reste (verre, détails) se décime
        md = o.modifiers.new('d', 'DECIMATE'); md.ratio = TARGET / n; md.use_collapse_triangulate = True
        bpy.ops.object.modifier_apply(modifier='d')
    # origine au pied
    vs = [o.matrix_world @ v.co for v in me.vertices]
    mn = Vector((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs))); mx = Vector((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs)))
    base = Vector(((mn.x + mx.x) / 2, (mn.y + mx.y) / 2, mn.z))
    for v in me.vertices: v.co = o.matrix_world.inverted() @ ((o.matrix_world @ v.co) - base)
    o.location = (0, 0, 0)
    o.name = f'{ID}__{k}'
    out.append((o.name, tris(o), [round(x, 2) for x in (mx - mn)]))
# matériaux : couleur de base (+ alpha) seulement, textures réduites
for mat in bpy.data.materials:
    if not mat.use_nodes: continue
    nt = mat.node_tree
    for n in nt.nodes:
        if n.type == 'BSDF_PRINCIPLED':
            for inp in n.inputs:
                if inp.name not in ('Base Color', 'Alpha'):
                    for l in list(inp.links): nt.links.remove(l)
for img in bpy.data.images:
    if img.size[0] > TEX: img.scale(TEX, TEX)
for o in list(bpy.context.scene.objects):
    if o.type != 'MESH': bpy.data.objects.remove(o)
bpy.ops.export_scene.gltf(filepath=f'{OUT}/{ID}.glb', export_format='GLB', export_image_format='WEBP', export_normals=True, export_texcoords=True, export_materials='EXPORT', export_apply=True)
print('RESULT', ID, json.dumps(out), os.path.getsize(f'{OUT}/{ID}.glb') // 1024, 'Ko')
