/* Olivo — watercolour: washes over washes, a darker rim where the pigment dries. */
import { save, n, TAU, polar, deg, blade, rng, pick, paper, mix } from './baptism-lib.mjs';
const D = 'baptism-olive';
const GREENS = ['#7F8F5E', '#94A172', '#6B7F57', '#A9AE80', '#5F7560', '#8A9A7C'];
/* One brush-stroke leaf: pale body, half in shade, wet rim, a lifted midrib. */
function leaf(x, y, len, a, r) {
    const c = pick(GREENS, r); const fat = 0.17 + r() * 0.05; const bend = (r() - 0.5) * 0.35; const d = blade(x, y, len, a, fat, 0, bend); const [tx, ty] = polar(x, y, len * 0.93, a + bend);
    const s = r() > 0.5 ? 1 : -1; const [sx, sy] = [x - Math.sin(a) * len * fat * 0.26 * s, y + Math.cos(a) * len * fat * 0.26 * s];
    return `<path d="${d}" fill="${c}" opacity=".62"/><path d="${blade(sx, sy, len * 0.9, a, fat * 0.55, 0, bend)}" fill="${mix(c, '#33452F', 0.45)}" opacity=".42"/>`
        + `<path d="${d}" fill="none" stroke="${mix(c, '#2E3D2A', 0.5)}" stroke-width="${n(len * 0.014)}" opacity=".5"/><path d="M${n(x)} ${n(y)}Q${polar(x, y, len * 0.5, a + bend * 0.2).join(' ')} ${tx} ${ty}" fill="none" stroke="#F3EFD9" stroke-width="${n(len * 0.018)}" opacity=".55"/>`;
}
const olive = (x, y, s, a, r) => { const c = pick(['#5B5470', '#7D7A4A', '#6C6340', '#4E4A63'], r); return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a * 57.3)})"><ellipse rx="${n(s)}" ry="${n(s * 0.72)}" fill="${c}" opacity=".7"/><ellipse cx="${n(s * 0.2)}" cy="${n(s * 0.18)}" rx="${n(s * 0.72)}" ry="${n(s * 0.46)}" fill="${mix(c, '#1F1D2B', 0.5)}" opacity=".42"/><ellipse cx="${n(-s * 0.3)}" cy="${n(-s * 0.26)}" rx="${n(s * 0.26)}" ry="${n(s * 0.15)}" fill="#FFF8E6" opacity=".75"/></g>`; };
/* A branch that follows an arc from a0 to a1 around (cx,cy). */
function branch(cx, cy, R, a0, a1, count, size, seed) {
    const r = rng(seed); const dir = Math.sign(a1 - a0); let stem = ''; let out = '';
    for (let i = 0; i <= count; i += 1) {
        const t = i / count; const a = a0 + (a1 - a0) * t; const rr = R + Math.sin(t * 9 + seed) * R * 0.012; const [x, y] = polar(cx, cy, rr, a); stem += `${i ? 'L' : 'M'}${x} ${y}`;
        if (!i) continue; const along = a + dir * Math.PI / 2; const k = size * (1.08 - t * 0.45) * (0.85 + r() * 0.3);
        for (const s of [-1, 1]) out += leaf(x, y, k * (s * dir > 0 ? 0.92 : 1), along + s * (0.5 + r() * 0.35), r);
        if (i % 4 === 2 && t < 0.9) { const s = r() > 0.5 ? 1 : -1; const [ox, oy] = polar(x, y, size * 0.33, along + s * 1.35); stem += `M${x} ${y}L${ox} ${oy}M${x} ${y}`; const [px, py] = polar(ox, oy, size * 0.12, along + s * 1.35); out += olive(px, py, size * 0.17, along + s * 1.35, r); }
        if (i === count) out += leaf(x, y, k, along, r);
    }
    return `<path d="${stem}" fill="none" stroke="#7A6A4C" stroke-width="${n(size * 0.045)}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>${out}`;
}
const wash = (r, cx, cy, R, list, count) => { let o = ''; for (let i = 0; i < count; i += 1) { const a = r() * TAU; const [x, y] = polar(cx, cy, R * (0.9 + r() * 0.16), a); o += `<circle cx="${x}" cy="${y}" r="${n(R * (0.12 + r() * 0.2))}" fill="${pick(list, r)}" opacity=".2"/>`; } return o; };
const wet = '<filter id="w" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="8"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>';
{
    const r = rng(5);
    save(D, 'wreath.svg', 800, 800, `<defs>${wet}</defs><g filter="url(#b)">${wash(r, 400, 400, 318, ['#C9D0A8', '#E6DDB8', '#D7DCC0'], 22)}</g><g filter="url(#w)">`
        + branch(400, 400, 314, deg(86), deg(263), 24, 106, 11) + branch(400, 400, 314, deg(94), deg(-83), 24, 106, 42) + '</g>', ' preserveAspectRatio="none"');
}
{   // the painted edge of the photograph: a wash that ran out of water
    const r = rng(31); let top = 'M-20 70'; for (let x = -20; x < 1120; x += 46) top += `Q${x + 23} ${n(66 + (r() - 0.5) * 64)} ${x + 46} ${n(66 + (r() - 0.5) * 34)}`;
    let dry = ''; for (let i = 0; i < 34; i += 1) { const x = r() * 1080; const y = 26 + r() * 30; dry += `<path d="M${n(x)} ${n(y)}h${n(30 + r() * 120)}" stroke="#000" stroke-width="${n(3 + r() * 9)}" stroke-linecap="round" opacity="${n(0.3 + r() * 0.5)}"/>`; }
    save(D, 'brush.svg', 1080, 900, `<defs><filter id="t" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".02 .05" numOctaves="4" seed="3"/><feDisplacementMap in="SourceGraphic" scale="34"/></filter></defs><g filter="url(#t)">${dry}<path d="${top}V960H-20Z"/></g>`);
}
{
    const r = rng(77); let o = '<path d="M20 40Q170 20 320 40" fill="none" stroke="#7A6A4C" stroke-width="2.4" opacity=".8"/>';
    for (let i = 0; i < 9; i += 1) { const x = 40 + i * 30; const y = 40 - Math.sin((x - 20) / 300 * Math.PI) * 10; const back = x < 170 ? Math.PI : 0; if (Math.abs(x - 170) < 20) continue; for (const s of [-1, 1]) o += leaf(x, y, 32, back + s * 0.6, r); }
    save(D, 'sprig.svg', 340, 80, `<g>${o}${olive(163, 32, 9, 0.3, r)}${olive(181, 34, 9, -0.4, r)}</g>`);
    const q = rng(9); save(D, 'branch.svg', 420, 420, `<defs>${wet}</defs><g filter="url(#b)">${wash(q, 130, 110, 90, ['#C9D0A8', '#E6DDB8'], 9)}</g><g filter="url(#w)">${branch(420, 470, 430, deg(-172), deg(-97), 15, 84, 23)}</g>`);
}
save(D, 'paper.svg', 300, 300, paper('#FFFFFF', 1.1, 0.055, 64) + '<rect width="300" height="300" fill="#FBF8EF"/><rect width="300" height="300" filter="url(#p)" opacity=".16"/>');
{   // the grove at first light
    const r = rng(19); const hills = [[1060, '#C9CDB4', 0.7], [1190, '#AEB792', 0.7], [1330, '#8F9C72', 0.75]].map(([y, c, op], i) => { const h = rng(i + 3); let d = `M-40 ${y}`; for (let x = -40; x < 1140; x += 236) d += `q118 ${n(-60 - h() * 70)} 236 ${n((h() - 0.5) * 30)}`; return `<path d="${d}V1990H-40Z" fill="${c}" opacity="${op}"/>`; }).join('');
    const tree = (x, y, s) => { let o = `<path d="M${x - 16 * s} ${y}C${x - 4 * s} ${y - 70 * s} ${x - 40 * s} ${y - 110 * s} ${x - 58 * s} ${y - 170 * s}L${x - 34 * s} ${y - 172 * s}C${x - 10 * s} ${y - 130 * s} ${x + 4 * s} ${y - 150 * s} ${x + 34 * s} ${y - 196 * s}L${x + 58 * s} ${y - 186 * s}C${x + 22 * s} ${y - 110 * s} ${x + 10 * s} ${y - 70 * s} ${x + 26 * s} ${y}Z" fill="#6E5D45" opacity=".85"/>`; for (let i = 0; i < 60; i += 1) { const [px, py] = polar(x, y - 235 * s, Math.sqrt(r()) * 165 * s, r() * TAU); o += `<circle cx="${px}" cy="${py}" r="${n((24 + r() * 34) * s)}" fill="${pick(GREENS, r)}" opacity=".22"/>`; } o = `<g filter="url(#t)">${o}</g>`; for (let i = 0; i < 150; i += 1) { const [px, py] = polar(x, y - 235 * s, Math.sqrt(r()) * 176 * s, r() * TAU); o += leaf(px, py, (26 + r() * 20) * s, r() * TAU, r); } return o; };
    save(D, 'hero-default.svg', 1080, 1920, ['<defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFE6CC"/><stop offset=".45" stop-color="#F7E3BF"/><stop offset=".62" stop-color="#FBF1DA"/></linearGradient><filter id="t" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="6"/><feDisplacementMap in="SourceGraphic" scale="46"/></filter><filter id="b2"><feGaussianBlur stdDeviation="40"/></filter>', wet, '</defs><rect width="1080" height="1920" fill="url(#k)"/>',
        '<g filter="url(#b2)"><circle cx="560" cy="800" r="210" fill="#FFF7DF"/><circle cx="560" cy="800" r="110" fill="#FBD98F"/></g>', `<g filter="url(#t)">${hills}</g><g filter="url(#w)">${tree(250, 1330, 1.25)}${tree(850, 1290, 1.05)}${tree(560, 1240, 0.62)}</g>`,
        `<g filter="url(#b)">${Array.from({ length: 26 }, () => `<ellipse cx="${n(r() * 1080)}" cy="${n(1440 + r() * 480)}" rx="${n(90 + r() * 170)}" ry="${n(16 + r() * 34)}" fill="${pick(['#5F7560', '#C3C89A', '#7F8F5E', '#D9D3A0'], r)}" opacity=".34"/>`).join('')}</g>`,
        `<g filter="url(#t)"><path d="M470 1920C500 1700 610 1560 540 1400C520 1340 560 1300 590 1270C600 1320 600 1360 640 1420C700 1540 640 1700 700 1920Z" fill="#F4E6C6" opacity=".85"/></g>`].join('\n'));
}
