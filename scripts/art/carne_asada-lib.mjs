/* Shared drawing kit of the eight «Carne asada» designs: geometry, lettering
 * and the food itself. Each design passes its own palette and ink, so the same
 * T-bone is glazed enamel in one and a two-colour print in another.
 * Shapes only: no script, no external href, no live text. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LETTERS } from './carne_asada-letters.mjs';

const TPL = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'invitation', 'templates');
export const save = (name, file, w, h, body) => {
    const dir = join(TPL, 'carne-asada-' + name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, file), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">\n${[body].flat(9).join('\n')}\n</svg>\n`);
};
export const TAU = Math.PI * 2;
export const n = (v) => +v.toFixed(1);
export const rng = (seed) => { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const polar = (x, y, r, a) => [x + Math.cos(a) * r, y + Math.sin(a) * r];
export const range = (k, f) => Array.from({ length: k }, (_, i) => f(i));
export const at = (x, y, body, rot = 0, sx = 1, sy = sx) => `<g transform="translate(${n(x)} ${n(y)})${rot ? ` rotate(${n(rot)})` : ''}${sx !== 1 || sy !== 1 ? ` scale(${sx} ${sy})` : ''}">${[body].flat(9).join('')}</g>`;
export const P = (d, fill, more = '') => `<path d="${d}" fill="${fill}"${more ? ' ' + more : ''}/>`;
export const L = (d, stroke, w, more = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more ? ' ' + more : ''}/>`;
export const C = (x, y, r, fill, more = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${more ? ' ' + more : ''}/>`;
export const O = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${more ? ' ' + more : ''}/>`;
export const R = (x, y, w, h, fill, rx = 0, more = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}"${rx ? ` rx="${rx}"` : ''}${more ? ' ' + more : ''}/>`;
export const ink = (S) => (S && S.ink ? `stroke="${S.ink}" stroke-width="${S.sw || 4}" stroke-linejoin="round"` : '');

/** Smooth curve through points. `[x, y, 1]` is a hard corner. */
export function curve(pts, closed = true, k = 1 / 6) {
    const c = pts.length; const g = (i) => pts[closed ? (i + c) % c : Math.max(0, Math.min(c - 1, i))];
    let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
    for (let i = 0; i < (closed ? c : c - 1); i += 1) {
        const [a, b, e, f] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
        const t1 = b[2] ? [0, 0] : [(e[0] - a[0]) * k, (e[1] - a[1]) * k]; const t2 = e[2] ? [0, 0] : [(f[0] - b[0]) * k, (f[1] - b[1]) * k];
        d += `C${n(b[0] + t1[0])} ${n(b[1] + t1[1])} ${n(e[0] - t2[0])} ${n(e[1] - t2[1])} ${n(e[0])} ${n(e[1])}`;
    }
    return d + (closed ? 'Z' : '');
}
export const wob = (x, y, rx, ry, k, amp, seed) => { const r = rng(seed); return curve(range(k, (i) => { const m = 1 + (r() - 0.5) * amp; const a = (i / k) * TAU; return [x + Math.cos(a) * rx * m, y + Math.sin(a) * ry * m]; })); };

/* ── lettering ──────────────────────────────────────────────────────────── */
export const widthOf = (text, face, size, track = 0) => [...text].reduce((s, ch) => s + (ch === ' ' ? 260 : LETTERS[face][ch][0]) * size / 1000 + track, -track);
/** A line of capitals centred on x (or from x when `left`). */
export function letters(text, x, y, size, face, fill, o = {}) {
    const track = o.track || 0; let cx = o.left ? x : x - widthOf(text, face, size, track) / 2; let out = '';
    for (const ch of text) {
        const g = ch === ' ' ? [260, ''] : LETTERS[face][ch];
        if (g[1]) out += `<path transform="translate(${n(cx)} ${n(y)}) scale(${n(size) / 1000})" d="${g[1]}"/>`;
        cx += g[0] * size / 1000 + track;
    }
    return `<g fill="${fill}"${o.more ? ' ' + o.more : ''}>${out}</g>`;
}
/** Capitals around a circle, centred on angle `mid` (degrees, -90 is the top). */
export function arcLetters(text, x, y, r, mid, size, face, fill, o = {}) {
    const track = o.track || 0; const s = o.inside ? -1 : 1; const total = widthOf(text, face, size, track); let run = -total / 2; let out = '';
    for (const ch of text) {
        const g = ch === ' ' ? [260, ''] : LETTERS[face][ch]; const w = g[0] * size / 1000;
        const a = mid * Math.PI / 180 + s * (run + w / 2) / r; const [px, py] = polar(x, y, r, a);
        if (g[1]) out += `<path transform="translate(${n(px)} ${n(py)}) rotate(${n(a * 180 / Math.PI + s * 90)}) translate(${n(-w / 2)} 0) scale(${size / 1000})" d="${g[1]}"/>`;
        run += w + track;
    }
    return `<g fill="${fill}">${out}</g>`;
}

/* ── the food ───────────────────────────────────────────────────────────── */
export const FOOD = { fat: '#F6DDB6', fat2: '#E9BE86', meat: '#9C3B22', meat2: '#7A2716', char: '#3B130B', shine: '#D9774A', bone: '#FFF3DA', green: '#4F8A3C', green2: '#2F6229', lime: '#A9CF4B', white: '#FFF8E8', corn: '#F3B62E', corn2: '#D98A1B', red: '#D2341F', red2: '#9E1E12', masa: '#F5DDA6', toast: '#C08140' };

/** T-bone, 400 × 440 around 0,0. */
export function tbone(S = {}) {
    const f = { ...FOOD, ...S.f };
    const body = [[-20, -205], [90, -200], [165, -130], [178, -20], [150, 70], [95, 130], [55, 205], [-5, 222], [-45, 175], [-70, 105], [-130, 70], [-178, 0], [-182, -90], [-120, -175]];
    const inner = body.map(([x, y]) => [x * 0.88, y * 0.89]);
    const marks = range(7, (i) => `M${-175 + i * 62} 190L${-75 + i * 62} -215`).join('');
    const id = 'tb' + (S.id || 0);
    return [
        P(curve(body), f.fat, ink(S)), P(curve(inner), f.meat),
        P(curve([[-150, -10], [-140, -90], [-90, -145], [-30, -165], [-45, -100], [-60, -40], [-70, 40], [-115, 40]]), f.shine, 'opacity=".35"'),
        `<clipPath id="${id}"><path d="${curve(inner)}"/></clipPath><g clip-path="url(#${id})">${L(marks, f.char, 15, 'opacity=".85"')}</g>`,
        // the bone: a T whose stem runs down the cut
        P(curve([[-98, -178], [-30, -170], [60, -182], [78, -160], [70, -138], [20, -128], [2, -100], [2, 0], [14, 90], [22, 160], [4, 186], [-18, 164], [-24, 90], [-30, 0], [-34, -98], [-52, -124], [-96, -136], [-112, -158]]), f.bone, ink(S)),
        L('M-14 -96L-10 60', f.fat2, 6), C(-14, -140, 9, f.fat2),
    ].join('');
}
/** Arrachera: a long, grained skirt steak, 520 × 170. */
export function skirt(S = {}, seed = 3) {
    const f = { ...FOOD, ...S.f }; const r = rng(seed);
    const top = range(9, (i) => [-255 + i * 64, -66 - Math.sin(i * 0.8 + seed) * 17 - (i % 7 ? r() * 10 : -26)]);
    const bot = range(9, (i) => [255 - i * 64, 68 + Math.sin(i * 0.9 + seed) * 15 + (i % 7 ? r() * 10 : -26)]);
    const id = 'sk' + seed; const d = curve([...top, ...bot]);
    return [P(d, f.meat, ink(S)), `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`,
        P(curve(top.map(([x, y]) => [x, y + 8]).concat(top.slice().reverse().map(([x, y]) => [x, y + 34]))), f.shine, 'opacity=".4"'),
        L(range(26, (i) => { const x = -262 + i * 21; return `M${x} ${n(-50 + r() * 40)}q${n(6 + r() * 8)} 20 ${n(r() * 10)} ${n(36 + r() * 40)}`; }).join(''), f.meat2, 4),
        L(range(6, (i) => `M${-250 + i * 98} 110L${-180 + i * 98} -110`).join(''), f.char, 15, 'opacity=".85"'), '</g>'].join('');
}
/** Cebollita cambray, bulb at 0,0, stalks up to -330. */
export function onion(S = {}, bend = 0) {
    const f = { ...FOOD, ...S.f }; const st = (dx, w, fill) => P(`M${-w} -52C${-w + bend * 0.3} -150 ${dx + bend - w} -230 ${dx + bend * 1.6} -330C${dx + bend + w * 1.6} -230 ${w + bend * 0.4} -150 ${w} -52Z`, fill, ink(S));
    return [st(-44, 11, f.green2), st(46, 11, f.green2), st(2, 13, f.green),
        P('M0 -70C24 -62 20 -44 40 -26C64 -2 50 44 0 46C-50 44 -64 -2 -40 -26C-20 -44 -24 -62 0 -70Z', f.white, ink(S)),
        L('M-12 -48C-34 -18 -32 14 -12 34M12 -48C34 -18 32 14 12 34M0 -52V30', f.lime, 4, 'opacity=".75"'),
        L('M-30 6L22 -30M-24 30L36 -10', f.char, 7, 'opacity=".55"'), L('M-6 46l-8 16M0 46v20M6 46l8 15', f.fat2, 4)].join('');
}
export function chile(S = {}, color, dark) {
    const f = { ...FOOD, ...S.f }; const c = color || f.green; const k = dark || f.green2;
    return [P('M-12 -96C34 -108 52 -60 44 -6C36 52 8 96 -34 128C-22 84 -34 50 -38 0C-42 -46 -40 -86 -12 -96Z', c, ink(S)),
        L('M20 -72C32 -40 26 6 10 40', '#fff', 7, 'opacity=".35"'), L('M-18 -20l20 12M-22 20l22 12', f.char, 7, 'opacity=".5"'),
        P('M-34 -84C-26 -112 24 -118 34 -84C18 -92 -14 -92 -34 -84Z', k, ink(S)), L('M0 -104C2 -124 12 -134 24 -140', k, 11)].join('');
}
/** An ear of corn, 130 × 420, upright. */
export function elote(S = {}, seed = 5) {
    const f = { ...FOOD, ...S.f }; const r = rng(seed); const id = 'el' + seed; let k = '';
    for (let i = -4; i <= 4; i += 1) for (let j = 0; j < 17; j += 1) k += R(i * 15 - 7, -190 + j * 22 + (i % 2) * 11, 13.5, 19, r() < 0.16 ? f.char : r() < 0.45 ? f.corn2 : f.corn, 6);
    const d = 'M0 -205C46 -190 62 -90 60 20C58 120 40 180 0 188C-40 180 -58 120 -60 20C-62 -90 -46 -190 0 -205Z';
    return [P('M-20 170C-90 110 -92 20 -74 -40C-50 30 -30 110 0 176Z M20 170C90 110 92 20 74 -40C50 30 30 110 0 176Z', f.green, ink(S)), P(d, f.corn2, ink(S)),
        `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${k}${R(-60, -210, 34, 420, f.char, 0, 'opacity=".16"')}</g>`,
        P('M-14 180C-60 130 -66 80 -60 40C-34 90 -10 130 0 190C10 130 34 90 60 40C66 80 60 130 14 180L8 236H-8Z', f.lime, ink(S))].join('');
}
export function chorizo(S = {}, k = 3) {
    const f = { ...FOOD, ...S.f };
    return range(k, (i) => { const y = (i - (k - 1) / 2) * 128; const s = i % 2 ? 1 : -1; return [
        P(`M-34 ${y - 50}C-26 ${y - 72} 26 ${y - 72} 34 ${y - 50}Q${34 + s * 18} ${y} 34 ${y + 50}C26 ${y + 72} -26 ${y + 72} -34 ${y + 50}Q${-34 + s * 18} ${y} -34 ${y - 50}Z`, f.red2, ink(S)),
        L(`M${-18 + s * 4} ${y - 40}Q${-18 + s * 12} ${y} ${-18 + s * 4} ${y + 38}`, f.shine, 9, 'opacity=".8"'),
        L(`M${-4 + s * 8} ${y - 26}l30 -12M${-4 + s * 10} ${y + 8}l32 -12M${-4 + s * 8} ${y + 42}l28 -12`, f.char, 7, 'opacity=".7"')].join(''); }).join('');
}
/** A grilled cactus paddle with its fringe cuts. */
export function paddle(S = {}, marks = true) {
    const f = { ...FOOD, ...S.f }; const d = 'M0 170C-34 168 -34 130 -56 88C-104 12 -92 -150 0 -158C92 -150 104 12 56 88C34 130 34 168 0 170Z';
    return [P(d, f.green, ink(S)), P('M-20 140C-34 110 -70 40 -66 -30C-62 -90 -40 -130 -6 -140C-44 -80 -40 20 -20 140Z', f.lime, 'opacity=".35"'),
        ...range(15, (i) => { const y = -116 + Math.floor(i / 3) * 46; const x = (i % 3 - 1) * 42 + (Math.floor(i / 3) % 2 ? 12 : -8); return L(`M${x - 6} ${y - 5}l6 6l6 -6`, f.green2, 4); }),
        marks ? L('M-70 -40L40 -120M-78 20L74 -84M-56 74L74 -14', f.char, 11, 'opacity=".7"') : ''].join('');
}
export function tortilla(rad, S = {}, seed = 1) {
    const f = { ...FOOD, ...S.f }; const r = rng(seed);
    return [P(wob(0, 0, rad, rad, 18, 0.045, seed), f.masa, ink(S)), P(wob(-rad * 0.05, -rad * 0.05, rad * 0.87, rad * 0.87, 16, 0.05, seed + 9), '#fff', 'opacity=".22"'),
        ...range(13, () => { const [x, y] = polar(0, 0, Math.sqrt(r()) * rad * 0.8, r() * TAU); const s = rad * (0.04 + r() * 0.1); return P(wob(x, y, s * 1.3, s, 7, 0.5, Math.floor(r() * 999)), f.toast, `opacity="${n(0.35 + r() * 0.5)}"`); })].join('');
}
export function lime(rad, S = {}) {
    const f = { ...FOOD, ...S.f };
    return [C(0, 0, rad, f.green, ink(S)), C(0, 0, rad * 0.88, '#F1F5C9'), ...range(9, (i) => { const a = i * TAU / 9; const p = (d, t) => polar(0, 0, rad * d, a + t).map(n).join(' '); return P(`M${p(0.1, 0.3)}L${p(0.74, 0.07)}Q${p(0.86, 0.34)} ${p(0.74, 0.62)}Z`, f.lime); }), L(`M${n(-rad * 0.45)} ${n(-rad * 0.35)}Q${n(-rad * 0.2)} ${n(-rad * 0.6)} ${n(rad * 0.1)} ${n(-rad * 0.6)}`, '#fff', rad * 0.07, 'opacity=".6"')].join('');
}
export function avocado(S = {}) {
    const f = { ...FOOD, ...S.f };
    const d = (k) => `M0 ${-120 * k}C${34 * k} ${-118 * k} ${36 * k} ${-60 * k} ${62 * k} ${-14 * k}C${98 * k} ${56 * k} ${56 * k} ${116 * k} 0 ${116 * k}C${-56 * k} ${116 * k} ${-98 * k} ${56 * k} ${-62 * k} ${-14 * k}C${-36 * k} ${-60 * k} ${-34 * k} ${-118 * k} 0 ${-120 * k}Z`;
    return [P(d(1), '#2C3B1E', ink(S)), P(d(0.9), '#9DBF4A'), P(d(0.78), '#E8E69A'), C(0, 40, 40, '#7A4422'), O(-12, 26, 13, 9, '#C68A5B', 'opacity=".8"')].join('');
}
export function radish(S = {}) {
    const f = { ...FOOD, ...S.f };
    return [P('M-6 -34C-40 -60 -44 -110 -26 -138C-10 -116 -2 -80 0 -40C6 -86 20 -118 44 -132C52 -98 36 -58 6 -32Z', f.green, ink(S)), P('M0 -44C44 -44 56 -4 34 28C20 48 8 50 2 86C-6 50 -20 48 -34 28C-56 -4 -44 -44 0 -44Z', '#D92B5A', ink(S)), L('M-26 -14Q-20 -30 -4 -32', '#fff', 7, 'opacity=".6"')].join('');
}
export function cilantro(S = {}, seed = 2) {
    const f = { ...FOOD, ...S.f }; const r = rng(seed); const leafy = (x, y, s, a) => at(x, y, P('M0 4C-10 -4 -26 0 -28 -14C-38 -26 -24 -38 -14 -32C-14 -48 14 -48 14 -32C24 -38 38 -26 28 -14C26 0 10 -4 0 4Z', r() < 0.5 ? f.green : f.green2, ink(S)), a, s);
    return [L('M0 110C4 50 -6 10 0 -40M0 50C20 26 40 14 56 6M-1 20C-22 0 -38 -8 -56 -10', f.green2, 6), leafy(0, -40, 1.15, 0), leafy(58, 2, 0.95, 50), leafy(-58, -14, 0.95, -50), leafy(26, -8, 0.7, 30)].join('');
}
/** Molcajete seen from above, radius ~170, with its salsa and pestle. */
export function molcajete(S = {}, salsa = '#C8321C', seed = 8) {
    const f = { ...FOOD, ...S.f }; const r = rng(seed);
    const stone = S.stone || ['#4A4643', '#6B6560', '#332F2D'];
    return [...[0.6, 2.6, 4.8].map((a) => { const [x, y] = polar(0, 0, 160, a); return C(x, y, 40, stone[2], ink(S)); }), P(wob(0, 0, 172, 170, 22, 0.035, seed), stone[0], ink(S)), P(wob(0, 0, 146, 144, 20, 0.03, seed + 1), stone[2]),
        ...range(70, () => { const [x, y] = polar(0, 0, 148 + r() * 20, r() * TAU); return C(x, y, 1.5 + r() * 3.2, r() < 0.5 ? stone[1] : stone[2]); }),
        P(wob(4, 6, 126, 122, 18, 0.06, seed + 2), salsa), P(wob(-20, -26, 70, 48, 12, 0.2, seed + 3), '#fff', 'opacity=".13"'),
        ...range(46, () => { const [x, y] = polar(4, 6, Math.sqrt(r()) * 108, r() * TAU); const k = r(); return k < 0.45 ? O(x, y, 5, 3.4, '#FFE3A1', `transform="rotate(${n(r() * 180)} ${n(x)} ${n(y)})"`) : k < 0.72 ? P(wob(x, y, 9, 7, 6, 0.5, Math.floor(r() * 999)), f.green) : P(wob(x, y, 11, 8, 6, 0.4, Math.floor(r() * 999)), k < 0.88 ? '#fff' : f.char, 'opacity=".75"'); }),
        at(70, -64, [P('M-30 34C-44 4 -30 -92 0 -104C30 -92 44 4 30 34C18 52 -18 52 -30 34Z', stone[1], ink(S)), L('M-14 -60C-18 -30 -20 0 -14 24', '#fff', 8, 'opacity=".25"'), ...range(14, () => C(-20 + r() * 40, -70 + r() * 100, 2.4, stone[2]))], 38)].join('');
}
/** A lying bottle, 130 × 470, cap at the top. */
export function bottle(S = {}, o = {}) {
    const g = o.glass || '#7A3A12'; const dk = o.dark || '#4C1F08'; const lb = o.label || '#F7E9C8'; const b2 = o.band || '#C2281C';
    const d = 'M-22 -214H22V-130C22 -92 64 -76 64 -22V196Q64 226 34 226H-34Q-64 226 -64 196V-22C-64 -76 -22 -92 -22 -130Z'; const id = 'bt' + (o.id || 0);
    return [P(d, g, ink(S)), `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`, R(26, -220, 50, 460, dk, 0, 'opacity=".55"'), R(-70, 4, 140, 148, lb), R(-70, 4, 140, 16, b2), R(-70, 136, 140, 16, b2),
        P('M0 34L38 78L0 122L-38 78Z', b2), P('M0 56L20 78L0 100L-20 78Z', lb), R(-22, -176, 44, 30, b2), '</g>', L('M-46 -8V180M-12 -200V-132', '#fff', 9, 'opacity=".45"'),
        o.open ? '' : R(-27, -236, 54, 30, o.cap || '#E9B63A', 7, ink(S)), o.open ? '' : L('M-14 -232v22M0 -232v22M14 -232v22', '#000', 3, 'opacity=".25"')].join('');
}
/** A crimped cap of radius r: teeth, face, and whatever the caller puts on it. */
export function cap(rad, face, rim, dark, inner = '', S = {}) {
    const k = 21; let d = '';
    for (let i = 0; i < k; i += 1) { const a = i * TAU / k; const p = (m, t) => polar(0, 0, rad * m, a + t).map(n).join(' '); d += `${i ? 'L' : 'M'}${p(0.925, 0)}Q${p(1.055, 0.045)} ${p(1, 0.15)}Q${p(1.055, 0.255)} ${p(0.925, TAU / k)}`; }
    return [P(d + 'Z', rim, ink(S)), L(range(k, (i) => { const [a, b] = [polar(0, 0, rad * 0.84, i * TAU / k), polar(0, 0, rad * 0.93, i * TAU / k)]; return `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`; }).join(''), dark, rad * 0.035), C(0, 0, rad * 0.83, dark), C(0, 0, rad * 0.8, face), inner,
        L(`M${n(-rad * 0.6)} ${n(-rad * 0.32)}A${n(rad * 0.68)} ${n(rad * 0.68)} 0 0 1 ${n(-rad * 0.1)} ${n(-rad * 0.67)}`, '#fff', rad * 0.065, 'opacity=".6"')].join('');
}
/** Flame, base at 0,0, about 200 × 300. */
export const flame = (a = '#E8431F', b = '#F88A24', c = '#FFD45C', S = {}) => [
    P('M-6 0C-84 -4 -112 -70 -84 -132C-74 -154 -62 -164 -60 -196C-34 -178 -26 -158 -26 -138C-2 -176 6 -226 -20 -290C52 -250 72 -188 62 -138C76 -148 82 -162 82 -182C118 -128 112 -8 -6 0Z', a, ink(S)),
    P('M-2 -4C-58 -8 -74 -54 -54 -98C-46 -114 -40 -118 -36 -136C-20 -122 -16 -108 -16 -96C8 -122 22 -156 12 -196C48 -160 52 -124 44 -92C54 -98 58 -106 60 -118C82 -76 66 -8 -2 -4Z', b),
    P('M0 -6C-34 -8 -42 -38 -26 -64C-14 -82 4 -92 4 -124C34 -92 40 -8 0 -6Z', c)].join('');
export function coal(rad, seed, hot = true) {
    const r = rng(seed); const pts = range(8, (i) => polar(0, 0, rad * (0.76 + r() * 0.3), (i + r() * 0.5) * TAU / 8)); const d = 'M' + pts.map((p) => p.map(n).join(' ')).join('L') + 'Z'; const c = [(r() - 0.5) * rad * 0.4, (r() - 0.5) * rad * 0.4];
    const tones = hot ? ['#5A1408', '#B22A0C', '#2A0D08', '#E2520F', '#3A1009'] : ['#2A2523', '#3A3431', '#1C1817', '#474039', '#241F1D'];
    return [`<path d="${d}" fill="${tones[0]}" stroke="${hot ? '#FF8A1E' : '#0F0C0B'}" stroke-width="${n(rad * 0.09)}" stroke-linejoin="round"/>`,
        ...pts.map((p, i) => { const q = pts[(i + 1) % 8]; return `<path d="M${n(p[0] * 0.92)} ${n(p[1] * 0.92)}L${n(q[0] * 0.92)} ${n(q[1] * 0.92)}L${n(c[0])} ${n(c[1])}Z" fill="${tones[Math.floor(r() * 5)]}"/>`; }),
        ...range(4, () => { const [x, y] = polar(0, 0, r() * rad * 0.7, r() * TAU); return P(wob(x, y, rad * 0.16, rad * 0.08, 6, 0.6, Math.floor(r() * 999)), hot ? '#CFC3B8' : '#6B625B', 'opacity=".45"'); })].join('');
}
export function ice(s, seed, tone = ['#FFFFFF', '#DDF3FA', '#B9E2F0', '#8CCBE0']) {
    const r = rng(seed); const q = (x, y) => [x * s + (r() - 0.5) * s * 0.18, y * s + (r() - 0.5) * s * 0.18]; const a = [q(-0.9, -0.55), q(0.15, -0.95), q(0.95, -0.4), q(0.9, 0.55), q(-0.1, 0.95), q(-0.95, 0.4)]; const m = q(0, 0);
    const f = (i, j, k, c, o = 1) => `<path d="M${[a[i], a[j], a[k], m].map((p) => p.map(n).join(' ')).join('L')}Z" fill="${c}" stroke="${c}" stroke-width="${n(s * 0.16)}" stroke-linejoin="round" opacity="${o}"/>`;
    return [f(0, 1, 2, tone[1]), f(2, 3, 4, tone[3]), f(4, 5, 0, tone[2]), L(`M${n(a[0][0] * 0.8)} ${n(a[0][1] * 0.8)}L${n(a[1][0] * 0.8)} ${n(a[1][1] * 0.8)}`, '#fff', n(s * 0.09)), L(`M${n(m[0])} ${n(m[1])}L${n(a[4][0] * 0.8)} ${n(a[4][1] * 0.8)}M${n(m[0])} ${n(m[1])}L${n(a[2][0] * 0.8)} ${n(a[2][1] * 0.8)}M${n(m[0])} ${n(m[1])}L${n(a[0][0] * 0.8)} ${n(a[0][1] * 0.8)}`, '#fff', n(s * 0.05), 'opacity=".85"')].join('');
}
/** Tongs, 90 × 420, tips at the bottom. */
export const tongs = (c = '#C9CCD0', d = '#7E848C', S = {}) => [L('M-6 -200C-52 -60 -46 80 -14 200M6 -200C52 -60 46 80 14 200', S.ink || d, 26), L('M-6 -200C-52 -60 -46 80 -14 200M6 -200C52 -60 46 80 14 200', c, 15), P('M-26 180L-6 176L-2 224L-12 214L-18 226L-24 212L-34 218ZM26 180L6 176L2 224L12 214L18 226L24 212L34 218Z', c, ink(S)), C(0, -202, 17, d, ink(S))].join('');

/* ── the north ──────────────────────────────────────────────────────────── */
export function saguaro(h, fill, dark, S = {}) {
    const w = h * 0.13;
    return [P(`M${-w} 0V${-h + w}a${w} ${w} 0 0 1 ${2 * w} 0V0Z`, fill, ink(S)),
        P(`M${-w * 0.6} ${-h * 0.3}H${-w * 2.3}Q${-w * 3.6} ${-h * 0.3} ${-w * 3.6} ${-h * 0.46}V${-h * 0.62}a${w * 0.65} ${w * 0.65} 0 0 1 ${w * 1.3} 0V${-h * 0.48}Q${-w * 2.3} ${-h * 0.43} ${-w * 1.9} ${-h * 0.43}H${-w * 0.6}Z`, fill, ink(S)),
        P(`M${w * 0.6} ${-h * 0.42}H${w * 2}Q${w * 3.3} ${-h * 0.42} ${w * 3.3} ${-h * 0.58}V${-h * 0.8}a${w * 0.62} ${w * 0.62} 0 0 0 ${-w * 1.24} 0V${-h * 0.6}Q${w * 2.05} ${-h * 0.55} ${w * 1.7} ${-h * 0.55}H${w * 0.6}Z`, fill, ink(S)),
        dark ? L(`M${n(-w * 0.45)} -4V${n(-h * 0.9)}M${n(w * 0.05)} -4V${n(-h * 0.95)}M${n(w * 0.52)} -4V${n(-h * 0.9)}`, dark, n(w * 0.13)) : ''].join('');
}
export function nopalera(s, fills, dots, fruit, seed = 4, S = {}) {
    const r = rng(seed); const pad = (x, y, k, a, f) => at(x, y, [P('M0 10C-46 0 -78 -60 -66 -122C-54 -176 54 -176 66 -122C78 -60 46 0 0 10Z', f, ink(S)), ...range(9, (i) => L(`M${(i % 3 - 1) * 30 - 5} ${-46 - Math.floor(i / 3) * 36}l5 5l5 -5`, dots, 4))], a, k);
    const tuna = (x, y, a) => at(x, y, P('M0 4C-18 0 -20 -30 -12 -38H12C20 -30 18 0 0 4Z', fruit, ink(S)), a);
    return at(0, 0, [pad(-60, -140, 0.8, -46, fills[1]), pad(56, -150, 0.85, 40, fills[1]), pad(56 * 0.3, -290, 0.55, 24, fills[0]), pad(0, -176, 0.8, -6, fills[1]), pad(0, 0, 1.15, 0, fills[0]), pad(-128, -226, 0.6, -20, fills[0]), pad(138, -238, 0.62, 12, fills[0]), tuna(-44, -300, -24), tuna(-18, -308, -8), tuna(-154, -318, -26), tuna(-128, -328, -4), tuna(152, -340, 10), tuna(170, -330, 30), tuna(68, -372, 34), tuna(r() + 48, -380, 12)], 0, s);
}
export const agave = (s, fills, S = {}) => at(0, 0, range(15, (i) => { const j = [0, 14, 1, 13, 2, 12, 3, 11, 4, 10, 5, 9, 6, 8, 7][i]; const a = Math.PI + (j + 0.5) * Math.PI / 15; const len = 0.72 + 0.32 * Math.sin((j + 0.5) * Math.PI / 15); const c = (d, w) => polar(...polar(0, 0, len * d * 200, a), w * 200, a + Math.PI / 2).map(n).join(' '); return P(`M${c(0, -0.07)}Q${c(0.45, -0.17)} ${c(1, 0)}Q${c(0.45, 0.17)} ${c(0, 0.07)}Z`, fills[j % fills.length], ink(S)); }), 0, s);
/** Sombrero norteño, 420 wide, brim at 0. */
export const hat = (c, d, band, S = {}) => [P('M-210 -34C-150 -6 -110 20 0 22C110 20 150 -6 210 -34C196 24 100 62 0 62C-100 62 -196 24 -210 -34Z', c, ink(S)), P('M-112 6C-108 -80 -92 -150 -46 -160C-20 -166 -10 -142 0 -142C10 -142 20 -166 46 -160C92 -150 108 -80 112 6C60 28 -60 28 -112 6Z', c, ink(S)), P('M-112 6C-111 -14 -109 -30 -107 -44C-50 -24 50 -24 107 -44C109 -30 111 -14 112 6C60 28 -60 28 -112 6Z', band, ink(S)), L('M-26 -140C-34 -110 -30 -80 -20 -60M34 -142C38 -112 34 -88 26 -66', d, 7, 'opacity=".6"'), P('M-196 -10C-120 40 120 40 196 -10C150 44 80 62 0 62C-80 62 -150 44 -196 -10Z', d, 'opacity=".35"')].join('');
/** The cow of the butcher's chart, facing left, 1000 × 640. */
export const COW = [[214, 116], [300, 122], [370, 112], [470, 132], [600, 140], [720, 130], [830, 126], [884, 160], [902, 250], [890, 330], [872, 392], [882, 440], [870, 500], [872, 560], [880, 604, 1], [822, 604, 1], [826, 560], [816, 500], [806, 450], [762, 410], [700, 430], [600, 456], [490, 456], [428, 420], [424, 480], [416, 550], [424, 604, 1], [366, 604, 1], [372, 550], [362, 470], [346, 420], [292, 392], [254, 330], [222, 282], [180, 288], [130, 296], [84, 304], [56, 286], [54, 258], [80, 234], [116, 190], [146, 140], [172, 116]];
export const steer = (S, body, far) => [P('M770 380C800 420 760 470 772 520L764 604H714L722 520C716 470 700 440 706 396Z M480 420C500 470 486 520 492 604H440L444 520L430 420Z', far, ink(S)), P(curve(COW), body, ink(S))].join('');
export const steerFace = (c, light, S = {}) => [P('M206 126C196 84 214 52 256 40C240 70 246 96 246 122Z', light, ink(S)), P('M168 122C140 112 116 84 124 48C140 74 166 80 190 104Z', light, ink(S)), P('M226 140C262 126 300 134 318 160C288 180 246 176 222 160Z', c, ink(S)), O(140, 190, 8, 10, S.ink || '#222'), O(74, 262, 7, 5, S.ink || '#222'), L('M70 288C90 288 104 282 114 272', S.ink || '#222', 6), L('M884 150C930 170 938 260 932 380', S.ink || '#222', 14), P('M932 366C954 400 950 440 930 470C914 436 912 400 932 366Z', S.ink || '#222')].join('');
export function ball(rad, a = '#fff', b = '#1c1c1c', S = {}) {
    const pent = (x, y, r, rot, sq = 1, t = 0) => at(x, y, P('M' + range(5, (i) => polar(0, 0, r, rot + i * TAU / 5).map(n).join(' ')).join('L') + 'Z', b), t, sq, 1); const id = 'ba' + Math.round(rad);
    return [C(0, 0, rad, a, ink(S)), `<clipPath id="${id}"><circle r="${rad}"/></clipPath><g clip-path="url(#${id})">`, L(range(5, (i) => { const g = -Math.PI / 2 + i * TAU / 5; const [p, q] = [polar(0, 0, rad * 0.34, g), polar(0, 0, rad * 0.72, g)]; const [u, v] = [polar(0, 0, rad * 0.8, g + TAU / 10), polar(0, 0, rad * 0.72, g + TAU / 5)]; return `M${p.map(n)}L${q.map(n)}L${u.map(n)}L${v.map(n)}M${u.map(n)}L${polar(0, 0, rad, g + TAU / 10).map(n)}`; }).join(''), b, n(rad * 0.045)), pent(0, 0, rad * 0.35, -Math.PI / 2), ...range(5, (i) => { const g = -Math.PI / 2 + i * TAU / 5; const [x, y] = polar(0, 0, rad * 0.93, g); return pent(x, y, rad * 0.3, Math.PI, 0.62, g * 180 / Math.PI); }), '</g>', C(-rad * 0.35, -rad * 0.4, rad * 0.22, '#fff', 'opacity=".25"')].join('');
}
