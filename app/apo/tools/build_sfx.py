# Découpe et encodage des sons de sfx/ depuis le pack « Horror SFX Free » (v0.37.0). Pack décompressé dans /tmp/sfxpack/x.
import numpy as np, subprocess, json, os
SRC="/tmp/sfxpack/x/Horror SFX Free/"; OUT="/home/claude/apo/sfx/"; SR=44100
def load(p, ch=1):
    raw=subprocess.run(['ffmpeg','-v','error','-i',SRC+p,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(raw,np.float32).copy(); return x.reshape(-1,ch) if ch>1 else x
def fade(x, fi=0.005, fo=0.03):
    n=len(x); a=int(fi*SR); b=int(fo*SR)
    if a: x[:a]*=np.linspace(0,1,a)[:,None] if x.ndim>1 else np.linspace(0,1,a)
    if b: x[-b:]*=np.linspace(1,0,b)[:,None] if x.ndim>1 else np.linspace(1,0,b)
    return x
def norm(x, peak=0.7): m=np.abs(x).max(); return x*(peak/m) if m>0 else x
def save(name, x, br='96k'):
    tmp=f'/tmp/sfxwork/{name}.f32'; x.astype(np.float32).tofile(tmp); ch=x.shape[1] if x.ndim>1 else 1
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac',str(ch),'-i',tmp,'-c:a','libmp3lame','-b:a',br,OUT+name+'.mp3'],check=True)
    return name
def cut(p, a, b, fo=0.03, peak=0.7):
    x=load(p); return norm(fade(x[int(a*SR):int(b*SR)].copy(), 0.004, fo), peak)
made={}
def add(key, name, x, br='96k'): made.setdefault(key,[]).append(save(name,x,br))
for i,t in enumerate([0.58,1.11,1.65,2.18]): add('step_walk', f'step_walk_{i+1}', cut('Character/Footsteps_walking.wav', t-0.02, t+0.26))
for i,t in enumerate([0.34,0.69,1.34,1.67]): add('step_run', f'step_run_{i+1}', cut('Character/Footsteps_ running.wav', t-0.02, t+0.24))
add('reload', 'reload', cut('Ambient/Metal_random tapping.wav', 0.40, 0.98, 0.05))
add('injured', 'injured', cut('Monsters & Ghosts/Injured.wav', 0, 0.5))
add('twang', 'twang', cut('Stingers and Spooky Triggers/Metal_twang.wav', 0.03, 1.25, 0.5))
add('zombie', 'zombie_1', cut('Monsters & Ghosts/Zombie.wav', 0, 0.78, 0.08))
add('zombie', 'zombie_2', cut('Monsters & Ghosts/Zombie_6.wav', 0, 0.55, 0.08))
add('zombie', 'zombie_3', cut('Monsters & Ghosts/Zombie_8.wav', 0, 0.98, 0.1))
add('growl', 'growl_1', cut('Monsters & Ghosts/Monster_growl_1.wav', 0, 1.65, 0.15))
add('growl', 'growl_2', cut('Monsters & Ghosts/Monster_growl_5.wav', 0, 1.45, 0.15))
add('groan_robotic', 'groan_robotic', cut('Monsters & Ghosts/robotic_groan_3.wav', 0, 3.7, 0.4))
add('roar', 'roar', cut('Monsters & Ghosts/Monster_Roar_4.wav', 0, 4.2, 0.5))
add('stinger', 'stinger', cut('Stingers and Spooky Triggers/Stinger.wav', 0, 2.26, 0.3))
add('gate_moan', 'gate_moan', cut('Ambient/Mechanical Moan and Creaking.wav', 0, 7.95, 0.8))
# ambiance : 92 s à partir de 65 s, boucle sans couture (fin fondue dans le début), niveau relevé
x=load('Ambient/Suburban Neighborhood_morning.wav', 2); a=int(65*SR); seg=x[a:a+int(92*SR)].copy()
X=int(2*SR); y=seg[X:].copy(); t=np.linspace(0,np.pi/2,X)[:,None]; y[-X:]=y[-X:]*np.cos(t)+seg[:X]*np.sin(t)
y=norm(y, 0.6); add('amb_street', 'amb_street', y, '112k')
json.dump(made, open('/tmp/sfxwork/made.json','w'), indent=1); print(json.dumps(made))
