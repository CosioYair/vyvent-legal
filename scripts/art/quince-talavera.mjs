/* Talavera — Puebla loza: cobalt in two washes over milky glaze. */
import { TAU, dot, g, leafD, line, n, open, path, polar, range, rng, save } from './quince-lib.mjs';

const D = 'talavera'; const INK = '#17337F'; const BLUE = '#2C57B8'; const WASH = '#8FB0E6'; const MIST = '#D3E1F7'; const GLAZE = '#FCFBF5';
/* A painted shape: a pale wash laid a little off its darker outline, as loza is. */
const P = (d, fill, sw = 3, off = 2) => g(`translate(${off} ${off})`, path(d, MIST)) + path(d, fill, `stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"`);
const at = (x, y, a, d, s) => `${n(x + Math.cos(a) * d - Math.sin(a) * s)} ${n(y + Math.sin(a) * d + Math.cos(a) * s)}`;
/** Brush comma: thick start, thin curled end. */
const comma = (x, y, a, L, w, bend, fill = INK) => path(`M${at(x, y, a, 0, -w / 2)}C${at(x, y, a, L * 0.35, -w + bend * 0.2)} ${at(x, y, a, L * 0.8, bend * 0.6)} ${at(x, y, a, L, bend)}C${at(x, y, a, L * 0.7, bend * 0.75 + w * 0.5)} ${at(x, y, a, L * 0.3, w * 0.9)} ${at(x, y, a, 0, w / 2)}Z`, fill);
function flower(x, y, R, petals, sw = 3, spin = 0) {
    const o = [];
    range(petals, (i) => { const a = spin + (i / petals) * TAU; const w = (Math.PI / petals) * R * 0.98; o.push(P(`M${at(x, y, a, R * 0.2, 0)}C${at(x, y, a, R * 0.45, -w)} ${at(x, y, a, R * 0.95, -w)} ${at(x, y, a, R * 0.93, 0)}C${at(x, y, a, R * 0.95, w)} ${at(x, y, a, R * 0.45, w)} ${at(x, y, a, R * 0.2, 0)}Z`, WASH, sw)); o.push(comma(...polar(x, y, R * 0.3, a), a, R * 0.42, R * 0.13, 0, BLUE)); });
    o.push(dot(x, y, R * 0.27, GLAZE, `stroke="${INK}" stroke-width="${sw}"`), dot(x, y, R * 0.13, INK), ...range(8, (i) => dot(...polar(x, y, R * 0.2, (i / 8) * TAU), R * 0.026, INK)));
    return o.join('');
}
const leaf = (x, y, L, a, sw = 3) => P(leafD(x, y, L, a, 0.26), BLUE, sw) + line(`M${at(x, y, a, L * 0.12, 0)}L${at(x, y, a, L * 0.86, 0)}`, MIST, sw * 0.8);
const tulip = (x, y, L, a, sw = 3) => P(`M${at(x, y, a, 0, 0)}C${at(x, y, a, L * 0.1, -L * 0.52)} ${at(x, y, a, L * 0.7, -L * 0.42)} ${at(x, y, a, L, -L * 0.36)}Q${at(x, y, a, L * 0.68, -L * 0.14)} ${at(x, y, a, L * 1.02, 0)}Q${at(x, y, a, L * 0.68, L * 0.14)} ${at(x, y, a, L, L * 0.36)}C${at(x, y, a, L * 0.7, L * 0.42)} ${at(x, y, a, L * 0.1, L * 0.52)} ${at(x, y, a, 0, 0)}Z`, WASH, sw) + comma(...polar(x, y, L * 0.12, a), a, L * 0.6, L * 0.2, 0, BLUE);

{ // the wall tile: four of them meet in a flower
    const T = 160; const o = [`<rect width="${T}" height="${T}" fill="${GLAZE}"/>`];
    for (const [x, y, a] of [[0, 0, Math.PI / 4], [T, 0, Math.PI * 0.75], [0, T, -Math.PI / 4], [T, T, -Math.PI * 0.75]]) {
        o.push(`<circle cx="${x}" cy="${y}" r="58" fill="${MIST}"/><circle cx="${x}" cy="${y}" r="58" fill="none" stroke="${INK}" stroke-width="3.4"/><circle cx="${x}" cy="${y}" r="51" fill="none" stroke="${BLUE}" stroke-width="1.6"/>`);
        o.push(...[-0.52, 0, 0.52].map((k) => comma(...polar(x, y, 20, a + k), a + k, 27, 9, 0, k ? BLUE : INK)), dot(x, y, 15, INK), dot(x, y, 7, GLAZE));
    }
    range(4, (i) => { const a = (i / 4) * TAU; o.push(leaf(...polar(80, 80, 21, a), 48, a, 2.4)); });
    o.push(flower(80, 80, 31, 8, 2), ...[[80, 0], [80, 160], [0, 80], [160, 80]].map(([x, y]) => dot(x, y, 6, INK)));
    o.push(`<rect x=".8" y=".8" width="${T - 1.6}" height="${T - 1.6}" fill="none" stroke="#B9BEC9" stroke-width="1.6"/>`, `<path d="M2 ${T - 2}V2H${T - 2}" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>`);
    save(D, 'tile.svg', T, T, o);
}
{ // border tile, runs left to right
    const o = [`<rect width="120" height="60" fill="${GLAZE}"/><path d="M0 5H120M0 55H120" stroke="${INK}" stroke-width="5"/><path d="M0 11H120M0 49H120" stroke="${BLUE}" stroke-width="1.6"/>`];
    o.push(line('M0 30C20 12 40 12 60 30S100 48 120 30', BLUE, 3), flower(30, 30, 12, 6, 1.6), flower(90, 30, 12, 6, 1.6), leaf(52, 26, 18, -0.9, 1.4), leaf(68, 34, 18, 2.2, 1.4), leaf(112, 34, 16, 0.9, 1.4), leaf(8, 26, 16, -2.2, 1.4));
    save(D, 'border.svg', 120, 60, o);
}
{ // the plate: only the rim, the photograph shows through its well
    const o = ['<defs><radialGradient id="p" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".72" stop-color="#FCFBF5"/><stop offset="1" stop-color="#DDE3EE"/></radialGradient></defs>'];
    const ring = (R, r0) => `M${400 - R} 400a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0ZM${400 - r0} 400a${r0} ${r0} 0 1 1 ${2 * r0} 0a${r0} ${r0} 0 1 1 ${-2 * r0} 0Z`;
    o.push(path(ring(394, 246), 'url(#p)', 'fill-rule="evenodd"'));
    for (const [R, w, c] of [[389, 9, INK], [378, 2.4, BLUE], [262, 2.4, BLUE], [251, 8, INK]]) o.push(`<circle cx="400" cy="400" r="${R}" fill="none" stroke="${c}" stroke-width="${w}"/>`);
    range(72, (i) => o.push(dot(...polar(400, 400, 368, (i / 72) * TAU), 3, i % 2 ? BLUE : INK)));
    range(8, (i) => {
        const a = (i / 8) * TAU - Math.PI / 2; const b = a + TAU / 16; const [fx, fy] = polar(400, 400, 318, a); const [tx, ty] = polar(400, 400, 276, b);
        o.push(line(open(range(12, (k) => polar(400, 400, 318 + Math.sin((k / 11) * Math.PI) * -34, a + 0.12 + (k / 11) * (TAU / 8 - 0.24)))), INK, 3.4));
        for (const s of [-1, 1]) { o.push(leaf(...polar(400, 400, 296, b + s * 0.13), 46, b + s * 1.0, 2.4), leaf(...polar(400, 400, 316, a + s * 0.15), 36, a + s * 0.75, 2.2), leaf(...polar(400, 400, 304, a + s * 0.15), 30, a + s * 2.3, 2.2)); o.push(comma(...polar(400, 400, 352, b + s * 0.05), b + s * 1.5, 34, 9, s * -8)); }
        o.push(tulip(tx, ty, 62, b, 2.6), flower(fx, fy, 45, 8, 2.6, a));
    });
    save(D, 'plate.svg', 800, 800, o);
}
{ // a small painted flower for headings
    const o = [line('M12 30C60 8 92 14 120 30S180 52 228 30', BLUE, 2.6)]; for (const s of [-1, 1]) o.push(leaf(120 + s * 34, 30 - s * 8, 32, s > 0 ? -0.7 : Math.PI - 0.7, 2), leaf(120 + s * 60, 30, 30, s > 0 ? 0.8 : Math.PI + 0.8, 2), dot(120 + s * 102, 28, 4, INK), comma(120 + s * 80, 32, s > 0 ? -0.5 : Math.PI + 0.5, 22, 7, 0)); o.push(flower(120, 30, 25, 8, 2));
    save(D, 'ramo.svg', 240, 60, o);
}
{ // the painted well: two birds, a vase of flowers
    const r = rng(12); const o = [`<rect width="1080" height="1920" fill="${GLAZE}"/>`]; const cx = 540;
    // scattered brush dots all over the ground
    range(200, () => { const x = r() * 1080; const y = r() * 1920; if (Math.hypot(x - 540, y - 940) > 330) o.push(dot(x, y, 3 + r() * 3, r() > 0.5 ? WASH : BLUE)); });
    o.push('<g transform="translate(54 108) scale(.9)">');
    const stem = (d) => o.push(line(d, INK, 7));
    stem(`M${cx} 1180C${cx} 1040 ${cx} 900 ${cx} 720`); for (const s of [-1, 1]) { stem(`M${cx} 1140C${cx + s * 60} 1000 ${cx + s * 170} 940 ${cx + s * 210} 800`); stem(`M${cx} 1160C${cx + s * 120} 1080 ${cx + s * 240} 1080 ${cx + s * 330} 1020`); }
    for (const s of [-1, 1]) { const A = (a) => (s > 0 ? a : Math.PI - a); [[60, 1040, 96, -0.1], [120, 960, 84, 0.2], [176, 880, 78, 0.35], [40, 980, 86, -1.0], [120, 1076, 90, -0.9], [220, 1070, 84, 0.7], [20, 860, 84, -0.5], [270, 1050, 70, -0.7]].forEach(([dx, y, L, a]) => o.push(leaf(cx + s * dx, y, L, A(a), 4.4))); o.push(tulip(cx + s * 205, 812, 128, A(-1.25), 5), flower(cx + s * 338, 1012, 74, 8, 5)); }
    o.push(flower(cx, 690, 142, 10, 6));
    // vase
    o.push(P(`M${cx - 66} 1170C${cx - 60} 1220 ${cx - 150} 1240 ${cx - 150} 1330C${cx - 150} 1420 ${cx - 90} 1460 ${cx - 74} 1480H${cx + 74}C${cx + 90} 1460 ${cx + 150} 1420 ${cx + 150} 1330C${cx + 150} 1240 ${cx + 60} 1220 ${cx + 66} 1170Z`, GLAZE, 7), line(`M${cx - 70} 1172H${cx + 70}`, INK, 14), line(`M${cx - 128} 1272Q${cx} 1300 ${cx + 128} 1272M${cx - 118} 1412Q${cx} 1440 ${cx + 118} 1412`, BLUE, 6), flower(cx, 1344, 48, 8, 4), leaf(cx + 56, 1344, 60, 0, 4), leaf(cx - 56, 1344, 60, Math.PI, 4));
    // birds
    for (const s of [-1, 1]) o.push(g(`translate(${cx + s * 250} 600) scale(${s} 1)`,
        P('M-96 10C-90 -40 -40 -62 -8 -34C30 -24 76 0 176 -40C140 10 120 26 96 34C120 40 140 56 156 80C110 78 70 70 46 56C10 82 -60 76 -96 10Z', WASH, 6), P('M-20 -8C30 -44 92 -84 128 -150C136 -86 110 -14 40 32C14 34 -12 20 -20 -8Z', BLUE, 5), line('M10 6Q60 -30 100 -76M20 18Q70 -10 108 -46', MIST, 5), path('M-94 -4L-128 8L-92 18Z', INK), dot(-62, -12, 7, INK), dot(-64, -14, 2.4, GLAZE), ...range(5, (i) => comma(-40 + i * 16, 30 + (i % 2) * 8, 0.4, 20, 8, 0))));
    o.push('</g>');
    save(D, 'hero-default.svg', 1080, 1920, o);
}
