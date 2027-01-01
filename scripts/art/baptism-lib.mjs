/* Shared pencil box of the baptism collection: seeded scatter, smooth paths,
 * paper and cloth. Shapes only — no script, no external href, no font. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TPL = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'invitation', 'templates');
export const save = (dir, name, w, h, body, attr = "") => {
    mkdirSync(join(TPL, dir), { recursive: true });
    writeFileSync(join(TPL, dir, name), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${attr}>\n${body}\n</svg>\n`);
};
export const n = (v) => +v.toFixed(1);
export const TAU = Math.PI * 2;
export const rng = (seed) => { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const polar = (x, y, r, a) => [n(x + Math.cos(a) * r), n(y + Math.sin(a) * r)];
export const deg = (d) => (d * Math.PI) / 180;
export const pick = (list, r) => list[Math.floor(r() * list.length)];
export const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');

/** Closed curve through the midpoints of a ring of points. */
export function ring(pts) {
    const mid = (a, b) => `${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}`; const N = pts.length;
    return 'M' + mid(pts[N - 1], pts[0]) + pts.map((p, i) => `Q${n(p[0])} ${n(p[1])} ${mid(p, pts[(i + 1) % N])}`).join('') + 'Z';
}
/** Leaf or feather: root (x,y), length, direction, fatness; `tip` 0 sharp … 1 round. */
export function blade(x, y, len, a, fat, tip = 0, bend = 0) {
    const c = (d, s) => { const [px, py] = polar(x, y, len * d, a + bend * d); return `${n(px - Math.sin(a) * len * fat * s)} ${n(py + Math.cos(a) * len * fat * s)}`; };
    const [tx, ty] = polar(x, y, len, a + bend);
    if (!tip) return `M${n(x)} ${n(y)}C${c(0.3, -0.75)} ${c(0.72, -0.7)} ${tx} ${ty}C${c(0.72, 0.7)} ${c(0.3, 0.75)} ${n(x)} ${n(y)}Z`;
    return `M${n(x)} ${n(y)}C${c(0.25, -0.7)} ${c(0.7, -0.75)} ${c(0.9, -0.52 * tip)}Q${c(1.05, 0)} ${c(0.9, 0.52 * tip)}C${c(0.7, 0.75)} ${c(0.25, 0.7)} ${n(x)} ${n(y)}Z`;
}
export const shadow = (id, dx, dy, blur, color, op) => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="${dx}" dy="${dy}" stdDeviation="${blur}" flood-color="${color}" flood-opacity="${op}"/></filter>`;

/** Handmade paper: a seamless tile of raked light over fibre. */
export const paper = (color, light = 1.2, freq = 0.035, elev = 62) => `<defs><filter id="p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="5" seed="4" stitchTiles="stitch"/><feDiffuseLighting lighting-color="${color}" surfaceScale="${light}"><feDistantLight azimuth="45" elevation="${elev}"/></feDiffuseLighting></filter></defs>`;

/** Woven cloth, thread over thread, on a seamless tile of `size`. */
export function weave(size, step, base, light, dark, seed) {
    const r = rng(seed); let a = ''; let b = ''; let slub = '';
    for (let y = 0; y < size; y += step) for (let x = 0; x < size; x += step) {
        const over = ((x + y) / step) % 2 === 0; const j = (r() - 0.5) * step * 0.12;
        if (over) a += `M${n(x + 0.1)} ${n(y + step / 2 + j)}h${n(step * 0.95)}`; else b += `M${n(x + step / 2 + j)} ${n(y + 0.1)}v${n(step * 0.95)}`;
    }
    for (let i = 0; i < size / step / 2; i += 1) { const y = Math.floor(r() * size / step) * step + step / 2; const x = r() * size * 0.7; slub += `M${n(x)} ${n(y)}h${n(size * (0.06 + r() * 0.22))}`; const x2 = Math.floor(r() * size / step) * step + step / 2; const y2 = r() * size * 0.7; slub += `M${n(x2)} ${n(y2)}v${n(size * (0.06 + r() * 0.22))}`; }
    return `<rect width="${size}" height="${size}" fill="${dark}"/><g fill="none" stroke-width="${n(step * 0.8)}"><path d="${a}" stroke="${light}"/><path d="${b}" stroke="${base}"/></g><path d="${slub}" fill="none" stroke="${light}" stroke-width="${n(step * 0.95)}" opacity=".55"/>`;
}
