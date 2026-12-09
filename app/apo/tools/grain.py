# grain + salissure basse fréquence, discret
import numpy as np, sys
from PIL import Image, ImageFilter
rng = np.random.default_rng(7)
for src in sys.argv[1:]:
    im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
    h, w, _ = im.shape
    grain = rng.normal(0, 3.2, (h, w, 1))
    low = Image.fromarray((rng.random((h // 16, w // 16)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(6))
    dirt = 0.93 + 0.07 * (np.asarray(low).astype(np.float32)[..., None] / 255)
    out = np.clip(im * dirt + grain, 0, 255).astype(np.uint8)
    Image.fromarray(out).save(src); print('grain', src)
