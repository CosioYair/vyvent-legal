/* AUTHORING SCRIPT — artwork for Sobre lacrado, Hacienda and Portada.
 *
 *   node scripts/make-wedding-collection-2-art.mjs
 *
 * Writes self-contained SVG (shapes only: no script, no external href, no font)
 * into each template's own directory. The output is committed; nothing at
 * runtime runs this. Every scatter comes from a seeded generator, so a re-run
 * reproduces the files byte for byte. `hero-default.svg` is the authoring
 * source of `hero-default.jpg`, which is what the page and the app use.
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TPL = join(dirname(fileURLToPath(import.meta.url)), '..', 'invitation', 'templates');
const save = (dir, name, w, h, body) => writeFileSync(join(TPL, dir, name),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">\n${body}\n</svg>\n`);
const n = (v) => +v.toFixed(1);
/* mulberry32 — an LCG's consecutive values fall on lines, which left holes in the scatters. */
const rng = (seed) => { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const TAU = Math.PI * 2;
const polar = (x, y, r, a) => [n(x + Math.cos(a) * r), n(y + Math.sin(a) * r)];

/* ── shared botany ──────────────────────────────────────────────────────── */

/** One ruffled petal, root at (x,y), pointing along `a`. */
function petal(x, y, len, width, a, r) {
    const p = (d, s) => { const [px, py] = polar(x, y, d * len, a); return [n(px - Math.sin(a) * s * width), n(py + Math.cos(a) * s * width)]; };
    const w1 = 0.5 + r() * 0.12; const w2 = 0.5 + r() * 0.12; const dip = 0.9 + r() * 0.06;
    return `M${x} ${y} C${p(0.25, -w1)} ${p(0.75, -w1 * 1.25)} ${p(0.97, -0.28)} Q${p(1.08, -0.12)} ${p(dip, 0.02)} Q${p(1.09, 0.14)} ${p(0.95, 0.3)} C${p(0.72, w2 * 1.25)} ${p(0.25, w2)} ${x} ${y}Z`;
}

/** An engraved peony: rings of petals, outer to inner, each with hatching. */
function peony(x, y, R, seed, fills, stroke, sw) {
    const r = rng(seed); const out = [];
    const rings = [[1, 9, 0.62], [0.82, 8, 0.6], [0.64, 7, 0.56], [0.46, 6, 0.5], [0.29, 5, 0.4]];
    rings.forEach(([k, count, w], ri) => {
        const off = r() * TAU;
        for (let i = 0; i < count; i += 1) {
            const a = off + (i / count) * TAU + (r() - 0.5) * 0.16;
            const L = R * k * (0.94 + r() * 0.12);
            out.push(`<path d="${petal(x, y, L, L * w * 1.35, a, r)}" fill="${fills[ri % fills.length]}" stroke="${stroke}" stroke-width="${sw}"/>`);
            for (const s of [-0.16, 0, 0.16]) {
                const [x1, y1] = polar(x, y, L * 0.66, a + s); const [x2, y2] = polar(x, y, L * (0.84 + r() * 0.06), a + s * 1.15);
                out.push(`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${stroke}" stroke-width="${n(sw * 0.6)}" opacity=".5"/>`);
            }
        }
    });
    for (let i = 0; i < 9; i += 1) { const [cx, cy] = polar(x, y, R * 0.09 * r() * 1.6, r() * TAU); out.push(`<circle cx="${cx}" cy="${cy}" r="${n(R * 0.022)}" fill="${stroke}"/>`); }
    return out.join('\n');
}

function leaf(x, y, len, a, fill, stroke, sw, fat = 0.34) {
    const [tx, ty] = polar(x, y, len, a);
    const c = (d, s) => { const [px, py] = polar(x, y, len * d, a); return `${n(px - Math.sin(a) * len * fat * s)} ${n(py + Math.cos(a) * len * fat * s)}`; };
    let v = '';
    for (const d of [0.3, 0.48, 0.66]) {
        const [mx, my] = polar(x, y, len * d, a);
        for (const s of [-1, 1]) { const [ex, ey] = polar(mx, my, len * 0.2, a + s * 0.62); v += `M${mx} ${my}L${ex} ${ey}`; }
    }
    return `<path d="M${n(x)} ${n(y)}C${c(0.3, -0.8)} ${c(0.75, -0.7)} ${tx} ${ty}C${c(0.75, 0.7)} ${c(0.3, 0.8)} ${n(x)} ${n(y)}Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
        + `<path d="M${n(x)} ${n(y)}L${tx} ${ty}${v}" stroke="${stroke}" stroke-width="${n(sw * 0.6)}" fill="none" opacity=".65"/>`;
}

/** A curved stem carrying alternating leaves. */
function spray(x, y, a, len, bend, count, size, fill, stroke, sw) {
    const pts = []; let cx = x; let cy = y; let ca = a;
    for (let i = 0; i <= count; i += 1) { pts.push([cx, cy, ca]); [cx, cy] = polar(cx, cy, len / count, ca); ca += bend / count; }
    let out = `<path d="M${pts.map((p) => `${n(p[0])} ${n(p[1])}`).join('L')}" fill="none" stroke="${stroke}" stroke-width="${sw * 1.2}" stroke-linejoin="round"/>`;
    pts.slice(1).forEach(([px, py, pa], i) => { const k = size * (1 - i / (count * 1.7)); out += leaf(px, py, k, pa + (i % 2 ? 0.75 : -0.75), fill, stroke, sw); });
    const last = pts[pts.length - 1];
    return out + leaf(last[0], last[1], size * 0.5, last[2], fill, stroke, sw);
}

/* ── 1 · Sobre lacrado ──────────────────────────────────────────────────── */
{
    const D = 'wedding-envelope'; const WINE = '#7A1B2D';
    const blush = ['#F0D3CB', '#F4DED5', '#F0D3CB', '#EBC4BC', '#E3B0AA'];
    const LEAF = '#DDD8C2';
    save(D, 'flora.svg', 440, 440, ['<g transform="translate(18 18)">',
        spray(120, 120, 0.12, 270, 0.35, 7, 66, LEAF, WINE, 1.5),
        spray(120, 120, 1.45, 270, -0.35, 7, 66, LEAF, WINE, 1.5),
        spray(110, 110, 0.78, 190, 0.1, 5, 58, LEAF, WINE, 1.5),
        peony(196, 66, 50, 31, blush, WINE, 1.4), peony(66, 196, 50, 57, blush, WINE, 1.4),
        peony(88, 88, 88, 11, blush, WINE, 1.6), '</g>',
    ].join('\n'));

    save(D, 'liner.svg', 180, 180, [
        '<rect width="180" height="180" fill="#5A0F1E"/>',
        ...[[45, 45], [135, 135]].map(([x, y], i) => peony(x, y, 27, 5 + i, ['#6B1628'], '#C79A6B', 0.8)),
        ...[[135, 45], [45, 135]].map(([x, y]) => [0, 1, 2, 3].map((k) => leaf(x, y, 24, k * TAU / 4 + 0.78, '#6B1628', '#C79A6B', 0.8)).join('')),
    ].join('\n'));

    const r = rng(77); const blob = [];
    for (let i = 0; i < 22; i += 1) blob.push(polar(100, 100, 82 + r() * 13, (i / 22) * TAU));
    const mid = (a, b) => `${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}`;
    const wax = 'M' + mid(blob[21], blob[0]) + blob.map((p, i) => `Q${p[0]} ${p[1]} ${mid(p, blob[(i + 1) % 22])}`).join('') + 'Z';
    save(D, 'seal.svg', 200, 200, `<defs><radialGradient id="w" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#C23A4E"/><stop offset=".45" stop-color="#97182E"/><stop offset="1" stop-color="#5E0A1A"/></radialGradient><radialGradient id="i" cx=".6" cy=".7" r=".8"><stop offset="0" stop-color="#B02A40"/><stop offset="1" stop-color="#7D1024"/></radialGradient></defs>
<path d="${wax}" fill="#2A040B" opacity=".35" transform="translate(3 6)"/><path d="${wax}" fill="url(#w)"/>
<path d="${wax}" fill="none" stroke="#E07283" stroke-width="2" opacity=".35" transform="translate(5 5) scale(.95)"/>
<circle cx="100" cy="100" r="63" fill="#4F0815" opacity=".55"/><circle cx="101.5" cy="102" r="62" fill="url(#i)"/>
<circle cx="100" cy="100" r="54" fill="none" stroke="#5E0A1A" stroke-width="1.6"/><circle cx="101" cy="101" r="54" fill="none" stroke="#D85E72" stroke-width=".8" opacity=".7"/>
<path d="M52 62C62 44 84 34 104 35" stroke="#F2A5B0" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"/>`);

    save(D, 'hero-default.svg', 1080, 1920, [
        '<rect width="1080" height="1920" fill="#F3E7DA"/>',
        ...[[540, 1050, -1.57, 640], [420, 1000, -2.1, 560], [660, 1000, -1.05, 560], [330, 1080, -2.75, 460], [750, 1080, -0.4, 460], [430, 1230, 2.4, 420], [650, 1230, 0.75, 420], [540, 1260, 1.57, 480]]
            .map(([x, y, a, l], i) => spray(x, y, a, l, i % 2 ? 0.4 : -0.4, 8, 150, i % 3 ? LEAF : '#CFCDB2', WINE, 2.6)),
        peony(300, 830, 170, 3, blush, WINE, 2.6), peony(790, 850, 180, 8, ['#F7E9DF', '#FBF2EA', '#F4DED5'], WINE, 2.6),
        peony(350, 1210, 185, 21, ['#F7E9DF', '#FBF2EA', '#F4DED5'], WINE, 2.6), peony(760, 1230, 175, 34, blush, WINE, 2.6),
        peony(545, 1010, 250, 13, blush, WINE, 3),
    ].join('\n'));
}

/* ── 2 · Hacienda ───────────────────────────────────────────────────────── */
const BUG = ['#C21F6B', '#D6347D', '#A8195B', '#E2558F'];
function bract(x, y, R, a, r) {
    let o = '';
    for (let k = 0; k < 3; k += 1) {
        const pa = a + k * TAU / 3 + (r() - 0.5) * 0.3; const L = R * (0.9 + r() * 0.2);
        const c = (d, s) => { const [px, py] = polar(x, y, L * d, pa); return `${n(px - Math.sin(pa) * L * s)} ${n(py + Math.cos(pa) * L * s)}`; };
        const [tx, ty] = polar(x, y, L, pa);
        o += `<path d="M${n(x)} ${n(y)}C${c(0.1, -0.55)} ${c(0.7, -0.6)} ${tx} ${ty}C${c(0.7, 0.6)} ${c(0.1, 0.55)} ${n(x)} ${n(y)}Z" fill="${BUG[Math.floor(r() * 4)]}"/>`
            + `<path d="M${n(x)} ${n(y)}L${c(0.82, 0)}M${c(0.3, 0)}L${c(0.6, 0.22)}M${c(0.3, 0)}L${c(0.6, -0.22)}" stroke="#7E0F45" stroke-width="${n(R * 0.03)}" opacity=".55" fill="none"/>`;
    }
    return o + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(R * 0.13)}" fill="#FFF3D6"/>`;
}
/** A bougainvillea mass around a poly-line of anchor points. */
function bougainvillea(points, spread, count, R, seed) {
    const r = rng(seed); const leaves = []; const flowers = [];
    for (let i = 0; i < count; i += 1) {
        const p = points[Math.floor(r() * points.length)];
        const [x, y] = polar(p[0], p[1], Math.sqrt(r()) * spread * (p[2] || 1), r() * TAU);
        if (i % 2 === 0) { const [lx, ly] = polar(x, y, R * 0.7, r() * TAU); leaves.push(leaf(lx, ly, R * 1.5, r() * TAU, i % 4 ? '#3E7453' : '#2C5A43', '#1F4231', R * 0.03, 0.42)); }
        flowers.push(bract(x, y, R * (0.8 + r() * 0.4), r() * TAU, r));
    }
    return leaves.join('\n') + flowers.join('\n');
}
const circ = (x, y, r) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const slit = (x, y, d0, d1, a, w) => { const [ax, ay] = polar(x, y, d0, a); const [bx, by] = polar(x, y, d1, a); const [mx, my] = polar(x, y, (d0 + d1) / 2, a); const s = Math.sin(a) * w; const c = Math.cos(a) * w; return `M${ax} ${ay}Q${n(mx - s)} ${n(my + c)} ${bx} ${by}Q${n(mx + s)} ${n(my - c)} ${ax} ${ay}Z`; };
function flag(x, y, w, h, color) {
    const k = 6; const s = w / k; const cx = x + w / 2; const cy = y + h * 0.45;
    let d = `M${x} ${y}H${x + w}V${n(y + h - s / 2)}`;
    for (let i = 0; i < k; i += 1) d += `a${n(s / 2)} ${n(s / 2)} 0 0 1 ${n(-s)} 0`;
    d += 'Z';
    for (let i = 0; i < 8; i += 1) d += slit(cx, cy, 7, 25, i * TAU / 8, 8);
    d += circ(cx, cy, 3.4);
    for (let i = 0; i < 16; i += 1) { const [px, py] = polar(cx, cy, 32, i * TAU / 16); d += circ(px, py, 1.9); }
    for (const [qx, qy, a] of [[x + 10, y + 12, 0.78], [x + w - 10, y + 12, 2.36], [x + 10, y + h * 0.8, -0.78], [x + w - 10, y + h * 0.8, -2.36]]) for (const t of [-0.6, 0, 0.6]) d += slit(qx, qy, 0, 14, a + t, 4);
    for (let i = 0; i < k; i += 1) d += circ(x + s * (i + 0.5), y + h - s * 0.55, 2.6);
    for (let i = 1; i < 9; i += 1) d += circ(x + (w / 9) * i, y + 5, 1.3);
    return `<path d="${d}" fill="${color}" fill-rule="evenodd"/>`;
}
const FLAGS = ['#C21F6B', '#E9A23B', '#2F6B4C', '#C4532D', '#E2558F'];
{
    const D = 'wedding-hacienda';
    save(D, 'papel-picado.svg', 500, 128, '<path d="M0 4H500" stroke="#6B3A22" stroke-width="2"/>' + FLAGS.map((c, i) => flag(i * 100 + 5, 4, 90, 118, c)).join('\n'));

    const T = 120; let star = '';
    for (let i = 0; i < 8; i += 1) star += `<path d="${slit(60, 60, 5, i % 2 ? 24 : 34, i * TAU / 8, i % 2 ? 9 : 13)}" fill="${i % 2 ? '#E9A23B' : '#C4532D'}"/>`;
    save(D, 'azulejo.svg', T, T, [
        `<rect width="${T}" height="${T}" fill="#FFF8EA"/>`,
        ...[[0, 0], [T, 0], [0, T], [T, T]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="40" fill="#2F6B4C"/><circle cx="${x}" cy="${y}" r="31" fill="#FFF8EA"/><circle cx="${x}" cy="${y}" r="24" fill="#E9A23B"/><circle cx="${x}" cy="${y}" r="13" fill="#C4532D"/>`),
        ...[[60, 0], [60, T], [0, 60], [T, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#C21F6B"/><circle cx="${x}" cy="${y}" r="3.5" fill="#FFF8EA"/>`),
        star, '<circle cx="60" cy="60" r="6" fill="#2F6B4C"/>', `<rect x=".6" y=".6" width="${T - 1.2}" height="${T - 1.2}" fill="none" stroke="#D9C3A0" stroke-width="1.2"/>`,
    ].join('\n'));

    save(D, 'bugambilia.svg', 440, 440, bougainvillea([[112, 112, 1], [112, 112, 1], [180, 92, 0.75], [92, 180, 0.75], [250, 72, 0.55], [72, 250, 0.55], [315, 58, 0.4], [58, 315, 0.4], [365, 48, 0.22], [48, 365, 0.22]], 74, 92, 21, 9));

    const agave = (x, y, s) => { let o = ''; for (let i = 0; i < 13; i += 1) { const a = Math.PI + (i + 0.5) * Math.PI / 13; o += leafy(x, y, s * (0.75 + 0.3 * Math.sin((i + 0.5) * Math.PI / 13)), a, i % 2 ? '#4C8262' : '#2F6B4C'); } return o; };
    function leafy(x, y, L, a, f) { const c = (d, w) => { const [px, py] = polar(x, y, L * d, a); return `${n(px - Math.sin(a) * L * w)} ${n(py + Math.cos(a) * L * w)}`; }; return `<path d="M${c(0, -0.07)}Q${c(0.45, -0.17)} ${c(1, 0)}Q${c(0.45, 0.17)} ${c(0, 0.07)}Z" fill="${f}"/>`; }
    const door = (x, w, top, bottom, fill) => `<path d="M${x} ${bottom}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${bottom}Z" fill="${fill}"/>`;
    const rays = []; for (let i = 0; i < 28; i += 1) { const a = i * TAU / 28; rays.push(`<path d="${slit(540, 700, 200, i % 2 ? 300 : 360, a, 15)}" fill="#F8D27E"/>`); }
    save(D, 'hero-default.svg', 1080, 1920, [
        '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFA63F"/><stop offset=".55" stop-color="#F7CB85"/><stop offset="1" stop-color="#FBE3BD"/></linearGradient></defs>',
        '<rect width="1080" height="1920" fill="url(#s)"/>', rays.join(''), '<circle cx="540" cy="700" r="178" fill="#FFF0C9"/>',
        '<path d="M0 1080Q200 930 420 1040T820 1000T1080 1050V1300H0Z" fill="#D9824F"/><path d="M0 1160Q260 1040 560 1130T1080 1110V1400H0Z" fill="#C4663B"/>',
        // the façade: a bell gable over an arcade
        '<path d="M150 1460V1130H390V1010Q390 960 430 950Q440 860 540 840Q640 860 650 950Q690 960 690 1010V1130H930V1460Z" fill="#FFF3DD"/>',
        '<path d="M140 1112H940V1140H140ZM380 1000H700V1018H380Z" fill="#C4532D"/>',
        door(505, 70, 890, 985, '#7B3A22'), '<circle cx="540" cy="950" r="20" fill="#E9A23B"/>',
        ...[185, 325].map((x) => door(x, 110, 1210, 1460, '#C21F6B')), door(475, 130, 1180, 1460, '#7B3A22'), ...[645, 785].map((x) => door(x, 110, 1210, 1460, '#C21F6B')),
        ...[185, 325, 645, 785].map((x) => door(x + 14, 82, 1228, 1460, '#8E1450')),
        '<path d="M0 1450H1080V1920H0Z" fill="#E6B277"/><path d="M430 1460H650L820 1920H260Z" fill="#F6DDB4"/>',
        agave(170, 1590, 210), agave(920, 1600, 220), agave(60, 1780, 260), agave(1010, 1800, 270),
        bougainvillea([[60, 1120, 1.2], [130, 1060, 0.9], [40, 1240, 1]], 90, 60, 30, 4), bougainvillea([[1020, 1120, 1.2], [950, 1060, 0.9], [1040, 1240, 1]], 90, 60, 30, 14),
    ].join('\n'));
}

/* ── 3 · Portada ────────────────────────────────────────────────────────── */
save('wedding-cover', 'hero-default.svg', 1080, 1920, [
    '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0C75E"/><stop offset=".5" stop-color="#E5804A"/><stop offset="1" stop-color="#7A2A24"/></linearGradient>',
    '<linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D2"/><stop offset="1" stop-color="#F7B45C"/></linearGradient></defs>',
    '<rect width="1080" height="1920" fill="url(#g)"/>',
    '<path d="M150 1000A390 390 0 0 1 930 1000Z" fill="url(#a)"/>',
    '<path d="M0 860Q190 760 380 880T760 900T1080 800V1000H0Z" fill="#C9553A" opacity=".55"/><path d="M0 940Q260 850 520 950T1080 900V1000H0Z" fill="#A63D31"/>',
    '<rect y="1000" width="1080" height="920" fill="#7A2A24"/>',
    ...Array.from({ length: 15 }, (_, i) => { const w = 390 - i * 17 + (i % 2) * 40; return `<rect x="${n(540 - w)}" y="${n(1016 + i * 24 + i * i * 1.4)}" width="${n(w * 2)}" height="${n(11 - i * 0.4)}" rx="5" fill="#F7B45C" opacity="${n(0.9 - i * 0.05)}"/>`; }),
].join('\n'));

// eslint-disable-next-line no-console
console.log('artwork written under', TPL);
