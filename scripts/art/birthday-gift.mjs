/* AUTHORING ONLY — Regalo: painted paper, satin bow, a box that opens. */
import { save, defs, lin, rad, star, confetti, balloon, rng, n, blob, TAU } from './birthday-kit.mjs';

const D = 'gift'; const SKY = '#BFDCEC'; const CREAM = '#FFF8EC'; const BUTTER = '#F7C548';
const RED = ['#F0605A', '#D4262C', '#9E1219', '#7C0B12'];

/** A plump hand-painted star: every point is a rounded lobe. */
function plump(x, y, R, rot, fill, r) {
    const pts = []; for (let i = 0; i < 10; i += 1) { const a = rot + i * TAU / 10; const d = (i % 2 ? 0.52 : 1.12) * R * (0.95 + r() * 0.1); pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); }
    return `<path d="${blob(pts)}" fill="${fill}"/>`;
}
{
    const r = rng(12); const T = 160; let o = `<rect width="${T}" height="${T}" fill="${SKY}"/>`;
    for (const [x, y, R, rot] of [[40, 40, 17, 0.2], [120, 120, 17, 0.9]]) o += plump(x, y, R, rot, CREAM, r);
    for (const [x, y] of [[120, 40], [40, 120]]) o += `<circle cx="${x}" cy="${y}" r="7" fill="#E8574F"/><circle cx="${x - 2}" cy="${y - 2.4}" r="2" fill="#fff" opacity=".7"/>`;
    for (const [x, y] of [[0, 0], [T, 0], [0, T], [T, T], [80, 80], [80, 0], [80, T], [0, 80], [T, 80]]) for (let k = 0; k < 4; k += 1) { const a = k * TAU / 4 + 0.78; o += `<path d="M${n(x + Math.cos(a) * 4)} ${n(y + Math.sin(a) * 4)}L${n(x + Math.cos(a) * 11)} ${n(y + Math.sin(a) * 11)}" stroke="#7FB2CE" stroke-width="3.4" stroke-linecap="round"/>`; }
    save(D, 'paper.svg', T, T, o);
}
const satin = (id) => lin(id, [[0, RED[0]], [0.35, RED[1]], [1, RED[2]]], 0.4, 1);
/** Left half of the bow, knot at (300,132). The right half is its mirror. */
const loop = (p) => [defs(satin(p + 's'), lin(p + 't', [[0, RED[2]], [0.3, RED[1]], [0.75, RED[0]], [1, RED[1]]], 0.7, 1), lin(p + 'd', [[0, RED[3]], [1, RED[2]]], 1, 0.4)),
    `<path d="M298 136C262 168 236 214 206 252C184 280 152 308 112 322L150 344L146 386C200 356 236 314 262 268C282 232 296 190 308 150Z" fill="url(#${p}t)"/>`,
    '<path d="M296 146C266 196 232 270 160 334" fill="none" stroke="#FF9A92" stroke-width="3" opacity=".55"/>',
    `<path d="M300 112C262 52 176 2 96 10C30 17 4 62 8 112C12 168 52 204 112 200C186 195 256 168 300 150Z" fill="url(#${p}s)"/>`,
    `<path d="M284 128C240 92 176 62 122 70C80 77 66 100 70 122C75 148 104 158 140 154C190 149 244 138 284 134Z" fill="url(#${p}d)"/>`,
    '<path d="M288 116C240 66 170 28 100 32C62 35 36 56 30 84" fill="none" stroke="#FFB3AC" stroke-width="7" stroke-linecap="round" opacity=".6"/>',
    '<path d="M292 146C240 166 180 184 118 184" fill="none" stroke="#7C0B12" stroke-width="3" opacity=".35"/><path d="M296 122C270 104 240 90 214 82M294 130C262 122 232 112 206 110M296 140C270 142 240 146 214 148" fill="none" stroke="#7C0B12" stroke-width="3" stroke-linecap="round" opacity=".45"/>'].join('');
const knot = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${defs(rad('kn', [[0, RED[0]], [0.5, RED[1]], [1, RED[2]]], 0.35, 0.25, 0.9))}<path d="M-34 -30Q0 -42 34 -30Q46 0 36 32Q0 44 -36 32Q-46 0 -34 -30Z" fill="url(#kn)"/><path d="M-16 -32Q-24 0 -15 33M6 -35Q0 0 7 36M24 -30Q24 0 24 32" fill="none" stroke="#7C0B12" stroke-width="2.6" opacity=".45"/><path d="M-26 -20Q-31 -4 -27 12" fill="none" stroke="#FFC2BC" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>`;
save(D, 'loop.svg', 320, 400, loop('l'));
save(D, 'knot.svg', 100, 100, knot(50, 50, 1.1));
const bow = `${loop('a')}<g transform="translate(600 0) scale(-1 1)">${loop('b')}</g>${knot(300, 132, 1.05)}`;
save(D, 'bow.svg', 600, 400, bow);
save(D, 'tag.svg', 120, 150, [defs(lin('t', [[0, '#FFFDF6'], [1, '#F6E8CC']])), '<path d="M60 8C52 -6 40 -4 44 6" fill="none" stroke="#B98B3D" stroke-width="3"/>',
    '<path d="M34 20H86L110 46V136Q110 144 102 144H18Q10 144 10 136V46Z" fill="#5A2A1A" opacity=".22" transform="translate(3 5)"/><path d="M34 16H86L110 42V132Q110 140 102 140H18Q10 140 10 132V42Z" fill="url(#t)"/>',
    '<path d="M38 23H82L103 46V128Q103 133 98 133H22Q17 133 17 128V46Z" fill="none" stroke="#D4262C" stroke-width="1.6"/><circle cx="60" cy="33" r="7" fill="#9E1219"/><circle cx="60" cy="33" r="10" fill="none" stroke="#D9A441" stroke-width="3"/>']);
/* What jumps out of the box: tissue, stars and balloons. */
const tissue = (cx, y, w, h, c1, c2, seed) => { const r = rng(seed); let o = ''; const k = 9; for (let i = 0; i < k; i += 1) { const x = cx - w / 2 + (i + 0.5) * w / k; const H = h * (0.7 + r() * 0.5); const s = w / k; const lean = (i - (k - 1) / 2) * s * 0.28; o += `<path d="M${n(x - s * 0.9)} ${y}C${n(x - s + lean * 0.5)} ${n(y - H * 0.6)} ${n(x - s * 0.5 + lean)} ${n(y - H * 0.7)} ${n(x + lean)} ${n(y - H)}C${n(x + s * 0.6 + lean)} ${n(y - H * 0.75)} ${n(x + s + lean * 0.5)} ${n(y - H * 0.5)} ${n(x + s * 0.9)} ${y}Z" fill="${i % 2 ? c1 : c2}"/><path d="M${n(x)} ${y}Q${n(x + lean * 0.5)} ${n(y - H * 0.5)} ${n(x + lean)} ${n(y - H * 0.92)}" stroke="#C9B48A" stroke-width="1.6" fill="none" opacity=".6"/>`; } return o; };
const B = [['#FF9A8F', '#E8483F', '#A8171D'], ['#FFE59A', '#F5BE3D', '#C98A12'], ['#D7EEF9', '#8CC3E0', '#4C8DB0'], ['#FFFFFF', '#FBEFD9', '#D9BF90']];
save(D, 'burst.svg', 400, 420, [
    balloon(120, 118, 62, ...B[0], 'b1', 'q10 60 60 170'), balloon(282, 92, 66, ...B[1], 'b2', 'q-10 80 -70 200'), balloon(204, 170, 58, ...B[2], 'b3', 'q6 40 0 140'),
    ...[[60, 236, 20], [342, 226, 24], [196, 44, 18], [38, 60, 13], [366, 34, 12]].map(([x, y, R], i) => star(x, y, R, R * 0.45, 5, i * 0.7 - 1.2, `fill="${i % 2 ? '#fff' : BUTTER}"`)),
    tissue(200, 420, 330, 150, '#FFF8EC', '#F3E4C6', 5)]);
save(D, 'confetti.svg', 800, 800, confetti(800, 800, 150, ['#D4262C', '#F7C548', '#FFFFFF', '#5D9FC2', '#F28C82'], 21, 1.5));

/* Default cover: a table full of presents. */
const box = (x, y, w, h, c, dark, band, lid = 46) => `<path d="M${x + 10} ${y + h}h${w}l-14 26h${-w}Z" fill="#6A8FA5" opacity=".25"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w * 0.72}" y="${y}" width="${n(w * 0.28)}" height="${h}" fill="${dark}" opacity=".35"/><rect x="${n(x + w / 2 - w * 0.07)}" y="${y}" width="${n(w * 0.14)}" height="${h}" fill="${band}"/><rect x="${x - 12}" y="${y - lid}" width="${w + 24}" height="${lid}" fill="${c}"/><rect x="${x - 12}" y="${y - lid}" width="${w + 24}" height="${lid}" fill="#fff" opacity=".12"/><rect x="${n(x + w / 2 - w * 0.07)}" y="${y - lid}" width="${n(w * 0.14)}" height="${lid}" fill="${band}"/><rect x="${x - 12}" y="${y - 4}" width="${w + 24}" height="8" fill="#3A1A10" opacity=".16"/>`;
const pat = (id, body, s = 60) => `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">${body}</pattern>`;
save(D, 'hero-default.svg', 1080, 1920, [
    defs(rad('bg', [[0, '#FFF9EE'], [1, '#FBE3B4']], 0.5, 0.42, 0.75),
        pat('st', '<rect width="60" height="60" fill="#D4262C"/><rect width="26" height="60" fill="#FFF3E4"/>'),
        pat('dt', '<rect width="60" height="60" fill="#8CC3E0"/><circle cx="15" cy="15" r="9" fill="#FFF8EC"/><circle cx="45" cy="45" r="9" fill="#FFF8EC"/>'),
        pat('gh', '<rect width="60" height="60" fill="#FFF3DC"/><rect width="30" height="60" fill="#F5BE3D" opacity=".55"/><rect width="60" height="30" fill="#F5BE3D" opacity=".55"/>')),
    '<rect width="1080" height="1920" fill="url(#bg)"/>', confetti(1080, 1500, 120, ['#D4262C', '#F5BE3D', '#5D9FC2', '#F28C82', '#FFFFFF'], 8, 2),
    balloon(250, 470, 150, ...B[0], 'c1', 'q30 260 190 640'), balloon(830, 420, 165, ...B[2], 'c2', 'q-20 300 -230 700'), balloon(545, 330, 172, ...B[1], 'c3', 'q10 300 0 760'), balloon(415, 610, 128, ...B[3], 'c4', 'q20 200 90 480'), balloon(705, 660, 132, ...B[0], 'c5', 'q-20 200 -120 440'),
    '<path d="M0 1500H1080V1920H0Z" fill="#8CC3E0"/><path d="M0 1500H1080V1524H0Z" fill="#fff" opacity=".35"/>',
    box(610, 1180, 330, 330, 'url(#dt)', '#4C8DB0', '#D4262C'), box(130, 1230, 420, 290, 'url(#st)', '#7C0B12', '#F5BE3D'), box(350, 1010, 330, 174, 'url(#gh)', '#C98A12', '#D4262C', 40),
    `<g transform="translate(300 826) scale(.72)">${bow.replace(/url\(#/g, 'url(#').replace(/ id="([abk]\w*)"/g, ' id="$1"')}</g>`,
].join('\n'));
