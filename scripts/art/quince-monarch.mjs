/* Monarca — a naturalist's plate: monarchs, a jar, the oyamel forest. */
import { TAU, blob, cubic, dot, g, leafD, line, mix, n, open, path, polar, ramp, range, rng, save } from './quince-lib.mjs';

const D = 'monarch'; const INK = '#24140E';
/* One pair of wings, right side; the body sits on x = 0. */
const FORE = [[[4, -6], [30, -70], [92, -128], [150, -132]], [[150, -132], [176, -132], [170, -104], [156, -84]], [[156, -84], [140, -56], [124, -40], [112, -12]], [[112, -12], [84, 6], [30, 8], [4, 4]]];
const HIND = [[[4, 0], [40, -6], [92, -14], [116, 14]], [[116, 14], [128, 44], [106, 78], [82, 92]], [[82, 92], [62, 104], [40, 98], [30, 74]], [[30, 74], [20, 54], [10, 30], [4, 12]]];
const outline = (segs) => `M${segs[0][0]}` + segs.map((s) => `C${s[1]} ${s[2]} ${s[3]}`).join('') + 'Z';
const sample = (segs, count) => segs.flatMap((s) => range(count, (i) => cubic(...s, i / count)));
const toward = (p, c, k) => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k];
function wings(detail = true, warm = 0) {
    const out = [];
    for (const [segs, c, k, seed] of [[HIND, [34, 18], 0.8, 5], [FORE, [44, -28], 0.8, 9]]) {
        const pts = sample(segs, 7); const fore = segs === FORE;
        out.push(path(outline(segs), INK));
        const inner = pts.map((p) => toward(p, c, k));
        out.push(path(blob(fore ? inner.map(([x, y]) => (x + -y * 0.7 > 158 ? toward([x, y], c, 0.74) : [x, y])) : inner), fore ? 'url(#o)' : 'url(#q)'));
        if (!detail) continue;
        // veins fan out from the wing's root
        const ends = fore ? [[70, -92], [104, -98], [128, -82], [126, -58], [114, -34], [92, -10]] : [[96, 10], [106, 36], [92, 64], [68, 82], [40, 78]];
        const root = fore ? [40, -40] : [38, 22];
        out.push(line(`M4 -2Q${fore ? '30 -36' : '20 8'} ${root[0]} ${root[1]}`, INK, 3.4));
        ends.forEach(([x, y], i) => out.push(line(`M${root[0]} ${root[1]}Q${n((root[0] + x) / 2 + (fore ? 2 : 4))} ${n((root[1] + y) / 2 - 6 + i * 2)} ${x} ${y}`, INK, 3)));
        out.push(line(open(fore ? [[62, -78], [84, -64], [88, -40], [74, -16]] : [[74, 8], [80, 34], [66, 56], [44, 54]]), INK, 2.4));
        const r = rng(seed);
        // two rows of white points along the margin
        for (const [kk, size] of [[0.955, 2.1], [0.885, 1.8]]) sample(segs, 9).forEach((p, i) => { const edge = fore ? p[0] > 108 || p[1] < -118 : p[0] > 84 || p[1] > 66; if (edge && r() > 0.12) { const q = toward(p, c, kk); out.push(dot(q[0], q[1], size * (0.8 + r() * 0.5), '#FFF8EA')); } });
        if (fore) out.push(...[[122, -112, 7, 3.4], [138, -104, 6, 3.4], [130, -96, 5, 3], [112, -106, 6, 3]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(-38 ${x} ${y})" fill="${mix('#F9C98B', '#FFF3DD', warm)}"/>`));
    }
    return out.join('');
}
const DEFS = '<radialGradient id="o" gradientUnits="userSpaceOnUse" cx="20" cy="-20" r="130"><stop offset="0" stop-color="#F9A63A"/><stop offset=".55" stop-color="#EE7F1F"/><stop offset="1" stop-color="#C9540F"/></radialGradient><radialGradient id="q" gradientUnits="userSpaceOnUse" cx="20" cy="10" r="110"><stop offset="0" stop-color="#FBB04A"/><stop offset=".6" stop-color="#F08A2A"/><stop offset="1" stop-color="#D4621A"/></radialGradient>';
const BODY = `<path d="M0 -22Q7 -12 5 6Q6 40 0 58Q-6 40 -5 6Q-7 -12 0 -22Z" fill="${INK}"/>${dot(0, -25, 6, INK)}${[[-2.6, -26], [2.6, -26], [-2.6, -14], [2.6, -14], [0, -8]].map(([x, y]) => dot(x, y, 1.3, '#FFF8EA')).join('')}${line('M-2 -30Q-8 -52 -22 -60M2 -30Q8 -52 22 -60', INK, 1.7)}${dot(-22, -60, 2.4, INK)}${dot(22, -60, 2.4, INK)}`;
/** left/right: how open each wing looks from this angle (1 = flat). */
const monarch = (left, right, tilt = 0) => g(`skewY(${tilt})`, g(`scale(${-left} 1)`, wings()), g(`scale(${right} 1)`, wings())) + BODY;
save(D, 'open.svg', 360, 260, [`<defs>${DEFS}</defs>`, g('translate(180 146)', monarch(1, 1))]);
save(D, 'flying.svg', 330, 270, [`<defs>${DEFS}</defs>`, g('translate(120 146) rotate(14)', monarch(0.5, 0.96, -6))]);
save(D, 'side.svg', 230, 280, [`<defs>${DEFS}</defs>`, g('translate(38 162) rotate(8)', wings(), BODY)]);

const milkweed = (x, y, h, seed) => {
    const r = rng(seed); const o = [line(`M${x} ${y}q${n((r() - 0.5) * 20)} ${-h / 2} ${n((r() - 0.5) * 26)} ${-h}`, '#4F6B3A', 4)];
    range(5, (i) => { const yy = y - h * (0.16 + i * 0.16); for (const s of [-1, 1]) { const a = -Math.PI / 2 + s * (1.05 - i * 0.05); o.push(path(leafD(x, yy, h * (0.42 - i * 0.03), a, 0.16), s > 0 ? '#6F8C4C' : '#5B7A40'), line(`M${x} ${n(yy)}L${polar(x, yy, h * (0.36 - i * 0.03), a).join(' ')}`, '#3F5A2E', 1.2)); } });
    range(26, () => { const [px, py] = polar(x, y - h - 6, Math.sqrt(r()) * 24, r() * TAU); o.push(dot(px, py * 0.94 + (y - h) * 0.06, 4.6, r() > 0.5 ? '#E8743B' : '#F4A259'), dot(px, py * 0.94 + (y - h) * 0.06 - 1.4, 1.7, '#FFE3B0')); });
    return o;
};
const JAR = 'M86 70H234Q238 92 262 112Q282 130 282 164V396Q282 424 254 424H66Q38 424 38 396V164Q38 130 58 112Q82 92 86 70Z';
save(D, 'jar-back.svg', 320, 440, [
    '<defs><linearGradient id="v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9D9CF"/><stop offset=".18" stop-color="#EEF4EC"/><stop offset=".8" stop-color="#E4EEE4"/><stop offset="1" stop-color="#B7CBBF"/></linearGradient></defs>',
    '<ellipse cx="160" cy="426" rx="150" ry="12" fill="#5A3A22" opacity=".22"/>', path(JAR, 'url(#v)', 'opacity=".86"'),
    ...milkweed(116, 408, 190, 4), ...milkweed(208, 408, 150, 12), ...milkweed(160, 410, 230, 19),
    path('M44 392Q100 372 160 386T276 386V396Q276 418 254 418H66Q44 418 44 396Z', '#7A5A38'), ...range(30, (i) => { const r = rng(i + 3); return dot(54 + r() * 212, 396 + r() * 16, 1.6 + r() * 2.4, i % 2 ? '#5C4128' : '#9C7A50'); }),
]);
save(D, 'jar-front.svg', 320, 440, [
    '<defs><linearGradient id="h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".1"/></linearGradient></defs>',
    path(JAR, '#FFFFFF', 'opacity=".12"'), line(JAR, '#8FA79A', 4), line('M96 82Q92 104 70 122Q50 138 50 166V392', '#FFFFFF', 4, 'opacity=".9"'),
    path('M62 176Q62 146 84 130L96 138Q78 150 78 180V360Q78 376 70 376Q62 376 62 360Z', 'url(#h)'), line('M264 176V352', '#FFFFFF', 7, 'opacity=".55"'), line('M264 372v14', '#FFFFFF', 7, 'opacity=".55"'),
    '<rect x="80" y="58" width="160" height="16" rx="8" fill="#E7F0E8" stroke="#8FA79A" stroke-width="3"/>', line('M92 63H190', '#FFFFFF', 4),
    line('M78 90Q160 104 242 90M80 96Q160 111 240 96', '#B08A54', 3.4),
]);
{ const r = rng(6); save(D, 'cork.svg', 200, 100, [
    '<defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#A97843"/><stop offset=".3" stop-color="#DDB079"/><stop offset="1" stop-color="#96683A"/></linearGradient></defs>',
    path('M22 18H178L166 92Q100 100 34 92Z', 'url(#c)'), '<ellipse cx="100" cy="18" rx="78" ry="12" fill="#E8C392"/><ellipse cx="100" cy="18" rx="78" ry="12" fill="none" stroke="#B4854E" stroke-width="2"/>',
    ...range(46, () => { const y = 32 + r() * 56; const w = 74 - (y - 18) * 0.15; return `<ellipse cx="${n(100 + (r() * 2 - 1) * w * 0.94)}" cy="${n(y)}" rx="${n(1.5 + r() * 4)}" ry="${n(1 + r() * 1.6)}" fill="#8A5C30" opacity="${n(0.4 + r() * 0.5)}"/>`; }), ...range(18, () => { const [x, y] = polar(0, 0, Math.sqrt(r()), r() * TAU); return `<ellipse cx="${n(100 + x * 68)}" cy="${n(18 + y * 8)}" rx="3" ry="1.2" fill="#B4854E"/>`; }),
]); }
save(D, 'tag.svg', 180, 130, [
    path('M34 26L58 8H160Q170 8 170 18V108Q170 118 160 118H58L34 100Q28 63 34 26Z', '#5A3A22', 'opacity=".25" transform="translate(3 5)"'), path('M30 26L56 8H160Q170 8 170 18V108Q170 118 160 118H56L30 100Q24 63 30 26Z', '#FBF1DC'), line('M36 30L58 15H156Q163 15 163 22V104Q163 111 156 111H58L36 96Q32 63 36 30Z', '#C08A4A', 1.6),
    dot(46, 63, 8, '#C08A4A'), dot(46, 63, 4.4, '#6B4E3A'), line('M46 63Q18 40 4 6M46 63Q16 58 0 26', '#B08A54', 3),
]);
{ // the sanctuary at sunrise
    const r = rng(15); const out = [
        `<defs>${DEFS}<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9762B"/><stop offset=".3" stop-color="#F6A855"/><stop offset=".62" stop-color="#FBD9A0"/><stop offset="1" stop-color="#FBF3E4"/></linearGradient><radialGradient id="sun"><stop offset="0" stop-color="#FFF8DF"/><stop offset=".3" stop-color="#FFE9B0" stop-opacity=".9"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE3BB" stop-opacity="0"/><stop offset="1" stop-color="#FBEBCF"/></linearGradient></defs>`,
        '<rect width="1080" height="1920" fill="url(#sky)"/><circle cx="640" cy="640" r="560" fill="url(#sun)"/><circle cx="640" cy="640" r="120" fill="#FFFBEA"/>'];
    const fir = (x, base, h, fill) => { const o = [`M${n(x - h * 0.012)} ${base}L${n(x)} ${n(base - h)}L${n(x + h * 0.012)} ${base}Z`]; const tiers = Math.round(h / 34); for (let i = 1; i < tiers; i += 1) { const k = i / tiers; const y = base - h + h * k * 0.94; const w = h * 0.21 * k ** 0.85 * (0.85 + r() * 0.3); const d = h * 0.05; o.push(`M${n(x)} ${n(y - d)}Q${n(x + w * 0.5)} ${n(y)} ${n(x + w)} ${n(y + d * 0.9)}Q${n(x + w * 0.45)} ${n(y + d * 0.5)} ${n(x)} ${n(y + d * 0.35)}Q${n(x - w * 0.5)} ${n(y + d * 0.5)} ${n(x - w * 0.96)} ${n(y + d * 1.0)}Q${n(x - w * 0.45)} ${n(y)} ${n(x)} ${n(y - d)}Z`); } return path(o.join(''), fill); };
    out.push(path('M0 900Q180 740 380 850T760 760T1080 830V1300H0Z', '#EFA565'), path('M0 1010Q220 880 460 980T900 900T1080 960V1300H0Z', '#DE8A4E'));
    for (const [count, base, h, fill] of [[17, 1180, 330, '#C97844'], [13, 1300, 480, '#99583A'], [8, 1440, 660, '#5E3A2C']]) { range(count, (i) => { const x = ((i + 0.5 + (r() - 0.5) * 0.5) / count) * 1160 - 40; if (h < 600 || Math.abs(x - 560) > 190) out.push(fir(x, base + r() * 40, h * (0.8 + r() * 0.4), fill)); }); out.push(`<rect y="${base - 260}" width="1080" height="340" fill="url(#mist)" opacity=".7"/>`); }
    out.push('<rect y="1180" width="1080" height="740" fill="url(#mist)"/><rect y="1500" width="1080" height="420" fill="#FBEBCF"/>');
    // the flock, far ones first
    range(90, () => { const x = r() * 1080; const y = 180 + r() * 1080; const s = 0.03 + r() * 0.05; const c = ramp(['#8A3A10', '#D4621A', '#F08A2A'], r()); out.push(g(`translate(${n(x)} ${n(y)}) rotate(${n(r() * 90 - 45)}) scale(${n(s * 10) / 10 || 0.1})`, `<path d="M0 0Q30 -80 120 -90Q110 -20 0 6Q-60 -30 ${n(-90 + r() * 60)} -96Q-30 -90 0 0Z" fill="${c}"/>`)); });
    save(D, 'hero-default.svg', 1080, 1920, out);
}
