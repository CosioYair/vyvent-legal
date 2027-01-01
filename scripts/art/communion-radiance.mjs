/* Resplandor: the baroque glory of a monstrance, and the clouds under it. */
import { save, n, TAU, range, polar, g, circle, path, line, wheat, grapes, vineLeaf, host, rng } from './communion-lib.mjs';

const L = '#4A2C08'; const C = 500;
const star = (x, y, s, fill, stroke = L, sw = 2.4) => path(range(16, (i) => `${i ? 'L' : 'M'}${polar(x, y, i % 2 ? s * 0.42 : i % 4 ? s * 0.72 : s, (i / 16) * TAU - TAU / 4).join(' ')}`).join('') + 'Z', fill, stroke, sw, 'stroke-linejoin="round"');
{
    const out = ['<defs><radialGradient id="r" gradientUnits="userSpaceOnUse" cx="500" cy="500" r="500"><stop offset=".5" stop-color="#FFF6CF"/><stop offset=".7" stop-color="#F0C45E"/><stop offset="1" stop-color="#B9791F"/></radialGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FCE9A8"/><stop offset=".5" stop-color="#D9A03A"/><stop offset="1" stop-color="#95600F"/></linearGradient></defs>'];
    const blade = (a, len, w, dark) => { const [x1, y1] = polar(C, C, 268, a - w); const [x2, y2] = polar(C, C, 268, a + w); const [tx, ty] = polar(C, C, len, a); return path(`M${x1} ${y1}L${tx} ${ty}L${x2} ${y2}Z`, 'url(#r)', L, 1.8) + path(`M${polar(C, C, 268, a).join(' ')}L${tx} ${ty}L${x2} ${y2}Z`, dark, 'none', 0, 'opacity=".45"'); };
    /** A flaming ray: it waves, and thins to a point. */
    const flame = (a, len) => {
        const s = 268; const at = (t, off) => { const r = s + (len - s) * t; return polar(C, C, r, a + off / r).join(' '); }; const mid = (t) => Math.sin(t * TAU * 1.25) * 13 * Math.min(1, t * 2.2); const w = (t) => 16 * (1 - t) ** 0.8;
        const T = range(25, (k) => k / 24); return path(`M${T.map((t) => at(t, mid(t) + w(t))).join('L')}L${[...T].reverse().map((t) => at(t, mid(t) - w(t))).join('L')}Z`, 'url(#r)', L, 1.8, 'stroke-linejoin="round"') + path(`M${T.map((t) => at(t, mid(t) + w(t))).join('L')}L${[...T].reverse().map((t) => at(t, mid(t) + w(t) * 0.15)).join('L')}Z`, '#A96F1A', 'none', 0, 'opacity=".4"');
    };
    for (let i = 0; i < 24; i += 1) { const a = (i / 24) * TAU - TAU / 4; const h = TAU / 48; if (i % 2 === 0) { out.push(blade(a - 0.062, 400, 0.022, '#A96F1A'), blade(a + 0.062, 400, 0.022, '#A96F1A'), blade(a, 452, 0.034, '#A96F1A')); } else out.push(flame(a, 462)); out.push(blade(a + h, 350, 0.02, '#A96F1A')); }
    for (let i = 0; i < 12; i += 1) { const [x, y] = polar(C, C, 462, (i / 12) * TAU - TAU / 4); out.push(star(x, y, 30, 'url(#m)'), circle(x, y, 6.5, i % 3 ? '#FFF6CF' : '#B4343A', `stroke="${L}" stroke-width="1.6"`)); }
    // the rim that holds the photograph: 232 is the opening
    const ring = (r, w, c, x = '') => circle(C, C, r, 'none', `stroke="${c}" stroke-width="${w}" ${x}`);
    out.push(ring(256, 50, L), ring(256, 46, 'url(#m)'), ring(274, 4, '#FFF1BE'), ring(238, 5, '#FFF1BE'), ring(256, 25, '#17294F'), ring(256, 27, L, 'opacity=".001"'), ring(243.5, 1.8, L), ring(268.5, 1.8, L));
    for (let i = 0; i < 48; i += 1) { const [x, y] = polar(C, C, 256, (i / 48) * TAU); out.push(i % 6 ? circle(x, y, 6.4, '#FFFBEF', `stroke="${L}" stroke-width="1.4"`) : star(x, y, 16, '#F6D37C', L, 1.4) + circle(x, y, 4.4, '#B4343A')); }
    save('radiance', 'rayos', 1000, 1000, out);
    save('radiance', 'sol', 100, 100, [path(range(24, (i) => `M${polar(50, 50, 17, (i / 24) * TAU - 0.09).join(' ')}L${polar(50, 50, i % 2 ? 32 : 46, (i / 24) * TAU).join(' ')}L${polar(50, 50, 17, (i / 24) * TAU + 0.09).join(' ')}Z`).join(''), '#D9A03A', '#8A5A12', 0.8), host(50, 50, 17, { body: '#FFFBEF', line: '#8A5A12', mark: '#B9791F' }, 1.2)]);
}
{
    /** One baroque cloud: scallops round a mound, each with an engraved curl. */
    const arc = (x, y, r, a, b) => `M${polar(x, y, r, a).join(' ')}A${n(r)} ${n(r)} 0 0 1 ${polar(x, y, r, b).join(' ')}`;
    const puff = (x, y, r, t) => circle(x, y, r, t ? 'url(#q)' : 'url(#p)', 'stroke="#A8803C" stroke-width="1.5"') + line(arc(x, y, r * 0.84, 2.5, 5.6) + arc(x, y, r * 0.68, 2.9, 5), '#C7A364', 1.2)
        + line(`M${n(x - r * 0.42)} ${n(y - r * 0.05)}C${n(x - r * 0.4)} ${n(y - r * 0.5)} ${n(x + r * 0.35)} ${n(y - r * 0.55)} ${n(x + r * 0.38)} ${n(y - r * 0.05)}C${n(x + r * 0.38)} ${n(y + r * 0.28)} ${n(x - r * 0.08)} ${n(y + r * 0.26)} ${n(x - r * 0.06)} ${n(y)}Q${n(x)} ${n(y - r * 0.16)} ${n(x + r * 0.12)} ${n(y - r * 0.04)}`, '#C7A364', 1.2);
    const back = [[20, 74, 44], [90, 52, 48], [168, 70, 40], [236, 82, 36], [304, 70, 40], [382, 52, 48], [452, 74, 44]]; const front = [[-6, 116, 44], [58, 104, 40], [122, 116, 40], [186, 122, 36], [236, 126, 34], [286, 122, 36], [350, 116, 40], [414, 104, 40], [478, 116, 44]];
    save('radiance', 'nubes', 472, 190, ['<defs><radialGradient id="p" cx=".4" cy=".25" r=".9"><stop offset=".3" stop-color="#FFFEF9"/><stop offset="1" stop-color="#EADDC0"/></radialGradient><radialGradient id="q" cx=".4" cy=".2" r=".95"><stop offset=".2" stop-color="#F1EBDD"/><stop offset="1" stop-color="#BFC4CC"/></radialGradient></defs>', ...back.map((p) => puff(...p, 1)), ...front.map((p) => puff(...p, 0)), '<defs><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF6EA" stop-opacity="0"/><stop offset=".55" stop-color="#FBF6EA"/></linearGradient></defs><rect y="104" width="472" height="86" fill="url(#v)"/>']);
    const r = rng(21); save('radiance', 'cielo', 160, 160, ['<rect width="160" height="160" fill="#14264A"/>', ...range(15, () => { const x = 8 + r() * 144; const y = 8 + r() * 144; const s = 1.4 + r() * 3.6; return path(`M${n(x)} ${n(y - s)}L${n(x + s * 0.25)} ${n(y - s * 0.25)}L${n(x + s)} ${n(y)}L${n(x + s * 0.25)} ${n(y + s * 0.25)}L${n(x)} ${n(y + s)}L${n(x - s * 0.25)} ${n(y + s * 0.25)}L${n(x - s)} ${n(y)}L${n(x - s * 0.25)} ${n(y - s * 0.25)}Z`, '#E9C46F', 'none', 0, `opacity="${n(0.4 + r() * 0.5)}"`); })]);
}
{
    const W = { grain: '#E5B04A', dark: '#A8701F', line: L, stalk: '#C9973A', sw: 2.6, stem: 190, ear: 330, size: 66, awns: 1.7, bend: -1.5 }; const G = { fills: ['#6E2A4A', '#83395C'], line: '#2E0F20', sw: 2.6, shine: '#EFC6D6' };
    save('radiance', 'hero-default', 1080, 1920, ['<defs><radialGradient id="g" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#FFFDF2"/><stop offset=".45" stop-color="#FBE6AE"/><stop offset="1" stop-color="#D99A34"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#g)"/>',
        path(range(60, (i) => `M${polar(540, 920, 200, (i / 60) * TAU - 0.02).join(' ')}L${polar(540, 920, 1200, (i / 60) * TAU - 0.03).join(' ')}L${polar(540, 920, 1200, (i / 60) * TAU + 0.03).join(' ')}L${polar(540, 920, 200, (i / 60) * TAU + 0.02).join(' ')}Z`).join(''), '#FFF6D6', 'none', 0, 'opacity=".7"'),
        ...[1, -1].map((s) => g(`translate(540 1330) scale(${s} 1)`, [wheat(10, 0, -0.2, W), wheat(30, -20, -0.42, { ...W, stem: 130, ear: 270, bend: -1.35, size: 58 }), vineLeaf(110, 0, 180, 0.45, '#8CA05A', L, 3), vineLeaf(80, -40, 140, -0.9, '#9DB06B', L, 3)])),
        grapes(540, 1250, 230, G, 5, 22), host(540, 890, 265, { body: '#FFFDF6', line: '#A8701F', mark: '#C9902F' }, 6)]);
}
