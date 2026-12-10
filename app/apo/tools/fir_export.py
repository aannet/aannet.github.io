# Sapin Poly Haven (LOD2) -> géométrie mobile : cartes d'aiguilles éclaircies (1 sur 5, agrandies), tronc décimé.
# Sortie : fir.json (positions/normales/uv/index par matériau, base64), Y vers le haut, base du tronc à l'origine, hauteur normalisée à 1.
import bpy, bmesh, random, math, json, base64, sys
import numpy as np
from mathutils import Vector
KEEP, GROW, TRUNK_TRIS = float(sys.argv[1]), float(sys.argv[2]), int(sys.argv[3])
bpy.ops.wm.open_mainfile(filepath='fir_tree_01_1k.blend')
out = {}
for var in ['a', 'b']:
    o = bpy.data.objects[f'fir_tree_01_{var}_LOD2']; me = o.data
    mats = [m.name for m in me.materials]
    groups = {}
    for gname, keys in [('twig', ['twig']), ('trunk', ['trunk_']), ('bark', ['_bark'])]:
        bm = bmesh.new(); bm.from_mesh(me)
        uvl = me.attributes['UVMap']
        idx = [i for i, m in enumerate(mats) if any(k in m for k in keys)]
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index not in idx], context='FACES')
        random.seed(7)
        if gname in ('twig', 'bark'):
            keep, grow = (KEEP, GROW) if gname == 'twig' else (0.25, 1.0)
            # îlots (cartes) : on en garde KEEP, agrandies de GROW autour de leur centre
            seen = set(); kill = []
            bm.faces.ensure_lookup_table()
            for f in bm.faces:
                if f.index in seen: continue
                st = [f]; isl = []; seen.add(f.index)
                while st:
                    g = st.pop(); isl.append(g)
                    for e in g.edges:
                        for h in e.link_faces:
                            if h.index not in seen: seen.add(h.index); st.append(h)
                if random.random() > keep: kill += isl
                else:
                    vs = {v for g in isl for v in g.verts}; c = sum((v.co for v in vs), Vector()) / len(vs)
                    for v in vs: v.co = c + (v.co - c) * grow
            bmesh.ops.delete(bm, geom=kill, context='FACES')
        bmesh.ops.triangulate(bm, faces=bm.faces[:])
        tmp = bpy.data.meshes.new('tmp'); bm.to_mesh(tmp); bm.free()
        ob = bpy.data.objects.new('tmp', tmp); bpy.context.scene.collection.objects.link(ob)
        ntri = len(tmp.polygons)
        if gname != 'twig' and ntri > 0:
            target = TRUNK_TRIS if gname == 'trunk' else TRUNK_TRIS * 2
            if ntri > target:
                md = ob.modifiers.new('d', 'DECIMATE'); md.ratio = target / ntri
                bpy.context.view_layer.objects.active = ob; ob.select_set(True)
                dg = bpy.context.evaluated_depsgraph_get(); ev = ob.evaluated_get(dg)
                tmp = bpy.data.meshes.new_from_object(ev)
                b2 = bmesh.new(); b2.from_mesh(tmp); bmesh.ops.triangulate(b2, faces=b2.faces[:]); b2.to_mesh(tmp); b2.free()
        # extraction par coin, puis soudure (position, uv)
        uva = tmp.attributes.get('UVMap')
        P, N, U = [], [], []
        tmp.calc_loop_triangles() if hasattr(tmp, 'calc_loop_triangles') else None
        for poly in tmp.polygons:
            for li in poly.loop_indices:
                v = tmp.vertices[tmp.loops[li].vertex_index].co
                n = tmp.corner_normals[li].vector if hasattr(tmp, 'corner_normals') else poly.normal
                uv = uva.data[li].vector if uva else (0, 0, 0)
                P.append((v.x, v.z, -v.y)); N.append((n.x, n.z, -n.y)); U.append((uv[0], 1 - uv[1]))
        P = np.array(P, np.float32); N = np.array(N, np.float32); U = np.array(U, np.float32)
        groups[gname] = [P, N, U]
        bpy.data.objects.remove(ob)
    H = max(g[0][:, 1].max() for g in groups.values() if len(g[0]))
    res = {}
    for gname, (P, N, U) in groups.items():
        if not len(P): continue
        P = P / H
        if gname == 'twig': # normales des cartes : vers l'extérieur du houppier et vers le haut (éclairage doux, pas de cartes noires)
            r = P.copy(); r[:, 1] = 0; ln = np.linalg.norm(r, axis=1, keepdims=True) + 1e-4
            N = r / ln * 0.75 + np.array([0, 0.66, 0], np.float32); N /= np.linalg.norm(N, axis=1, keepdims=True)
        key = np.round(np.hstack([P * 4096, U * 4096])).astype(np.int64)
        _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
        b64 = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
        res[gname] = {'pos': b64(P[first]), 'nor': b64(N[first]), 'uv': b64(U[first]), 'idx': b64(inv.astype(np.uint16 if len(first) < 65536 else np.uint32).ravel()), 'n': int(len(first)), 'tris': int(len(P) // 3), 'u32': len(first) >= 65536}
        print(var, gname, 'tris', len(P) // 3, 'verts', len(first))
    res['height'] = float(H); res['radius'] = float(max(np.abs(groups['twig'][0][:, [0, 2]]).max() / H, 0.01))
    out[var] = res
json.dump(out, open('fir.json', 'w'))
