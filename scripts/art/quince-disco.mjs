/* Pista — a mirror ball, its lights, the floor. */
import { TAU, dot, line, n, path, poly, polar, ramp, range, rng, save } from './quince-lib.mjs';

const D = 'disco'; const SILVER = ['#17141F', '#3A3547', '#6C667C', '#A7A2B6', '#DAD7E4', '#FFFFFF']; const ROSE = ['#3A0A24', '#8E1B57', '#E0418D', '#FF8CC4', '#FFD9EC'];
function ball(cx, cy, R, rows, seed, tilt = -0.32) {
    const r = rng(seed); const out = [dot(cx, cy, R, '#0D0A12')];
    const project = (lat, lon) => { const x = Math.cos(lat) * Math.sin(lon); const y = -Math.sin(lat); const z = Math.cos(lat) * Math.cos(lon); return [x, y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt)]; };
    const lights = [[-0.5, -0.62, 0.6, 1.15, 0], [0.62, -0.1, 0.7, 0.75, 1], [-0.25, 0.62, 0.7, 0.6, 1], [0.35, -0.75, 0.5, 0.5, 0]];
    for (let j = 0; j < rows; j += 1) {
        const l0 = -Math.PI / 2 + (j / rows) * Math.PI; const l1 = l0 + Math.PI / rows; const count = Math.max(4, Math.round(Math.cos((l0 + l1) / 2) * rows * 2));
        for (let i = 0; i < count; i += 1) {
            const a0 = (i / count) * TAU; const a1 = a0 + TAU / count; const gap = 0.09; const da = (a1 - a0) * gap; const dl = (l1 - l0) * gap;
            const c = project((l0 + l1) / 2, (a0 + a1) / 2); if (c[2] < 0.02) continue;
            const pts = [[l0 + dl, a0 + da], [l0 + dl, a1 - da], [l1 - dl, a1 - da], [l1 - dl, a0 + da]].map(([la, lo]) => { const p = project(la, lo); return [cx + p[0] * R, cy + p[1] * R]; });
            let v = 0.12 + c[2] * 0.16 + r() * 0.24; let pink = r() > 0.86 ? 0.35 : 0;
            for (const [lx, ly, lz, power, hue] of lights) { const dotp = Math.max(0, c[0] * lx + c[1] * ly + c[2] * lz) / Math.hypot(lx, ly, lz); const h = dotp ** 7 * power * (0.55 + r() * 0.75); v += h; if (hue) pink += h * 1.4; }
            out.push(path(poly(pts), pink > 0.42 ? ramp(ROSE, Math.min(1, v + 0.12)) : ramp(SILVER, Math.min(1, v))));
        }
    }
    for (const [x, y, s] of [[-0.42, -0.5, 0.26], [0.5, -0.08, 0.17], [-0.16, 0.5, 0.14]]) out.push(star(cx + x * R, cy + y * R, R * s));
    return out;
}
const star = (x, y, s, fill = '#FFFFFF', extra = '') => path(`M${n(x)} ${n(y - s)}Q${n(x + s * 0.07)} ${n(y - s * 0.07)} ${n(x + s)} ${n(y)}Q${n(x + s * 0.07)} ${n(y + s * 0.07)} ${n(x)} ${n(y + s)}Q${n(x - s * 0.07)} ${n(y + s * 0.07)} ${n(x - s)} ${n(y)}Q${n(x - s * 0.07)} ${n(y - s * 0.07)} ${n(x)} ${n(y - s)}Z`, fill, extra);
save(D, 'ball.svg', 600, 760, [
    '<defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#55505F"/><stop offset=".4" stop-color="#FFFFFF"/><stop offset="1" stop-color="#45404F"/></linearGradient><radialGradient id="s" cx=".4" cy=".34" r=".75"><stop offset=".55" stop-color="#0D0A12" stop-opacity="0"/><stop offset="1" stop-color="#0D0A12" stop-opacity=".78"/></radialGradient></defs>',
    '<rect x="298" width="4" height="172" fill="url(#m)"/><rect x="270" y="156" width="60" height="34" rx="5" fill="url(#m)"/>', ...ball(300, 468, 286, 26, 7), dot(300, 468, 287, 'url(#s)'), star(178, 322, 74), star(442, 446, 46),
]);
{ // the lights it throws around the room, a tile that repeats
    const r = rng(21); const W = 600; const out = [];
    range(74, () => { const x = 30 + r() * 540; const y = 30 + r() * 540; const s = 5 + r() * 11; const a = Math.atan2(y - 300, x - 300) * 57.3; const c = r(); out.push(`<rect x="${n(x - s / 2)}" y="${n(y - s * 0.7)}" width="${n(s)}" height="${n(s * 1.4)}" rx="${n(s * 0.4)}" transform="rotate(${n(a)} ${n(x)} ${n(y)})" fill="${c > 0.62 ? '#FF8CC4' : c > 0.2 ? '#FFFFFF' : '#C9C2DA'}" opacity="${n(0.35 + r() * 0.65)}"/>`); });
    save(D, 'lights.svg', W, W, out);
}
{ // a strip of mirror tiles
    const r = rng(5); save(D, 'mosaic.svg', 240, 24, ['<rect width="240" height="24" fill="#0D0A12"/>', ...range(40, (i) => `<rect x="${(i % 20) * 12 + 0.7}" y="${Math.floor(i / 20) * 12 + 0.7}" width="10.6" height="10.6" fill="${r() > 0.74 ? ramp(ROSE, 0.3 + r() * 0.7) : ramp(SILVER, 0.15 + r() * 0.85)}"/>`)]);
}
{ // the room
    const r = rng(33); const out = ['<defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A0B1C"/><stop offset=".55" stop-color="#4A1138"/><stop offset=".72" stop-color="#B02A6C"/><stop offset=".76" stop-color="#2B0D24"/><stop offset="1" stop-color="#0D0A12"/></linearGradient><radialGradient id="h"><stop offset="0" stop-color="#FFB3DA" stop-opacity=".75"/><stop offset="1" stop-color="#FF4FA3" stop-opacity="0"/></radialGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".5"/><stop offset="1" stop-color="#FF8CC4" stop-opacity="0"/></linearGradient></defs>',
        '<rect width="1080" height="1920" fill="url(#b)"/><circle cx="540" cy="460" r="700" fill="url(#h)"/>'];
    range(16, (i) => { const a = Math.PI * (0.04 + 0.92 * (i / 15)) ; const w = 0.018 + r() * 0.03; const L = 1500; out.push(path(poly([[540, 460], polar(540, 460, L, a - w), polar(540, 460, L, a + w)]), i % 3 ? 'url(#l)' : '#FF8CC4', `opacity="${n(i % 3 ? 0.3 + r() * 0.4 : 0.16)}"`)); });
    range(130, () => { const x = r() * 1080; const y = r() * 1330; const d = Math.hypot(x - 540, y - 460); if (d < 300) return; const s = 5 + d * 0.02 * (0.5 + r()); out.push(`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(s)}" ry="${n(s * 0.6)}" transform="rotate(${n(Math.atan2(y - 460, x - 540) * 57.3)} ${n(x)} ${n(y)})" fill="${r() > 0.5 ? '#FFFFFF' : '#FFB3DA'}" opacity="${n(0.25 + r() * 0.6)}"/>`); });
    // the floor, square by square, lit from below
    const hy = 1390; for (let j = 0; j < 9; j += 1) { const y0 = hy + 530 * (j / 9) ** 1.6; const y1 = hy + 530 * ((j + 1) / 9) ** 1.6; const k = (y) => 0.5 + ((y - hy) / 530) * 1.9; for (let i = -9; i < 9; i += 1) { const x = (v, y) => 540 + v * 130 * k(y); const c = r(); out.push(path(poly([[x(i, y0), y0], [x(i + 0.95, y0), y0], [x(i + 0.95, y1), y1 - 2], [x(i, y1), y1 - 2]]), (i + j) % 2 ? ramp(ROSE, 0.1 + c * 0.75) : ramp(SILVER, 0.05 + c * 0.38), `opacity="${n(0.95 - j * 0.07)}"`)); } }
    // friends, arms up, against the light
    const friend = (x, h, pose, skirt) => { const s = h / 100; const P = (a, b) => `${n(x + a * s)} ${n(1450 - b * s)}`; const C = '#0D0710'; const o = [dot(x, 1450 - 88 * s, 7.4 * s, C), path(`M${P(-7, 78)}Q${P(0, 82)} ${P(7, 78)}L${P(6, 52)}${skirt ? `Q${P(20, 40)} ${P(19, 30)}Q${P(0, 25)} ${P(-19, 30)}Q${P(-20, 40)} ${P(-6, 52)}` : `L${P(8, 30)}H${n(x - 8 * s)}L${P(-6, 52)}`}Z`, C), line(`M${P(-4, 34)}L${P(-6 - pose * 3, 16)}L${P(-5 - pose * 5, 0)}M${P(4, 34)}L${P(7, 17)}L${P(5 + pose * 4, 0)}`, C, 5.4 * s)];
        const arms = [[[-7, 76], [-17, 86], [-14, 106]], [[7, 76], [18, 88], [20, 108]]]; arms.forEach((A, k) => { const lift = k === (pose > 0 ? 1 : 0) || pose === 0 ? 1 : 0; const B = lift ? A : [[A[0][0], 76], [A[0][0] * 2.6, 66], [A[0][0] * 1.4, 54]]; o.push(line(`M${P(...B[0])}L${P(...B[1])}L${P(...B[2])}`, C, 4.2 * s)); });
        if (skirt) o.push(path(`M${P(-7, 90)}Q${P(-13, 76)} ${P(-9, 66)}Q${P(0, 72)} ${P(8, 68)}Q${P(11, 82)} ${P(6, 92)}Z`, C)); return o; };
    [[90, 250, 1, 1], [236, 280, 0, 0], [372, 246, -1, 1], [540, 300, 0, 1], [700, 262, 1, 0], [842, 280, -1, 1], [990, 256, 0, 0]].forEach((f) => out.push(friend(...f)));
    save(D, 'hero-default.svg', 1080, 1920, out.flat(4));
}
