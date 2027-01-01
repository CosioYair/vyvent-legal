"""The art of the three packages: one sky and one body each, for the app and the web.

    python scripts/make-package-art.py <out dir>

Each sky holds exactly as many stars as guests fit in the package (30, 150,
500). Everything is computed here, so there is no licence to keep track of.
Needs numpy and Pillow. Deterministic: same script, same pixels.
"""
import sys, os
import numpy as np
from PIL import Image

OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
hexa = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255.0
mix = lambda a, b, t: a + (b - a) * t
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))


def noise(h, w, cells, rng, octaves=5):
    out = np.zeros((h, w)); amp = 1.0; total = 0
    for o in range(octaves):
        cy, cx = max(2, int(cells * 2 ** o * h / w)) + 2, int(cells * 2 ** o) + 2
        g = Image.fromarray((rng.random((cy, cx)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC)
        out += amp * np.asarray(g) / 255.0; total += amp; amp *= 0.5
    return out / total


def save(name, rgb, alpha=None, q=86):
    a = np.clip(rgb, 0, 1)
    if alpha is not None: a = np.dstack([a, np.clip(alpha, 0, 1)])
    im = Image.fromarray((a * 255 + 0.5).astype('uint8'))
    im.save(f'{OUT}/{name}.webp', quality=q, method=6)
    print(name, im.size, os.path.getsize(f'{OUT}/{name}.webp') // 1024, 'KB')


# ── Skies ──────────────────────────────────────────────────────────────────
def sky(name, stars, left, mid, right, cloud, seed, W=1200, H=480):
    rng = np.random.default_rng(seed)
    y, x = np.mgrid[0:H, 0:W]; u, v = x / W, y / H
    t = np.clip(u * 0.85 + (1 - v) * 0.15, 0, 1)[..., None]
    c = np.where(t < 0.5, mix(hexa(left), hexa(mid), t * 2), mix(hexa(mid), hexa(right), t * 2 - 1))
    n = noise(H, W, 3, rng)
    c = c + (hexa(cloud) * (smooth(0.45, 0.8, n) * smooth(0.15, 0.9, u) * 0.5)[..., None])
    light = np.zeros((H, W, 3)); placed = []
    while len(placed) < stars:                       # apart from each other: each one can be counted
        px, py = rng.random() * W, rng.random() * H
        gap = 300 / np.sqrt(stars)
        if min(px, W - px, py, H - py) < 9 or any((px - a) ** 2 + (py - b) ** 2 < gap ** 2 for a, b in placed): continue
        placed.append((px, py))
        words = px < W * 0.56                       # quieter behind the words
        r = rng.uniform(1.5, 2.6) if words else rng.choice([2.0, 2.6, 3.4, 4.6], p=[.4, .3, .2, .1])
        R = int(r * 7); X, Y = int(px), int(py)
        y0, y1, x0, x1 = max(0, Y - R), min(H, Y + R), max(0, X - R), min(W, X + R)
        yy, xx = np.mgrid[y0:y1, x0:x1]; d = np.hypot(xx - px, yy - py)
        glow = np.clip(1 - (d - r * .55) / 1.3, 0, 1) + 0.28 * np.exp(-(d / (r * 1.9)) ** 2)
        tint = mix(hexa('#FFFFFF'), hexa(rng.choice(['#FFE9C7', '#FFD3EC', '#DCE3FF'])), 0.6)
        light[y0:y1, x0:x1] += glow[..., None] * tint * (0.5 if words else 0.95)
    assert len(placed) == stars
    save(name, 1 - (1 - np.clip(c, 0, 1)) * (1 - np.clip(light, 0, 1)), q=82)


# ── Moon ───────────────────────────────────────────────────────────────────
def moon(N=640):
    S = N * 2; rng = np.random.default_rng(11)
    y, x = (np.mgrid[0:S, 0:S] + .5) / S * 2 - 1
    R = 0.80; X, Y = x / R, y / R; r2 = X ** 2 + Y ** 2; inside = r2 < 1
    Z = np.sqrt(np.clip(1 - r2, 0, 1)); h = (noise(S, S, 7, rng) - .5) * 0.045; rays = np.zeros((S, S))
    kept = []
    for rad in [.19, .15, .13, .11] + [.075] * 7 + [.045] * 16 + [.026] * 34:
        for _ in range(60):
            a, b = rng.uniform(-.95, .95, 2)
            if a * a + b * b < .9 and all(np.hypot(a - p, b - q) > (rad + s) * 1.25 for p, q, s in kept): break
        else: continue
        kept.append((a, b, rad))
        c = np.sqrt(1 - a * a - b * b)
        d = np.sqrt(np.clip((X - a) ** 2 + (Y - b) ** 2 + (Z - c) ** 2, 0, 9)) / rad
        h += rad * (-.17 * (1 - smooth(.3, 1.02, d)) + .085 * np.exp(-((d - 1.08) / .2) ** 2)); rays += .22 * np.exp(-((d - 1.1) / .9) ** 2) * (rad > .1)
    gy, gx = np.gradient(h, 2 / S / R)
    nx, ny, nz = X - gx * .85, Y - gy * .85, Z; l = np.sqrt(nx ** 2 + ny ** 2 + nz ** 2) + 1e-6
    L = np.array([-.62, -.52, .59]); lam = np.clip((nx * L[0] + ny * L[1] + nz * L[2]) / l, 0, 1)
    maria = smooth(.5, .64, noise(S, S, 2.4, np.random.default_rng(5), 5))
    base = mix(hexa('#FFF4E0'), hexa('#B9A8D0'), (maria * .95)[..., None]); base = mix(base, hexa('#FFFBF2'), np.clip(rays, 0, .6)[..., None])
    col = base * (0.10 + 1.02 * lam ** .8)[..., None] + hexa('#5B3FA8') * ((1 - lam) ** 2 * .30)[..., None]
    col += hexa('#FFE3B8') * (smooth(.72, 1, r2) * lam * .25)[..., None]
    edge = np.clip((1 - np.sqrt(r2)) * S * R / 4, 0, 1)
    d = np.sqrt(r2); halo = np.where(d > 1, np.exp(-(d - 1) * 9) * .42, 0) * np.clip((1.24 - d) / .16, 0, 1)
    alpha = np.maximum(edge * inside, halo * (1 - edge * inside))
    col = np.where((edge * inside)[..., None] > 0, col, hexa('#FFE9CC'))
    down('moon', col, alpha, N)


def down(name, col, alpha, N):
    pm = np.dstack([np.clip(col, 0, 1) * alpha[..., None], alpha]); k = pm.shape[0] // N
    pm = pm.reshape(N, k, N, k, 4).mean((1, 3)); a = pm[..., 3]
    save(name, pm[..., :3] / np.maximum(a, 1e-4)[..., None], a)


# ── Planet, its ring and its little moon ───────────────────────────────────
def planet(N=640):
    S = N * 2; rng = np.random.default_rng(3)
    y, x = (np.mgrid[0:S, 0:S] + .5) / S * 2 - 1
    tilt = np.deg2rad(-20); xr, yr = x * np.cos(tilt) + y * np.sin(tilt), -x * np.sin(tilt) + y * np.cos(tilt)
    R = .50; X, Y = xr / R, yr / R; r2 = X ** 2 + Y ** 2; Z = np.sqrt(np.clip(1 - r2, 0, 1))
    wob = noise(S, S, 5, rng) - .5
    lat = Y * .93 + Z * .32 + wob * .13
    stops = [(-1, '#FFD9A0'), (-.55, '#FFB37A'), (-.25, '#FF7E86'), (.02, '#FFC79C'), (.2, '#F2619B'), (.5, '#C645B4'), (.8, '#8A3CC8'), (1.3, '#5D2FA8')]
    ps = [s[0] for s in stops]; cs = np.array([hexa(s[1]) for s in stops])
    col = np.dstack([np.interp(lat, ps, cs[:, i]) for i in range(3)])
    col *= (1 + .10 * np.sin(lat * 34 + wob * 9))[..., None]
    L = np.array([-.66, -.5, .56]); c, s = np.cos(tilt), np.sin(tilt)
    Lx, Ly = L[0] * c + L[1] * s, -L[0] * s + L[1] * c
    lam = np.clip(X * Lx + Y * Ly + Z * L[2], 0, 1)
    fy = .27                                          # how open the ring looks
    q = np.hypot(xr, yr / fy) / R
    # the shadow the ring throws on the globe
    sh = np.hypot(X + .10, (Y - .20) / fy); shade = smooth(1.28, 1.36, sh) * (1 - smooth(1.9, 2.0, sh)) * (Y > 0)
    col = col * (.14 + 1.0 * lam ** .85)[..., None] * (1 - .45 * shade)[..., None] + hexa('#6B36C9') * ((1 - lam) ** 2.4 * .34)[..., None]
    col += hexa('#FFE6C4') * (smooth(.75, 1, r2) * lam * .35)[..., None]
    globe = np.clip((1 - np.sqrt(r2)) * S * R / 4, 0, 1)
    band = np.interp(q, [1.28, 1.33, 1.46, 1.50, 1.54, 1.58, 1.74, 1.78, 1.81, 1.86, 1.93], [0, .55, .80, .55, .18, .85, .95, .5, .22, .55, 0])
    band *= .86 + .14 * np.sin(q * 150)
    rcol = np.dstack([np.interp(q, [1.28, 1.5, 1.7, 1.93], [hexa(h)[i] for h in ('#F7A7C9', '#FFE2BE', '#FFF3DE', '#D9A6F0')]) for i in range(3)])
    across = (-Lx * yr / fy + Ly * xr) / R; along = -(Lx * xr + Ly * yr / fy) / R   # the globe's shadow on the ring
    rcol = rcol * (1 - .55 * (1 - smooth(.55, 1.0, np.abs(across))) * smooth(.3, 1.2, along) * (yr < 0))[..., None]
    front = (yr > 0)
    ga = np.where(front, 0, band * (1 - globe)); a = globe + ga
    out = (col * globe[..., None] + rcol * ga[..., None]) / np.maximum(a, 1e-4)[..., None]
    fa = np.where(front, band, 0); out = mix(out, rcol, (fa / np.maximum(fa + a * (1 - fa), 1e-4))[..., None]); a = fa + a * (1 - fa)
    d = np.sqrt(r2); halo = np.where(d > 1, np.exp(-(d - 1) * 8) * .30, 0) * np.clip((1.5 - d) / .3, 0, 1)
    out = mix(np.broadcast_to(hexa('#FF9FC6'), out.shape), out, (a / np.maximum(a + halo * (1 - a), 1e-4))[..., None]); a = a + halo * (1 - a)
    down('planet', out, a, N)


def moonlet(N=96):
    S = N * 4; y, x = (np.mgrid[0:S, 0:S] + .5) / S * 2 - 1
    R = .86; X, Y = x / R, y / R; r2 = X ** 2 + Y ** 2; Z = np.sqrt(np.clip(1 - r2, 0, 1))
    lam = np.clip(X * -.66 + Y * -.5 + Z * .56, 0, 1)
    col = hexa('#FFF1DA') * (.16 + .95 * lam ** .8)[..., None] + hexa('#6B36C9') * ((1 - lam) ** 2 * .3)[..., None]
    down('moonlet', col, np.clip((1 - np.sqrt(r2)) * S * R / 8, 0, 1), N)


# ── Galaxy ─────────────────────────────────────────────────────────────────
def galaxy(N=900):
    """Seen from above, so turning the picture turns the galaxy."""
    rng = np.random.default_rng(21); buf = np.zeros((N, N, 3)); M = 900_000
    r = rng.beta(1.25, 2.3, M); arm = rng.integers(0, 2, M) * np.pi
    th = arm + 2.5 * np.log(r + .06) + rng.normal(0, 1, M) * (.30 + .16 * r)
    loose = rng.random(M) < .26; th[loose] = rng.random(loose.sum()) * 2 * np.pi
    R = r * .485 * N; px = (N / 2 + R * np.cos(th)).astype(int); py = (N / 2 + R * np.sin(th)).astype(int)
    ok = (px >= 0) & (px < N) & (py >= 0) & (py < N)
    ps = [0, .12, .3, .52, .8, 1]; cs = np.array([hexa(h) for h in ('#FFF4DA', '#FFD79A', '#FF9DB8', '#E265D8', '#9A5BF5', '#6E7BFF')])
    col = np.dstack([np.interp(r, ps, cs[:, i]) for i in range(3)])[0]
    warm = rng.random(M) < .05; col[warm] = hexa('#FF5FA8')
    w = rng.exponential(1, M) * (1 - r * .35)
    for i in range(3): buf[..., i] = np.bincount(py[ok] * N + px[ok], weights=(col[:, i] * w)[ok], minlength=N * N).reshape(N, N)
    f = np.fft.fftfreq(N)
    def blur(a, s):                                   # a Gaussian, through its transform
        k = np.exp(-2 * (np.pi * s) ** 2 * (f[:, None] ** 2 + f[None, :] ** 2))
        return np.maximum(np.real(np.fft.ifft2(np.fft.fft2(a, axes=(0, 1)) * k[..., None], axes=(0, 1))), 0)
    y, x = np.mgrid[0:N, 0:N] - N / 2; d = np.hypot(x, y) / (N / 2)
    fine = noise(N, N, 9, np.random.default_rng(8))[..., None]
    lum = (blur(buf, .9) * .060 + blur(buf, 5) * .050) * (.35 + 1.3 * smooth(.32, .68, fine)) + blur(buf, 24) * .034
    lum += np.exp(-(d / .085) ** 2)[..., None] * hexa('#FFF7E6') * 1.25 + np.exp(-(d / .2) ** 2)[..., None] * hexa('#FFC48A') * .28
    for _ in range(110):                               # bright young stars on the arms
        q = rng.beta(2, 2.2); t = rng.integers(0, 2) * np.pi + 2.5 * np.log(q + .06) + rng.normal(0, .22)
        cx, cy = q * .485 * N * np.cos(t), q * .485 * N * np.sin(t); s = rng.uniform(1.3, 2.8)
        dd = np.hypot(x - cx, y - cy); lum += (np.exp(-(dd / s) ** 2) + .18 * np.exp(-(dd / (s * 4)) ** 2))[..., None] * hexa('#FFFFFF')
    lum = (1 - np.exp(-lum * 1.35)) * np.clip((1 - d) / .12, 0, 1)[..., None]
    a = lum.max(2); save('galaxy', lum / np.maximum(a, 1e-3)[..., None], a)


if __name__ == '__main__' and len(sys.argv) > 2:      # one piece only, while drawing
    globals()[sys.argv[2]](); sys.exit()
sky('sky-luna', 30, '#2A2363', '#4A3E93', '#8D7CC9', '#6E5FB5', 1)
sky('sky-planeta', 150, '#4A1561', '#8B2A85', '#D65A8C', '#C2477F', 2)
sky('sky-galaxia', 500, '#1E0F4D', '#3C1A85', '#6A2FC0', '#8A3CC8', 4)
moon(); planet(); moonlet(); galaxy()
