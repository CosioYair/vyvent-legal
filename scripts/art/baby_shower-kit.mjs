/* Paper, gouache and small animals: what the eight baby shower drawings share.
 *
 * Shapes only (no script, no external href, no font). Every scatter comes from
 * a seeded generator, so a re-run reproduces the files byte for byte. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TPL = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'invitation', 'templates');
export const save = (dir, name, w, h, body, extra = '') => {
    mkdirSync(join(TPL, dir), { recursive: true });
    writeFileSync(join(TPL, dir, name), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${extra}>\n${body}\n</svg>\n`);
};
export const n = (v) => +v.toFixed(1);
export const TAU = Math.PI * 2;
/* mulberry32 — an LCG's consecutive values fall on lines, which left holes in the scatters. */
export const rng = (seed) => { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const polar = (x, y, r, a) => [x + Math.cos(a) * r, y + Math.sin(a) * r];
export const at = (x, y, s, body, rot = 0, flip = false) => `<g transform="translate(${n(x)} ${n(y)})${rot ? ` rotate(${n(rot)})` : ''} scale(${flip ? -s : s} ${s})">${body}</g>`;

let ids = 0;
export const uid = (p) => `${p}${(ids += 1)}`;
export const resetIds = () => { ids = 0; };

/** Smooth closed or open curve through points (Catmull-Rom as beziers). */
export function smooth(pts, closed = true, k = 6) {
    const P = (i) => (closed ? pts[(i + pts.length) % pts.length] : pts[Math.max(0, Math.min(pts.length - 1, i))]);
    let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
    for (let i = 0; i < pts.length - (closed ? 0 : 1); i += 1) {
        const [a, b, c, e] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
        d += `C${n(b[0] + (c[0] - a[0]) / k)} ${n(b[1] + (c[1] - a[1]) / k)} ${n(c[0] - (e[0] - b[0]) / k)} ${n(c[1] - (e[1] - b[1]) / k)} ${n(c[0])} ${n(c[1])}`;
    }
    return d + (closed ? 'Z' : '');
}
/** An egg or a pebble with a slightly unsteady hand. */
export function pebble(x, y, rx, ry, seed, wob = 0.05, k = 12) {
    const r = rng(seed); const p = [];
    for (let i = 0; i < k; i += 1) { const a = (i / k) * TAU; const w = 1 + (r() - 0.5) * 2 * wob; p.push([x + Math.cos(a) * rx * w, y + Math.sin(a) * ry * w]); }
    return smooth(p);
}

/* ── defs ───────────────────────────────────────────────────────────────── */
/** Paper: a soft fallen shadow, a brushed edge and a grain, for the rasters. */
export const PAPER = `<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="9" stdDeviation="9" flood-color="#2A1E14" flood-opacity=".3"/></filter>
<filter id="shs" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#2A1E14" flood-opacity=".3"/></filter>
<filter id="brush" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .18  0 0 0 0 .1  .9 0 0 0 -.38"/></filter>
<filter id="fibre" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .98  0 0 0 0 .92  1.6 0 0 0 -.75"/></filter>`;
export const grain = (w, h, a = 0.5) => `<rect width="${w}" height="${h}" filter="url(#fibre)" opacity="${n(a * 0.36)}"/><rect width="${w}" height="${h}" filter="url(#grain)" opacity="${a}"/>`;

/* ── gouache ────────────────────────────────────────────────────────────── */
/** A filled shape with dry-brush strokes inside it. `box` is where they fall. */
export function gouache(d, fill, box, o = {}) {
    const { dark = '#000', light = '#fff', count = 40, len = 16, dir = 1.57, spread = 0.5, seed = 1, w = 2.2, da = 0.13, la = 0.22, extra = '' } = o;
    const r = rng(seed * 7919 + 13); const id = uid('c'); let a = ''; let b = '';
    for (let i = 0; i < count; i += 1) {
        const x = box[0] + r() * box[2]; const y = box[1] + r() * box[3];
        const t = (typeof dir === 'function' ? dir(x, y) : dir) + (r() - 0.5) * spread; const L = len * (0.5 + r());
        const [x2, y2] = polar(x, y, L, t); const q = `M${n(x)} ${n(y)}L${n(x2)} ${n(y2)}`;
        if (i % 2) a += q; else b += q;
    }
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${fill}"/><g clip-path="url(#${id})" fill="none" stroke-linecap="round" stroke-width="${w}">${extra}<path d="${a}" stroke="${dark}" opacity="${da}"/><path d="${b}" stroke="${light}" opacity="${la}"/></g>`;
}
const E = (x, y, rx, ry, fill, a = 0, op = 1) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${a ? ` transform="rotate(${a} ${n(x)} ${n(y)})"` : ''}${op < 1 ? ` opacity="${op}"` : ''}/>`;
export const ell = E;
const INK = '#2E211B';
export const eye = (x, y, r = 6, c = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${n(x + r * 0.32)}" cy="${n(y - r * 0.36)}" r="${n(r * 0.32)}" fill="#fff"/>`;
export const shut = (x, y, w = 11, c = INK) => `<path d="M${n(x - w)} ${n(y)}Q${n(x)} ${n(y + w * 0.95)} ${n(x + w)} ${n(y)}" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`;
const mouth = (x, y, s = 1) => `<path d="M${x} ${y}V${n(y + 7 * s)}M${n(x - 9 * s)} ${n(y + 9 * s)}Q${n(x - 4 * s)} ${n(y + 14 * s)} ${x} ${n(y + 7 * s)}Q${n(x + 4 * s)} ${n(y + 14 * s)} ${n(x + 9 * s)} ${n(y + 9 * s)}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const blush = (x, y, c, s = 1) => E(-x, y, 11 * s, 7.5 * s, c, 0, 0.55) + E(x, y, 11 * s, 7.5 * s, c, 0, 0.55);

/* ── small animals: feet at 0,0, looking at you, about 300 tall ─────────── */
export function rabbit(o = {}) {
    const { fur = '#C9A27C', dark = '#8E6648', pale = '#F6E7D2', pink = '#E09A84', asleep = false, flop = true } = o;
    const ear = (m, rot) => `<g transform="rotate(${rot} ${m * 26} -222) scale(${m} 1)" >${gouache('M10 -212C-2 -262 2 -338 28 -350C54 -342 56 -262 42 -206Z', fur, [0, -350, 56, 145], { dark, seed: 3, count: 26 })}<path d="M18 -222C12 -266 16 -318 28 -330C40 -318 42 -266 35 -220Z" fill="${pink}" opacity=".8"/></g>`;
    return [
        E(74, -34, 24, 22, pale),
        gouache('M0 -156C-58 -156 -88 -76 -84 -34C-82 0 -44 4 0 4C44 4 82 0 84 -34C88 -76 58 -156 0 -156Z', fur, [-88, -156, 176, 160], { dark, seed: 5, count: 90 }),
        gouache('M0 -128C-32 -128 -50 -78 -48 -44C-46 -14 -24 -4 0 -4C24 -4 46 -14 48 -44C50 -78 32 -128 0 -128Z', pale, [-50, -128, 100, 124], { dark, seed: 6, count: 40, da: 0.1 }),
        gouache('M-82 -8C-82 -26 -56 -30 -34 -26C-14 -22 -10 2 -28 5H-62C-74 5 -82 2 -82 -8Z', fur, [-84, -30, 74, 36], { dark, seed: 7, count: 18, dir: 0 }),
        gouache('M82 -8C82 -26 56 -30 34 -26C14 -22 10 2 28 5H62C74 5 82 2 82 -8Z', fur, [10, -30, 74, 36], { dark, seed: 8, count: 18, dir: 0 }),
        ear(-1, -6), flop ? ear(1, 14) : ear(1, 6),
        gouache('M0 -250C-54 -250 -78 -210 -74 -178C-70 -144 -36 -128 0 -128C36 -128 70 -144 74 -178C78 -210 54 -250 0 -250Z', fur, [-78, -250, 156, 122], { dark, seed: 9, count: 60 }),
        E(-13, -154, 21, 18, pale), E(13, -154, 21, 18, pale), E(0, -144, 16, 12, pale),
        `<path d="M-9 -170Q0 -174 9 -170Q7 -160 0 -157Q-7 -160 -9 -170Z" fill="${dark}"/>`, mouth(0, -157, 0.9),
        asleep ? shut(-36, -186) + shut(36, -186) : eye(-36, -184, 7) + eye(36, -184, 7), blush(50, -160, pink),
        gouache('M-34 -122C-50 -112 -44 -76 -30 -74C-14 -74 -10 -100 -14 -118Z', fur, [-50, -122, 40, 48], { dark, seed: 10, count: 14 }),
        gouache('M34 -122C50 -112 44 -76 30 -74C14 -74 10 -100 14 -118Z', fur, [10, -122, 40, 48], { dark, seed: 11, count: 14 }),
    ].join('');
}
export function fox(o = {}) {
    const { fur = '#D9743B', dark = '#8C3F1C', pale = '#FBEBD5', sock = '#4B2E22', tail = true } = o;
    return [
        ...(tail ? [
        gouache('M34 -8C100 14 176 -28 172 -104C170 -146 144 -176 116 -186C132 -146 116 -96 50 -78Z', fur, [30, -190, 146, 200], { dark, seed: 21, count: 70, dir: (x, y) => Math.atan2(y + 60, x - 60) + 1.6, len: 22 }),
        `<path d="M172 -108C172 -148 144 -176 116 -186C122 -168 122 -152 120 -140Q134 -146 138 -130Q150 -136 154 -118Q164 -122 172 -108Z" fill="${pale}"/>`,
        ] : []),
        gouache('M0 -176C-52 -160 -76 -62 -70 -2C-40 8 40 8 70 -2C76 -62 52 -160 0 -176Z', fur, [-76, -176, 152, 182], { dark, seed: 22, count: 80 }),
        gouache('M0 -158C-42 -142 -46 -96 -32 -78L-24 -62L-14 -66L0 -44L14 -66L24 -62L32 -78C46 -96 42 -142 0 -158Z', pale, [-46, -158, 92, 114], { dark, seed: 23, count: 30, da: 0.1 }),
        `<path d="M-52 4C-54 -34 -46 -56 -34 -60C-18 -58 -16 -30 -18 5Z" fill="${sock}"/><path d="M52 4C54 -34 46 -56 34 -60C18 -58 16 -30 18 5Z" fill="${sock}"/>`,
        ...[-1, 1].map((m) => `<g transform="scale(${m} 1)">${gouache('M18 -262C32 -286 54 -308 78 -314C90 -290 88 -254 74 -226Z', fur, [18, -314, 70, 88], { dark, seed: 24, count: 20 })}<path d="M36 -262C46 -278 58 -290 71 -296C77 -280 76 -260 68 -242Z" fill="${sock}"/></g>`),
        gouache('M0 -136C-20 -138 -48 -152 -88 -182C-94 -206 -84 -236 -62 -254C-40 -270 40 -270 62 -254C84 -236 94 -206 88 -182C48 -152 20 -138 0 -136Z', fur, [-94, -270, 188, 134], { dark, seed: 25, count: 70 }),
        gouache('M0 -136C-20 -138 -48 -152 -88 -182C-62 -198 -28 -194 -12 -168Q0 -158 12 -168C28 -194 62 -198 88 -182C48 -152 20 -138 0 -136Z', pale, [-90, -198, 180, 62], { dark, seed: 26, count: 26, da: 0.1, dir: 0.4 }),
        `<path d="M-13 -156Q0 -162 13 -156Q10 -142 0 -139Q-10 -142 -13 -156Z" fill="${INK}"/>`, eye(-36, -206, 7), eye(36, -206, 7), blush(60, -180, '#E8875C'),
    ].join('');
}
export function hedgehog(o = {}) {
    const { spine = '#7A5A45', dark = '#3E2A20', pale = '#F1DDC2' } = o;
    const r = rng(31); let s = '';
    for (let ring = 0; ring < 5; ring += 1) for (let i = 0; i < 20 - ring * 2; i += 1) {
        const a = Math.PI * (0.98 + (i / (19 - ring * 2)) * 0.86); const R = 1 - ring * 0.17;
        const [x, y] = [14 + Math.cos(a) * 100 * R, -4 + Math.sin(a) * 112 * R]; const t = a + (r() - 0.5) * 0.3; const L = 30;
        const [tx, ty] = polar(x, y, L, t); const [p, q] = [Math.sin(t) * 7, Math.cos(t) * 7];
        s += `<path d="M${n(x - p)} ${n(y + q)}L${n(tx)} ${n(ty)}L${n(x + p)} ${n(y - q)}Z" fill="${['#7A5A45', '#8F6C53', '#634634', '#A5826A'][Math.floor(r() * 4)]}"/>`;
    }
    return [
        `<path d="M-90 -4C-96 -80 -40 -122 14 -122C72 -122 108 -76 108 -4Z" fill="${spine}"/>`, s,
        gouache('M44 -2C36 -40 52 -72 84 -74C108 -74 122 -50 146 -34C156 -26 150 -14 138 -12C120 0 80 4 44 -2Z', pale, [36, -76, 120, 80], { dark, seed: 33, count: 30, dir: 0.2, da: 0.12 }),
        gouache('M-88 -6C-60 10 80 10 110 -4C90 -26 -60 -24 -88 -6Z', pale, [-90, -26, 200, 34], { dark, seed: 34, count: 20, dir: 0 }),
        E(62, -74, 14, 15, pale, -20) + E(63, -73, 8, 9, '#D9A07E', -20),
        E(149, -28, 9, 8, INK), eye(108, -46, 6.5), E(96, -26, 10, 7, '#E59A78', 0, 0.6), `<path d="M136 -16Q126 -10 118 -14" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
        E(-44, 4, 17, 8, dark) + E(66, 5, 17, 8, dark),
    ].join('');
}
/** A fawn lying down, head up, seen from the side and looking at you. */
export function fawn(o = {}) {
    const { fur = '#C98B56', dark = '#7E4E2B', pale = '#FBEBD3' } = o;
    const r = rng(41); let spots = '';
    for (let i = 0; i < 20; i += 1) spots += E(30 + (i % 7) * 21 + r() * 10, -88 + Math.floor(i / 7) * 20 + r() * 8, 5 + r() * 2.5, 4 + r() * 2, pale);
    return [
        `<path d="M196 -62C214 -66 226 -52 218 -38C208 -34 198 -38 192 -46Z" fill="${pale}"/>`,
        gouache('M-34 -20C-40 -78 0 -108 60 -112C130 -116 196 -96 204 -48C208 -10 176 4 120 4C60 6 -26 8 -34 -20Z', fur, [-40, -116, 248, 124], { dark, seed: 42, count: 110, dir: 0.25, len: 20 }),
        spots,
        gouache('M118 -46C150 -64 198 -52 200 -18C200 2 170 8 130 6C100 4 96 -30 118 -46Z', fur, [96, -64, 106, 72], { dark, seed: 43, count: 40, dir: 0.8 }),
        gouache('M150 6C110 8 60 10 30 6C24 -4 34 -12 60 -12C100 -14 140 -12 150 6Z', fur, [24, -14, 128, 24], { dark, seed: 44, count: 16, dir: 0 }), E(36, 0, 13, 8, dark),
        gouache('M-62 6C-84 6 -86 -8 -66 -12C-34 -16 0 -14 16 -2C12 8 -30 8 -62 6Z', fur, [-86, -16, 104, 24], { dark, seed: 45, count: 16, dir: 0 }), E(-72, -2, 13, 8, dark),
        gouache('M-52 -20C-60 -80 -52 -140 -30 -186L44 -176C34 -130 44 -90 62 -60C40 -14 -20 0 -52 -20Z', fur, [-60, -186, 122, 184], { dark, seed: 46, count: 60, dir: 1.4, len: 22 }),
        gouache('M-46 -24C-52 -76 -44 -130 -26 -164C-4 -150 4 -110 -2 -72C-6 -40 -20 -16 -46 -24Z', pale, [-52, -164, 60, 146], { dark, seed: 47, count: 26, da: 0.1 }),
        ...[-1, 1].map((m) => `<g transform="translate(0 0) rotate(${m * 6} 0 -226) scale(${m} 1)">${gouache('M44 -240C74 -276 118 -290 142 -276C136 -244 94 -216 52 -216Z', fur, [44, -290, 100, 76], { dark, seed: 48, count: 22, dir: -0.5 })}<path d="M62 -238C84 -262 110 -272 128 -268C120 -248 90 -230 62 -238Z" fill="${pale}"/></g>`),
        gouache('M0 -284C-44 -284 -62 -250 -56 -220C-50 -194 -34 -160 0 -156C34 -160 50 -194 56 -220C62 -250 44 -284 0 -284Z', fur, [-62, -284, 124, 130], { dark, seed: 49, count: 60 }),
        `<path d="M0 -284C-12 -262 -10 -240 0 -224C10 -240 12 -262 0 -284Z" fill="${dark}" opacity=".35"/>`,
        E(0, -178, 27, 23, pale), `<path d="M-13 -190Q0 -196 13 -190Q11 -178 0 -174Q-11 -178 -13 -190Z" fill="${INK}"/>`, mouth(0, -174, 0.8),
        eye(-33, -222, 8), eye(33, -222, 8), `<path d="M-42 -229L-50 -235M42 -229L50 -235" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`, blush(42, -198, '#E28C64', 0.8),
    ].join('');
}
export function owl(o = {}) {
    const { fur = '#8A6B52', dark = '#4E382A', pale = '#F3E2C6', beak = '#E2A23B' } = o;
    let feathers = '';
    for (let j = 0; j < 4; j += 1) for (let i = -2; i <= 2; i += 1) feathers += `<path d="M${n(i * 19 + (j % 2) * 9 - 10)} ${-92 + j * 20}q9 13 18 0" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
    return [
        gouache('M0 -206C-26 -206 -44 -200 -60 -214C-72 -204 -72 -180 -74 -160C-82 -90 -66 2 0 4C66 2 82 -90 74 -160C72 -180 72 -204 60 -214C44 -200 26 -206 0 -206Z', fur, [-82, -214, 164, 218], { dark, seed: 51, count: 100 }),
        gouache('M0 -120C-42 -120 -52 -70 -46 -40C-40 -10 -20 0 0 0C20 0 40 -10 46 -40C52 -70 42 -120 0 -120Z', pale, [-52, -120, 104, 120], { dark, seed: 52, count: 24, da: 0.1 }),
        `<g>${feathers}</g>`,
        gouache('M-72 -140C-96 -100 -90 -40 -58 -18C-48 -60 -52 -110 -72 -140Z', dark, [-96, -140, 50, 124], { light: '#C9A98A', seed: 53, count: 20 }), gouache('M72 -140C96 -100 90 -40 58 -18C48 -60 52 -110 72 -140Z', dark, [46, -140, 50, 124], { light: '#C9A98A', seed: 54, count: 20 }),
        E(-31, -156, 34, 35, pale), E(31, -156, 34, 35, pale), eye(-28, -154, 13), eye(28, -154, 13),
        `<path d="M-9 -146Q0 -152 9 -146Q6 -128 0 -124Q-6 -128 -9 -146Z" fill="${beak}"/>`,
        ...[-24, 24].map((x) => `<path d="M${x - 11} 2v9M${x} 2v11M${x + 11} 2v9" stroke="${beak}" stroke-width="8" stroke-linecap="round"/>`),
    ].join('');
}
export function bird(o = {}) {
    const { fur = '#D65A3A', dark = '#7A2B18', pale = '#F8E3C5' } = o;
    return gouache('M-90 -16C-60 -26 -44 -60 -10 -72C10 -92 48 -90 56 -62C64 -20 20 6 -20 0C-46 -2 -66 -8 -90 -16Z', fur, [-90, -92, 156, 96], { dark, seed: 61, count: 40, dir: 0.4 })
        + `<path d="M56 -50C58 -22 24 4 -14 0C10 -8 26 -30 56 -50Z" fill="${pale}"/><path d="M54 -70L78 -62L56 -54Z" fill="#E2A23B"/><path d="M-46 -26C-30 -56 0 -52 12 -42C4 -18 -24 -12 -46 -26Z" fill="${dark}" opacity=".75"/>${eye(36, -66, 5)}<path d="M-4 0v16M12 -2v18" stroke="${dark}" stroke-width="3.4"/>`;
}

/* ── plants ─────────────────────────────────────────────────────────────── */
export function leaf(x, y, len, a, fill, vein, fat = 0.3) {
    const c = (d, s) => { const [px, py] = polar(x, y, len * d, a); return `${n(px - Math.sin(a) * len * fat * s)} ${n(py + Math.cos(a) * len * fat * s)}`; };
    const [tx, ty] = polar(x, y, len, a);
    return `<path d="M${n(x)} ${n(y)}C${c(0.25, -1)} ${c(0.7, -0.85)} ${n(tx)} ${n(ty)}C${c(0.7, 0.85)} ${c(0.25, 1)} ${n(x)} ${n(y)}Z" fill="${fill}"/>${vein ? `<path d="M${n(x)} ${n(y)}L${c(0.86, 0)}" stroke="${vein}" stroke-width="${n(Math.max(1, len * 0.025))}" fill="none" opacity=".6"/>` : ''}`;
}
/** A frond: a curved rachis with tapering pinnae on both sides, one path. */
export function fern(x, y, len, a, bend, fill, o = {}) {
    const { count = 22, width = 0.34, rib = null, curl = 0 } = o; let cx = x; let cy = y; let ca = a; let d = ''; const spine = [[x, y]];
    for (let i = 1; i <= count; i += 1) {
        [cx, cy] = polar(cx, cy, len / count, ca); ca += bend / count + (i > count * 0.8 ? curl : 0); spine.push([cx, cy]);
        const t = i / count; const L = len * width * Math.sin(Math.PI * Math.min(1, 0.18 + t * 0.84)) * (1 - t * 0.35) + 3;
        for (const s of [-1, 1]) {
            const b = ca + s * (1.15 - t * 0.35); const [tx, ty] = polar(cx, cy, L, b); const [mx, my] = polar(cx, cy, L * 0.45, b); const w = (len / count) * 0.52;
            d += `M${n(cx)} ${n(cy)}Q${n(mx - Math.sin(b) * w)} ${n(my + Math.cos(b) * w)} ${n(tx)} ${n(ty)}Q${n(mx + Math.sin(b) * w)} ${n(my - Math.cos(b) * w)} ${n(cx)} ${n(cy)}Z`;
        }
    }
    return `<path d="${d}" fill="${fill}"/><path d="${smooth(spine, false)}" fill="none" stroke="${rib || fill}" stroke-width="${n(len * 0.012)}" stroke-linecap="round"/>`;
}
/** A stem of round or pointed leaves. */
export function sprig(x, y, len, a, bend, count, size, fill, vein, fat = 0.3) {
    let cx = x; let cy = y; let ca = a; let out = ''; const spine = [[x, y]];
    for (let i = 1; i <= count; i += 1) { [cx, cy] = polar(cx, cy, len / count, ca); ca += bend / count; spine.push([cx, cy]); const k = size * (1 - i / (count * 1.8)); out += leaf(cx, cy, k, ca - 0.85, fill, vein, fat) + leaf(cx, cy, k, ca + 0.85, fill, vein, fat); }
    out += leaf(cx, cy, size * 0.5, ca, fill, vein, fat);
    return `<path d="${smooth(spine, false)}" fill="none" stroke="${vein || fill}" stroke-width="${n(Math.max(1.6, size * 0.05))}" stroke-linecap="round"/>${out}`;
}
/** A cloud of rounded puffs on a flat or soft base, width w. */
export function cloud(x, y, w, seed, flat = true) {
    const r = rng(seed); const k = 5; const p = [];
    let d = `M${n(x)} ${n(y)}`; let cx = x; const parts = Array.from({ length: k }, () => 0.7 + r() * 0.7); const sum = parts.reduce((a, b) => a + b, 0);
    parts.forEach((q, i) => { const step = (q / sum) * w; const h = Math.sin(((i + 0.5) / k) * Math.PI) * w * 0.13; const nx = cx + step; const ny = i === k - 1 ? y : y - h * (0.8 + r() * 0.5); const rad = step * 0.62; d += `A${n(rad)} ${n(rad)} 0 0 1 ${n(nx)} ${n(ny)}`; cx = nx; p.push(nx); });
    return d + (flat ? `Q${n(x + w * 1.06)} ${n(y + w * 0.09)} ${n(x + w * 0.9)} ${n(y + w * 0.09)}H${n(x + w * 0.1)}Q${n(x - w * 0.06)} ${n(y + w * 0.09)} ${n(x)} ${n(y)}Z` : 'Z');
}

/* ── paper layers for the page itself ───────────────────────────────────── */
/* The shadow is its own blurred shape: a filter over the drawing would be
 * redrawn at low resolution by some phones and soften every edge. */
export const BLUR = '<filter id="bl" x="-15%" y="-25%" width="130%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>';
export const cut = (d, fill, dy = 8, op = 0.24, shade = '#3A2618') => `<path d="${d}" fill="${shade}" opacity="${op}" transform="translate(0 ${dy})" filter="url(#bl)"/><path d="${d}" fill="${fill}"/>`;
/** Rolling hills: a closed band from a wavy top edge down to `h`. */
export function hills(w, h, y, amp, seed, k = 5) {
    const r = rng(seed); const p = [];
    for (let i = -1; i <= k + 1; i += 1) p.push([(i / k) * w, y + (r() - 0.5) * 2 * amp]);
    return smooth(p, false) + `V${h}H${n(p[0][0])}Z`;
}
/** A round-headed tree cut from paper. */
export function tree(x, y, s, crown, trunk, seed = 1) {
    return `<path d="M${n(x - 4 * s)} ${n(y)}L${n(x - 2 * s)} ${n(y - 40 * s)}H${n(x + 2 * s)}L${n(x + 4 * s)} ${n(y)}Z" fill="${trunk}"/><path d="${pebble(x, y - 62 * s, 25 * s, 36 * s, seed, 0.05)}" fill="${crown}"/><path d="M${n(x)} ${n(y - 30 * s)}V${n(y - 78 * s)}M${n(x)} ${n(y - 48 * s)}l${n(10 * s)} ${n(-11 * s)}M${n(x)} ${n(y - 58 * s)}l${n(-9 * s)} ${n(-10 * s)}" stroke="${trunk}" stroke-width="${n(1.8 * s)}" fill="none" stroke-linecap="round" opacity=".7"/>`;
}
export function house(x, y, s, wall, roof, door, win = '#FCE3A1') {
    return at(x, y, s, `<path d="M-40 0V-52H40V0Z" fill="${wall}"/><path d="M-50 -48L0 -94L50 -48Z" fill="${roof}"/><path d="M20 -78V-100H32V-66Z" fill="${roof}"/><path d="M-10 0V-22A10 10 0 0 1 10 -22V0Z" fill="${door}"/><path d="M-31 -40h14v14h-14ZM17 -40h14v14h-14Z" fill="${win}"/><path d="M-24 -40v14M-31 -33h14M24 -40v14M17 -33h14" stroke="${roof}" stroke-width="1.6"/>`);
}
