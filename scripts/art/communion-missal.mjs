/* Misal: an illuminated page and the mother-of-pearl book that holds it. */
import { save, n, TAU, rng, range, polar, g, flip, circle, path, line, wheat, grapes, vineLeaf, tendril, chalice, host, walk, through } from './communion-lib.mjs';

const INK = '#4A2412'; const GOLD = '#C9973A';
const W = { grain: '#DDAA47', dark: '#A8701F', line: INK, stalk: '#B9A04C', sw: 1.1, bend: 0.5, stem: 60, ear: 74, size: 17, awns: 2.4 };
const G = { fills: ['#7A2B45', '#8E3853', '#692039'], line: '#3A1020', sw: 1, shine: '#F0C6D2' };
const LEAF = '#7E9455'; const LEAF2 = '#97A968';
const dot = (x, y, r) => circle(x, y, r, GOLD, `stroke="${INK}" stroke-width=".8"`) + circle(x - r * 0.3, y - r * 0.3, r * 0.28, '#FBE9B4');

/* ── the margin: one repeat of a vine that climbs beside the text ───────── */
{
    const w = 88; const h = 360; const wave = (y) => 40 + Math.sin((y / h) * TAU * 1) * 15; const pts = range(25, (i) => [wave(i * 15), i * 15]);
    const vine = through([[wave(-15), -15], ...pts, [wave(15), h + 15]]);
    save('missal', 'margen', w, h, [
        `<rect x="2" width="5" height="${h}" fill="${GOLD}"/><rect x="7" width="2.4" height="${h}" fill="#21466B"/>`,
        line(vine, INK, 3.6), line(vine, '#93803D', 2),
        tendril(54, 74, 26, 0.9, 1, INK, 1), tendril(27, 236, 24, 2.6, -1, INK, 1), tendril(40, 176, 22, -0.6, 1, INK, 1),
        vineLeaf(54, 92, 34, -1.2, LEAF, INK, 1), vineLeaf(46, 20, 30, 2.6, LEAF2, INK, 1), vineLeaf(27, 262, 34, -0.35, LEAF, INK, 1), vineLeaf(32, 212, 28, 2.4, LEAF2, INK, 1),
        grapes(47, 118, 58, G, 4, 16), g('translate(29 338) scale(.72)', wheat(0, 0, -1.32, { ...W, stem: 30, bend: 0.3 })), g('translate(30 338) scale(.56)', wheat(0, 0, -0.95, { ...W, stem: 26, bend: 0.3, ear: 60 })),
        ...[[22, 40, 3], [62, 50, 2.4], [20, 132, 2.6], [66, 200, 3], [58, 224, 2.2], [18, 300, 2.8], [62, 330, 2.4], [22, 180, 2]].map(([x, y, r]) => dot(x, y, r)),
    ]);
}
/* ── a garland for the foot of pages and the closing ────────────────────── */
const garland = (o = {}) => {
    const half = [line('M180 34Q120 62 60 40T8 30', INK, 3), line('M180 34Q120 62 60 40T8 30', '#93803D', 1.6),
        g('translate(112 48) rotate(-60)', wheat(0, 0, -1.57, { ...W, stem: 16, ear: 60, awns: 1.4, bend: -0.4 })), g('translate(118 54) rotate(-96)', wheat(0, 0, -1.57, { ...W, stem: 10, ear: 56, awns: 1.4, bend: 0.3 })),
        vineLeaf(120, 52, 38, 2.1, LEAF, INK, 1.1), vineLeaf(148, 47, 34, -2, LEAF2, INK, 1.1), tendril(34, 34, 26, -2.4, 1, INK, 1), tendril(20, 32, 20, 2.6, -1, INK, 1), grapes(150, 52, 60, G, 9, 17), dot(8, 30, 3), dot(56, 62, 2.6), dot(104, 24, 2.6), dot(38, 58, 2)];
    return g(`translate(${o.x || 0} ${o.y || 0})`, [half.join(''), flip(360, half), vineLeaf(180, 30, 40, -1.57, LEAF, INK, 1.1), grapes(180, 40, 68, G, 3, 20)]);
};
save('missal', 'guirnalda', 360, 124, garland());

/* ── the cover ──────────────────────────────────────────────────────────── */
{
    const w = 300; const h = 400; const r = rng(12); const E = { grain: '#E6BE62', dark: '#B27F2B', line: '#7A5216', stalk: '#C99B44', shine: '#FFF3C4', sw: 1, bend: 1.35, stem: 34, ear: 92, size: 18, awns: 1.2 };
    const pearl = range(26, () => { const y = r() * h; const x = r() * w; return path(`M${n(x - 90)} ${n(y)}Q${n(x)} ${n(y - 26 - r() * 20)} ${n(x + 90)} ${n(y + (r() - 0.5) * 30)}Q${n(x)} ${n(y + 14)} ${n(x - 90)} ${n(y)}Z`, ['#F3DCD6', '#DCE9E4', '#FFFFFF', '#E9E1F0', '#F7EDD6'][Math.floor(r() * 5)], 'none', 0, `opacity="${n(0.25 + r() * 0.3)}"`); });
    const corner = [path('M16 16H92Q70 26 66 42Q44 40 42 64Q26 70 16 92Z', 'url(#o)', '#7A5216', 1), line('M24 24H72Q58 32 55 48Q38 48 36 64Q28 68 24 74Z', '#7A5216', 0.9), circle(34, 34, 5.5, '#FFF3C4', 'stroke="#7A5216" stroke-width="1"'), tendril(46, 50, 30, 0.78, 1, '#8A5E1C', 1.6), line('M92 16H150M16 92V200', '#B9862F', 2), line('M98 22H150M22 98V200', '#B9862F', 0.8)];
    const quarter = (t) => g(t, corner);
    save('missal', 'pasta', w, h, [
        '<defs><linearGradient id="n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDF8EE"/><stop offset=".5" stop-color="#F3E8DA"/><stop offset="1" stop-color="#E3D6C6"/></linearGradient><linearGradient id="o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7DE92"/><stop offset=".45" stop-color="#D2A043"/><stop offset="1" stop-color="#A87424"/></linearGradient><clipPath id="c"><rect width="300" height="400" rx="7"/></clipPath></defs>',
        `<g clip-path="url(#c)"><rect width="${w}" height="${h}" fill="url(#n)"/>${pearl.join('')}<path d="M0 0H13V400H0Z" fill="#8A6A3C" opacity=".22"/><path d="M13 0V400" stroke="#FFF" opacity=".7"/></g>`,
        quarter(''), quarter(`translate(${w} 0) scale(-1 1)`), quarter(`translate(0 ${h}) scale(1 -1)`), quarter(`translate(${w} ${h}) scale(-1 -1)`),
        // The wreath leaves the middle free for the medal that carries the initial.
        ...[1, -1].map((s) => g(`translate(150 316) scale(${s} 1)`, [wheat(0, -2, -0.28, { ...E, stem: 62, bend: -1.75, ear: 118, size: 17, awns: 1.1 }), g('translate(30 -6)', vineLeaf(0, 0, 40, 0.35, '#D9B458', '#7A5216', 1)), g('translate(26 -14)', vineLeaf(0, 0, 32, -1.15, '#E6C673', '#7A5216', 1)), tendril(48, 22, 30, 0.5, -1, '#8A5E1C', 1.5)])),
        grapes(150, 300, 62, { fills: ['#E3BA5C', '#D2A043'], line: '#7A5216', sw: 1, shine: '#FFF6D2' }, 6, 17),
        path('M146.5 66H153.5V84H168V91H153.5V122H146.5V91H132V84H146.5Z', 'url(#o)', '#7A5216', 1), ...range(12, (i) => { const a = (i / 12) * TAU + TAU / 24; const [x1, y1] = polar(150, 88, 22, a); const [x2, y2] = polar(150, 88, i % 2 ? 34 : 29, a); return line(`M${x1} ${y1}L${x2} ${y2}`, '#B9862F', 1.6); }),
    ]);
    save('missal', 'medalla', 120, 120, ['<defs><radialGradient id="m" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#FFF0B8"/><stop offset=".5" stop-color="#D9A848"/><stop offset="1" stop-color="#94641C"/></radialGradient></defs>',
        circle(61, 63, 55, '#5A3A10', 'opacity=".3"'), circle(60, 60, 55, 'url(#m)', 'stroke="#7A5216" stroke-width="1.4"'), ...range(40, (i) => { const [x, y] = polar(60, 60, 49, (i / 40) * TAU); return circle(x, y, 2.4, '#FFF0B8', 'stroke="#8A5E1C" stroke-width=".7"'); }), circle(60, 60, 43, '#FBF3E2', 'stroke="#8A5E1C" stroke-width="1.6"'), circle(60, 60, 39.5, 'none', 'stroke="#C9973A" stroke-width=".9"')]);
}
/* ── the miniature ──────────────────────────────────────────────────────── */
{
    const w = 1080; const h = 1920; const r = rng(5);
    const big = { ...W, sw: 3, stem: 420, ear: 400, size: 86, bend: 0.62, awns: 2.6 }; const bg = { ...G, sw: 3 };
    const diaper = []; for (let y = 0; y < 21; y += 1) for (let x = 0; x < 13; x += 1) { const px = x * 90; const py = y * 90 + 10; diaper.push(path(`M${px} ${py - 45}L${px + 45} ${py}L${px} ${py + 45}L${px - 45} ${py}Z`, (x + y) % 2 ? '#1D3F63' : '#234A72', '#D9AE52', 2.4), path(`M${px} ${py - 16}Q${px + 4} ${py - 4} ${px + 16} ${py}Q${px + 4} ${py + 4} ${px} ${py + 16}Q${px - 4} ${py + 4} ${px - 16} ${py}Q${px - 4} ${py - 4} ${px} ${py - 16}Z`, '#E8C56E')); }
    const rays = range(48, (i) => { const a = (i / 48) * TAU; const R = i % 2 ? 330 : 400; const [x, y] = polar(540, 640, R, a); const [x1, y1] = polar(540, 640, 190, a - 0.035); const [x2, y2] = polar(540, 640, 190, a + 0.035); return `M${x1} ${y1}L${x} ${y}L${x2} ${y2}Z`; }).join('');
    save('missal', 'hero-default', w, h, [
        '<defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DC8C"/><stop offset=".5" stop-color="#DDAE4E"/><stop offset="1" stop-color="#F3D585"/></linearGradient></defs>',
        `<rect width="${w}" height="${h}" fill="#1D3F63"/>`, diaper.join(''),
        circle(540, 640, 430, 'url(#f)', `stroke="${INK}" stroke-width="5"`), circle(540, 640, 405, 'none', `stroke="${INK}" stroke-width="2"`), path(rays, '#FFF4CF', INK, 1.6),
        host(540, 640, 178, { body: '#FFFBEF', line: '#A8701F', mark: '#C9973A' }, 6),
        // the sheaf and the vine
        ...[-1, 1].flatMap((s) => [0, 1, 2].map((i) => g(`translate(540 1500) scale(${s} 1)`, wheat(30 + i * 30, 60, -1.3 + i * 0.2, { ...big, stem: 470 - i * 90, bend: 0.12 + i * 0.1, ear: 380 - i * 30 })))),
        path('M0 1530Q270 1470 540 1520T1080 1510V1920H0Z', '#8FA25C', INK, 5), path('M0 1640Q300 1580 620 1650T1080 1620V1920H0Z', '#7A8F4B', INK, 4),
        ...range(70, () => { const x = r() * w; const y = 1560 + r() * 340; return line(`M${n(x)} ${n(y)}q-6 -18 -14 -24m14 24q0 -20 4 -32m-4 32q8 -16 16 -20`, '#4F6330', 3, 'opacity=".7"'); }),
        ...[-1, 1].map((s) => g(`translate(540 1330) scale(${s} 1)`, [vineLeaf(150, 90, 190, 0.5, LEAF, INK, 3), vineLeaf(180, 20, 160, -0.5, LEAF2, INK, 3), vineLeaf(330, 130, 170, 0.1, LEAF2, INK, 3), tendril(330, 60, 130, -0.9, 1, INK, 3.4), grapes(250, 110, 300, bg, s + 7, 24), grapes(410, 150, 220, bg, s + 11, 20)])),
        chalice(540, 900, 640, { body: '#E6B854', dark: '#9A651C', light: '#FFF3C4', line: INK, gem: '#A3262B', inside: '#7A2B45' }, 5),
    ]);
}
/* A small chalice for the first page, seen while the cover turns. */
save('missal', 'pagina', 200, 250, ['<rect width="200" height="250" fill="#1F4468"/>', ...range(12, (y) => range(9, (x) => (x + y) % 2 ? '' : circle(x * 25, y * 23, 1.6, '#D9AE52')).join('')),
    circle(100, 84, 62, '#E3B95C', `stroke="${INK}" stroke-width="1.4"`), path(range(32, (i) => { const a = (i / 32) * TAU; return `M${polar(100, 84, 30, a - 0.05).join(' ')}L${polar(100, 84, i % 2 ? 50 : 58, a).join(' ')}L${polar(100, 84, 30, a + 0.05).join(' ')}Z`; }).join(''), '#FFF4CF'), host(100, 84, 28, { body: '#FFFBEF', line: '#A8701F', mark: '#C9973A' }, 1.4),
    ...[-1, 1].map((s) => g(`translate(100 238) scale(${s} 1)`, [wheat(14, 0, -0.95, { ...W, stem: 40, ear: 80, bend: -0.3, sw: 0.9 }), vineLeaf(26, -8, 36, 0, LEAF, INK, 1)])), chalice(100, 122, 108, { body: '#E6B854', dark: '#9A651C', light: '#FFF3C4', line: INK, gem: '#A3262B', inside: '#7A2B45' }, 1.2)]);
