/* AUTHORING ONLY — Piñata: seven cones of crepe-paper fringe, tassels, sweets. */
import { save, defs, rad, rng, n, polar, pick, TAU } from './birthday-kit.mjs';

const D = 'pinata';
const CONES = [['#FFD23F', '#FFE58A', '#E9A600'], ['#12B5B0', '#5FDAD3', '#078883'], ['#FF7A1F', '#FFA45C', '#D95505'], ['#FFF6E6', '#FFFFFF', '#E3CFA8'], ['#7BC142', '#A9DF76', '#558F25'], ['#8C45C4', '#B47BE3', '#66289A'], ['#F2363B', '#FF7472', '#BE1418']];
/** One row of cut fringe from (ax,ay) to (bx,by); teeth of length L along (dx,dy). */
function fringe(ax, ay, bx, by, dx, dy, L, w, c, r) {
    const len = Math.hypot(bx - ax, by - ay); const k = Math.max(3, Math.round(len / w)); const ux = (bx - ax) / k; const uy = (by - ay) / k;
    let a = ''; let b = ''; let lines = '';
    for (let i = 0; i < k; i += 1) {
        const l = L * (0.86 + r() * 0.24); const x = ax + ux * i; const y = ay + uy * i;
        const d = `M${n(x)} ${n(y)}l${n(ux * 1.04)} ${n(uy * 1.04)}l${n(dx * l)} ${n(dy * l)}l${n(-ux * 0.96)} ${n(-uy * 0.96)}Z`;
        if (r() < 0.4) b += d; else a += d;
        lines += `M${n(x)} ${n(y)}l${n(dx * l)} ${n(dy * l)}`;
    }
    return `<path d="${a}" fill="${c[0]}"/><path d="${b}" fill="${c[1]}"/><path d="${lines}" stroke="${c[2]}" stroke-width="1.5" opacity=".55"/>`;
}
function tassel(x, y, L, seed) {
    const r = rng(seed); let o = '';
    for (let i = 0; i < 13; i += 1) { const c = pick(r, CONES); const s = (i - 6) * 6.2; const l = L * (0.72 + r() * 0.42); o += `<path d="M${n(x)} ${n(y)}q${n(s * 0.7)} ${n(l * 0.3)} ${n(s + r() * 10 - 5)} ${n(l * 0.62)}t${n(r() * 14 - 7)} ${n(l * 0.4)}" fill="none" stroke="${c[i % 2]}" stroke-width="7.5"/>`; }
    return o + `<circle cx="${n(x)}" cy="${n(y)}" r="13" fill="#FFF6E6"/><circle cx="${n(x)}" cy="${n(y)}" r="7" fill="#F2363B"/>`;
}
function cone(cx, cy, a, r0, r1, half, c, r) {
    const [tx, ty] = polar(cx, cy, r1, a); const px = -Math.sin(a); const py = Math.cos(a); let o = '';
    const at = (d) => half * (1 - (d - r0) / (r1 - r0)); const rows = 8; const step = (r1 - r0) / rows;
    const [bx, by] = polar(cx, cy, r0, a);
    o += `<path d="M${n(bx + px * half)} ${n(by + py * half)}L${tx} ${ty}L${n(bx - px * half)} ${n(by - py * half)}Z" fill="${c[2]}"/>`;
    for (let j = rows - 1; j >= 0; j -= 1) { const d = r0 + j * step; const w = at(d) + 5; const [mx, my] = polar(cx, cy, d, a); o += fringe(mx + px * w, my + py * w, mx - px * w, my - py * w, Math.cos(a), Math.sin(a), step * 1.35, 10, c, r); }
    // shade on one side gives the cone its volume
    const [ex, ey] = polar(cx, cy, r1 + 6, a);
    return o + `<path d="M${n(bx + px * (half + 4))} ${n(by + py * (half + 4))}L${ex} ${ey}L${n(bx + px * half * 0.25)} ${n(by + py * half * 0.25)}Z" fill="#3A0420" opacity=".17"/><path d="M${n(bx - px * half * 0.55)} ${n(by - py * half * 0.55)}L${ex} ${ey}L${n(bx - px * half * 0.8)} ${n(by - py * half * 0.8)}Z" fill="#fff" opacity=".22"/>`;
}
function ball(cx, cy, R, r, rings) {
    let o = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#BE1418"/>`; const step = R / rings;
    for (let j = 0; j < rings; j += 1) { const rad0 = R - (j + 1) * step; const c = CONES[[6, 0, 1, 3, 2, 0, 5, 6][j % 8]]; const k = Math.max(8, Math.round((TAU * (rad0 + step)) / 11)); let a = ''; let b = ''; let ln = ''; for (let i = 0; i < k; i += 1) { const t = i * TAU / k; const l = step * (1.28 + r() * 0.3); const w = TAU / k; const p = [polar(cx, cy, rad0, t), polar(cx, cy, rad0, t + w), polar(cx, cy, rad0 + l, t + w * 0.96), polar(cx, cy, rad0 + l, t + w * 0.04)]; const d = `M${p[0].join(' ')}L${p[1].join(' ')}L${p[2].join(' ')}L${p[3].join(' ')}Z`; if (r() < 0.4) b += d; else a += d; ln += `M${p[0].join(' ')}L${p[3].join(' ')}`; } o += `<path d="${a}" fill="${c[0]}"/><path d="${b}" fill="${c[1]}"/><path d="${ln}" stroke="${c[2]}" stroke-width="1.4" opacity=".55"/>`; }
    return o;
}
function pinata(cx, cy, R, r1, half, seed, tail, rings) {
    const r = rng(seed); let o = ''; const A = (i) => -TAU / 4 + (i + 0.5) * TAU / 7;
    for (let i = 0; i < 7; i += 1) { const [x, y] = polar(cx, cy, r1, A(i)); o += tassel(x, y, tail, seed + i); }
    for (let i = 0; i < 7; i += 1) o += cone(cx, cy, A(i), R * 0.9, r1, half, CONES[i], r);
    return o + ball(cx, cy, R, r, rings);
}
save(D, 'star.svg', 1000, 1090, pinata(500, 470, 262, 440, 116, 3, 120, 7));

/* Sweets. */
const SW = [['#F2363B', '#FFF6E6'], ['#12B5B0', '#FFF6E6'], ['#FFD23F', '#FF7A1F'], ['#7BC142', '#FFF6E6'], ['#8C45C4', '#FFD23F'], ['#FF7A1F', '#FFF6E6']];
const candy = (x, y, s, rot, [a, b]) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${n(s)})"><path d="M-26 0L-54 -20Q-47 0 -54 20ZM26 0L54 -20Q47 0 54 20Z" fill="${a}"/><path d="M-30 -1L-52 -10M-30 1L-52 10M30 -1L52 -10M30 1L52 10" stroke="${b}" stroke-width="2.4" opacity=".8"/><ellipse rx="29" ry="22" fill="${a}"/><path d="M-13 -20Q-4 0 -16 18L-7 21Q6 0 -3 -22ZM9 -21Q19 0 7 21L16 18Q27 0 18 -17Z" fill="${b}"/><path d="M-19 -9Q-12 -17 -1 -17" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"/></g>`;
const lolly = (x, y, s, rot, [a, b]) => { let sw = ''; for (let i = 0; i < 6; i += 1) { const t = i * TAU / 6; const p = polar(0, 0, 30, t); const q = polar(0, 0, 30, t + TAU / 12); const m = polar(0, 0, 20, t + 0.9); const m2 = polar(0, 0, 20, t + 0.9 + TAU / 12); sw += `M0 0Q${m.join(' ')} ${p.join(' ')}A30 30 0 0 1 ${q.join(' ')}Q${m2.join(' ')} 0 0Z`; } return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${n(s)})"><path d="M0 28V84" stroke="#FFF6E6" stroke-width="7" stroke-linecap="round"/><circle r="31" fill="${a}"/><path d="${sw}" fill="${b}"/><path d="M-20 -11Q-13 -22 0 -23" stroke="#fff" stroke-width="4.5" stroke-linecap="round" fill="none" opacity=".75"/></g>`; };
const peanut = (x, y, s, rot) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${n(s)})"><path d="M-34 0C-34 -22 -10 -22 0 -13C10 -22 36 -22 36 0S10 22 0 13C-10 22 -34 22 -34 0Z" fill="#D9A05B"/><path d="M-24 -8Q-14 -2 -4 -6M-26 4Q-14 10 -4 5M8 -8Q18 -3 28 -7M8 5Q18 10 28 4M-14 -14V14M18 -14V14" stroke="#A96F2E" stroke-width="2.4" fill="none" opacity=".7"/></g>`;
const sweet = (r, x, y, s) => { const k = r(); const rot = r() * 360; const c = pick(r, SW); return k < 0.62 ? candy(x, y, s, rot, c) : k < 0.84 ? lolly(x, y, s, rot % 90 - 45, c) : peanut(x, y, s, rot); };
{ const r = rng(19); let o = ''; for (let i = 0; i < 30; i += 1) { const a = i * 2.4; const d = 60 + Math.sqrt((i + 0.5) / 30) * 380; const [x, y] = polar(500, 500, d, a); o += sweet(r, x, y, 0.95 + r() * 0.4); } save(D, 'burst.svg', 1000, 1000, o); }
{ // the pile along the ground: back row first, so the front overlaps it
    const r = rng(7); let o = ''; for (let row = 0; row < 3; row += 1) for (let i = 0; i < 9; i += 1) { const x = 45 + i * 88 + (row % 2) * 44 + r() * 20 - 10; if (x > 755) continue; o += sweet(r, x, 62 + row * 44 + r() * 14, 0.92 + r() * 0.24); } save(D, 'pile.svg', 800, 190, o);
}
{ const r = rng(4); let o = ''; for (const [x, y] of [[60, 55], [180, 120], [70, 190], [195, 225]]) o += sweet(r, x, y, 0.6); save(D, 'sweets.svg', 250, 260, o); }
/* Two rows of fringe that hang from the top of a section. */
{ const r = rng(61); let o = ''; for (const [y, k] of [[18, 1], [0, 0]]) for (let i = 0; i < 6; i += 1) { const c = CONES[[0, 1, 6, 4, 2, 5][(i + k * 2) % 6]]; o += fringe(i * 60, y, (i + 1) * 60, y, 0, 1, 26, 10, c, r); } save(D, 'fringe.svg', 360, 50, o); }
/* Rays, very quiet, behind everything. */
{ let d = ''; for (let i = 0; i < 14; i += 1) { const a = i * TAU / 14; const p = polar(500, 500, 900, a); const q = polar(500, 500, 900, a + TAU / 28); d += `M500 500L${p.join(' ')}L${q.join(' ')}Z`; } save(D, 'rays.svg', 1000, 1000, `<path d="${d}" fill="#F2438A" opacity=".5"/>`); }
{ const r = rng(33); let rain = ''; for (let i = 0; i < 26; i += 1) { const x = 70 + ((i * 0.618) % 1) * 940; const y = 1250 + (i / 26) * 400; if (y < 1330 && Math.abs(x - 540) < 130) continue; rain += sweet(r, x, y, 1.5 + r() * 0.5); }
    save(D, 'hero-default.svg', 1080, 1920, [defs(rad('b', [[0, '#F0367F'], [1, '#BE1058']], 0.5, 0.4, 0.7)), '<rect width="1080" height="1920" fill="url(#b)"/>',
        `<g transform="translate(540 700) scale(1.9) translate(-500 -500)"><path d="${Array.from({ length: 14 }, (_, i) => `M500 500L${polar(500, 500, 900, i * TAU / 14).join(' ')}L${polar(500, 500, 900, i * TAU / 14 + TAU / 28).join(' ')}Z`).join('')}" fill="#F2438A" opacity=".5"/></g>`,
        '<path d="M540 0V500" stroke="#FFF6E6" stroke-width="9"/>', rain, pinata(540, 720, 262, 455, 116, 3, 130, 7),
        Array.from({ length: 3 }, (_, row) => Array.from({ length: 9 }, (_x, i) => sweet(r, i * 135 + (row % 2) * 60, 1730 + row * 75, 1.6)).join('')).join('')]); }
