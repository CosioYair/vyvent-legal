/* AUTHORING HELPERS for scripts/art/graduation.mjs. Shapes only: nothing here
 * ships to a guest. Every scatter is seeded, so a re-run gives the same files. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TPL = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'invitation', 'templates');
const STRETCH = new Set(['marco-gis.svg', 'casilla.svg', 'raya.svg', 'cotas.svg', 'rollo.svg']);
export const save = (design, name, w, h, body) => {
    const dir = join(TPL, 'graduation-' + design);
    mkdirSync(dir, { recursive: true });
    // Drawings that a stylesheet stretches to their box must not keep their ratio.
    const free = STRETCH.has(name) ? ' preserveAspectRatio="none"' : '';
    writeFileSync(join(dir, name), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${free} width="${w}" height="${h}">\n${[].concat(body).join('\n')}\n</svg>\n`);
};
export const n = (v) => +v.toFixed(1);
export const TAU = Math.PI * 2;
/** mulberry32: an LCG's consecutive values fall on lines and leave holes. */
export const rng = (seed) => { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const polar = (x, y, r, a) => [x + Math.cos(a) * r, y + Math.sin(a) * r];
export const line = (pts, close) => 'M' + pts.map((p) => `${n(p[0])} ${n(p[1])}`).join('L') + (close ? 'Z' : '');
export const path = (d, attrs) => `<path d="${d}" ${attrs}/>`;
export const range = (count) => Array.from({ length: count }, (_, i) => i);

/** A smooth curve through points. */
export function smooth(pts, close) {
    const at = (i) => (close ? pts[(i + pts.length) % pts.length] : pts[Math.max(0, Math.min(pts.length - 1, i))]);
    let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
    for (let i = 0; i < pts.length - (close ? 0 : 1); i += 1) {
        const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
        d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
    }
    return d + (close ? 'Z' : '');
}

export function hull(points) {
    const p = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const half = (list) => { const h = []; for (const q of list) { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
    return half(p).concat(half(p.reverse()));
}
export const inside = (pt, poly) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i, i += 1) {
        const [a, b] = [poly[i], poly[j]];
        if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < ((b[0] - a[0]) * (pt[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
};

/** A mortarboard in space, projected: every cap of the eight designs comes from
 *  here, so none of them is ever drawn in an impossible perspective.
 *  tilt 0 = seen from straight above, PI/2 = edge on, more = from below. */
export function cap(cx, cy, size, { turn = 0.6, tilt = 1.05, roll = 0, lift = 0, hang = 1 } = {}) {
    const P = (x, y, z) => {
        const [a, b] = [x * Math.cos(turn) - y * Math.sin(turn), x * Math.sin(turn) + y * Math.cos(turn)];
        const v = b * Math.cos(tilt) - z * Math.sin(tilt);
        return [cx + size * (a * Math.cos(roll) - v * Math.sin(roll)), cy + size * (a * Math.sin(roll) + v * Math.cos(roll))];
    };
    const ring = (r, z, count = 40) => range(count).map((i) => P(Math.cos((i / count) * TAU) * r, Math.sin((i / count) * TAU) * r, z));
    const sq = (z, k = 1) => [[-k, -k], [k, -k], [k, k], [-k, k]].map(([x, y]) => P(x, y, z));
    const T = 0.05; const below = Math.cos(tilt) < 0;
    const top = sq(lift + T); const bottom = sq(lift - T);
    const button = ring(0.085, lift + T + 0.05, 20);
    const edge = P(1, 0.12, lift + T); const c0 = P(0, 0, lift + T + 0.05);
    // The tassel always hangs towards the ground (screen down), unless it flies.
    const L = size * 0.62 * hang; const down = [edge[0] + size * 0.03, edge[1] + L * 0.42];
    const w = size * 0.075; const end = down[1] + L * 0.62;
    return {
        P, below, top, bottom, board: hull(top.concat(bottom)), face: below ? bottom : top, button,
        skull: hull(ring(0.6, -T).concat(ring(0.63, -0.56))), rim: ring(0.63, -0.56), crown: ring(0.6, -T),
        cord: `M${n(c0[0])} ${n(c0[1])}L${n(edge[0])} ${n(edge[1])}Q${n(edge[0] + size * 0.05)} ${n(edge[1] + size * 0.02)} ${n(down[0])} ${n(down[1])}`,
        knot: [down[0], down[1], w * 0.75], tassel: [[down[0] - w * 0.6, down[1]], [down[0] + w * 0.6, down[1]], [down[0] + w * 1.15, end], [down[0] - w * 1.15, end]],
    };
}
/** The flat cap most designs use. */
export function flatCap(c, { board, side, skull, inner, cord, sw }) {
    const sk = path(line(c.skull, true), `fill="${skull}"`) + (c.below ? path(line(c.rim, true), `fill="${inner}"`) : '');
    const bd = path(line(c.board, true), `fill="${side}"`) + path(line(c.face, true), `fill="${board}"`);
    const tas = c.below ? '' : path(line(c.button, true), `fill="${cord}"`);
    const [a, b, d, e] = c.tassel; const strands = range(4).map((i) => { const t = (i + 1) / 5; return `M${n(a[0] + (b[0] - a[0]) * t)} ${n(a[1] + (d[1] - a[1]) * 0.3)}L${n(e[0] + (d[0] - e[0]) * t)} ${n(e[1])}`; }).join('');
    const rope = c.below ? '' : path(c.cord, `fill="none" stroke="${cord}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"`)
        + path(line(c.tassel, true), `fill="${cord}"`) + path(strands, `stroke="${side}" stroke-width="${n(sw * 0.35)}" opacity=".55"`)
        + `<circle cx="${n(c.knot[0])}" cy="${n(c.knot[1])}" r="${n(c.knot[2])}" fill="${cord}"/>`;
    return (c.below ? bd + sk : sk + bd) + tas + rope;
}
