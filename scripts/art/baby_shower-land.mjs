/* Artwork for Bosque, Tendedero, Limonada and Cuento. Run through baby_shower.mjs. */
import { BLUR, PAPER, TAU, at, bird, cloud, cut, ell, fawn, fern, fox, gouache, grain, hedgehog, hills, house, leaf, n, owl, pebble, polar, rabbit, resetIds, rng, save, shut, smooth, sprig, tree } from './baby_shower-kit.mjs';

const defs = (extra = '') => `<defs>${BLUR}${extra}</defs>`;

/* ── 3 · Bosque ─────────────────────────────────────────────────────────── */
const mushroom = (x, y, s, cap = '#B8452E') => at(x, y, s, `<path d="M-11 0C-8 -20 -9 -34 -10 -46H10C9 -34 8 -20 11 0Q0 6 -11 0Z" fill="#F6E8CF"/><path d="M-38 -42C-36 -78 36 -78 38 -42Q0 -30 -38 -42Z" fill="${cap}"/><path d="M-30 -41Q0 -33 30 -41L10 -44H-10Z" fill="#E2CDA8"/><circle cx="-14" cy="-56" r="5" fill="#F6E8CF"/><circle cx="8" cy="-62" r="6" fill="#F6E8CF"/><circle cx="22" cy="-50" r="4" fill="#F6E8CF"/>`);
export function forestArt() {
    const D = 'baby-shower-forest'; resetIds();
    // Ferns for one side; the page mirrors them for the other.
    save(D, 'helechos.svg', 420, 760, [
        fern(60, 770, 720, -1.62, 0.55, '#2D5340', { rib: '#1C3A2C', count: 30, width: 0.27, curl: 0.05 }), fern(20, 770, 560, -1.35, 0.8, '#3F6E52', { rib: '#274A37', count: 26, width: 0.3, curl: 0.05 }),
        fern(110, 770, 440, -1.2, 0.75, '#5C8B62', { rib: '#3B6446', count: 24, width: 0.3, curl: 0.05 }), fern(0, 780, 400, -1.05, 0.9, '#7FA46F', { rib: '#5A7D50', count: 22, width: 0.3, curl: 0.05 }), sprig(180, 770, 250, -1.35, 0.5, 7, 62, '#A8B36B', '#6E7A3C'),
    ].join('\n'));
    const r = rng(5); let grass = ''; for (let i = 0; i < 80; i += 1) { const x = r() * 1100; const h = 14 + r() * 30; const b = (r() - 0.5) * 22; grass += `M${n(x - 4)} 330Q${n(x + b * 0.3)} ${n(330 - h * 0.6)} ${n(x + b)} ${n(318 - h)}Q${n(x + b * 0.5 + 4)} ${n(330 - h * 0.5)} ${n(x + 5)} 330Z`; }
    const moss = hills(1100, 420, 318, 9, 8, 7);
    save(D, 'animales.svg', 1100, 400, [
        defs(), `<path d="${hills(1100, 420, 292, 12, 3, 6)}" fill="#5C8B62"/>`,
        at(330, 318, 0.8, fox()), at(560, 322, 0.86, fawn()), at(862, 322, 0.74, rabbit({ fur: '#A98768', dark: '#6B4E38' })), at(176, 316, 0.86, hedgehog()),
        mushroom(60, 330, 0.9), mushroom(24, 334, 0.6, '#D9743B'), mushroom(970, 332, 1.05), mushroom(1016, 336, 0.7, '#D9743B'), mushroom(452, 336, 0.62, '#D9743B'),
        `<path d="${grass}" fill="#3F6E52"/>`, `<path d="${moss}" fill="#2D5340"/>`,
        [30, 210, 420, 500, 760, 930, 1070].map((x, i) => `<g>${sprig(x, 372, 60, -1.57 + (i % 2 ? 0.2 : -0.2), 0.3, 4, 24, '#5C8B62', '#1C3A2C')}</g>`).join(''),
    ].join('\n'));
    const garland = (seed) => { const q = rng(seed); let o = ''; for (let i = 0; i < 46; i += 1) { const t = i / 45; const x = 20 + t * 1060; const y = 14 + Math.sin(t * Math.PI) * 30; o += leaf(x, y, 60 + q() * 46, 1.57 + (q() - 0.5) * 1.5, ['#2D5340', '#3F6E52', '#5C8B62', '#7FA46F', '#A8B36B'][Math.floor(q() * 5)], '#1C3A2C', 0.3); } return o; };
    save(D, 'rama.svg', 620, 300, [
        '<path d="M-10 196C120 176 240 214 430 176C480 166 520 150 560 122" fill="none" stroke="#5A3E2B" stroke-width="22" stroke-linecap="round"/><path d="M-10 190C120 170 240 208 430 170" fill="none" stroke="#7D5A40" stroke-width="6" stroke-linecap="round"/><path d="M330 192C370 222 420 236 470 238" fill="none" stroke="#5A3E2B" stroke-width="11" stroke-linecap="round"/>',
        at(200, 180, 0.76, owl()), sprig(470, 238, 110, 0.35, 0.3, 4, 52, '#7FA46F', '#3B6446'), sprig(556, 124, 60, -0.5, 0.4, 3, 44, '#5C8B62', '#274A37'), sprig(60, 186, 90, 1.2, 0.5, 4, 44, '#5C8B62', '#274A37'), sprig(350, 184, 84, -1.1, 0.4, 4, 40, '#A8B36B', '#6E7A3C'), sprig(300, 196, 90, 1.4, -0.4, 4, 42, '#3F6E52', '#1C3A2C'),
    ].join('\n'));
    save(D, 'guirnalda.svg', 1100, 150, garland(4));
    save(D, 'hoja.svg', 220, 60, `${sprig(110, 30, 92, 0, 0, 5, 26, '#5C8B62', '#2D5340')}${sprig(110, 30, 92, Math.PI, 0, 5, 26, '#5C8B62', '#2D5340')}<circle cx="110" cy="30" r="8" fill="#B8452E"/>`);
    const q = rng(61); const trunk = (x, w, c, d) => `<path d="M${n(x - w * 0.5)} -10C${n(x - w * 0.4)} 600 ${n(x - w * 0.55)} 1200 ${n(x - w * 0.9)} 1920H${n(x + w * 0.9)}C${n(x + w * 0.5)} 1200 ${n(x + w * 0.42)} 600 ${n(x + w * 0.46)} -10Z" fill="${c}"/>${Array.from({ length: 16 }, () => { const yy = q() * 1700; const xx = x + (q() - 0.5) * w * 0.6; return `<path d="M${n(xx)} ${n(yy)}q${n((q() - 0.5) * 10)} ${n(30 + q() * 50)} 0 ${n(80 + q() * 80)}" stroke="${d}" stroke-width="${n(w * 0.045)}" fill="none" stroke-linecap="round" opacity=".5"/>`; }).join('')}`;
    const canopy = (y, cols, k, size, seed) => { const z = rng(seed); let o = ''; for (let i = 0; i < k; i += 1) o += leaf(z() * 1120 - 20, y * z() ** 1.3 - 40, size * (0.7 + z() * 0.7), 1.57 + (z() - 0.5) * 2.2, cols[Math.floor(z() * cols.length)], null, 0.34); return o; };
    save(D, 'hero-default.svg', 1080, 1920, [
        `<defs>${PAPER}<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8E7B8"/><stop offset=".55" stop-color="#E9E3B6"/><stop offset="1" stop-color="#A8C09A"/></linearGradient><linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".75"/><stop offset="1" stop-color="#FFF6D0" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#s)"/><path d="${pebble(560, 640, 190, 190, 3, 0.01)}" fill="#FFF6DA"/>`,
        [90, 260, 420, 690, 850, 1010].map((x, i) => trunk(x, 34 + (i % 3) * 8, '#B9C79C', '#9AAE82')).join(''), `<path d="${hills(1080, 1920, 1180, 40, 2)}" fill="#A9BE8F"/>`,
        `<g filter="url(#shs)">${[[160, 60], [380, 44], [770, 50], [960, 62]].map(([x, w]) => trunk(x, w, '#8A9B6E', '#6E8156')).join('')}<path d="${hills(1080, 1920, 1290, 40, 6)}" fill="#7F9F70"/></g>`,
        '<path d="M430 300L160 1500H420L540 300ZM600 300L560 1500H760L680 300ZM740 300L900 1500H1080L800 300Z" fill="url(#ray)"/>',
        `<g filter="url(#sh)">${trunk(20, 130, '#6B4C36', '#4B3324')}${trunk(1060, 140, '#6B4C36', '#4B3324')}</g>`,
        `<g filter="url(#shs)">${[150, 300, 450, 640, 800, 940].map((x, i) => fern(x, 1440, 230 + (i % 3) * 50, -1.57 + (i % 2 ? 0.3 : -0.3), i % 2 ? 0.7 : -0.7, i % 2 ? '#5C8B62' : '#4B7A57', { count: 18 })).join('')}</g><g filter="url(#sh)"><path d="${hills(1080, 1920, 1430, 26, 12)}" fill="#3F6E52"/></g>`,
        `<g filter="url(#shs)">${canopy(330, ['#7FA46F', '#A8B36B', '#C5C27A'], 170, 110, 3)}</g><g filter="url(#sh)">${canopy(190, ['#3F6E52', '#2D5340', '#5C8B62'], 130, 130, 9)}</g>`,
        at(420, 760, 0.7, bird()), at(700, 900, 0.5, bird({ fur: '#E3A83C', dark: '#9A6B1C' }), 0, true), grain(1080, 1920, 0.35),
    ].join('\n'));
}

/* ── 6 · Tendedero ──────────────────────────────────────────────────────── */
const PIN = (x, y, rot = 0) => at(x, y, 1, '<path d="M-9 -20Q0 -26 9 -20L7 30Q0 36 -7 30Z" fill="#D3A063"/><path d="M1 -22L9 -20L7 30L2 33Z" fill="#A87439"/><path d="M-10 -4H10" stroke="#8E8A80" stroke-width="5"/>', rot);
const stitched = (d, fill, box, seed, dark = '#5A4632', op = 0.12) => gouache(d, fill, box, { dark, seed, count: 60, len: 18, da: op, la: 0.3, dir: 1.5 });
/* Each piece hangs from y = 30, where the rope runs behind its pegs. */
const GARMENT = {
    'mameluco.svg': [250, 330, () => {
        const d = 'M74 30L96 30Q125 62 154 30L176 30L232 78L202 116L182 102V206C182 236 160 262 156 288H94C90 262 68 236 68 206V102L48 116L18 78Z';
        return stitched(d, '#F0C46A', [18, 30, 214, 260], 3) + '<path d="M96 30Q125 66 154 30" fill="none" stroke="#FFF8EA" stroke-width="9"/><path d="M48 112L22 80M202 112L228 80" stroke="#FFF8EA" stroke-width="8" stroke-linecap="round"/><path d="M95 284H155" stroke="#FFF8EA" stroke-width="9"/><circle cx="108" cy="274" r="4" fill="#A8482C"/><circle cx="125" cy="274" r="4" fill="#A8482C"/><circle cx="142" cy="274" r="4" fill="#A8482C"/>'
            + at(125, 188, 0.62, '<path d="M0 -48C-32 -48 -46 -26 -44 -6C-40 20 -20 28 0 28C20 28 40 20 44 -6C46 -26 32 -48 0 -48Z" fill="#8A5E3C"/><circle cx="-36" cy="-40" r="15" fill="#8A5E3C"/><circle cx="36" cy="-40" r="15" fill="#8A5E3C"/><ellipse cx="0" cy="6" rx="19" ry="14" fill="#F1DDC2"/><path d="M-6 0Q0 -4 6 0Q4 7 0 8Q-4 7 -6 0Z" fill="#2E211B"/><circle cx="-18" cy="-12" r="4" fill="#2E211B"/><circle cx="18" cy="-12" r="4" fill="#2E211B"/>') + PIN(84, 26, -4) + PIN(166, 26, 4);
    }],
    'calcetines.svg': [220, 250, () => {
        const sock = (x, c, k, s) => at(x, 30, 1, `${stitched('M-24 0H24V86C24 104 58 112 66 128C74 150 52 164 28 158C2 152 -26 140 -26 108Z', c, [-26, 0, 100, 160], s)}<path d="M-24 0H24V20H-24Z" fill="${k}"/><path d="M-24 40H24M-24 58H24M-24 76H24" stroke="${k}" stroke-width="7"/><path d="M40 114C60 118 74 132 66 148C58 160 40 162 28 158C30 140 34 126 40 114Z" fill="${k}"/>`);
        return sock(46, '#FFFDF6', '#C4603A', 5) + sock(136, '#FFFDF6', '#C4603A', 6) + PIN(46, 26, -3) + PIN(136, 26, 3);
    }],
    'gorrito.svg': [210, 240, () => stitched('M30 128C26 66 60 34 105 34C150 34 184 66 180 128Z', '#7E9B6B', [26, 34, 158, 96], 7) + '<path d="M66 122C64 84 78 56 92 40M105 120V38M144 122C146 84 132 56 118 40" stroke="#5E7A4C" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M22 118H188Q194 118 194 126V144Q194 152 188 152H22Q16 152 16 144V126Q16 118 22 118Z" fill="#FFFDF6"/><path d="M34 124v22M54 124v22M74 124v22M94 124v22M114 124v22M134 124v22M154 124v22M174 124v22" stroke="#DCCFB2" stroke-width="5" stroke-linecap="round"/><path d="M28 152C30 184 24 206 34 226M182 152C180 184 186 206 176 226" stroke="#7E9B6B" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="34" cy="228" r="9" fill="#7E9B6B"/><circle cx="176" cy="228" r="9" fill="#7E9B6B"/>' + PIN(105, 24, 0)],
    'babero.svg': [210, 240, () => stitched('M66 30C54 64 78 86 105 86C132 86 156 64 144 30C180 40 190 90 188 128C186 184 150 214 105 214C60 214 24 184 22 128C20 90 30 40 66 30Z', '#FFFDF6', [20, 30, 170, 184], 8) + '<path d="M66 30C54 64 78 86 105 86C132 86 156 64 144 30" fill="none" stroke="#C4603A" stroke-width="7" stroke-linecap="round"/><path d="M66 34C36 48 34 92 34 128C36 176 64 202 105 202C146 202 174 176 176 128C176 92 174 48 144 34" fill="none" stroke="#C4603A" stroke-width="3" stroke-dasharray="9 8" stroke-linecap="round"/>' + at(105, 150, 0.3, '<path d="M0 60C-60 20 -84 -20 -70 -52C-56 -84 -14 -80 0 -48C14 -80 56 -84 70 -52C84 -20 60 20 0 60Z" fill="#E08A5E"/>') + PIN(58, 26, -4) + PIN(152, 26, 4)],
};
export function clotheslineArt() {
    const D = 'baby-shower-clothesline';
    for (const [name, [w, h, draw]] of Object.entries(GARMENT)) { resetIds(); save(D, name, w, h, draw()); }
    resetIds();
    save(D, 'cuerda.svg', 1200, 60, '<path d="M-10 8Q600 62 1210 8" fill="none" stroke="#8C7355" stroke-width="6"/><path d="M-10 6Q600 60 1210 6" fill="none" stroke="#C9B08A" stroke-width="3" stroke-dasharray="9 6"/>', ' preserveAspectRatio="none"');
    save(D, 'pinza.svg', 40, 70, PIN(20, 30));
    const daisy = (x, y, s, c = '#FFFBF1') => { let o = ''; for (let i = 0; i < 10; i += 1) o += leaf(x, y, 17 * s, (i * TAU) / 10, c, null, 0.3); return `${o}<circle cx="${n(x)}" cy="${n(y)}" r="${n(5.4 * s)}" fill="#E3A83C"/>`; };
    const r = rng(21); const blades = []; let flowers = '';
    for (let i = 0; i < 230; i += 1) { const x = r() * 1200; const y = 270 + r() * 90; const h = (Math.abs(x - 600) < 170 ? 40 : 70) + r() * (Math.abs(x - 600) < 170 ? 60 : 110); const b = (r() - 0.5) * 60; blades.push(`<path d="M${n(x - 4)} ${n(y)}Q${n(x)} ${n(y - h * 0.6)} ${n(x + b)} ${n(y - h)}Q${n(x + 8)} ${n(y - h * 0.5)} ${n(x + 5)} ${n(y)}Z" fill="${['#7E9B6B', '#5E7A4C', '#A3B57E', '#6B8A5A'][i % 4]}"/>`); }
    for (let i = 0; i < 26; i += 1) { const x = 20 + (i / 26) * 1180 + r() * 20; const y = Math.abs(x - 600) < 170 ? 250 + r() * 30 : 120 + r() * 120; flowers += `<path d="M${n(x)} ${n(y)}Q${n(x + 8)} ${n(y + 70)} ${n(x)} 320" stroke="#5E7A4C" stroke-width="3.4" fill="none"/>${i % 4 === 3 ? ell(x, y, 11, 14, '#E08A5E') + ell(x, y - 6, 7, 8, '#F0C46A') : daisy(x, y, 1 + r() * 0.5)}`; }
    let weave = ''; for (let j = 0; j < 8; j += 1) for (let i = -1; i < 14; i += 1) weave += `<rect x="${-150 + (i + (j % 2) * 0.5) * 24}" y="${-112 + j * 15}" width="22" height="12" rx="5" fill="${(i + j) % 3 ? '#CF9C5E' : '#B07A3E'}"/>`;
    save(D, 'prado.svg', 1200, 340, [
        defs(`<clipPath id="ct"><path d="M-140 -112H140L112 0H-112Z"/></clipPath>`), blades.slice(0, 130).join(''),
        at(600, 300, 1.12, `<path d="M-108 -108C-120 -170 -60 -186 -30 -164C0 -200 60 -190 72 -160C112 -170 126 -130 112 -108Z" fill="#FBF3E2"/><path d="M-60 -112C-70 -150 -30 -160 -10 -150C20 -164 40 -140 36 -112Z" fill="#F0C46A"/><path d="M40 -112C44 -146 84 -152 100 -112Z" fill="#E08A5E"/><g clip-path="url(#ct)"><path d="M-150 -120H150V10H-150Z" fill="#8A5A28"/>${weave}<path d="M60 -120H150V10H20Z" fill="#5A3A18" opacity=".18"/></g><path d="M-146 -112H146" stroke="#8A5A28" stroke-width="18" stroke-linecap="round"/><path d="M-146 -115H146" stroke="#D9AC70" stroke-width="7" stroke-linecap="round" stroke-dasharray="16 8"/>`),
        blades.slice(130).join(''), flowers,
    ].join('\n'));
    // A patchwork quilt pinned to the line when there is no photograph.
    const pal = ['#F0C46A', '#FBF3E2', '#7E9B6B', '#E08A5E', '#FBF3E2', '#C4603A']; const S = 216; let quilt = '';
    const patch = (x, y, k) => { const c = pal[k % 6]; let o = `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${c}"/>`; const c2 = pal[(k + 2) % 6] === c ? '#FFF8EA' : pal[(k + 2) % 6]; const m = k % 4; const [cx, cy] = [x + S / 2, y + S / 2];
        if (m === 0) for (let i = 0; i < 6; i += 1) for (let j = 0; j < 6; j += 1) o += `<circle cx="${x + 18 + i * 36}" cy="${y + 18 + j * 36}" r="6" fill="${c2}"/>`;
        else if (m === 1) o += `<path d="M${x} ${y}h${S}L${x} ${y + S}Z" fill="${c2}"/>`; else if (m === 2) for (let i = 0; i < 6; i += 1) o += `<rect x="${x + 10 + i * 36}" y="${y}" width="14" height="${S}" fill="${c2}" opacity=".85"/>`;
        else { for (let i = 0; i < 8; i += 1) o += leaf(cx, cy, 86, (i * TAU) / 8, c2, null, 0.3); o += `<circle cx="${cx}" cy="${cy}" r="20" fill="#FFF8EA"/>`; }
        return `${o}<rect x="${x + 11}" y="${y + 11}" width="${S - 22}" height="${S - 22}" fill="none" stroke="#FFFDF6" stroke-width="4" stroke-dasharray="13 10" stroke-linecap="round" opacity=".85"/><path d="M${x} ${y}h${S}v${S}" fill="none" stroke="#5A4632" stroke-width="3" opacity=".22"/>`; };
    for (let j = 0; j < 9; j += 1) for (let i = 0; i < 5; i += 1) quilt += patch(i * S, j * S - 12, i * 5 + j * 3 + ((i * j) % 2));
    save(D, 'hero-default.svg', 1080, 1920, [`<defs>${PAPER}</defs>`, quilt,
        `<g filter="url(#sh)"><path d="${pebble(540, 940, 366, 366, 6, 0.01)}" fill="#FBF3E2"/></g><path d="${pebble(540, 940, 338, 338, 6, 0.01)}" fill="none" stroke="#C4603A" stroke-width="6" stroke-dasharray="20 14" stroke-linecap="round"/>`,
        `<g filter="url(#shs)">${at(540, 1200, 1.72, rabbit({ fur: '#C08A5C', dark: '#7A5030', asleep: true }))}</g>`, grain(1080, 1920, 0.5),
    ].join('\n'));
}

/* ── 7 · Limonada ───────────────────────────────────────────────────────── */
const LEMON = { rind: '#F4C430', pith: '#FFF7DC', pulp: '#FBDD6A', line: '#FFF3C4' };
function slice(x, y, R, c = LEMON, rot = 0) {
    let o = `<circle cx="${n(x)}" cy="${n(y)}" r="${n(R)}" fill="${c.rind}"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(R * 0.9)}" fill="${c.pith}"/>`; const k = 9;
    for (let i = 0; i < k; i += 1) { const a = rot + (i * TAU) / k; const h = (TAU / k) * 0.42; const [p, q] = [polar(x, y, R * 0.76, a - h), polar(x, y, R * 0.76, a + h)]; const [ox, oy] = polar(x, y, R * 0.12, a); const [mx, my] = polar(x, y, R * 0.88, a); o += `<path d="M${n(ox)} ${n(oy)}L${n(p[0])} ${n(p[1])}Q${n(mx)} ${n(my)} ${n(q[0])} ${n(q[1])}Z" fill="${c.pulp}" stroke="${c.pulp}" stroke-width="${n(R * 0.05)}" stroke-linejoin="round"/>`; for (const t of [0.35, 0.55]) { const [e, f] = polar(x, y, R * t, a + 0.08); const [g, z] = polar(x, y, R * (t + 0.13), a + 0.04); o += `<path d="M${n(e)} ${n(f)}L${n(g)} ${n(z)}" stroke="${c.line}" stroke-width="${n(R * 0.035)}" stroke-linecap="round"/>`; } }
    return o;
}
const lemon = (x, y, s, rot, seed = 1, fill = '#F7CC3A') => at(x, y, s, gouache('M-78 0C-74 -40 -36 -58 4 -56C40 -54 64 -34 76 -12C88 -10 94 -2 90 8C84 16 76 16 70 18C54 46 22 58 -10 54C-48 50 -78 30 -78 0Z', fill, [-80, -58, 172, 116], { dark: '#C78A12', light: '#FFF6C8', seed, count: 60, spread: 6, len: 7, w: 3, da: 0.2, la: 0.5, extra: '<path d="M-70 20C-40 62 40 66 80 12C70 70 -60 80 -70 20Z" fill="#D9971A" opacity=".35" stroke="none"/><path d="M-50 -24C-34 -42 -8 -48 14 -46" stroke="#FFFBE0" stroke-width="9" opacity=".7"/>' }), rot);
const blossom = (x, y, s) => { let o = ''; for (let i = 0; i < 5; i += 1) o += leaf(x, y, 34 * s, (i * TAU) / 5 - 1.57, '#FFFDF4', '#E8D9AE', 0.36); for (let i = 0; i < 6; i += 1) { const [a, b] = polar(x, y, 9 * s, i); o += `<circle cx="${n(a)}" cy="${n(b)}" r="${n(2.6 * s)}" fill="#E9A92A"/>`; } return o; };
export function citrusArt() {
    const D = 'baby-shower-citrus'; resetIds();
    const G = ['#2F6B45', '#4E8F54', '#79AB5C'];
    // Awning: one stripe pair per tile, so it repeats at any width.
    save(D, 'toldo.svg', 120, 150, [`<path d="M0 3H60V104A30 30 0 0 1 0 104Z" fill="#F4C430"/><path d="M60 3H120V104A30 30 0 0 1 60 104Z" fill="#FFFBEC"/><path d="M0 84H120V104A30 30 0 0 1 60 104A30 30 0 0 1 0 104Z" fill="#7A5A10" opacity=".12"/><path d="M0 104A30 30 0 0 0 60 104A30 30 0 0 0 120 104" fill="none" stroke="#2F6B45" stroke-width="5"/><path d="M0 3H120V14H0Z" fill="#2F6B45"/>`].join(''));
    const lv = (x, y, L, a, i) => leaf(x, y, L, a, G[i % 3], '#1E4A30', 0.27);
    save(D, 'rama-limon.svg', 700, 420, [
        '<path d="M-10 70C120 90 230 130 330 210C390 258 470 280 560 276" fill="none" stroke="#6B4A26" stroke-width="13" stroke-linecap="round"/><path d="M210 122C250 100 300 92 350 96M330 210C320 260 300 300 270 330" fill="none" stroke="#6B4A26" stroke-width="8" stroke-linecap="round"/>',
        [[60, 78, 120, -0.9], [120, 92, 130, 1.4], [30, 72, 110, 0.9], [200, 118, 120, -1.3], [350, 96, 120, -0.2], [300, 94, 100, -1.1], [270, 160, 120, -0.5], [400, 250, 130, -0.9], [470, 274, 130, 0.9], [560, 276, 130, 0.1], [540, 276, 110, -0.7], [270, 330, 100, 1.9], [180, 112, 120, 2]].map((q, i) => lv(...q, i)).join(''),
        lemon(176, 226, 1.02, 62, 3), lemon(396, 330, 0.94, 38, 4), lemon(76, 180, 0.78, 100, 5), lv(150, 150, 110, 0.9, 1), lv(340, 250, 100, 0.5, 2), blossom(300, 170, 1.1), blossom(480, 230, 0.95), blossom(226, 90, 0.8),
    ].join('\n'));
    save(D, 'rodaja.svg', 200, 200, slice(100, 100, 98));
    save(D, 'naranja.svg', 200, 200, slice(100, 100, 98, { rind: '#EC7A2E', pith: '#FFF3DC', pulp: '#F7A04A', line: '#FFD59A' }, 0.3));
    save(D, 'filete.svg', 300, 60, `${lv(116, 30, 84, 3.3, 0)}${lv(116, 30, 70, 2.75, 1)}${lv(184, 30, 84, -0.16, 0)}${lv(184, 30, 70, 0.39, 1)}${slice(150, 30, 28)}`);
    // The stand at the end of the page.
    const awn = Array.from({ length: 10 }, (_, i) => `<path d="M${n(232 + i * 33.6)} 40H${n(265.6 + i * 33.6)}L${n(170 + (i + 1) * 46 + 0)} 120V136A23 23 0 0 1 ${n(170 + i * 46)} 136V120Z" fill="${i % 2 ? '#FFFBEC' : '#F4C430'}" stroke="#D9A81C" stroke-width="1"/>`).join('');
    save(D, 'puesto.svg', 800, 480, [
        defs(), '<path d="M196 110V470M604 110V470" stroke="#B07A3E" stroke-width="16"/>', awn,
        Array.from({ length: 9 }, (_, i) => `<path d="M${160 + i * 53.4} 300h51v176h-51Z" fill="${i % 2 ? '#E9C48A' : '#F1D3A0'}"/>`).join(''), '<path d="M146 284H654V312H146Z" fill="#B07A3E"/><path d="M146 284H654V292H146Z" fill="#D9A35E"/>', slice(400, 394, 58),
        '<path d="M250 284L244 188H316L310 284Z" fill="#FCE99A" opacity=".95"/><path d="M314 206Q350 214 340 246Q334 264 311 260" fill="none" stroke="#E8DDB4" stroke-width="9"/><path d="M243 176H317V194H243Z" fill="#FFFBEC"/>', slice(280, 242, 22), leaf(296, 180, 40, -1, G[1], '#1E4A30'), leaf(290, 180, 34, -1.8, G[2], '#1E4A30'),
        ...[380, 440].map((x) => `<path d="M${x} 284L${x - 5} 232H${x + 39}L${x + 34} 284Z" fill="#FCE99A"/><path d="M${x + 24} 236L${x + 36} 196" stroke="#D9572B" stroke-width="5"/>${slice(x + 4, 234, 15)}`), lemon(530, 262, 0.42, -10, 6), lemon(584, 262, 0.42, 16, 7), lemon(556, 226, 0.42, 4, 8),
    ].join('\n'));
    const stripes = Array.from({ length: 9 }, (_, i) => `<path d="M${i * 120} 0h60v1320h-60Z" fill="#FFF7DC"/>`).join('');
    let check = ''; for (let j = 0; j < 9; j += 1) for (let i = 0; i < 14; i += 1) check += `<rect x="${i * 80}" y="${1290 + j * 80}" width="80" height="80" fill="${i % 2 && j % 2 ? '#2F6B45' : i % 2 || j % 2 ? '#8DB48F' : '#FFFBEC'}"/>`;
    save(D, 'hero-default.svg', 1080, 1920, [
        `<defs>${PAPER}<linearGradient id="j" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3B4"/><stop offset="1" stop-color="#F9D24A"/></linearGradient><clipPath id="jc"><path d="M330 660H730L700 1300Q690 1340 640 1340H420Q370 1340 360 1300Z"/></clipPath></defs><rect width="1080" height="1920" fill="#FBE7A6"/>${stripes}`, `<g filter="url(#sh)">${check}</g>`,
        '<ellipse cx="560" cy="1352" rx="330" ry="40" fill="#1C3A28" opacity=".28"/>',
        `<g filter="url(#sh)"><path d="M722 760C900 760 900 1120 706 1120" fill="none" stroke="#FFFDF2" stroke-width="42"/><path d="M322 580L300 610L330 660H730L742 600Z" fill="#FFFDF2"/><path d="M330 640H730L700 1300Q690 1340 640 1340H420Q370 1340 360 1300Z" fill="#FFFDF2"/></g>`,
        `<g clip-path="url(#jc)"><path d="M300 720H760V1330H300Z" fill="url(#j)"/><path d="M300 720Q420 700 540 720T780 720V748Q660 730 540 748T300 748Z" fill="#FFFBE0"/>${slice(440, 900, 92, LEMON, 0.3)}${slice(610, 1050, 104, { rind: '#EC7A2E', pith: '#FFF3DC', pulp: '#F7A04A', line: '#FFD59A' }, 0.1)}${slice(450, 1190, 88, LEMON, 0.7)}${slice(640, 830, 70, LEMON, 0.1)}${[[560, 930], [380, 1040], [660, 1220], [540, 1260], [400, 790]].map(([x, y]) => `<rect x="${x}" y="${y}" width="66" height="66" rx="12" fill="#fff" opacity=".45" transform="rotate(${(x % 40) - 20} ${x} ${y})"/>`).join('')}<path d="M372 700L394 1290" stroke="#fff" stroke-width="22" opacity=".6" stroke-linecap="round"/></g>`,
        `<g filter="url(#shs)">${lv(540, 640, 210, -1.9, 0)}${lv(550, 640, 230, -1.35, 1)}${lv(560, 640, 180, -0.8, 2)}${lv(530, 640, 170, -2.5, 1)}${blossom(500, 600, 1.7)}</g><path d="M620 660L720 380" stroke="#D9572B" stroke-width="22" stroke-linecap="round"/><path d="M620 660L720 380" stroke="#FFFBEC" stroke-width="22" stroke-dasharray="22 26"/>`,
        `<g filter="url(#sh)">${lemon(200, 1330, 1.7, -14, 11)}${lemon(900, 1400, 1.8, 20, 12)}${slice(330, 1430, 96, LEMON, 0.2)}${slice(720, 1450, 110, { rind: '#EC7A2E', pith: '#FFF3DC', pulp: '#F7A04A', line: '#FFD59A' }, 0.5)}${lv(120, 1420, 170, 0.5, 0)}${lv(960, 1300, 150, -0.9, 1)}</g>`, grain(1080, 1920, 0.35),
    ].join('\n'));
}

/* ── 8 · Cuento ─────────────────────────────────────────────────────────── */
export function popupArt() {
    const D = 'baby-shower-popup'; resetIds();
    const [RED, GOLD, CREAM, TEAL] = ['#8E2F3C', '#E0AE57', '#FFF6E4', '#2C5F66'];
    const corner = (x, y, sx, sy) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"><path d="M0 96C0 40 40 0 96 0M14 96C30 60 60 30 96 14"/><path d="M34 34C60 30 74 44 66 58C60 68 46 62 50 52"/><path d="M96 0q22 0 30 -12M0 96q0 22 -12 30"/></g>`;
    save(D, 'tapa.svg', 600, 760, [
        `<defs><linearGradient id="c" x1="0" x2="1"><stop offset="0" stop-color="#5E1C28"/><stop offset=".07" stop-color="#7A2633"/><stop offset=".1" stop-color="#6A202C"/><stop offset=".14" stop-color="${RED}"/><stop offset="1" stop-color="#9A3644"/></linearGradient></defs><rect width="600" height="760" rx="16" fill="url(#c)"/>`,
        `<rect x="108" y="44" width="448" height="672" rx="10" fill="none" stroke="${GOLD}" stroke-width="5"/><rect x="124" y="60" width="416" height="640" rx="6" fill="none" stroke="${GOLD}" stroke-width="2"/>`, corner(146, 82, 1, 1), corner(518, 82, -1, 1), corner(146, 678, 1, -1), corner(518, 678, -1, -1),
        // a small gilded scene around the seal
        `<g fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="332" cy="380" r="136"/><circle cx="332" cy="380" r="150" stroke-width="2"/></g>`, ...Array.from({ length: 16 }, (_, i) => { const [x, y] = polar(332, 380, 160, (i * TAU) / 16); return leaf(x, y, i % 2 ? 26 : 42, (i * TAU) / 16, GOLD, null, 0.24); }),
        ...[[230, 170], [332, 144], [434, 170], [230, 592], [332, 618], [434, 592]].map(([x, y]) => `<path d="M${x} ${y - 13}Q${x + 2} ${y - 2} ${x + 13} ${y}Q${x + 2} ${y + 2} ${x} ${y + 13}Q${x - 2} ${y + 2} ${x - 13} ${y}Q${x - 2} ${y - 2} ${x} ${y - 13}Z" fill="${GOLD}"/>`),
    ].join('\n'));
    // Stand-up layers of the opened book, front to back.
    const tab = (d, fill, dy = 7) => `${cut(d, fill, dy, 0.3)}<path d="${d}" fill="none" stroke="#FFFDF6" stroke-width="5" opacity=".9"/>`;
    save(D, 'capa-lejos.svg', 900, 420, [defs(),
        tab(`M20 430V250C60 170 120 190 160 230C200 120 300 110 350 210C420 130 520 140 560 220C620 120 720 130 760 230C800 180 850 190 880 250V430Z`, '#7FA7A0'),
        ...[[110, 330, 1.5], [240, 320, 1.9], [690, 322, 1.8], [812, 334, 1.4]].map(([x, y, s], i) => `${tree(x, y + 40, s, ['#4F8078', '#5F9087'][i % 2], '#2C5F66', i + 3)}`),
    ].join('\n'));
    const castle = [tab('M330 430V190L380 116L430 190V230H500V150L556 60L612 150V430Z', '#F3D9A6'), '<path d="M322 194L380 108L438 194Z" fill="#8E2F3C"/><path d="M490 156L556 48L622 156Z" fill="#8E2F3C"/><path d="M556 48V14L590 25L556 36M380 108V78L410 88L380 98" fill="#E0AE57" stroke="#6B4A26" stroke-width="4" stroke-linejoin="round"/>', '<path d="M438 430V330A34 34 0 0 1 506 330V430Z" fill="#6B3A2A"/><circle cx="492" cy="372" r="5" fill="#E0AE57"/>', ...[[366, 226], [542, 190], [542, 270], [366, 300]].map(([x, y]) => `<path d="M${x} ${y + 44}V${y + 14}a14 14 0 0 1 28 0V${y + 44}Z" fill="#2C5F66"/><path d="M${x + 14} ${y}v44M${x} ${y + 22}h28" stroke="#F3D9A6" stroke-width="3"/>`), '<path d="M334 250h22M352 280h20M600 210h-22M596 320h-26M520 250h18M340 360h24M404 262h20" stroke="#D3AE6C" stroke-width="6" stroke-linecap="round"/>'].join('');
    save(D, 'capa-casa.svg', 900, 420, [defs(), castle, ...[[250, 420, 2.3], [690, 420, 2.5], [770, 420, 1.8], [180, 420, 1.7]].map(([x, y, s], i) => tree(x, y, s, ['#C98A3C', '#D9A24C', '#B8732F', '#E0AE57'][i], '#6B3A2A', i + 11))].join('\n'));
    const bear = at(0, 0, 1, [ell(-60, -196, 24, 24, '#9A6B45'), ell(60, -196, 24, 24, '#9A6B45'), ell(-60, -195, 13, 13, '#E6B78E'), ell(60, -195, 13, 13, '#E6B78E'),
        gouache('M0 -140C-56 -140 -84 -80 -82 -34C-80 2 -40 6 0 6C40 6 80 2 82 -34C84 -80 56 -140 0 -140Z', '#9A6B45', [-84, -140, 168, 146], { dark: '#5A3A22', seed: 131, count: 80 }), ell(0, -56, 46, 48, '#E9C8A0'), gouache('M0 -224C-54 -224 -80 -186 -76 -152C-72 -112 -36 -100 0 -100C36 -100 72 -112 76 -152C80 -186 54 -224 0 -224Z', '#9A6B45', [-80, -224, 160, 124], { dark: '#5A3A22', seed: 132, count: 60 }),
        ell(0, -130, 31, 24, '#F0D2AE'), '<path d="M-11 -143Q0 -148 11 -143Q8 -132 0 -129Q-8 -132 -11 -143Z" fill="#2E211B"/><path d="M0 -129V-121M-10 -119Q-4 -114 0 -121Q4 -114 10 -119" stroke="#2E211B" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-34" cy="-162" r="6.5" fill="#2E211B"/><circle cx="34" cy="-162" r="6.5" fill="#2E211B"/><circle cx="-32" cy="-164" r="2" fill="#fff"/><circle cx="36" cy="-164" r="2" fill="#fff"/>', ell(-52, -138, 12, 8, '#DB8A66', 0, 0.6), ell(52, -138, 12, 8, '#DB8A66', 0, 0.6), ell(-46, 0, 32, 15, '#8A5C38'), ell(46, 0, 32, 15, '#8A5C38')].join(''));
    const smallBook = '<path d="M-62 -72Q-30 -88 0 -70Q30 -88 62 -72V-22Q30 -38 0 -20Q-30 -38 -62 -22Z" fill="#8E2F3C"/><path d="M-55 -76Q-28 -90 0 -73Q28 -90 55 -76V-30Q28 -44 0 -27Q-28 -44 -55 -30Z" fill="#FFF6E4"/><path d="M0 -73V-27M-44 -68q18 -7 34 1M-44 -56q18 -7 34 1M44 -68q-18 -7 -34 1M44 -56q-18 -7 -34 1" stroke="#C9A874" stroke-width="3" fill="none"/>';
    save(D, 'capa-cerca.svg', 900, 330, [defs(),
        tab('M-20 340V250C60 200 130 236 200 246C330 210 420 262 520 240C640 206 760 262 920 226V340Z', '#4E7F5E', 6),
        at(340, 300, 0.92, bear), at(548, 300, 0.82, rabbit({ fur: '#D9B48C', dark: '#9A7450' })), at(450, 318, 1.15, smallBook), at(760, 296, 0.6, hedgehog()), at(168, 296, 0.62, bird({ fur: '#E0AE57', dark: '#9A6B1C' })),
        ...[40, 100, 230, 660, 830, 880].map((x, i) => sprig(x, 330, 90 + (i % 3) * 20, -1.57 + (i % 2 ? 0.2 : -0.2), 0.3, 5, 34, i % 2 ? '#7FAE78' : '#3A6A4C', '#24483A')),
    ].join('\n'));
    save(D, 'vineta.svg', 260, 60, `<path d="M20 30H92M168 30H240" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/><path d="M130 48C108 34 94 40 88 46V18C96 10 116 10 130 22C144 10 164 10 172 18V46C166 40 152 34 130 48Z" fill="${CREAM}" stroke="${RED}" stroke-width="4" stroke-linejoin="round"/><path d="M130 22V46" stroke="${RED}" stroke-width="3"/>`);
    // The backdrop of the stage when there is no photograph.
    const r = rng(9); let st = ''; for (let i = 0; i < 60; i += 1) { const [x, y, q] = [r() * 1080, 360 + r() * 760, 4 + r() * 12]; st += i % 4 ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(q * 0.4)}" fill="#FCE3A1"/>` : `<path d="M${n(x)} ${n(y - q)}Q${n(x)} ${n(y)} ${n(x + q)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y + q)}Q${n(x)} ${n(y)} ${n(x - q)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y - q)}Z" fill="#FCE3A1"/>`; }
    save(D, 'hero-default.svg', 1080, 1920, [`<defs>${PAPER}<linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C5F66"/><stop offset=".5" stop-color="#5D8F8B"/><stop offset=".8" stop-color="#F3D9A6"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#d)"/>`, st,
        `<g filter="url(#sh)"><path d="${pebble(770, 700, 128, 128, 4, 0.01)}" fill="#FCE3A1"/></g><path d="${pebble(800, 676, 104, 104, 4, 0.01)}" fill="#FFF1C9"/>`,
        `<g filter="url(#sh)"><path d="${cloud(-60, 800, 460, 6)}" fill="${CREAM}"/></g><g filter="url(#sh)"><path d="${cloud(560, 900, 560, 9)}" fill="${CREAM}"/></g><g filter="url(#sh)"><path d="${cloud(120, 1060, 700, 14)}" fill="#F7E6C8"/></g>`, `<g filter="url(#sh)"><path d="${hills(1080, 1920, 1240, 60, 7)}" fill="#A9C3B0"/></g>`, grain(1080, 1920, 0.35)].join('\n'));
    void TEAL; void house; void shut;
}
