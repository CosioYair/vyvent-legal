/* Drawing helpers shared by the XV años artwork. Shapes only, seeded, no fonts. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TPL = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'invitation', 'templates');
export const TAU = Math.PI * 2;
export const n = (v) => +v.toFixed(1);
export const save = (design, name, w, h, body, attrs = '') => {
    mkdirSync(join(TPL, 'quince-' + design), { recursive: true });
    writeFileSync(join(TPL, 'quince-' + design, name),
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${attrs}>\n${[body].flat(9).join('\n')}\n</svg>\n`);
};
/** Stretchable artwork: the stylesheet decides both sides. */
export const FREE = ' preserveAspectRatio="none"';
export const rng = (seed) => { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const polar = (x, y, r, a) => [n(x + Math.cos(a) * r), n(y + Math.sin(a) * r)];
export const range = (count, fn) => Array.from({ length: count }, (_, i) => fn(i));
export const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => { const x = parseInt(a.slice(i, i + 2), 16); const y = parseInt(b.slice(i, i + 2), 16); return Math.max(0, Math.min(255, Math.round(x + (y - x) * t))).toString(16).padStart(2, '0'); }).join('');
/** Colour ramp: stops at even distances, t from 0 to 1. */
export const ramp = (stops, t) => { const p = Math.max(0, Math.min(0.9999, t)) * (stops.length - 1); const i = Math.floor(p); return mix(stops[i], stops[i + 1], p - i); };
export const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra ? ' ' + extra : ''}/>`;
export const line = (d, stroke, w, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra ? ' ' + extra : ''}/>`;
export const dot = (x, y, r, fill, extra = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${extra ? ' ' + extra : ''}/>`;
export const g = (transform, ...body) => `<g transform="${transform}">${body.flat(9).join('')}</g>`;
export const poly = (points) => 'M' + points.map((p) => `${n(p[0])} ${n(p[1])}`).join('L') + 'Z';
export const open = (points) => 'M' + points.map((p) => `${n(p[0])} ${n(p[1])}`).join('L');
/** A smooth closed curve through midpoints. */
export const blob = (pts) => { const m = (a, b) => `${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}`; const l = pts.length; return 'M' + m(pts[l - 1], pts[0]) + pts.map((p, i) => `Q${n(p[0])} ${n(p[1])} ${m(p, pts[(i + 1) % l])}`).join('') + 'Z'; };
/** Points along one cubic. */
export const cubic = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); };
/** A pointed leaf from (x, y) towards `a`. */
export const leafD = (x, y, len, a, fat = 0.3) => { const c = (d, s) => { const [px, py] = [x + Math.cos(a) * len * d, y + Math.sin(a) * len * d]; return `${n(px - Math.sin(a) * len * fat * s)} ${n(py + Math.cos(a) * len * fat * s)}`; }; return `M${n(x)} ${n(y)}C${c(0.3, -1)} ${c(0.75, -0.8)} ${c(1, 0)}C${c(0.75, 0.8)} ${c(0.3, 1)} ${n(x)} ${n(y)}Z`; };
/** Paper-like irregular edge from x0 to x1 around y. */
export const torn = (x0, x1, y, amp, step, r) => { const out = []; const dir = x1 > x0 ? 1 : -1; for (let x = x0; (x1 - x) * dir > 0; x += step * dir * (0.5 + r())) out.push([x, y + (r() - 0.5) * 2 * amp]); out.push([x1, y]); return out; };
