/* AUTHORING ONLY — the drawing kit of the birthday designs. Shapes only: no
 * script, no external href, no font. Every scatter is seeded, so a re-run
 * reproduces the files byte for byte. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TPL = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'invitation', 'templates');
export const TAU = Math.PI * 2;
export const n = (v) => +v.toFixed(1);
export const rng = (seed) => { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const polar = (x, y, r, a) => [n(x + Math.cos(a) * r), n(y + Math.sin(a) * r)];
export const pick = (r, list) => list[Math.floor(r() * list.length)];
export const save = (dir, name, w, h, body, root = '') => {
    mkdirSync(join(TPL, 'birthday-' + dir), { recursive: true });
    writeFileSync(join(TPL, 'birthday-' + dir, name), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${root}>\n${Array.isArray(body) ? body.join('\n') : body}\n</svg>\n`);
};
export const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
export const rad = (id, stops, cx = 0.5, cy = 0.5, r = 0.5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</radialGradient>`;
export const defs = (...d) => `<defs>${d.join('')}</defs>`;
/** Star with `k` points; `soft` rounds the tips by joining with quadratics. */
export function star(x, y, R, inner, k, rot, attrs) {
    let d = '';
    for (let i = 0; i < k * 2; i += 1) { const [px, py] = polar(x, y, i % 2 ? inner : R, rot + (i / (k * 2)) * TAU); d += (i ? 'L' : 'M') + px + ' ' + py; }
    return `<path d="${d}Z" ${attrs}/>`;
}
/** A closed blob through points, smoothed. */
export function blob(points) {
    const m = (a, b) => `${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}`; const k = points.length;
    return 'M' + m(points[k - 1], points[0]) + points.map((p, i) => `Q${n(p[0])} ${n(p[1])} ${m(p, points[(i + 1) % k])}`).join('') + 'Z';
}
/** Paper confetti over a box: strips, dots, triangles and curls. */
export function confetti(w, h, count, colors, seed, size = 1, keep = () => true) {
    const r = rng(seed); let out = '';
    for (let i = 0; i < count; i += 1) {
        const x = n(r() * w); const y = n(r() * h); const c = pick(r, colors); const a = n(r() * 360); const s = size * (0.7 + r() * 0.7); const k = Math.floor(r() * 4);
        if (!keep(x, y)) continue;
        if (k === 0) out += `<rect x="${n(-9 * s)}" y="${n(-3.5 * s)}" width="${n(18 * s)}" height="${n(7 * s)}" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`;
        else if (k === 1) out += `<circle cx="${x}" cy="${y}" r="${n(5 * s)}" fill="${c}"/>`;
        else if (k === 2) out += `<path d="M0 ${n(-7 * s)}L${n(7 * s)} ${n(6 * s)}H${n(-7 * s)}Z" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`;
        else out += `<path d="M${n(-10 * s)} 0q${n(5 * s)} ${n(-9 * s)} ${n(10 * s)} 0t${n(10 * s)} 0" fill="none" stroke="${c}" stroke-width="${n(3.4 * s)}" stroke-linecap="round" transform="translate(${x} ${y}) rotate(${a})"/>`;
    }
    return out;
}
/** A party balloon with its shine and its string. */
export function balloon(x, y, R, light, base, dark, id, string = '') {
    return defs(rad(id, [[0, light], [0.45, base], [1, dark]], 0.35, 0.3, 0.8))
        + (string ? `<path d="M${n(x)} ${n(y + R * 1.25)}${string}" fill="none" stroke="${dark}" stroke-width="${n(R * 0.03)}"/>` : '')
        + `<path d="M${n(x - R * 0.12)} ${n(y + R * 1.3)}L${n(x)} ${n(y + R * 1.12)}L${n(x + R * 0.12)} ${n(y + R * 1.3)}Z" fill="${dark}"/>`
        + `<path d="M${n(x)} ${n(y + R * 1.17)}C${n(x - R * 0.7)} ${n(y + R * 0.85)} ${n(x - R)} ${n(y + R * 0.35)} ${n(x - R)} ${n(y - R * 0.1)}A${R} ${R} 0 0 1 ${n(x + R)} ${n(y - R * 0.1)}C${n(x + R)} ${n(y + R * 0.35)} ${n(x + R * 0.7)} ${n(y + R * 0.85)} ${n(x)} ${n(y + R * 1.17)}Z" fill="url(#${id})"/>`
        + `<path d="M${n(x - R * 0.68)} ${n(y - R * 0.25)}Q${n(x - R * 0.58)} ${n(y - R * 0.72)} ${n(x - R * 0.2)} ${n(y - R * 0.84)}" fill="none" stroke="#fff" stroke-width="${n(R * 0.1)}" stroke-linecap="round" opacity=".6"/>`;
}
