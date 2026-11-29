"""Planche audio des effets : échantillons CC0 de Kenney (Impact Sounds, RPG Audio), mono, débuts de silence
coupés, crête normalisée, mis bout à bout avec 80 ms de blanc. Sortie : assets/sfx/sfx.mp3 + js/sfxmap.js.
Usage : python3 tools/sfx/build_sprite.py <dossier impact> <dossier rpg>"""
import subprocess, sys, glob, os, json
import numpy as np

IMPACT, RPG = sys.argv[1], sys.argv[2]
SR = 44100
def f(root, name): return glob.glob(os.path.join(root, '**', name + '.ogg'), recursive=True)[0]
I = lambda n: f(IMPACT, n)
P = lambda n: f(RPG, n)
# nom logique -> variantes (le jeu en tire une au hasard)
SET = {
    'punchL': [I(f'impact_punch_medium_00{i}') for i in range(5)],
    'punchH': [I(f'impact_punch_heavy_00{i}') for i in range(5)],
    'body':   [I(f'impact_soft_heavy_00{i}') for i in range(4)],
    'soft':   [I(f'impact_soft_medium_00{i}') for i in range(3)],
    'wood':   [I(f'impact_wood_heavy_00{i}') for i in range(3)] + [I(f'impact_plank_medium_00{i}') for i in range(2)],
    'woodL':  [I(f'impact_wood_medium_00{i}') for i in range(3)],
    'glass':  [I(f'impact_glass_heavy_00{i}') for i in range(3)],
    'glassM': [I(f'impact_glass_medium_00{i}') for i in range(2)],
    'metal':  [I(f'impact_metal_heavy_00{i}') for i in range(2)] + [I(f'impact_metal_medium_00{i}') for i in range(2)],
    'plate':  [I(f'impact_plate_heavy_00{i}') for i in range(3)],
    'tin':    [I(f'impact_tin_medium_00{i}') for i in range(3)],
    'cloth':  [P(f'cloth_{i}') for i in range(1, 5)],
    'slice':  [P('knife_slice'), P('knife_slice_2')],
    'draw':   [P('draw_knife_1'), P('draw_knife_2')],
    'click':  [P('metal_click')],
}

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, dtype=np.float32).copy()
    i = np.argmax(np.abs(a) > 0.01)                       # silence de tête
    a = a[max(0, i - 40):]
    e = np.nonzero(np.abs(a) > 0.004)[0]                  # silence de queue
    a = a[: (e[-1] + 200) if len(e) else len(a)]
    a *= 0.89 / max(1e-6, np.abs(a).max())                # crête à -1 dB
    n = min(len(a), 300); a[-n:] *= np.linspace(1, 0, n)  # pas de clic en fin
    return a

gap = np.zeros(int(SR * 0.08), dtype=np.float32)
parts, MAP, t = [gap], {}, len(gap) / SR
for name, files in SET.items():
    MAP[name] = []
    for p in files:
        a = load(p)
        MAP[name].append([round(t, 4), round(len(a) / SR, 4)])
        parts += [a, gap]
        t += (len(a) + len(gap)) / SR
pcm = np.concatenate(parts)
root = os.path.join(os.path.dirname(__file__), '..', '..')
os.makedirs(os.path.join(root, 'assets', 'sfx'), exist_ok=True)
out = os.path.join(root, 'assets', 'sfx', 'sfx.mp3')
subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '80k', out], input=pcm.tobytes(), check=True)
with open(os.path.join(root, 'js', 'sfxmap.js'), 'w') as fh:
    fh.write('// Généré par tools/sfx/build_sprite.py : nom -> variantes [début, durée] en secondes dans assets/sfx/sfx.mp3\n')
    fh.write('export const SFX_MAP = ' + json.dumps(MAP, separators=(',', ':')) + ';\n')
print(f'{t:.1f}s, {os.path.getsize(out)//1024} Ko, {sum(len(v) for v in MAP.values())} échantillons')
