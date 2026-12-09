# Real-ESRGAN x4plus (RRDBNet) en numpy pur, poids lus depuis le .pth sans torch
import zipfile, pickle, numpy as np, sys
from PIL import Image
from numpy.lib.stride_tricks import sliding_window_view as swv

def load_pth(path):
    z = zipfile.ZipFile(path); names = z.namelist(); root = names[0].split('/')[0]
    class Storage:
        def __init__(self, key, dtype): self.key, self.dtype = key, dtype
    def rebuild(storage, offset, size, stride, *a):
        raw = np.frombuffer(z.read(f'{root}/data/{storage.key}'), dtype=storage.dtype)
        return np.lib.stride_tricks.as_strided(raw[offset:], shape=size, strides=[s*raw.itemsize for s in stride]).copy() if size else raw[offset:offset+1].copy()
    class U(pickle.Unpickler):
        def find_class(self, mod, name):
            if name == '_rebuild_tensor_v2': return rebuild
            if name == 'OrderedDict': import collections; return collections.OrderedDict
            if name.endswith('Storage'): return {'FloatStorage': np.float32, 'HalfStorage': np.float16}.get(name, np.float32)
            return super().find_class(mod, name)
        def persistent_load(self, pid):
            _, dtype, key, loc, n = pid
            return Storage(key, dtype)
    return U(z.open(f'{root}/data.pkl')).load()

W = load_pth(sys.argv[1]); W = W.get('params_ema', W)
def conv(x, name):
    w, b = W[name + '.weight'], W[name + '.bias']  # (o,i,3,3)
    xp = np.pad(x, ((1, 1), (1, 1), (0, 0)), mode='edge')
    win = swv(xp, (3, 3), axis=(0, 1))  # H,W,C,3,3
    H, Wd, C = x.shape
    out = np.tensordot(win, w.transpose(1, 2, 3, 0), axes=([2, 3, 4], [0, 1, 2]))
    return (out + b).astype(np.float32)
lrelu = lambda x: np.where(x > 0, x, 0.2 * x)
def rdb(x, p):
    x1 = lrelu(conv(x, p + 'conv1')); x2 = lrelu(conv(np.concatenate([x, x1], 2), p + 'conv2'))
    x3 = lrelu(conv(np.concatenate([x, x1, x2], 2), p + 'conv3')); x4 = lrelu(conv(np.concatenate([x, x1, x2, x3], 2), p + 'conv4'))
    x5 = conv(np.concatenate([x, x1, x2, x3, x4], 2), p + 'conv5'); return x5 * 0.2 + x
def up(x): return x.repeat(2, 0).repeat(2, 1)
def run(img):
    f = conv(img, 'conv_first'); b = f
    for i in range(23):
        r = b
        for k in (1, 2, 3): r = rdb(r, f'body.{i}.rdb{k}.')
        b = r * 0.2 + b
    f = f + conv(b, 'conv_body')
    f = lrelu(conv(up(f), 'conv_up1')); f = lrelu(conv(up(f), 'conv_up2'))
    return np.clip(conv(lrelu(conv(f, 'conv_hr')), 'conv_last'), 0, 1)
for src in sys.argv[2:]:
    im = Image.open(src).convert('RGBA'); a = np.asarray(im).astype(np.float32) / 255
    out = run(a[..., :3])
    res = Image.fromarray((out * 255 + 0.5).astype(np.uint8))
    dst = src.replace('.png', '_hd.png'); res.save(dst); print(dst, res.size, flush=True)
