/* Collage — torn paper, tape and stickers from a school notebook. */
import { FREE, TAU, blob, dot, g, line, n, path, poly, polar, range, rng, save, torn } from './quince-lib.mjs';

const D = 'collage'; const PINK = '#EE2F86'; const DEEP = '#C4105F'; const SUN = '#FFD21F'; const INK = '#2B1420'; const MINT = '#2BB6A3';
/** A die-cut sticker: soft shadow, white border, then the drawing. */
const sticker = (outline, art, border = 13) => [path(outline, INK, `opacity=".22" transform="translate(4 7)" stroke="${INK}" stroke-width="${border}" stroke-linejoin="round"`), path(outline, '#FFFFFF', `stroke="#FFFFFF" stroke-width="${border}" stroke-linejoin="round"`), art];
const starD = (x, y, R, r0, pts, spin = -Math.PI / 2) => poly(range(pts * 2, (i) => polar(x, y, i % 2 ? r0 : R, spin + (i * Math.PI) / pts)));
const heartD = (x, y, s) => `M${n(x)} ${n(y + s)}C${n(x - s * 1.5)} ${n(y + s * 0.05)} ${n(x - s * 1.12)} ${n(y - s * 1.05)} ${n(x - s * 0.5)} ${n(y - s * 0.88)}C${n(x - s * 0.18)} ${n(y - s * 0.8)} ${n(x)} ${n(y - s * 0.5)} ${n(x)} ${n(y - s * 0.38)}C${n(x)} ${n(y - s * 0.5)} ${n(x + s * 0.18)} ${n(y - s * 0.8)} ${n(x + s * 0.5)} ${n(y - s * 0.88)}C${n(x + s * 1.12)} ${n(y - s * 1.05)} ${n(x + s * 1.5)} ${n(y + s * 0.05)} ${n(x)} ${n(y + s)}Z`;
const daisy = (x, y, R, petal = '#FFFFFF', heart = SUN, count = 11) => [range(count, (i) => { const a = (i / count) * TAU; const [cx, cy] = polar(x, y, R * 0.62, a); return `<ellipse cx="${cx}" cy="${cy}" rx="${n(R * 0.4)}" ry="${n(R * 0.185)}" transform="rotate(${n((a * 180) / Math.PI)} ${cx} ${cy})" fill="${petal}" stroke="${INK}" stroke-width="${n(R * 0.026)}"/>`; }), dot(x, y, R * 0.27, heart, `stroke="${INK}" stroke-width="${n(R * 0.026)}"`), range(7, (i) => dot(...polar(x, y, R * 0.13, i), R * 0.022, INK))];
save(D, 'star.svg', 200, 200, sticker(starD(100, 104, 78, 36, 5), [path(starD(100, 104, 78, 36, 5), SUN, `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`), line('M66 84Q74 76 84 82M108 82Q118 76 126 84', INK, 5), path('M74 102Q96 136 122 102Q98 112 74 102Z', INK), dot(64, 100, 6, '#FF9EC4'), dot(132, 100, 6, '#FF9EC4')]).flat(4));
save(D, 'heart.svg', 200, 190, sticker(heartD(100, 98, 66), [path(heartD(100, 98, 66), PINK, `stroke="${INK}" stroke-width="4"`), line('M58 78Q60 56 78 54', '#FFD3E6', 8)]).flat(4));
save(D, 'daisy.svg', 200, 200, [dot(104, 107, 90, INK, 'opacity=".18"'), dot(100, 100, 90, MINT, 'stroke="#FFFFFF" stroke-width="7"'), daisy(100, 100, 76)].flat(4));
const bow = (x, y, s, c = PINK, d = DEEP) => g(`translate(${x} ${y}) scale(${s})`, [path('M-8 10C-30 50 -56 74 -70 104L-44 96L-34 118C-20 84 -4 50 6 14Z', d, `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`), path('M8 10C30 50 56 74 70 104L44 96L34 118C20 84 4 50 -6 14Z', d, `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`), path('M0 0C-30 -50 -92 -62 -104 -34C-112 -8 -106 32 -92 40C-66 48 -24 24 0 0Z', c, `stroke="${INK}" stroke-width="4"`), path('M0 0C30 -50 92 -62 104 -34C112 -8 106 32 92 40C66 48 24 24 0 0Z', c, `stroke="${INK}" stroke-width="4"`), line('M-22 -8C-46 -22 -66 -26 -84 -20M-22 6C-46 16 -62 20 -78 18M22 -8C46 -22 66 -26 84 -20M22 6C46 16 62 20 78 18', d, 5), path('M-16 -18Q0 -24 16 -18Q22 0 16 18Q0 24 -16 18Q-22 0 -16 -18Z', c, `stroke="${INK}" stroke-width="4"`)]);
save(D, 'bow.svg', 240, 206, [g('translate(5 8)', `<g opacity=".2">${bow(120, 72, 1, INK, INK)}</g>`), bow(120, 72, 1)]);
{ // X and V, cut from two magazines
    const r = rng(4); const card = (x, y, w, h, c) => poly([...torn(x, x + w, y, 3, 26, r), ...torn(x + w, x, y + h, 3, 26, r)]);
    const X = 'M34 40H86L108 92L132 40H182L138 122L186 208H134L108 152L82 208H30L78 122Z'; const V = 'M256 34H308L334 142L362 34H412L362 206H304Z';
    save(D, 'xv.svg', 440, 250, ['<g transform="translate(12 6) scale(.95)">', g('rotate(-5 110 125)', path(card(10, 14, 196, 218), INK, 'opacity=".22" transform="translate(5 7)"'), path(card(10, 14, 196, 218), SUN), range(60, (i) => dot(24 + (i % 10) * 20, 30 + Math.floor(i / 10) * 38, 5, '#FFE680')), path(X, INK)), g('rotate(4 334 125)', path(card(236, 10, 194, 222), INK, 'opacity=".22" transform="translate(5 7)"'), path(card(236, 10, 194, 222), '#FFFFFF'), range(8, (i) => path(`M${240 + i * 24} 12h12V230h-12Z`, '#FFC2DC')), path(V, DEEP, 'stroke="#FFFFFF" stroke-width="7" paint-order="stroke"')), '</g>'].flat(4));
}
{ // paper edges: the paper is below the tear and its white fibre shows
    for (const [name, c, seed] of [['rip-pink.svg', PINK, 3], ['rip-cream.svg', '#FFF9EC', 9]]) { const r = rng(seed); const top = torn(0, 800, 20, 7, 13, r); const down = top.map(([x, y]) => [x, y + 7 + r() * 9]); save(D, name, 800, 60, [path(poly([...top, [800, 60], [0, 60]]), '#FFFFFF'), path(poly([...down, [800, 60], [0, 60]]), c)], FREE); }
    const r = rng(31); const edge = [...torn(12, 588, 14, 7, 15, r), ...torn(14, 736, 0, 7, 15, r).map(([a, b]) => [586 + b, a]), ...torn(588, 12, 736, 7, 15, r), ...torn(736, 14, 0, 7, 15, r).map(([a, b]) => [14 + b, a])];
    save(D, 'rip-mask.svg', 600, 750, path(poly(edge), '#000'), FREE);
}
{ const zig = range(9, (i) => [i % 2 ? 6 : 0, i * 7]); const zag = range(9, (i) => [i % 2 ? 214 : 220, (8 - i) * 7]); save(D, 'tape.svg', 220, 56, [`<clipPath id="t"><path d="${poly([...zig, ...zag])}"/></clipPath><g clip-path="url(#t)" opacity=".9"><rect width="220" height="56" fill="#8FE0D4"/>${range(14, (i) => `<path d="M${i * 24 - 60} 56l56 -56h11l-56 56Z" fill="#FFFFFF" opacity=".75"/>`).join('')}</g>`]); }
save(D, 'scribble.svg', 260, 40, [line('M8 22Q30 6 52 20T96 20T140 20T184 20T226 18Q244 12 252 20', PINK, 7), line('M30 34Q120 28 214 33', SUN, 6)]);
{ // the default cover: a whole page of the notebook
    const r = rng(17); const out = [`<rect width="1080" height="1920" fill="${SUN}"/>`];
    for (let y = 0; y < 48; y += 1) for (let x = 0; x < 28; x += 1) { const s = 13 * (1 - y / 52); if (s > 2) out.push(dot(x * 40 + (y % 2) * 20, y * 40, s, '#FFE680')); }
    const hill = (y, amp, c, seed) => { const q = rng(seed); const top = torn(0, 1080, 0, 9, 18, q).map(([x, d]) => [x, y + d - Math.sin((x / 1080) * Math.PI) * amp]); out.push(path(poly([...top.map(([x, d]) => [x, d - 16]), [1080, 1920], [0, 1920]]), '#FFFFFF'), path(poly([...top, [1080, 1920], [0, 1920]]), c)); };
    out.push(path(blob(range(40, (i) => polar(540, 720, 396 + (r() - 0.5) * 20, (i / 40) * TAU))), '#FFFFFF'), path(blob(range(40, (i) => polar(540, 720, 372 + (r() - 0.5) * 20, (i / 40) * TAU))), PINK));
    range(26, (i) => out.push(path(poly([polar(540, 720, 420, (i / 26) * TAU), polar(540, 720, 520 + (i % 2) * 50, (i / 26) * TAU + 0.04), polar(540, 720, 420, (i / 26) * TAU + 0.08)]), DEEP)));
    hill(1130, 90, '#FF9EC4', 5);
    const stem = (x, y0, y1) => out.push(line(`M${x} ${y1}Q${x + 26} ${(y0 + y1) / 2} ${x} ${y0}`, MINT, 16), path(`M${x + 8} ${n((y0 + y1) / 2)}q70 -70 110 -20q-50 60 -110 20Z`, MINT, `stroke="${INK}" stroke-width="5"`), path(`M${x + 8} ${n((y0 + y1) / 2 + 70)}q-70 -70 -110 -20q50 60 110 20Z`, MINT, `stroke="${INK}" stroke-width="5"`));
    for (const [x, y, R, c, h] of [[210, 1050, 170, '#FFFFFF', SUN], [880, 1010, 180, '#FFFFFF', SUN], [540, 1190, 200, SUN, PINK], [110, 1370, 130, SUN, PINK], [980, 1380, 140, SUN, PINK], [330, 1430, 130, '#FFFFFF', PINK], [770, 1430, 130, '#FFFFFF', PINK]]) { stem(x, y, 1800); out.push(daisy(x, y, R, c, h, 12)); }
    hill(1640, 40, DEEP, 8); hill(1770, -30, '#FFF9EC', 12);
    out.push(bow(540, 700, 2.7, '#FFFFFF', '#FFD3E6'));
    for (const [x, y, s, c] of [[130, 270, 74, '#FFFFFF'], [930, 330, 90, PINK], [860, 130, 50, '#FFFFFF'], [250, 120, 46, PINK]]) out.push(path(starD(x, y, s, s * 0.46, 5), c, `stroke="${INK}" stroke-width="7" stroke-linejoin="round"`));
    save(D, 'hero-default.svg', 1080, 1920, out.flat(5));
}
