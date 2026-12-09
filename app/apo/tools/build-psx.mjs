// Fusionne les pièces PSX retenues (CC0) dans un seul GLB, une racine nommée par pièce.
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mergeDocuments, prune, dedup, textureCompress, weld, unpartition } from '@gltf-transform/functions';
import sharp from 'sharp';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const F = '/home/claude/psx/fences/Fences/', C = '/home/claude/psx/glb_hd/';
const pieces = {
  brick_wall: F + 'brick_fence/brick_wall.glb', brick_wall_small: F + 'brick_fence/brick_wall_small.glb', brick_pole: F + 'brick_fence/brick_wall_pole.glb',
  brick_corner: F + 'brick_fence/brick_Wall_corner.glb', brick_overhang: F + 'brick_fence/brick_wall_one_overhang.glb',
  metal_fence: F + 'metal_fence/metalfence_both_sides_topbar.glb', metal_fence_1: F + 'metal_fence/metalfence_one_side_topbar.glb', metal_gate: F + 'metal_fence/metal_fence_gate_with_gate.glb',
  plaster_wall: F + 'plaster_wall/plaster_wall.glb', plaster_fenced: F + 'plaster_wall/plaster_wall_fenced.glb', plaster_column: F + 'plaster_wall/plaster_wall_column.glb',
  plk_closed: F + 'plackard_wall/plackard_closed.glb', plk_full: F + 'plackard_wall/plackard_closed_full.glb', plk_broken: F + 'plackard_wall/plackard_broken.glb',
  plk_slanted: F + 'plackard_wall/plackard_broken_slanted.glb', plk_patched: F + 'plackard_wall/plackard_open_patched.glb', plk_slab: F + 'plackard_wall/plackard_slab_boken.glb', plk_post: F + 'plackard_wall/plackard_corner_closed.glb',
  dry_wall: F + 'drystone_wall/drystone_wall_capped.glb', dry_half: F + 'drystone_wall/drystone_wall_half_capped.glb', dry_column: F + 'drystone_wall/drystone_column_capped.glb',
  wood_fence: F + 'low_wooden_fence/wooden_fence_closed.glb', wood_broken: F + 'low_wooden_fence/wooden_fence_broken.glb', wood_broken2: F + 'low_wooden_fence/wooden_fence_broken_alt2.glb',
  wood_pole: F + 'low_wooden_fence/wooden_fence_pole.glb', wood_pile: F + 'low_wooden_fence/wooden_fence_pile.glb',
  picket: F + 'white_picket_fence/white_picket_fence_closed_left.glb', picket_pole: F + 'white_picket_fence/white_picket_fence_pole.glb', picket_open: F + 'white_picket_fence/white_picket_fence_open_left.glb',
  car1: C + 'car1.glb', car2: C + 'car2.glb', car3: C + 'car3.glb', car4: C + 'car4.glb', car5: C + 'car5.glb', car6: C + 'car6.glb', car7: C + 'car7.glb', car8: C + 'car8.glb', police: C + 'police.glb', taxi: C + 'taxi.glb',
};
const target = new Document(); target.createBuffer();
const scene = target.createScene('psx');
for (const [name, path] of Object.entries(pieces)) {
  const src = await io.read(path);
  const map = mergeDocuments(target, src);
  const holder = target.createNode(name);
  for (const s of src.getRoot().listScenes()) {
    const ts = map.get(s);
    for (const n of ts.listChildren()) holder.addChild(n);
    ts.dispose();
  }
  scene.addChild(holder);
}
target.getRoot().setDefaultScene(scene);
await target.transform(unpartition(), dedup(), weld(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 82 }), prune());
for (const m of target.getRoot().listMaterials()) console.log('mat', m.getName(), m.getAlphaMode(), m.getDoubleSided());
await io.write('/home/claude/apo/assets/psx.glb', target);
