/* La parrilla · Lotería · Rótulo · Papel de carnicero */
import * as K from './carne_asada-lib.mjs';
const { save, at, P, L, C, O, R, curve, wob, polar, rng, range, n, TAU } = K;

/* ── 1 · La parrilla ────────────────────────────────────────────────────── */
export const coalBed = (w, h, step, seed) => { const r = rng(seed); const out = []; for (let y = 0; y <= h + step; y += step * 0.8) for (let x = 0; x <= w + step; x += step) { const px = x + (r() - 0.5) * step * 0.5 + (Math.round(y / step) % 2) * step * 0.5; const py = y + (r() - 0.5) * step * 0.4; out.push(at(px, py, K.coal(step * (0.52 + r() * 0.16), Math.floor(r() * 1e6), r() < 0.72))); } return out; };
{
    const I = { ink: '#210B06', sw: 6 };
    const drop = (x, y, rot, body, s = 1) => at(x, y, body, rot, s);
    const bars = (w, h, gap, thick) => [...range(Math.ceil(w / gap), (i) => R(i * gap + gap / 2 - thick / 2 + 7, 0, thick, h, '#000', 0, 'opacity=".45"')), ...range(Math.ceil(w / gap), (i) => [R(i * gap + gap / 2 - thick / 2, 0, thick, h, '#3B3634'), R(i * gap + gap / 2 - thick / 2 + 2, 0, thick * 0.28, h, '#A59A93')])];
    const glow = (id, w, h) => `<defs><radialGradient id="${id}" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#FFB13B" stop-opacity=".5"/><stop offset=".6" stop-color="#FF6A13" stop-opacity=".22"/><stop offset="1" stop-color="#1A0A05" stop-opacity=".75"/></radialGradient></defs>${R(0, 0, w, h, `url(#${id})`)}`;
    /** The feast, laid around the middle of a 1080 × 1080 grate. */
    const shadow = (d, x, y) => at(x + 16, y + 20, d);
    const feast = [
        O(560, 560, 230, 250, '#120503', 'opacity=".45"'), O(820, 470, 120, 250, '#120503', 'opacity=".35"'), O(250, 760, 180, 130, '#120503', 'opacity=".35"'),
        drop(268, 330, -24, K.skirt({ ...I, id: 1 }, 3), 0.86), drop(250, 470, -14, K.skirt(I, 6), 0.72),
        drop(850, 470, 14, K.elote(I), 1.0),
        drop(150, 800, 62, K.onion(I, 20), 0.95), drop(190, 890, 74, K.onion(I, -18), 0.95), drop(120, 700, 50, K.onion(I, 10), 0.85),
        drop(560, 545, 12, K.tbone({ ...I, id: 2 }), 1.18),
        drop(690, 868, 82, K.chorizo(I, 3), 0.92),
        drop(560, 190, 78, K.paddle(I), 0.78), drop(735, 215, 118, K.paddle(I), 0.66),
        drop(930, 780, -28, K.chile(I), 0.95), drop(1000, 700, -8, K.chile(I, '#F0B52B', '#4F8A3C'), 0.85),
        drop(470, 960, 0, K.lime(74, I)), drop(410, 178, 0, K.lime(56, I)),
    ];
    save('grill', 'hero-default.svg', 1080, 1920, [R(0, 0, 1080, 1920, '#180805'), coalBed(1080, 1920, 118, 21), glow('g', 1080, 1920), bars(1080, 1920, 72, 21), R(0, 180, 1080, 26, '#4A423E'), R(0, 180, 1080, 6, '#A59A93'), R(0, 1690, 1080, 26, '#4A423E'), R(0, 1690, 1080, 6, '#A59A93'),
        at(0, 420, feast), at(160, 240, K.tortilla(150, I, 4)), at(930, 300, K.tortilla(165, I, 7)), at(540, 1610, K.skirt(I, 12), 6, 1.1), at(140, 1640, K.elote(I, 9), 70, 0.8), at(930, 1600, K.onion(I, 30), -70, 1)]);
    // The same grill, light enough to be the closed cover's inside.
    save('grill', 'grate.svg', 600, 600, ['<defs><clipPath id="c"><circle cx="300" cy="300" r="300"/></clipPath></defs><g clip-path="url(#c)">', R(0, 0, 600, 600, '#180805'), coalBed(600, 600, 92, 5), glow('g', 600, 600), bars(600, 600, 46, 13), at(0, 0, [at(300, 290, K.tbone(I), 12, 0.8), at(120, 420, K.onion(I, 14), 58, 0.62), at(150, 480, K.onion(I, -10), 72, 0.62), at(465, 230, K.chile(I), 20, 0.72), at(440, 440, K.chorizo(I, 2), 60, 0.62), at(140, 190, K.paddle(I), -40, 0.55), at(330, 540, K.lime(38, I))]), '</g>']);
    save('grill', 'lid.svg', 600, 600, ['<defs><radialGradient id="e" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#E8503A"/><stop offset=".35" stop-color="#B8231A"/><stop offset="1" stop-color="#4E0808"/></radialGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D79A55"/><stop offset="1" stop-color="#7C431B"/></linearGradient><radialGradient id="s" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#C9C4BE"/><stop offset="1" stop-color="#7F7871"/></radialGradient></defs>',
        C(300, 300, 298, '#8E8680'), C(300, 300, 291, '#2A0403'), C(300, 300, 286, 'url(#e)'), C(300, 300, 250, 'none', 'stroke="#7E120E" stroke-width="3" opacity=".6"'),
        L('M92 232A220 220 0 0 1 226 92', '#fff', 20, 'opacity=".4"'), L('M76 300A224 224 0 0 1 80 268', '#fff', 15, 'opacity=".35"'),
        // vent
        C(452, 172, 45, '#8E8680'), C(452, 172, 38, '#5E5650'), ...range(3, (i) => { const [x, y] = polar(452, 172, 21, i * TAU / 3 - 0.4); return C(x, y, 9.5, '#190706'); }), C(452, 172, 5, '#E5DFD8'),
        // handle
        R(146, 216, 320, 66, '#210302', 33, 'opacity=".5"'), R(150, 218, 26, 42, '#6D665F', 6), R(424, 218, 26, 42, '#6D665F', 6), R(136, 188, 328, 58, '#4A230B', 29), R(136, 186, 328, 50, 'url(#w)', 25), L('M164 200H436M176 220H300M330 224H420', '#5D300F', 3, 'opacity=".55"'),
        // plate for the initial
        C(303, 396, 88, '#210302', 'opacity=".5"'), C(300, 390, 86, 'url(#s)'), C(300, 390, 74, 'none', 'stroke="#7F7871" stroke-width="3"'), ...range(4, (i) => { const [x, y] = polar(300, 390, 79, i * TAU / 4 + 0.78); return C(x, y, 4, '#6E6760'); })]);
    save('grill', 'smoke.svg', 400, 500, ['<defs><filter id="b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="16"/></filter></defs><g filter="url(#b)" fill="none" stroke="#EADFD6" stroke-linecap="round">', '<path d="M200 480C120 400 280 340 190 250C120 180 250 130 210 40" stroke-width="54" opacity=".6"/><path d="M130 480C70 400 170 350 110 270C60 200 140 150 120 90" stroke-width="38" opacity=".45"/><path d="M280 480C340 400 230 350 300 260C350 190 270 150 300 80" stroke-width="42" opacity=".45"/>', '</g>']);
    save('grill', 'bars.svg', 92, 40, ['<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2A2320"/><stop offset=".3" stop-color="#C9BDB4"/><stop offset=".6" stop-color="#6B605A"/><stop offset="1" stop-color="#1C1614"/></linearGradient></defs>', R(0, 0, 92, 40, '#1B0A06'), R(0, 0, 92, 40, '#F2621A', 0, 'opacity=".55"'), at(26, 22, K.coal(20, 3)), at(72, 20, K.coal(21, 9)), R(0, 0, 14, 40, 'url(#g)'), R(46, 0, 14, 40, 'url(#g)')]);
    save('grill', 'embers.svg', 390, 300, (() => { const r = rng(14); return range(46, () => { const x = r() * 390; const y = r() * 300; const s = 0.8 + r() * 2.2; return C(x, y, s, r() < 0.5 ? '#FF8A2A' : '#FFC15A', `opacity="${n(0.25 + r() * 0.6)}"`); }); })());
    save('grill', 'flame.svg', 240, 300, at(116, 297, K.flame()));
    save('grill', 'tools.svg', 420, 300, [at(210, 158, K.tbone({ ink: '#0E0503', sw: 7 }), 8, 0.62), at(90, 160, K.tongs('#D8D2CB', '#7C736B'), -34, 0.6), at(335, 160, [R(-9, -40, 18, 190, '#8A4A1D', 8), R(-4, -80, 8, 50, '#D8D2CB'), P('M-34 -80H34V-190Q34 -206 18 -206H-18Q-34 -206 -34 -190Z', '#D8D2CB'), L('M-16 -110V-176M0 -110V-176M16 -110V-176', '#4D453F', 7)], 32, 0.72)]);
}

/* ── 2 · Lotería ────────────────────────────────────────────────────────── */
const N = { ink: '#1D2433', sw: 7 };
/** The compadre: hat, moustache, checked shirt and apron, tongs up. Neck at 0,0. */
function compadre(o = {}) {
    const S = o.S || N; const skin = '#D08A55'; const sh = '#B46F3E'; const shirt = o.shirt || '#D8342A'; const id = 'cs' + (o.id || 0);
    const torso = 'M-70 40C-150 60 -232 84 -262 170C-290 260 -286 420 -280 560H280C286 420 290 260 262 170C232 84 150 60 70 40Z';
    return [
        // raised arm with the tongs and a cebollita
        at(356, -190, K.tongs('#E4E7EA', '#8B93A0', S), 24, 0.95), at(268, 62, K.tbone(S), -66, 0.0001),
        P('M196 110C262 130 330 120 372 60C396 20 404 -40 404 -84L330 -96C326 -50 310 -6 286 14C250 40 196 40 160 70Z', shirt, K.ink(S)),
        P('M326 -92C318 -130 326 -168 352 -176C378 -188 414 -172 416 -140C418 -116 410 -96 406 -82Z', skin, K.ink(S)), L('M344 -168C336 -150 338 -134 346 -122M366 -174C358 -154 360 -138 366 -126', S.ink, 5),
        P(torso, shirt, K.ink(S)), `<clipPath id="${id}"><path d="${torso}"/></clipPath><g clip-path="url(#${id})">`, ...range(10, (i) => R(-300 + i * 64, 0, 20, 600, '#fff', 0, 'opacity=".28"')), ...range(10, (i) => R(-300, 30 + i * 62, 600, 20, S.ink, 0, 'opacity=".28"')), '</g>',
        P('M-150 560V250C-130 210 -120 150 -112 66L-78 58C-76 110 -70 160 -50 190H50C70 160 76 110 78 58L112 66C120 150 130 210 150 250V560Z', '#FFF3DA', K.ink(S)), at(0, 420, K.flame('#D8342A', '#F29A2E', '#FFD65C', { ink: S.ink, sw: 5 }), 0, 0.62),
        P('M-62 -40H62V44C40 84 -40 84 -62 44Z', sh, K.ink(S)), P('M-62 30L-96 62L-30 124L0 70L30 124L96 62L62 30C40 74 -40 74 -62 30Z', shirt, K.ink(S)),
        P('M-150 -160C-178 -176 -186 -120 -146 -106ZM150 -160C178 -176 186 -120 146 -106Z', skin, K.ink(S)),
        P('M-148 -224C-156 -90 -120 -6 0 -4C120 -6 156 -90 148 -224Z', skin, K.ink(S)), O(-86, -92, 30, 20, '#E0704B', 'opacity=".55"'), O(86, -92, 30, 20, '#E0704B', 'opacity=".55"'),
        L('M-94 -138Q-66 -166 -38 -138M38 -138Q66 -166 94 -138', S.ink, 10), L('M-106 -176Q-66 -198 -30 -176M30 -176Q66 -198 106 -176', S.ink, 15),
        P('M-24 -112C-34 -140 -14 -150 0 -150C14 -150 34 -140 24 -112C16 -94 -16 -94 -24 -112Z', sh, K.ink(S)),
        P('M-52 -44C-30 -18 30 -18 52 -44Z', '#7C1A14', K.ink(S)), P('M-44 -42H44L36 -34H-36Z', '#fff'),
        P('M0 -84C-30 -112 -70 -96 -92 -70C-104 -56 -120 -54 -132 -66C-128 -30 -84 -20 -50 -34C-28 -42 -10 -52 0 -62C10 -52 28 -42 50 -34C84 -20 128 -30 132 -66C120 -54 104 -56 92 -70C70 -96 30 -112 0 -84Z', S.ink),
        at(0, -262, K.hat('#F6E3B4', '#C08B3F', '#1D2433', S), 0, 1.16)];
}
/** A drum grill cut in half, with what is on it. 900 wide, top edge at 0. */
function asador(S = N) {
    return [at(-230, -4, K.flame(), 0, 0.5), at(60, -4, K.flame(), 0, 0.62), at(300, -4, K.flame(), 0, 0.46),
        P('M-250 210L-300 560H-260L-196 210ZM250 210L300 560H260L196 210Z', '#5B6272', K.ink(S)),
        P('M-420 0H420V60C420 190 320 240 200 240H-200C-320 240 -420 190 -420 60Z', '#3C4354', K.ink(S)), P('M-396 60C-390 160 -300 210 -200 214H40C-160 200 -330 170 -396 60Z', '#fff', 'opacity=".14"'),
        ...range(5, (i) => R(-190 + i * 84, 130, 44, 20, '#F29A2E', 10, K.ink({ ...S, sw: 5 }))),
        at(-290, -30, K.skirt(S, 3), -3, 0.42), at(-60, -44, K.tbone({ ...S, id: 9 }), 90, 0.36), at(120, -36, K.chorizo(S, 2), 90, 0.5), at(320, -34, K.elote(S), 82, 0.44),
        R(-452, -12, 904, 28, '#8A93A6', 14, K.ink(S)), at(0, 0, [R(-520, 46, 100, 26, '#B5702F', 13, K.ink(S)), R(420, 46, 100, 26, '#B5702F', 13, K.ink(S))])];
}
{
    const card = (num, title, sky, art) => [R(0, 0, 300, 460, '#FFFAEC', 14), R(16, 16, 268, 366, sky, 4), `<clipPath id="k"><rect x="16" y="16" width="268" height="366" rx="4"/></clipPath><g clip-path="url(#k)">`, art, '</g>', R(16, 16, 268, 366, 'none', 4, 'stroke="#1D2433" stroke-width="4"'), C(48, 50, 25, '#FFFAEC', 'stroke="#1D2433" stroke-width="3"'), K.letters(num, 48, 61, 32, 'big', '#1D2433'), K.letters(title, 150, 432, Math.min(43, 43 * 256 / K.widthOf(title, 'big', 43, 1)), 'big', '#1D2433', { track: 1 })];
    const sun = (x, y, r, a, b) => [...range(18, (i) => { const p = (d, t) => polar(x, y, d, i * TAU / 18 + t).map(n).join(' '); return P(`M${p(r * 1.1, -0.12)}L${p(r * 1.75, 0)}L${p(r * 1.1, 0.12)}Z`, b); }), C(x, y, r, a)];
    const table = (c, d) => [R(0, 296, 300, 90, c), L('M0 296H300', '#1D2433', 5), L('M0 326H120M170 344H300M40 364H200', d, 4)];
    const T = { ink: '#1D2433', sw: 11 };
    save('loteria', 'card-carbon.svg', 300, 460, card('7', 'EL CARBÓN', '#F7B733', [sun(150, 190, 78, '#FFE08A', '#EE8A25'), at(96, 262, K.flame('#D8342A', '#F29A2E', '#FFE08A', { ink: '#1D2433', sw: 9 }), -6, 0.62), at(208, 262, K.flame('#D8342A', '#F29A2E', '#FFE08A', { ink: '#1D2433', sw: 9 }), 8, 0.58), at(150, 256, K.flame('#D8342A', '#F29A2E', '#FFE08A', { ink: '#1D2433', sw: 8 }), 0, 0.82), ...[[66, 330, 46, 3], [234, 332, 46, 4], [150, 340, 54, 7], [106, 288, 40, 11], [194, 288, 42, 13], [20, 372, 40, 15], [284, 374, 40, 17]].map(([x, y, r, s]) => at(x, y, [C(0, 0, r * 1.0, '#1D2433'), K.coal(r, s, s % 2 === 1)]))]));
    save('loteria', 'card-salsa.svg', 300, 460, card('21', 'LA SALSA', '#7CC9C3', [table('#E9C28A', '#C08B3F'), at(150, 236, [ // side view of a molcajete
        P('M-74 60L-92 122H-54L-38 66ZM74 60L92 122H54L38 66ZM-14 70L-16 126H16L14 70Z', '#4E5160', K.ink(N)), P('M-118 -30C-116 50 -62 84 0 84C62 84 116 50 118 -30Z', '#6C7082', K.ink(N)), O(0, -30, 118, 32, '#4E5160', K.ink(N)), O(0, -28, 97, 22, '#D8342A'), ...range(22, (i) => { const r = rng(i + 40); return O(-80 + r() * 160, -38 + r() * 20, 4, 2.6, i % 3 ? '#FFE08A' : '#3F8A4C'); }), ...range(26, (i) => { const r = rng(i + 90); return C(-90 + r() * 180, 10 + r() * 44 - Math.abs(r() - 0.5) * 20, 2.6, i % 2 ? '#4E5160' : '#8D92A4'); }), at(46, -92, P('M-22 66C-34 30 -20 -40 0 -46C20 -40 34 30 22 66Z', '#8D92A4', K.ink(N)), 24)]), at(62, 334, K.chile(T, '#D8342A', '#3F8A4C'), 74, 0.42), at(244, 338, K.lime(33, N)), at(110, 112, K.chile(T), -20, 0.5), at(196, 104, K.chile(T, '#D8342A', '#3F8A4C'), 18, 0.5)]));
    save('loteria', 'card-hielera.svg', 300, 460, card('34', 'LA HIELERA', '#F2A7B0', [table('#8CC07A', '#4F8A3C'), ...[[86, -14, 1], [150, 4, 2], [212, 12, 3]].map(([x, a, i]) => at(x, 178, K.bottle({ ink: '#1D2433', sw: 13 }, { id: i, glass: i === 2 ? '#3F8A4C' : '#9A4A18', dark: i === 2 ? '#24602F' : '#642A0A' }), a, 0.46)), ...range(9, (i) => at(56 + i * 24, 214 + (i % 2) * 10, [K.ice(20, i + 3)])), P('M34 218H266L252 352H48Z', '#2E6FB5', K.ink(N)), P('M40 262H260L256 298H44Z', '#FFFAEC'), R(24, 204, 252, 28, '#FFFAEC', 10, K.ink(N)), R(112, 318, 76, 14, '#1D2433', 7), L('M52 236L62 336', '#fff', 7, 'opacity=".4"')]));
    save('loteria', 'card-compadre.svg', 300, 460, card('45', 'EL COMPADRE', '#F4D35E', [sun(150, 170, 96, '#FFE9A8', '#EBA834'), at(142, 258, compadre({ id: 4, S: { ink: '#1D2433', sw: 11 } }), 0, 0.46)]));
    save('loteria', 'hero-default.svg', 1080, 1920, [R(0, 0, 1080, 1920, '#8FD0CC'), R(0, 0, 1080, 700, '#6DBDBB', 0, 'opacity=".5"'), sun(540, 760, 330, '#FFE08A', '#F3A83C'), P('M0 1010Q160 900 330 980T700 940T1080 990V1300H0Z', '#5D9A6A', K.ink(N)), at(110, 1150, K.nopalera(0.8, ['#4C9A56', '#38814A'], '#CDE7A0', '#D8342A', 4, N)), at(985, 1120, K.saguaro(360, '#38814A', '#256337', N)),
        R(0, 1120, 1080, 800, '#EFC27E'), L('M0 1120H1080', N.ink, 7), ...range(16, (i) => { const r = rng(i + 5); const x = r() * 1000; const y = 1420 + r() * 440; return L(`M${n(x)} ${n(y)}h${n(40 + r() * 60)}`, '#C98F45', 8); }), P('M210 560C150 480 290 430 220 340C180 280 260 230 230 170', 'none', 'stroke="#fff" stroke-width="34" stroke-linecap="round" opacity=".7"'), P('M860 420C810 350 920 310 870 240', 'none', 'stroke="#fff" stroke-width="28" stroke-linecap="round" opacity=".6"'),
        at(520, 880, compadre({ id: 1 }), 0, 1.0), at(540, 1250, asador(), 0, 1.06)]);
    save('loteria', 'back.svg', 120, 120, [R(0, 0, 120, 120, '#0F4C54'), L('M60 6L114 60L60 114L6 60Z', '#2B7A80', 3), L('M60 24L96 60L60 96L24 60Z', '#2B7A80', 2), at(60, 82, K.flame('#2B7A80', '#0F4C54', '#2B7A80'), 0, 0.15), ...[[0, 0], [120, 0], [0, 120], [120, 120]].map(([x, y]) => C(x, y, 9, '#2B7A80'))]);
    save('loteria', 'bean.svg', 100, 70, [P('M10 38C6 14 32 4 54 8C84 10 98 30 90 48C82 66 62 58 50 52C36 46 14 62 10 38Z', '#000', 'opacity=".3" transform="translate(3 5)"'), P('M10 38C6 14 32 4 54 8C84 10 98 30 90 48C82 66 62 58 50 52C36 46 14 62 10 38Z', '#7A2B1C'), P('M40 50C44 42 56 44 58 52C52 50 46 48 40 50Z', '#F6E3B4'), L('M22 26Q36 14 54 17', '#fff', 5, 'opacity=".5"'), L('M66 24l10 6M30 36l8 -5M74 42l6 -2', '#3E120B', 4, 'opacity=".7"')]);
}

/* ── 3 · Rótulo ─────────────────────────────────────────────────────────── */
{
    const S = { ink: '#16224F', sw: 9 };
    const boot = (f) => at(0, 0, [P('M-24 -70H24V-8C40 4 76 6 80 30H-26Z', '#16224F'), P('M-26 30H80V40H34L30 34H0L-4 46H-26Z', '#fff')], 0, f, 1);
    const glove = (x, y, a) => at(x, y, [P('M-26 26C-46 4 -40 -40 -8 -44C24 -52 46 -24 34 6C28 30 -6 44 -26 26Z', '#fff', K.ink(S)), L('M-4 -42C-10 -26 -6 -12 0 -6M16 -38C10 -22 12 -10 18 -4', S.ink, 5)], a);
    /** Don Bistec: a T-bone with a hat, a moustache and a great opinion of himself. */
    const don = [
        L('M-70 190C-80 250 -84 290 -80 330M50 200C64 250 70 290 66 330', '#fff', 40), L('M-70 190C-80 250 -84 290 -80 330M50 200C64 250 70 290 66 330', S.ink, 24), at(-80, 390, boot(-1)), at(66, 390, boot(1)),
        L('M-160 20C-250 30 -290 -40 -286 -110', '#fff', 40), L('M-160 20C-250 30 -290 -40 -286 -110', S.ink, 24), at(-300, -250, K.bottle({ ink: S.ink, sw: 9 }, { glass: '#2F8F4E', dark: '#1E6636', label: '#fff', band: '#D21F1B', cap: '#FFC629' }), -10, 0.72), glove(-284, -140, -10),
        L('M150 40C240 70 300 10 306 -60', '#fff', 40), L('M150 40C240 70 300 10 306 -60', S.ink, 24), at(330, -250, K.tongs('#fff', '#16224F', S), 14, 0.86), at(394, -400, K.onion(S, 10), 200, 0.42), glove(308, -90, 10),
        at(0, 0, K.tbone({ ...S, sw: 11, f: { meat: '#D23A22', meat2: '#A5210F', shine: '#F58A5C', fat: '#FFF1D0', char: '#7E140A' }, id: 5 }), 0, 1.12),
        // face
        O(-58, -44, 40, 48, '#fff', K.ink(S)), O(62, -44, 40, 48, '#fff', K.ink(S)), C(-46, -36, 18, S.ink), C(50, -36, 18, S.ink), C(-40, -44, 6, '#fff'), C(56, -44, 6, '#fff'), L('M-104 -108Q-60 -130 -26 -104M30 -104Q66 -130 108 -108', S.ink, 14),
        P('M-46 96C-20 132 40 132 62 92Z', '#7E140A', K.ink(S)), P('M-34 96H50L42 106H-24Z', '#fff'),
        P('M2 52C-24 24 -64 36 -84 62C-94 74 -110 76 -122 66C-116 98 -80 108 -46 94C-24 86 -8 76 2 66C12 76 28 86 50 94C84 108 120 98 126 66C114 76 98 74 88 62C68 36 28 24 2 52Z', S.ink),
        at(8, -206, K.hat('#FFFAEC', '#C98F45', '#D21F1B', S), -5, 0.95)];
    const burst = (x, y, a, b, k, c) => P('M' + range(k * 2, (i) => polar(x, y, i % 2 ? b : a, i * Math.PI / k).map(n).join(' ')).join('L') + 'Z', c);
    const flames = (y, s) => range(5, (i) => at(150 + i * 195, y, K.flame('#D21F1B', '#F5821F', '#FFE27A', { ink: S.ink, sw: 7 }), (i - 2) * 5, s * (i % 2 ? 1.35 : 1)));
    const r = rng(8);
    save('rotulo', 'hero-default.svg', 1080, 1920, [R(0, 0, 1080, 1920, '#FFC629'), burst(540, 985, 536, 404, 18, '#fff'), burst(540, 985, 500, 384, 18, '#2AA7A0'), C(540, 985, 360, '#FFE9A6'), flames(1310, 1.1), at(535, 960, don, 0, 1.08),
        ...range(260, () => { const x = r() * 1080; const y = r() * 1920; return P(wob(x, y, 2 + r() * 7, 1.5 + r() * 5, 6, 0.8, Math.floor(r() * 9999)), r() < 0.5 ? '#FFE08A' : '#E8AE17', 'opacity=".5"'); })]);
    save('rotulo', 'wall.svg', 400, 400, (() => { const q = rng(31); return [...range(90, () => L(`M${n(q() * 400)} ${n(q() * 400)}q${n(20 + q() * 40)} ${n((q() - 0.5) * 12)} ${n(50 + q() * 70)} ${n((q() - 0.5) * 10)}`, q() < 0.55 ? '#FFD65E' : '#E9AC12', n(1.5 + q() * 5), 'opacity=".35"')), ...range(14, () => P(wob(q() * 380 + 10, q() * 380 + 10, 3 + q() * 7, 2 + q() * 5, 7, 0.8, Math.floor(q() * 9999)), '#FFE9A6', 'opacity=".7"'))]; })());
    save('rotulo', 'swash.svg', 600, 70, [P('M8 44C120 10 330 4 590 20C480 22 380 30 300 44C420 36 500 38 560 44C420 50 260 56 120 66C180 52 210 46 240 40C150 40 70 46 8 44Z', '#16224F')]);
    save('rotulo', 'curb.svg', 160, 60, [R(0, 0, 160, 60, '#B3130F'), R(0, 0, 160, 8, '#fff'), R(0, 8, 160, 5, '#16224F')]);
    save('rotulo', 'chile.svg', 120, 260, at(62, 142, K.chile({ ink: '#16224F', sw: 8 }, '#D21F1B', '#2F8F4E'), 0, 0.98));
    save('rotulo', 'taco.svg', 360, 230, [P('M20 190C20 90 90 30 180 30C270 30 340 90 340 190Z', '#F2B53A', K.ink(S)), ...range(9, (i) => at(58 + i * 31, 76 + Math.abs(i - 4) ** 1.7 * 6, i % 3 === 1 ? P('M-24 14C-32 -10 -10 -30 6 -22C26 -24 30 6 20 16Z', '#2F8F4E', K.ink({ ink: S.ink, sw: 6 })) : i % 3 ? C(0, 0, 17, '#fff', K.ink({ ink: S.ink, sw: 6 })) : R(-22, -16, 44, 32, '#B3301A', 8, K.ink({ ink: S.ink, sw: 6 })))), P('M20 196C24 118 92 66 180 66C268 66 336 118 340 196C300 210 60 210 20 196Z', '#FFD977', K.ink(S)), ...range(12, (i) => { const q = rng(i + 3); return O(70 + q() * 220, 120 + q() * 66, 7 + q() * 9, 5 + q() * 5, '#D98A1B', 'opacity=".7"'); })]);
}

/* ── 4 · Papel de carnicero ─────────────────────────────────────────────── */
{
    const INK = '#2B1A10'; const RED = '#A3201B';
    const S = { ink: INK, sw: 7 };
    const label = (t, x, y, s = 30) => K.letters(t, x, y, s, 'saira', INK, { track: 2 });
    const hatch = (id, x, y, w, h, gap, a) => `<g clip-path="url(#${id})">${L(range(Math.ceil((w + h) / gap), (i) => `M${x + i * gap} ${y}l${-h * a} ${h}`).join(''), INK, 2.4, 'opacity=".5"')}</g>`;
    const chart = [
        '<clipPath id="cow"><path d="' + curve(K.COW) + '"/></clipPath>', K.steer(S, '#F6E9D2', '#C9A67A'),
        `<g clip-path="url(#cow)">${P('M452 100C470 180 474 260 452 344H700V100Z', '#C5362B', 'opacity=".92"')}${P('M452 344C540 330 640 330 720 340L712 470H440Z', '#E07A55', 'opacity=".9"')}</g>`,
        hatch('cow', 200, 90, 200, 380, 15, 0.4), P(curve(K.COW), 'none', K.ink(S)),
        `<g clip-path="url(#cow)">${L('M306 110C300 200 296 280 330 420M452 100C470 180 474 260 452 344C444 380 440 410 440 450M590 120C602 200 604 270 596 336M716 110C730 200 730 270 718 344C712 380 716 420 724 440M296 338C340 350 400 350 452 344C540 330 640 330 720 340C770 350 830 380 890 392M250 300L312 312', '#fff', 11)}${L('M306 110C300 200 296 280 330 420M452 100C470 180 474 260 452 344C444 380 440 410 440 450M590 120C602 200 604 270 596 336M716 110C730 200 730 270 718 344C712 380 716 420 724 440M296 338C340 350 400 350 452 344C540 330 640 330 720 340C770 350 830 380 890 392M250 300L312 312', INK, 5, 'stroke-dasharray="16 13"')}</g>`,
        K.steerFace('#C9A67A', '#F6E9D2', S)];
    const tag = (t, x, y, tx, ty) => [L(`M${x} ${y}L${tx} ${ty}`, INK, 4), C(tx, ty, 8, INK), label(t, x, y + (y < ty ? -14 : 46), 54)];
    const g = rng(6);
    save('butcher', 'hero-default.svg', 1080, 1920, [R(0, 0, 1080, 1920, '#F6E9D2'), ...range(420, () => L(`M${n(g() * 1080)} ${n(g() * 1920)}l${n(g() * 22)} ${n((g() - 0.5) * 12)}`, '#D9BE94', 1.6, 'opacity=".7"')),
        L('M70 420H1010M70 436H1010M70 1496H1010M70 1512H1010', INK, 4), K.letters('CORTES PARA ASAR', 540, 560, 124, 'saira', RED, { track: 6 }),
        at(60, 680, [chart, tag('DIEZMILLO', 376, 0, 392, 200), tag('RIB EYE', 528, 66, 528, 220), tag('NEW YORK', 670, 0, 660, 230), tag('PICAÑA', 846, 66, 800, 210), tag('PECHO', 250, 520, 360, 390), tag('ARRACHERA', 600, 632, 590, 400), tag('AGUJA', 130, 440, 262, 230)], 0, 0.96),
        ...[[230, 0], [540, 1], [850, 2]].map(([x, i]) => at(x, 1410, [K.tbone({ ...S, f: { meat: '#C5362B', shine: '#E07A55', fat: '#F6E9D2', char: INK }, id: 20 + i }), K.skirt({ ...S, f: { meat: '#C5362B', meat2: '#7E140F', shine: '#E07A55', char: INK } }, 5), at(0, 10, K.chorizo({ ...S, f: { red2: '#C5362B', shine: '#E07A55', char: INK } }, 3), 90)][i], 0, i === 1 ? 0.5 : i ? 0.42 : 0.3))]);
    save('butcher', 'kraft.svg', 420, 420, [R(0, 0, 420, 420, '#D9B384'), ...range(330, () => L(`M${n(g() * 420)} ${n(g() * 420)}q${n(g() * 10)} ${n((g() - 0.5) * 10)} ${n(g() * 24)} ${n((g() - 0.5) * 14)}`, g() < 0.5 ? '#C79C68' : '#E6C79D', n(0.8 + g() * 1.1), 'opacity=".7"'))]);
    const stamp = (body) => `<defs><filter id="u" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".09 .11" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5"/><feComposite in="SourceGraphic" operator="in"/></filter></defs><g filter="url(#u)">${body.flat(9).join('')}</g>`;
    save('butcher', 'stamp.svg', 400, 400, stamp([C(200, 200, 188, 'none', `stroke="${RED}" stroke-width="13"`), C(200, 200, 168, 'none', `stroke="${RED}" stroke-width="4"`), C(200, 200, 112, 'none', `stroke="${RED}" stroke-width="5"`), K.arcLetters('CARNE DE PRIMERA', 200, 200, 123, -90, 46, 'saira', RED, { track: 5 }), K.arcLetters('LISTA PARA EL ASADOR', 200, 200, 157, 90, 40, 'saira', RED, { track: 4, inside: true }), at(200, 204, [P('M-46 -34C-88 -34 -112 -58 -104 -96C-92 -70 -66 -62 -38 -62H38C66 -62 92 -70 104 -96C112 -58 88 -34 46 -34Z', RED), P('M-42 -40H42C52 -4 40 30 30 58C24 76 -24 76 -30 58C-40 30 -52 -4 -42 -40Z', RED), P('M-50 -26C-78 -26 -94 -14 -98 4C-74 10 -54 0 -46 -14ZM50 -26C78 -26 94 -14 98 4C74 10 54 0 46 -14Z', RED), O(-20, -4, 6, 8, '#F6E9D2'), O(20, -4, 6, 8, '#F6E9D2'), O(-11, 54, 5, 6, '#F6E9D2'), O(11, 54, 5, 6, '#F6E9D2')]), P('M64 214L70 226L83 228L73 237L76 250L64 243L52 250L55 237L45 228L58 226ZM336 214L342 226L355 228L345 237L348 250L336 243L324 250L327 237L317 228L330 226Z', RED)]));
    save('butcher', 'cow.svg', 1000, 640, at(0, 0, [K.steer({ ink: INK, sw: 8 }, 'none', 'none'), L('M306 122C300 200 296 280 330 410M452 130C470 200 474 260 440 440M590 142C602 200 604 270 596 436M716 134C730 200 730 270 720 420M296 338C440 356 620 326 762 356L880 390', INK, 6, 'stroke-dasharray="18 14"'), K.steerFace('none', 'none', { ink: INK, sw: 8 })]));
    save('butcher', 'twine.svg', 40, 60, [L('M20 -6V66', '#7C5227', 10), L('M20 -6V66', '#F1E3C6', 7), L('M16 4L24 14M16 19L24 29M16 34L24 44M16 49L24 59', '#B3252A', 3.4)]);
    save('butcher', 'knife.svg', 460, 120, [P('M4 30H300C300 66 280 100 230 104C140 108 40 80 4 30Z', '#EDE6DB', K.ink({ ink: INK, sw: 6 })), P('M296 24H430C452 24 456 40 452 56C448 74 430 70 412 64L300 60Z', '#7A3B18', K.ink({ ink: INK, sw: 6 })), C(330, 42, 6, '#F1E3C6'), C(372, 43, 6, '#F1E3C6'), C(414, 45, 6, '#F1E3C6'), L('M30 44C110 82 190 90 240 84', INK, 3, 'opacity=".5"')]);
}
