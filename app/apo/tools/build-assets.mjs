// Build mobile-ready assets for APO from the Quaternius packs.
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, weld, simplify, textureCompress, resample, quantize } from '@gltf-transform/functions';
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
await MeshoptSimplifier.ready;
const OUT = '/home/claude/apo/assets/';
const CH = '/home/claude/work/chars/';

// ---------- Characters ----------
for (const [src, out] of [['Superhero_Male_FullBody.gltf', 'male.glb'], ['Superhero_Female_FullBody.gltf', 'female.glb']]) {
  const doc = await io.read(CH + src);
  const root = doc.getRoot();
  // drop normal + roughness maps: flat-ish shading on mobile
  for (const m of root.listMaterials()) {
    m.setNormalTexture(null);
    m.setMetallicRoughnessTexture(null);
    m.setDoubleSided(false);
  }
  // drop eyebrow/hair card mesh (alpha card, costly and invisible from the top camera)
  for (const n of root.listNodes()) {
    const mesh = n.getMesh();
    if (mesh && /Hair|Eyebrow|Face$/.test(n.getName() + mesh.listPrimitives()[0].getMaterial()?.getName())) {
      const mat = mesh.listPrimitives()[0].getMaterial()?.getName() || '';
      if (/Hair/.test(mat)) { n.dispose(); }
    }
  }
  await doc.transform(
    prune(),
    weld(),
    simplify({ simplifier: MeshoptSimplifier, ratio: 0.45, error: 0.002 }),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 80 }),
    prune(), dedup(),
  );
  // bounds report
  for (const mesh of root.listMeshes()) {
    for (const p of mesh.listPrimitives()) {
      const pos = p.getAttribute('POSITION');
      console.log(out, mesh.getName(), 'tris', p.getIndices().getCount() / 3, 'min', pos.getMin([]).map(v => +v.toFixed(2)), 'max', pos.getMax([]).map(v => +v.toFixed(2)));
    }
  }
  await io.write(OUT + out, doc);
}

// ---------- Animations ----------
const KEEP1 = {
  'Rig|Idle_Loop': 'idle', 'Rig|Jog_Fwd_Loop': 'jog', 'Rig|Sprint_Loop': 'sprint', 'Rig|Walk_Loop': 'walk',
  'Rig|Crouch_Idle_Loop': 'crouch', 'Rig|Crouch_Fwd_Loop': 'crouchWalk',
  'Rig|Pistol_Idle_Loop': 'pistolIdle', 'Rig|Pistol_Aim_Neutral': 'aim', 'Rig|Pistol_Shoot': 'shoot', 'Rig|Pistol_Reload': 'reload',
  'Rig|Hit_Chest': 'hit', 'Rig|Death01': 'death', 'Rig|Roll': 'roll',
  'Rig|Sword_Attack': 'swing2', 'Rig|Punch_Cross': 'bash', // lot 2 : frappe à deux mains, coup de crosse
};
const KEEP2 = { 'Zombie_Idle_Loop': 'zIdle', 'Zombie_Walk_Fwd_Loop': 'zWalk', 'Zombie_Scratch': 'zAttack', 'Hit_Knockback': 'knockback',
  'Sword_Regular_A': 'swing', 'OverhandThrow': 'throw' }; // lot 2 : frappe à une main, lancer


const SRC2 = '/home/claude/assets_raw/71e71b4e-universal_animation_library_2standard/Universal Animation Library 2 [Standard]/Unreal-Godot/UAL2_Standard.glb';
const ual2 = await io.read(SRC2);
const ual1 = await io.read('/home/claude/conv/UAL1_UE.glb');
const doc = new Document();
const buffer = doc.createBuffer();
const scene = doc.createScene('Scene');
// rebuild the skeleton (names + rest TRS) from UAL2
const nodeByName = new Map();
function copyNode(src, parent) {
  const n = doc.createNode(src.getName()).setTranslation(src.getTranslation()).setRotation(src.getRotation()).setScale(src.getScale());
  nodeByName.set(src.getName(), n);
  parent ? parent.addChild(n) : scene.addChild(n);
  for (const c of src.listChildren()) if (!c.getMesh()) copyNode(c, n);
}
for (const n of ual2.getRoot().listScenes()[0].listChildren()) copyNode(n, null);

function importAnim(a, name, transScale) {
  const na = doc.createAnimation(name);
  for (const ch of a.listChannels()) {
    const tname = ch.getTargetNode()?.getName();
    const path = ch.getTargetPath();
    if (!(path === 'rotation' || (path === 'translation' && tname === 'pelvis'))) continue;
    if (tname === 'root' || /leaf/.test(tname)) continue;
    const target = nodeByName.get(tname); if (!target) continue;
    const s = ch.getSampler();
    const inArr = s.getInput().getArray().slice();
    const outArr = s.getOutput().getArray().slice();
    if (path === 'translation') for (let i = 0; i < outArr.length; i++) outArr[i] *= transScale;
    const inp = doc.createAccessor().setArray(inArr).setType('SCALAR').setBuffer(buffer);
    const outp = doc.createAccessor().setArray(outArr).setType(s.getOutput().getType()).setBuffer(buffer);
    const ns = doc.createAnimationSampler().setInput(inp).setOutput(outp).setInterpolation(s.getInterpolation());
    na.addSampler(ns).addChannel(doc.createAnimationChannel().setTargetNode(target).setTargetPath(path).setSampler(ns));
  }
}
for (const a of ual2.getRoot().listAnimations()) if (KEEP2[a.getName()]) importAnim(a, KEEP2[a.getName()], 1);
for (const a of ual1.getRoot().listAnimations()) if (KEEP1[a.getName()]) importAnim(a, KEEP1[a.getName()], 100);
await doc.transform(resample({ tolerance: 0.0005 }), prune({ keepLeaves: true }), dedup());
console.log('anims', doc.getRoot().listAnimations().map(a => a.getName() + ':' + a.listChannels().length).join(' '));
await io.write(OUT + 'anims.glb', doc);
