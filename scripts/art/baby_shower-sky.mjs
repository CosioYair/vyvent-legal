/* Artwork for Globo, Cigüeña, Luna and Móvil. Run through baby_shower.mjs. */
import { BLUR, PAPER, TAU, at, cloud, cut, ell, fox, gouache, grain, hills, house, leaf, n, pebble, polar, rabbit, resetIds, rng, save, shut, smooth, sprig, tree } from './baby_shower-kit.mjs';

const defs = (extra = '') => `<defs>${BLUR}${extra}</defs>`;
const star = (x, y, r, fill, k = 5, inner = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i < k * 2; i += 1) p.push(polar(x, y, i % 2 ? r * inner : r, rot + (i * Math.PI) / k)); return `<path d="M${p.map((q) => `${n(q[0])} ${n(q[1])}`).join('L')}Z" fill="${fill}" stroke="${fill}" stroke-width="${n(r * 0.18)}" stroke-linejoin="round"/>`; };

/* ── 1 · Globo ──────────────────────────────────────────────────────────── */
/** The envelope: half-width at height t (0 crown, 1 mouth). */
const profile = (t) => (t < 0.46 ? Math.sqrt(1 - (1 - t / 0.46) ** 2) : Math.cos(((t - 0.46) / 0.54) * 1.38) ** 0.86);
function envelope(cx, top, h, R, colors) {
    const N = colors.length; const edge = (j) => { const s = Math.sin(-Math.PI / 2 + (j / N) * Math.PI); const p = []; for (let i = 0; i <= 24; i += 1) { const t = (i / 24) ** 1.8; p.push([cx + R * profile(t) * s, top + h * t + (1 - s * s) * 14 * t]); } return p; };
    let out = ''; const seams = [];
    for (let j = 0; j < N; j += 1) { const a = edge(j); const b = edge(j + 1).reverse(); out += `<path d="${smooth(a, false)}L${n(b[0][0])} ${n(b[0][1])}${smooth(b, false).replace(/^M[^C]+/, '')}Z" fill="${colors[j]}" stroke="${colors[j]}" stroke-width="1"/>`; if (j) seams.push(smooth(edge(j), false)); }
    const outline = (() => { const a = edge(0); const b = edge(N).reverse(); return `${smooth(a, false)}L${n(b[0][0])} ${n(b[0][1])}${smooth(b, false).replace(/^M[^C]+/, '')}Z`; })();
    return { gores: out, seams: seams.map((d) => `<path d="${d}" fill="none" stroke="#7A3F1E" stroke-width="2" opacity=".28"/>`).join(''), outline };
}
function basket(x, y, w, h, dark = '#8A5A34', light = '#C98F56') {
    let o = `<path d="M${x} ${y}H${x + w}L${n(x + w * 0.92)} ${y + h}Q${n(x + w / 2)} ${n(y + h * 1.12)} ${n(x + w * 0.08)} ${y + h}Z" fill="${light}"/>`; const id = `bk${Math.round(x)}`;
    o = `<clipPath id="${id}"><path d="M${x} ${y}H${x + w}L${n(x + w * 0.92)} ${y + h}Q${n(x + w / 2)} ${n(y + h * 1.12)} ${n(x + w * 0.08)} ${y + h}Z"/></clipPath>${o}<g clip-path="url(#${id})">`;
    const cw = w / 9; const ch = h / 5.5;
    for (let j = 0; j < 7; j += 1) for (let i = -1; i < 10; i += 1) o += `<rect x="${n(x + (i + (j % 2) * 0.5) * cw + 1)}" y="${n(y + j * ch + 1.5)}" width="${n(cw - 2)}" height="${n(ch - 3)}" rx="${n(ch * 0.4)}" fill="${(i + j) % 3 ? '#D9A469' : '#B97C46'}"/>`;
    return `${o}<rect x="${n(x + w * 0.72)}" y="${y}" width="${n(w * 0.3)}" height="${h * 1.2}" fill="${dark}" opacity=".22"/></g><rect x="${x - 7}" y="${y - 9}" width="${w + 14}" height="18" rx="9" fill="${dark}"/><rect x="${x - 4}" y="${y - 7}" width="${w + 8}" height="6" rx="3" fill="#B5804F"/>`;
}
const GORES = ['#C9552F', '#F2B24A', '#FBEFD8', '#E47B45', '#FBEFD8', '#F2B24A', '#C9552F'];
export function balloonArt() {
    const D = 'baby-shower-balloon'; resetIds();
    const env = envelope(300, 14, 590, 284, GORES);
    let bunting = '';
    for (let i = 0; i < 13; i += 1) { const t = (i + 0.5) / 13; const x = 48 + t * 504; const y = 505 + Math.sin(t * Math.PI) * 34; const s = Math.max(0, 1); if (Math.abs(x - 300) < 284 * profile((y - 14) / 590) - 8) bunting += `<path d="M${n(x - 17 * s)} ${n(y)}H${n(x + 17 * s)}L${n(x)} ${n(y + 34)}Z" fill="${['#2F6F66', '#FFF8EA', '#C9552F'][i % 3]}"/>`; }
    save(D, 'globo.svg', 600, 900, [
        defs(`<linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset=".7" stop-color="#5A2410" stop-opacity="0"/><stop offset="1" stop-color="#5A2410" stop-opacity=".36"/></linearGradient><clipPath id="e"><path d="${env.outline}"/></clipPath>`),
        // ropes, riders, basket
        '<path d="M262 612L212 772M338 612L388 772M288 618L262 772M312 618L338 772" stroke="#6E4526" stroke-width="3.4"/>',
        at(258, 818, 0.44, rabbit({ fur: '#E2C9A6', dark: '#A07E57' })), at(338, 812, 0.44, fox({ tail: false })),
        basket(212, 776, 176, 104),
        `<path d="M226 772Q256 800 286 776Q316 802 346 776Q364 794 378 772" fill="none" stroke="#2F6F66" stroke-width="9" stroke-linecap="round"/>`,
        env.gores, `<g clip-path="url(#e)">${env.seams}${bunting}<path d="M40 505Q300 580 560 505" fill="none" stroke="#7A3F1E" stroke-width="3" opacity=".6"/><path d="M130 60Q300 118 470 60V0H130Z" fill="#2F6F66"/><path d="M130 60Q300 118 470 60" fill="none" stroke="#FFF8EA" stroke-width="5" stroke-dasharray="2 13" stroke-linecap="round"/></g>`,
        `<path d="${env.outline}" fill="url(#g)"/>`,
        '<path d="M246 596Q300 620 354 596L344 622Q300 640 256 622Z" fill="#2F6F66"/>',
        '<circle cx="300" cy="292" r="214" fill="#5A2410" opacity=".25"/><circle cx="300" cy="286" r="214" fill="#FFF8EA"/><circle cx="300" cy="286" r="206" fill="none" stroke="#C9552F" stroke-width="3" stroke-dasharray="11 9" stroke-linecap="round"/>',
    ].join('\n'));

    // Banks of paper cloud that turn into the page. The last one is the page's own colour.
    const bank = (y, w, seed, fill, dy = -5) => { const r = rng(seed); let d = `M-40 ${y + 30}`; let x = -40; while (x < 1240) { const s = w * (0.7 + r() * 0.7); const ny = y + (r() - 0.5) * 46; d += `A${n(s * 0.56)} ${n(s * 0.52)} 0 0 1 ${n(x + s)} ${n(ny)}`; x += s; } return cut(`${d}V420H-40Z`, fill, dy, 0.2, '#7A4A2A'); };
    save(D, 'nubes.svg', 1200, 340, [defs(), bank(120, 210, 5, '#F6C99B'), bank(185, 190, 12, '#FBE3C2'), bank(250, 230, 23, '#FFF8EA')].join('\n'));
    save(D, 'nube.svg', 420, 170, [defs(), cut(cloud(30, 118, 350, 6), '#FFFBF2', 8, 0.2, '#7A4A2A'), `<path d="M80 122H300M120 104H190" stroke="#F3D9B4" stroke-width="5" stroke-linecap="round" opacity=".8"/>`].join('\n'));
    save(D, 'guia.svg', 200, 50, `<path d="M4 8Q100 34 196 8" fill="none" stroke="#7A3F1E" stroke-width="3" stroke-linecap="round"/>${[24, 62, 100, 138, 176].map((x, i) => `<path d="M${x - 13} ${n(21 - ((x - 100) / 96) ** 2 * 13)}H${x + 13}L${x} ${n(47 - ((x - 100) / 96) ** 2 * 13)}Z" fill="${['#C9552F', '#F2B24A', '#24584F', '#F2B24A', '#C9552F'][i]}"/>`).join('')}`);
    // Hills for the end of the page: the balloon is already far away.
    const mini = envelope(0, -100, 100, 48, GORES);
    save(D, 'colinas.svg', 1200, 460, [
        defs(), cut(hills(1200, 480, 200, 40, 3), '#A9C3A0', -4, 0.18), tree(210, 215, 1, '#7FA37D', '#4F5F42', 2), tree(262, 208, 0.75, '#8FB08A', '#4F5F42', 3), tree(930, 205, 1.05, '#7FA37D', '#4F5F42', 4),
        cut(hills(1200, 480, 285, 34, 9), '#6E9A7B', -4, 0.2), house(430, 285, 0.95, '#FFF3DC', '#C9552F', '#2F6F66'), house(525, 296, 0.75, '#FBE3C2', '#2F6F66', '#C9552F'), house(760, 290, 0.9, '#FFF3DC', '#E47B45', '#2F6F66'), tree(620, 292, 1.05, '#4C7D66', '#2F4F42', 5), tree(672, 296, 0.8, '#5C8D74', '#2F4F42', 6), tree(850, 296, 0.95, '#4C7D66', '#2F4F42', 7), tree(345, 300, 0.95, '#4C7D66', '#2F4F42', 8),
        cut(hills(1200, 480, 385, 22, 15), '#2F6F66', -4, 0.24), [80, 170, 300, 480, 700, 880, 1010, 1130].map((x, i) => sprig(x, 455, 74 + (i % 3) * 14, -1.57 + ((i % 3) - 1) * 0.14, 0.2, 5, 26, '#4E9184', '#1F4F49')).join(''),
        at(600, 130, 1.05, `<path d="M-12 -2L-9 26M12 -2L9 26" stroke="#6E4526" stroke-width="1.6"/><path d="M-11 25H11L9 41H-9Z" fill="#B97C46"/>${mini.gores}`),
    ].join('\n'));
    // Without a photograph the medallion holds a sleeping sun.
    const rays = Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * TAU; const [x, y] = polar(540, 900, 262, a); return leaf(x, y, i % 2 ? 90 : 150, a, i % 2 ? '#E47B45' : '#F2B24A', null, i % 2 ? 0.2 : 0.16); }).join('');
    save(D, 'hero-default.svg', 1080, 1920, [
        `<defs>${PAPER}</defs><rect width="1080" height="1920" fill="#CFE0D2"/>`,
        `<g filter="url(#shs)">${rays}</g><g filter="url(#sh)"><path d="${pebble(540, 900, 246, 244, 4, 0.012)}" fill="#F6C25C"/></g><path d="${pebble(540, 900, 214, 212, 5, 0.012)}" fill="#FAD27A"/>`,
        shut(456, 880, 34, '#7A3A1C').replace('3.4', '9'), shut(624, 880, 34, '#7A3A1C').replace('3.4', '9'),
        '<path d="M432 902l-12 14M456 912v17M480 902l12 14M600 902l-12 14M624 912v17M648 902l12 14" stroke="#7A3A1C" stroke-width="7" stroke-linecap="round"/><path d="M504 972Q540 1004 576 972" fill="none" stroke="#7A3A1C" stroke-width="9" stroke-linecap="round"/>',
        ell(408, 958, 40, 27, '#E47B45', 0, 0.55), ell(672, 958, 40, 27, '#E47B45', 0, 0.55),
        `<g filter="url(#sh)"><path d="${cloud(-70, 1200, 760, 6)}" fill="#FBEFD8"/></g><g filter="url(#sh)"><path d="${cloud(430, 1240, 800, 14)}" fill="#FFFBF2"/></g><g filter="url(#sh)"><path d="${cloud(-120, 640, 420, 9)}" fill="#FFFBF2"/></g><g filter="url(#sh)"><path d="${cloud(790, 700, 420, 3)}" fill="#FBEFD8"/></g>`,
        grain(1080, 1920, 0.3),
    ].join('\n'));
}

/* ── 2 · Cigüeña ────────────────────────────────────────────────────────── */
const TOMATO = '#C6402B'; const PINE = '#1F4B48';
function feather(x, y, len, a, w, fill, line) {
    const q = (d, s) => { const [px, py] = polar(x, y, len * d, a); return `${n(px - Math.sin(a) * w * s)} ${n(py + Math.cos(a) * w * s)}`; };
    return `<path d="M${q(0, -0.3)}C${q(0.4, -0.6)} ${q(0.8, -0.6)} ${q(0.96, -0.2)}Q${q(1.03, 0)} ${q(0.96, 0.24)}C${q(0.8, 0.62)} ${q(0.4, 0.6)} ${q(0, 0.3)}Z" fill="${fill}" stroke="${line}" stroke-width="1.6"/><path d="M${q(0.1, 0)}L${q(0.9, 0)}" stroke="${line}" stroke-width="1.4" opacity=".6"/>`;
}
/** A wing as a fan: long dark quills outside, pale coverts laid over them. */
function wing(x, y, a0, a1, L, far = false) {
    let o = ''; const N = 13; const mix = far ? ['#2C5B58', '#E9DFCB', '#F1E8D6'] : ['#1F4B48', '#F6EEDD', '#FFFBF1'];
    for (let i = 0; i < N; i += 1) { const t = i / (N - 1); const a = a0 + (a1 - a0) * t; const [rx, ry] = polar(x, y, 44 + 34 * Math.sin(t * 2.4), a); o += feather(rx, ry, L * (0.99 - 0.5 * t ** 1.35), a + 0.1 * (t - 0.5), 38, t < 0.72 ? mix[0] : mix[1], '#163836'); }
    for (let i = 0; i < 11; i += 1) { const t = i / 10; const a = a0 + 0.02 + (a1 - a0) * 0.98 * t; const [rx, ry] = polar(x, y, 22, a); o += feather(rx, ry, L * (0.62 - 0.27 * t), a, 36, mix[1], '#C9B99A'); }
    for (let i = 0; i < 8; i += 1) { const t = i / 7; const a = a0 + 0.04 + (a1 - a0) * 0.96 * t; o += feather(x, y, L * (0.42 - 0.16 * t), a, 36, mix[2], '#D8CAAE'); }
    return o;
}
/** A knotted cloth, hung from 0,0. */
export function bundle(s = 1, o = {}) {
    const { cloth = '#E9B04A', dark = '#A66B1E', dot = '#FFF6E2' } = o; const id = `bd${Math.round(s * 100)}`; const d = 'M0 40C-34 52 -92 92 -98 158C-102 212 -52 238 0 238C52 238 102 212 98 158C92 92 34 52 0 40Z'; let dots = '';
    for (let j = 0; j < 7; j += 1) for (let i = 0; i < 8; i += 1) dots += `<circle cx="${-104 + i * 30 + (j % 2) * 15}" cy="${62 + j * 28}" r="4.6" fill="${dot}"/>`;
    return at(0, 0, s, `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${cloth}"/><g clip-path="url(#${id})">${dots}<path d="M0 44C-20 90 -60 120 -88 190M0 44C-8 100 -24 150 -30 220M0 44C18 96 40 130 50 220M0 44C26 80 70 110 90 170" fill="none" stroke="${dark}" stroke-width="4" opacity=".45" stroke-linecap="round"/><path d="M60 60C110 110 110 210 30 240H110V60Z" fill="${dark}" opacity=".2"/></g><path d="M0 34C-30 26 -74 -4 -84 -34C-50 -40 -18 -14 0 22C18 -14 50 -40 84 -34C74 -4 30 26 0 34Z" fill="${cloth}"/><path d="M-6 26C-26 10 -50 -14 -70 -26M6 26C26 10 50 -14 70 -26" stroke="${dark}" stroke-width="3.4" fill="none" opacity=".5" stroke-linecap="round"/><path d="${pebble(0, 34, 21, 16, 3, 0.05)}" fill="${cloth}" stroke="${dark}" stroke-width="3"/>`);
}
function stork(withBundle = true) {
    return [
        '<path d="M268 372C190 396 110 404 24 400M288 384C210 416 130 430 52 432" fill="none" stroke="#C6402B" stroke-width="9" stroke-linecap="round"/><path d="M24 400l-20 -7M24 400l-22 5M52 432l-20 -6M52 432l-22 7" stroke="#C6402B" stroke-width="6" stroke-linecap="round"/>',
        wing(470, 300, -1.18, -0.36, 330, true),
        ...[0.32, 0.18, 0.04, -0.1].map((t) => feather(300, 356, 132, Math.PI + t - 0.1, 34, '#1F4B48', '#163836')),
        gouache('M232 372C262 306 350 268 440 268C510 268 560 262 600 236C634 212 664 202 700 206L712 246C684 250 664 262 642 288C600 344 520 402 420 408C340 412 270 402 232 372Z', '#FFFBF1', [232, 200, 480, 212], { dark: '#B9A583', light: '#fff', seed: 71, count: 110, dir: 0.1, len: 26, da: 0.3 }),
        `<path d="M260 380C330 404 470 400 560 346C500 412 340 424 260 380Z" fill="#E6D9BE"/>`,
        '<path d="M738 206L880 262Q886 266 879 268L730 244Z" fill="#C6402B"/><path d="M734 226L876 266" stroke="#7E2114" stroke-width="2.4"/>',
        `<path d="${pebble(712, 222, 37, 31, 8, 0.02)}" fill="#FFFBF1"/><path d="M718 214Q730 206 744 216Q732 228 718 222Z" fill="#1F4B48"/><circle cx="730" cy="216" r="6" fill="#1B1512"/><circle cx="732" cy="214" r="2" fill="#fff"/>`,
        withBundle ? `<g transform="translate(866 262)">${bundle(0.86)}</g>` : '',
        wing(410, 318, -2.45, -1.36, 360),
    ].join('');
}
export function storkArt() {
    const D = 'baby-shower-stork'; resetIds();
    save(D, 'ciguena.svg', 980, 600, [`<g transform="translate(8 92)">${stork()}</g>`].join('\n'));
    resetIds(); save(D, 'ciguena-sola.svg', 900, 540, `<g transform="translate(8 92)">${stork(false)}</g>`);
    resetIds();
    // The postmark: rings, a star and the cancelling waves. Letters are the page's job.
    save(D, 'matasellos.svg', 420, 190, `<g fill="none" stroke="${PINE}" stroke-linecap="round" opacity=".82"><circle cx="98" cy="95" r="86" stroke-width="5"/><circle cx="98" cy="95" r="60" stroke-width="3"/><path d="${Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * TAU; const [x, y] = polar(98, 95, 68, a); const [z, w] = polar(98, 95, 78, a); return `M${n(x)} ${n(y)}L${n(z)} ${n(w)}`; }).join('')}" stroke-width="4"/>${[35, 65, 95, 125, 155].map((y) => `<path d="M${n(98 + Math.sqrt(92 * 92 - (y - 95) ** 2))} ${y}q18 -13 36 0t36 0t36 0t36 0t36 0" stroke-width="4.5"/>`).join('')}</g><path d="M98 126C70 106 62 92 66 80C71 66 90 66 98 80C106 66 125 66 130 80C134 92 126 106 98 126Z" fill="${TOMATO}" opacity=".9"/>`);
    // The opening: cloth laid open behind, front of the bundle, the knot, the tag.
    const dots = (seed, w, h, id) => { let s = ''; for (let j = 0; j < h / 30; j += 1) for (let i = 0; i < w / 34; i += 1) s += `<circle cx="${n(i * 34 + (j % 2) * 17)}" cy="${n(j * 30 + 10)}" r="5.4" fill="#FFF6E2"/>`; return `<g clip-path="url(#${id})">${s}`; };
    const front = 'M70 150C100 120 170 96 250 92C330 96 400 120 430 150C500 210 510 330 430 398C370 446 130 446 70 398C-10 330 0 210 70 150Z';
    save(D, 'atado.svg', 500, 440, `<clipPath id="f"><path d="${front}"/></clipPath><path d="${front}" fill="#E9B04A"/>${dots(1, 500, 440, 'f')}<path d="M250 96C200 170 110 220 50 330M250 96C226 200 180 300 160 430M250 96C280 200 330 300 346 430M250 96C310 160 400 220 456 330" fill="none" stroke="#A66B1E" stroke-width="7" opacity=".4" stroke-linecap="round"/><path d="M380 100C480 200 470 380 330 440H500V100Z" fill="#A66B1E" opacity=".18"/><path d="M40 150C70 120 160 96 250 92C340 96 430 120 460 150" fill="none" stroke="#FFF6E2" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round" opacity=".9" transform="translate(0 14)"/></g>`);
    const back = 'M250 40C330 44 396 90 432 152C410 200 340 214 250 214C160 214 90 200 68 152C104 90 170 44 250 40Z';
    save(D, 'atado-dentro.svg', 500, 230, `<path d="${back}" fill="#A66B1E"/><path d="M250 60C320 62 376 100 408 148C384 188 330 200 250 200C170 200 116 188 92 148C124 100 180 62 250 60Z" fill="#7E4E14" opacity=".7"/>`);
    const horn = 'M0 0C-70 -14 -176 -74 -200 -150C-120 -160 -36 -96 0 -20Z';
    save(D, 'nudo.svg', 500, 240, `<g transform="translate(250 190)">${[1, -1].map((m) => `<g transform="scale(${m} 1)"><path d="${horn}" fill="#E9B04A"/><path d="M-8 -12C-60 -40 -120 -90 -160 -128M-20 -6C-80 -30 -130 -66 -178 -120" stroke="#A66B1E" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>${[[-64, -52], [-98, -84], [-132, -112], [-108, -52], [-146, -92], [-34, -26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.4" fill="#FFF6E2"/>`).join('')}</g>`).join('')}<path d="${pebble(0, 0, 52, 40, 3, 0.05)}" fill="#E9B04A" stroke="#A66B1E" stroke-width="5"/><path d="M-30 -14C-10 -26 14 -26 32 -12M-34 6C-10 -4 14 -4 36 8" stroke="#A66B1E" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/></g>`);
    save(D, 'etiqueta.svg', 160, 210, `<path d="M80 6C60 30 96 34 80 56" fill="none" stroke="${TOMATO}" stroke-width="5"/><path d="M80 44L142 84V192Q142 202 132 202H28Q18 202 18 192V84Z" fill="#7E4E14" opacity=".3" transform="translate(3 6)"/><path d="M80 44L142 84V192Q142 202 132 202H28Q18 202 18 192V84Z" fill="#FFFBF1"/><path d="M80 56L132 90V184Q132 192 124 192H36Q28 192 28 184V90Z" fill="none" stroke="${TOMATO}" stroke-width="3"/><circle cx="80" cy="72" r="8" fill="#E9B04A" stroke="${TOMATO}" stroke-width="3"/>`);
    // Rooftops at the hour the stork arrives.
    const roofs = (y, seed, cols, s) => { const r = rng(seed); let x = -60; let o = ''; while (x < 1140) { const w = (130 + r() * 90) * s; const h = (150 + r() * 170) * s; const c = cols[Math.floor(r() * cols.length)]; const top = y - h; const kind = r();
        o += `<path d="M${n(x)} ${y + 700}V${n(top)}H${n(x + w)}V${y + 700}Z" fill="${c[0]}"/>`;
        o += kind < 0.55 ? `<path d="M${n(x - 14)} ${n(top + 4)}L${n(x + w / 2)} ${n(top - w * 0.42)}L${n(x + w + 14)} ${n(top + 4)}Z" fill="${c[1]}"/>` : `<path d="M${n(x - 8)} ${n(top - 16)}H${n(x + w + 8)}V${n(top + 6)}H${n(x - 8)}Z" fill="${c[1]}"/>`;
        for (let j = 0; j < 4; j += 1) for (let i = 0; i < 2; i += 1) { const lit = r() < 0.45; const wx = x + w * (0.2 + i * 0.36); const wy = top + 38 * s + j * 88 * s; o += `<path d="M${n(wx)} ${n(wy + 46 * s)}V${n(wy + 13 * s)}a${n(13 * s)} ${n(13 * s)} 0 0 1 ${n(26 * s)} 0V${n(wy + 46 * s)}Z" fill="${lit ? '#FBD98B' : c[2]}"/>`; }
        x += w + 4 * s; } return o; };
    save(D, 'hero-default.svg', 1080, 1920, [
        `<defs>${PAPER}<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C27A"/><stop offset=".6" stop-color="#FAE3BC"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#s)"/>`,
        ...[430, 340, 250].map((r, i) => `<path d="${pebble(560, 900, r, r, 4 + i, 0.01)}" fill="${['#F6D293', '#F8DEAC', '#FFF3D6'][i]}"/>`),
        `<g filter="url(#shs)"><path d="${cloud(-60, 700, 420, 6)}" fill="#FFF6E2"/></g><g filter="url(#shs)"><path d="${cloud(700, 820, 440, 9)}" fill="#FFF6E2"/></g>`,
        `<g filter="url(#shs)">${roofs(1290, 11, [['#E8A36B', '#C6402B', '#A65A35'], ['#F0C48D', '#A65A35', '#B97A46'], ['#D98A5C', '#8E3A24', '#9C4A2B']], 0.8)}</g>`,
        `<g filter="url(#sh)">${roofs(1470, 29, [['#1F4B48', '#163836', '#143230'], ['#C6402B', '#8E2A1B', '#8E2A1B'], ['#FFF1D8', '#C6402B', '#B9A583'], ['#2F6460', '#1F4B48', '#1F4B48']], 1)}</g>`,
        grain(1080, 1920, 0.3),
    ].join('\n'));
}

/* ── 5 · Luna ───────────────────────────────────────────────────────────── */
const crescent = (x1, y1, R1, x2, y2, R2) => { const d = Math.hypot(x2 - x1, y2 - y1); const a = (R1 * R1 - R2 * R2 + d * d) / (2 * d); const h = Math.sqrt(R1 * R1 - a * a); const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d]; const [px, py] = [x1 + a * ux, y1 + a * uy]; const A = [px - uy * h, py + ux * h]; const B = [px + uy * h, py - ux * h]; return `M${n(B[0])} ${n(B[1])}A${R1} ${R1} 0 1 0 ${n(A[0])} ${n(A[1])}A${R2} ${R2} 0 1 1 ${n(B[0])} ${n(B[1])}Z`; };
const spark = (x, y, r, fill) => `<path d="M${n(x)} ${n(y - r)}Q${n(x + r * 0.12)} ${n(y - r * 0.12)} ${n(x + r)} ${n(y)}Q${n(x + r * 0.12)} ${n(y + r * 0.12)} ${n(x)} ${n(y + r)}Q${n(x - r * 0.12)} ${n(y + r * 0.12)} ${n(x - r)} ${n(y)}Q${n(x - r * 0.12)} ${n(y - r * 0.12)} ${n(x)} ${n(y - r)}Z" fill="${fill}"/>`;
/** A rabbit curled up asleep, facing left, resting on y = 0. */
function sleeper() {
    const F = '#EFE3D0'; const K = '#A8937C';
    return [
        ell(118, -34, 22, 21, '#FFFDF7'),
        gouache('M-60 -10C-70 -70 -10 -112 50 -104C110 -96 134 -46 118 -12C100 8 -40 10 -60 -10Z', F, [-70, -112, 204, 122], { dark: K, seed: 81, count: 80, dir: 0.5, da: 0.3 }),
        gouache('M40 2C36 -34 70 -56 98 -40C118 -26 116 0 96 4C78 8 54 8 40 2Z', F, [36, -56, 82, 64], { dark: K, seed: 82, count: 24, dir: 1, da: 0.3 }),
        `<path d="M40 -2C38 -32 68 -54 96 -40" fill="none" stroke="${K}" stroke-width="3" opacity=".6" stroke-linecap="round"/>`,
        gouache('M-74 -70C-40 -108 30 -128 74 -108C78 -92 20 -74 -52 -52Z', F, [-74, -128, 152, 76], { dark: K, seed: 83, count: 26, dir: -0.3, da: 0.3 }), '<path d="M-48 -72C-20 -94 28 -108 58 -102C40 -90 0 -78 -42 -66Z" fill="#E6B49A" opacity=".85"/>',
        gouache('M-60 -62C-34 -92 10 -100 46 -78C40 -64 0 -54 -44 -48Z', '#E2D3BC', [-60, -100, 106, 52], { dark: K, seed: 84, count: 16, dir: -0.2, da: 0.3 }),
        gouache('M-118 -20C-122 -56 -92 -78 -62 -76C-32 -72 -18 -46 -26 -20C-34 4 -108 8 -118 -20Z', F, [-122, -78, 104, 84], { dark: K, seed: 85, count: 44, da: 0.3 }),
        shut(-78, -40, 11, '#4A3A30'), '<path d="M-121 -26Q-114 -32 -108 -26Q-111 -19 -116 -19Z" fill="#B9705A"/>', ell(-92, -22, 11, 7, '#E6A488', 0, 0.6),
        `<path d="M-104 4C-106 -8 -84 -12 -66 -8C-52 -4 -54 6 -66 7Z" fill="#FFFDF7"/>`,
    ].join('');
}
const NIGHT = ['#14263B', '#1D3650', '#2B4A66'];
export function moonArt() {
    const D = 'baby-shower-moon'; resetIds();
    const c = crescent(270, 270, 244, 322, 196, 206);
    save(D, 'luna.svg', 540, 540, [
        `<defs><radialGradient id="g" cx=".3" cy=".75" r=".9"><stop offset="0" stop-color="#FFE9B0"/><stop offset=".6" stop-color="#F6CE7C"/><stop offset="1" stop-color="#E2A850"/></radialGradient></defs>`,
        gouache(c, 'url(#g)', [26, 26, 490, 490], { dark: '#B9772C', light: '#FFF7DC', seed: 91, count: 260, len: 24, dir: (x, y) => Math.atan2(y - 270, x - 270) + 1.57, da: 0.3, la: 0.5, extra: [[92, 300, 26], [150, 398, 34], [80, 210, 14], [250, 470, 22], [360, 474, 15], [118, 344, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#D9973F" opacity=".32" stroke="none"/><path d="M${x - r * 0.8} ${y + r * 0.5}A${r} ${r} 0 0 0 ${x + r * 0.9} ${y + r * 0.3}" stroke="#FFF3CC" stroke-width="3" opacity=".7"/>`).join('') }),
        at(292, 412, 1.12, sleeper(), 4),
        '<path d="M372 250h20l-20 24h20M412 206h15l-15 18h15M444 172h11l-11 13h11" fill="none" stroke="#FFE9B0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    ].join('\n'));
    // Three skies of stars that light up one after another.
    const G = '#F6CE7C';
    save(D, 'fases.svg', 168, 26, `<path d="M12 5A8 8 0 1 0 12 21A6.6 8.6 0 0 1 12 5Z" fill="${G}"/><circle cx="48" cy="13" r="2" fill="${G}"/><circle cx="84" cy="13" r="10" fill="${G}"/><circle cx="120" cy="13" r="2" fill="${G}"/><path d="M156 5A8 8 0 1 1 156 21A6.6 8.6 0 0 0 156 5Z" fill="${G}"/>`);
    for (let s = 0; s < 3; s += 1) { const r = rng(300 + s); let o = ''; for (let i = 0; i < 34; i += 1) o += `<circle cx="${n(r() * 780)}" cy="${n(r() * 900)}" r="${n(0.9 + r() * 1.7)}" fill="#FFF3D2" opacity="${n(0.5 + r() * 0.5)}"/>`; for (let i = 0; i < 6; i += 1) o += spark(30 + r() * 720, 30 + r() * 840, 8 + r() * 13, i % 2 ? '#FFE3A0' : '#FFF6E0'); save(D, `estrellas-${s + 1}.svg`, 780, 900, o); }
    save(D, 'pueblo.svg', 1200, 420, [
        defs(), cut(hills(1200, 440, 170, 36, 4), '#2B4A66', -4, 0.3, '#050D18'), tree(180, 176, 1, '#3B5F7A', '#1D3650', 2), tree(236, 172, 0.75, '#33566F', '#1D3650', 3), tree(1010, 172, 1, '#3B5F7A', '#1D3650', 4),
        cut(hills(1200, 440, 262, 26, 19), '#1D3650', -4, 0.35, '#050D18'), ...[[330, 262, 0.95], [420, 268, 0.75], [540, 266, 1.05], [650, 270, 0.8], [760, 266, 0.95], [860, 264, 0.75]].map(([x, y, k], i) => house(x, y, k, ['#3C5D78', '#46688A', '#355470'][i % 3], ['#0E1C2D', '#7A4A3A', '#14263B'][i % 3], '#0E1C2D', '#FFD98A')), tree(480, 268, 1, '#2B4A66', '#0E1C2D', 5), tree(705, 270, 1.1, '#2B4A66', '#0E1C2D', 6), tree(926, 264, 0.9, '#2B4A66', '#0E1C2D', 7),
        cut(hills(1200, 440, 350, 20, 30), '#0E1C2D', -4, 0.4, '#050D18'),
    ].join('\n'));
    const r = rng(77); let milky = ''; for (let i = 0; i < 620; i += 1) { const t = r(); const w = (r() + r() + r() - 1.5) * 260; milky += `<circle cx="${n(-60 + t * 1200 + w * 0.6)}" cy="${n(1080 - t * 1050 + w)}" r="${n(0.8 + r() * 2.4)}" fill="#FFF3D2" opacity="${n(0.25 + r() * 0.7)}"/>`; }
    save(D, 'hero-default.svg', 1080, 1920, [
        `<defs>${PAPER}<linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F1E31"/><stop offset=".35" stop-color="#1F3A56"/><stop offset=".62" stop-color="#3E617C"/><stop offset="1" stop-color="#14263B"/></linearGradient><filter id="m"><feGaussianBlur stdDeviation="60"/></filter></defs><rect width="1080" height="1920" fill="url(#n)"/>`,
        '<path d="M-100 1080L1120 -20L1200 200L0 1300Z" fill="#8FB0BD" opacity=".22" filter="url(#m)"/>', milky,
        ...[[160, 210, 26], [880, 170, 20], [720, 420, 30], [260, 560, 18], [940, 640, 24], [470, 120, 15]].map(([x, y, q]) => spark(x, y, q, '#FFE9B5')),
        `<g filter="url(#sh)"><path d="${cloud(-120, 960, 560, 6)}" fill="#55788F"/></g><g filter="url(#sh)"><path d="${cloud(640, 880, 620, 9)}" fill="#4A6C85"/></g><g filter="url(#sh)"><path d="${cloud(-200, 1180, 900, 14)}" fill="#3C5D78"/></g><g filter="url(#sh)"><path d="${cloud(420, 1240, 900, 3)}" fill="#33536D"/></g>`,
        grain(1080, 1920, 0.25),
    ].join('\n'));
}

/* ── 4 · Móvil de cuna ──────────────────────────────────────────────────── */
const OAK = '#C08A4E';
const felt = (d, fill, box, seed) => gouache(d, fill, box, { dark: '#3A2618', seed, count: 34, len: 9, spread: 6, da: 0.14, la: 0.2, w: 1.6 }) + `<path d="${d}" fill="none" stroke="#FFF8EA" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round" opacity=".75" transform="translate(${n((box[0] + box[2] / 2) * 0.16)} ${n((box[1] + box[3] / 2) * 0.16)}) scale(.84)"/>`;
const P = {
    luna: (x, y, s, f, seed) => at(x, y, s, `<circle cx="0" cy="-2" r="5" fill="${OAK}"/>` + felt(crescent(0, 58, 56, 26, 44, 46), f, [-60, 0, 120, 120], seed)),
    gota: (x, y, s, f, seed) => at(x, y, s, felt('M0 2C26 38 44 60 44 84A44 44 0 0 1 -44 84C-44 60 -26 38 0 2Z', f, [-44, 0, 88, 130], seed)),
    hoja: (x, y, s, f, seed) => at(x, y, s, felt('M0 2C44 34 44 104 0 144C-44 104 -44 34 0 2Z', f, [-44, 0, 88, 146], seed) + '<path d="M0 14V130M0 52l18 -14M0 52l-18 -14M0 80l20 -15M0 80l-20 -15M0 106l14 -12M0 106l-14 -12" stroke="#FFF8EA" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>'),
    nube: (x, y, s, f, seed) => at(x, y, s, felt('M-64 66C-86 64 -84 30 -56 32C-54 4 -14 -8 4 16C24 0 58 10 56 36C82 36 82 66 60 66Z', f, [-84, 0, 166, 68], seed)),
    sol: (x, y, s, f, seed) => at(x, y, s, Array.from({ length: 12 }, (_, i) => { const [a, b] = polar(0, 56, 48, (i * TAU) / 12); return leaf(a, b, 24, (i * TAU) / 12, f, null, 0.3); }).join('') + felt(pebble(0, 56, 42, 42, 5, 0.01), f, [-44, 12, 88, 88], seed) + shut(-15, 52, 8, '#5A3216') + shut(15, 52, 8, '#5A3216') + '<path d="M-8 68Q0 76 8 68" stroke="#5A3216" stroke-width="3" fill="none" stroke-linecap="round"/>'),
    estrella: (x, y, s, f, seed) => at(x, y, s, `<g>${star(0, 50, 48, f, 5, 0.56)}</g><path d="M-14 48Q0 62 14 48" stroke="#FFF8EA" stroke-width="3" fill="none" stroke-dasharray="6 6" stroke-linecap="round"/>`),
    cuenta: (x, y, s, f) => `<circle cx="${x}" cy="${y}" r="${n(11 * s)}" fill="${f}"/><circle cx="${n(x - 3 * s)}" cy="${n(y - 4 * s)}" r="${n(3 * s)}" fill="#fff" opacity=".45"/>`,
    pajaro: (x, y, s, f, seed) => at(x, y, s, felt('M-78 34C-50 30 -34 8 -6 4C16 -8 48 -2 54 20L74 26L54 34C46 62 8 76 -22 62C-44 56 -60 44 -78 34Z', f, [-78, -8, 152, 84], seed) + '<path d="M-30 34C-14 14 14 18 20 26C10 48 -16 50 -30 34Z" fill="#FFF8EA" opacity=".85"/><circle cx="36" cy="18" r="4.4" fill="#2E211B"/>'),
};
const cord = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" stroke="#6B5A4A" stroke-width="2"/>`;
const bar = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#8A5E30" stroke-width="13" stroke-linecap="round" transform="translate(0 3)" opacity=".5"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${OAK}" stroke-width="12" stroke-linecap="round"/><path d="M${x1} ${y1 - 3}L${x2} ${y2 - 3}" stroke="#E0B47C" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
export function mobileArt() {
    const D = 'baby-shower-mobile'; resetIds();
    const [T, M, O, B, C] = ['#C4603A', '#E3A83C', '#6F7F4A', '#3F6E73', '#EBDCC4'];
    save(D, 'movil.svg', 780, 560, [
        cord(390, -10, 70), P.cuenta(390, 46, 1.1, T), bar(120, 78, 660, 70),
        cord(140, 78, 190), P.cuenta(140, 130, 1, M), bar(50, 194, 236, 198), cord(66, 194, 268), P.hoja(66, 268, 1.02, O, 1), cord(220, 198, 330), P.cuenta(220, 262, 0.9, B), P.gota(220, 330, 0.86, T, 2),
        cord(640, 70, 168), P.cuenta(640, 116, 1, O), bar(556, 174, 736, 168), cord(574, 173, 296), P.nube(574, 292, 0.86, C, 3), cord(718, 169, 330), P.cuenta(718, 240, 0.9, T), P.luna(718, 330, 0.98, M, 4),
        cord(390, 74, 176), P.sol(390, 168, 1.12, M, 5), cord(390, 288, 366), P.pajaro(388, 362, 0.94, B, 6),
    ].join('\n'));
    save(D, 'piezas.svg', 640, 170, [P.hoja(52, 20, 0.84, O, 11), P.sol(180, 26, 0.88, M, 12), P.gota(306, 26, 0.86, T, 13), P.nube(436, 48, 0.8, B, 14), P.luna(562, 32, 0.86, M, 15)].join('\n'));
    // The room under the mobile: a wicker cradle, a quilt, a sleeping bear.
    const F = '#B98255'; const K = '#6E4526';
    const bear = [ell(-96, -110, 34, 34, F), ell(96, -110, 34, 34, F), ell(-96, -108, 18, 18, '#E6B78E'), ell(96, -108, 18, 18, '#E6B78E'),
        gouache('M0 -152C-84 -152 -128 -92 -122 -32C-116 36 -60 62 0 62C60 62 116 36 122 -32C128 -92 84 -152 0 -152Z', F, [-126, -152, 252, 214], { dark: K, seed: 101, count: 160, len: 20, da: 0.22 }),
        ell(0, 6, 50, 38, '#F0D2AE'), `<path d="M-17 -14Q0 -22 17 -14Q13 6 0 10Q-13 6 -17 -14Z" fill="#3A241A"/><path d="M0 10V22M-17 26Q-6 34 0 22Q6 34 17 26" stroke="#3A241A" stroke-width="4" fill="none" stroke-linecap="round"/>`, shut(-54, -36, 17, '#3A241A'), shut(54, -36, 17, '#3A241A'), ell(-78, 4, 20, 13, '#DB8A66', 0, 0.55), ell(78, 4, 20, 13, '#DB8A66', 0, 0.55)].join('');
    let weave = ''; for (let j = 0; j < 14; j += 1) for (let i = -1; i < 24; i += 1) weave += `<rect x="${150 + (i + (j % 2) * 0.5) * 36}" y="${1120 + j * 27}" width="33" height="22" rx="10" fill="${(i * 3 + j) % 4 ? '#D7A566' : '#BE8746'}"/>`;
    let quilt = ''; const qc = [T, '#F4E6CB', M, B, '#F4E6CB', O]; for (let j = 0; j < 4; j += 1) for (let i = 0; i < 9; i += 1) { const [x, y] = [220 + i * 74, 930 + j * 74]; quilt += `<rect x="${x}" y="${y}" width="74" height="74" fill="${qc[(i * 2 + j * 3) % 6]}"/><path d="M${x + 7} ${y + 7}h60v60h-60Z" fill="none" stroke="#FFF8EA" stroke-width="3" stroke-dasharray="8 7" opacity=".7"/>`; }
    save(D, 'hero-default.svg', 1080, 1920, [
        `<defs>${PAPER}<clipPath id="q"><path d="M196 1150C200 1010 300 950 540 950C780 950 880 1010 884 1150Z"/></clipPath><clipPath id="w"><path d="M150 1120H930C920 1330 850 1470 540 1470C230 1470 160 1330 150 1120Z"/></clipPath></defs><rect width="1080" height="1920" fill="#DCE3D6"/>`,
        '<g transform="translate(0 -150)">', '<path d="M300 1060V640A240 240 0 0 1 780 640V1060Z" fill="#F7EEDB"/><path d="M330 1060V644A210 210 0 0 1 750 644V1060Z" fill="#F6D79C"/>', `<g>${[430, 540, 650].map((x) => `<path d="M${x} 440V1060" stroke="#F7EEDB" stroke-width="12"/>`).join('')}<path d="M330 700H750" stroke="#F7EEDB" stroke-width="12"/></g>`,
        '<path d="M0 1400H1080V2090H0Z" fill="#D9A877"/><path d="M0 1400H1080V1416H0Z" fill="#B97F4C"/>', ell(540, 1520, 470, 76, '#F4E6CB'), ell(540, 1520, 430, 62, '#C4603A'), ell(540, 1520, 390, 50, '#F4E6CB'),
        `<g filter="url(#sh)">${sprig(130, 1420, 560, -1.65, 0.5, 9, 120, '#6F7F4A', '#46532C', 0.36)}${sprig(110, 1420, 420, -1.9, -0.4, 7, 100, '#8A9A5F', '#46532C', 0.36)}<path d="M50 1370H210L190 1520H70Z" fill="#C4603A"/><path d="M42 1352H218V1392H42Z" fill="#A94D2B"/></g>`,
        '<g filter="url(#sh)"><path d="M200 1150C180 900 330 800 540 800C750 800 900 900 880 1150Z" fill="#F7EEDB"/></g><path d="M236 1150C230 930 350 850 540 850C730 850 850 930 844 1150Z" fill="#EBDCC4"/>',
        `<g filter="url(#shs)"><path d="${pebble(540, 985, 250, 96, 3, 0.03)}" fill="#FFFBF2"/></g>`, at(540, 990, 1, bear),
        `<g filter="url(#sh)"><path d="M196 1150C200 1080 300 1052 540 1052C780 1052 880 1080 884 1150Z" fill="#F4E6CB"/></g><g clip-path="url(#q)"><g transform="translate(0 110)">${quilt}</g></g>`, `<g filter="url(#shs)">${ell(452, 1066, 40, 29, F, -12)}${ell(628, 1066, 40, 29, F, 12)}</g>`,
        `<g filter="url(#sh)"><path d="M150 1120H930C920 1330 850 1470 540 1470C230 1470 160 1330 150 1120Z" fill="#A8733A"/></g><g clip-path="url(#w)">${weave}<path d="M700 1100H940V1480H620Z" fill="#7A4A1E" opacity=".18"/></g><path d="M134 1120H946" stroke="#A8733A" stroke-width="34" stroke-linecap="round"/><path d="M134 1114H946" stroke="#DDB173" stroke-width="12" stroke-linecap="round" stroke-dasharray="26 12"/>`,
        '<path d="M260 1470L220 1540M820 1470L860 1540" stroke="#A8733A" stroke-width="24" stroke-linecap="round"/><path d="M180 1552Q540 1604 900 1552" fill="none" stroke="#A8733A" stroke-width="22" stroke-linecap="round"/></g>',
        grain(1080, 1920, 0.35),
    ].join('\n'));
}
