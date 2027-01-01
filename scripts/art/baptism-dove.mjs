/* Paloma — cut paper: four sheets with a cloud-shaped window, and a dove built feather by feather. */
import { save, n, TAU, polar, deg, blade, shadow, paper, rng, ring } from './baptism-lib.mjs';
const D = 'baptism-dove';

/* A window whose rim is a run of cloud lobes, as scissors would leave it. */
function cloudHole(cx, cy, rx, ry, lobes, seed, depth) {
    const r = rng(seed); const pts = []; const at = [];
    for (let i = 0; i < lobes; i += 1) at.push(i + (r() - 0.5) * 0.34);
    for (const k of at) { const a = (k / lobes) * TAU; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
    let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
    for (let i = 0; i < lobes; i += 1) { const [x0, y0] = pts[i]; const [x1, y1] = pts[(i + 1) % lobes]; const L = Math.hypot(x1 - x0, y1 - y0); d += `A${n(L * depth)} ${n(L * depth)} 0 0 1 ${n(x1)} ${n(y1)}`; }
    return d + 'Z';
}
const sheet = (hole, fill, dy, blur, op) => `<defs>${shadow('s', 0, dy, blur, '#29435A', op)}</defs><g filter="url(#s)"><path d="M-60 -60H2060V1130H-60Z${hole}" fill="${fill}" fill-rule="evenodd"/><path d="${hole}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".9"/></g>`;
save(D, 'sheet-1.svg', 2000, 1120, sheet(cloudHole(1000, 545, 262, 372, 13, 3, 0.56), '#C3D6E2', 10, 12, 0.42));
save(D, 'sheet-2.svg', 2000, 1120, sheet(cloudHole(1000, 548, 318, 432, 14, 9, 0.56), '#DDE8EE', 12, 14, 0.36));
save(D, 'sheet-3.svg', 2000, 1120, sheet(cloudHole(1000, 550, 372, 492, 13, 21, 0.56), '#FBFCFC', 14, 17, 0.36));

/* The dove, wings raised, gliding to the right. */
function dove() {
    const out = []; const F = (d, fill = '#FFFFFF') => out.push(`<path d="${d}" fill="${fill}" filter="url(#f)"/>`);
    const vein = (x, y, len, a, bend) => { const [x1, y1] = polar(x, y, len * 0.3, a + bend * 0.3); const [x2, y2] = polar(x, y, len * 0.88, a + bend * 0.88); out.push(`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#B9CCD9" stroke-width="1.8" stroke-linecap="round"/>`); };
    // far wing
    for (let i = 0; i < 8; i += 1) { const a = deg(-34 - i * 9); const L = 210 + Math.sin(i / 7 * Math.PI) * 62; F(blade(372, 292, L, a, 0.15, 1, -0.12), '#E6EEF3'); vein(372, 292, L, a, -0.12); }
    for (let i = 0; i < 5; i += 1) F(blade(376, 300, 112, deg(-32 - i * 14), 0.26, 1, -0.1), '#EEF3F6');
    // tail
    for (const [i, a] of [[0, 196], [1, 158], [2, 187], [3, 167], [4, 177]]) { const L = 186 - (i < 2 ? 14 : 0); F(blade(232, 356, L, deg(a), 0.17, 1), i < 2 ? '#EDF2F5' : '#FAFCFC'); vein(232, 356, L, deg(a), 0); }
    // body with head and breast
    F('M214 352C258 318 318 300 372 286C404 277 420 252 446 240C478 226 512 240 518 268L548 283L516 291C508 330 470 372 414 388C346 408 262 396 214 352Z');
    out.push('<path d="M518 268L548 283L516 291Z" fill="#E9B872"/><circle cx="488" cy="263" r="5" fill="#2F4658"/>');
    // near wing, three rows of feathers
    for (let i = 0; i < 10; i += 1) { const a = deg(-178 + i * 9.4); const L = 182 + i * 13; F(blade(384, 322, L, a, 0.145, 1, 0.14), '#F7FAFB'); vein(384, 322, L, a, 0.14); }
    for (let i = 0; i < 8; i += 1) F(blade(388, 322, 146 + i * 6, deg(-172 + i * 11.4), 0.17, 1, 0.12));
    for (let i = 0; i < 6; i += 1) F(blade(394, 322, 92, deg(-166 + i * 14.5), 0.25, 1, 0.1));
    F('M340 322C352 292 392 276 420 290C428 312 404 342 372 346C354 346 342 338 340 322Z');
    return out.join('');
}
const defs = `<defs>${shadow('f', 1, 4, 4, '#29435A', 0.34)}</defs>`;
save(D, 'dove.svg', 600, 460, `${defs}${dove()}`);
/* A sprig for the headings, and the cloud edge between sheets. */
const sprig = (x, dir) => { let o = `<path d="M${x} 24H${x + dir * 74}" stroke="#8FB0C4" stroke-width="2" stroke-linecap="round"/>`; for (let i = 0; i < 4; i += 1) for (const s of [-1, 1]) o += `<path d="${blade(x + dir * (10 + i * 17), 24, 21 - i * 2, (dir > 0 ? 0 : Math.PI) + s * dir * 0.85, 0.3)}" fill="${i % 2 ? '#A9C3D3' : '#8FB0C4'}"/>`; return o; };
save(D, 'sprig.svg', 220, 48, sprig(124, 1) + sprig(96, -1) + '<path d="M110 10V38M101 19H119" stroke="#5B8199" stroke-width="3" stroke-linecap="round"/>');
function lobes(w, base, seed, amp) { const r = rng(seed); let x = 0; let d = `M0 200V${base}`; const list = []; while (x < w - 40) { const s = Math.min(w - x, 60 + r() * 70); list.push(s); x += s; } if (x < w) list.push(w - x); for (const s of list) d += `a${n(s * amp)} ${n(s * amp)} 0 0 1 ${n(s)} 0`; return d + `V200Z`; }
save(D, 'edge.svg', 900, 110, `<defs>${shadow('e', 0, -4, 7, '#29435A', 0.26)}</defs><g filter="url(#e)"><path d="${lobes(900, 62, 5, 0.6)}" fill="#DDE8EE"/></g><g filter="url(#e)"><path d="${lobes(900, 92, 12, 0.6)}" fill="#FBFCFC"/></g>`);
save(D, 'paper.svg', 260, 260, paper('#FFFFFF', 0.55, 0.04, 66) + '<rect width="260" height="260" fill="#fff"/><rect width="260" height="260" filter="url(#p)" opacity=".5"/>');

/* The picture behind the window: a paper sun with its glory, hills and a font of water. */
const W = 1080; const cx = 540; const cy = 800; const rays = [];
for (let i = 0; i < 32; i += 1) { const a = (i / 32) * TAU + 0.05; rays.push(`<path d="${blade(cx, cy, i % 2 ? 640 : 900, a, i % 2 ? 0.05 : 0.045)}" fill="${i % 2 ? '#FBE3B4' : '#FDF1D6'}" filter="url(#f)"/>`); }
const hill = (y, amp, fill, seed) => { const r = rng(seed); let d = `M-40 ${y}`; for (let x = -40; x < 1120; x += 290) d += `q${n(145)} ${n(-amp * (0.6 + r()))} 290 0`; return `<path d="${d}V2000H-40Z" fill="${fill}" filter="url(#g)"/>`; };
const puff = (x, y, s, fill) => { const pts = [[-150, 20], [-110, -40], [-50, -34], [0, -84], [66, -60], [106, -20], [156, 12], [130, 46], [0, 52], [-120, 48]].map(([a, b]) => [x + a * s, y + b * s]); return `<path d="${ring(pts)}" fill="${fill}" filter="url(#g)"/>`; };
save(D, 'hero-default.svg', W, 1920, [
    `<defs>${shadow('f', 0, 5, 7, '#7A6A3A', 0.22)}${shadow('g', 0, -6, 14, '#29435A', 0.3)}<linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB6CE"/><stop offset="1" stop-color="#D5E6EC"/></linearGradient></defs>`,
    '<rect width="1080" height="1920" fill="url(#k)"/>', rays.join(''),
    `<circle cx="${cx}" cy="${cy}" r="206" fill="#F6CE84" filter="url(#f)"/><circle cx="${cx}" cy="${cy}" r="168" fill="#FBE0A8" filter="url(#f)"/><circle cx="${cx}" cy="${cy}" r="128" fill="#FFF4D8" filter="url(#f)"/>`,
    puff(170, 560, 1.15, '#EEF4F7'), puff(930, 470, 1, '#FFFFFF'), puff(900, 1000, 1.1, '#F4F8FA'), puff(120, 1040, 1.25, '#FFFFFF'),
    hill(1230, 120, '#A9C6D6', 4), hill(1320, 90, '#C3D8E3', 8), hill(1430, 110, '#DCE8EE', 15), hill(1560, 70, '#F4F8FA', 2),
].join('\n'));
