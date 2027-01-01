/* AUTHORING ONLY — Dinosaurios: a jungle of cut paper, each piece on its shadow. */
import { save, defs, rad, rng, n, polar, blob, TAU } from './birthday-kit.mjs';

const D = 'dino';
const G = ['#0E4A3B', '#17664E', '#2C8A63', '#57AD6B', '#9ACB62', '#C9DE7A']; const CORAL = '#EE6C3E'; const SUN = '#FFCB4F'; const CREAM = '#FFF6E0';
/** A piece of paper: its shadow, then itself. */
const paper = (d, fill, sh = 6, extra = '') => `<path d="${d}" fill="#06281F" opacity=".14" transform="translate(${n(sh * 0.9)} ${n(sh * 1.7)})"/><path d="${d}" fill="#06281F" opacity=".16" transform="translate(${n(sh * 0.4)} ${n(sh * 0.8)})"/><path d="${d}" fill="${fill}"/>${extra}`;
const at = (x, y, rot, s, body) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${n(s)})">${body}</g>`;
/** Monstera pointing up from its stem at 0,0; about 200 tall. */
function monstera(x, y, rot, s, c, vein) {
    const side = (k) => { const p = []; const L = [[62, -8, 26, -30], [98, -52, 36, -66], [104, -104, 34, -104], [84, -152, 22, -140], [48, -190, 0, -206]]; let d = ''; L.forEach(([ox, oy, ix, iy], i) => { const pr = i ? L[i - 1] : [0, 0, 0, 0]; d += `Q${n(k * (ox + 16))} ${n((pr[3] + oy) / 2 + 6)} ${n(k * ox)} ${n(oy - 14)}L${n(k * ix)} ${iy}`; }); void p; return d; };
    const right = side(1); const left = side(-1);
    return at(x, y, rot, s, paper(`M0 0${right}L0 -30Z`, c, 6) + `<path d="M0 0${left}L0 -30Z" fill="${c}"/><path d="M0 0${left}L0 -30Z" fill="#fff" opacity=".1"/><path d="M0 26V-196M0 -40L70 -34M0 -40L-70 -34M0 -84L80 -90M0 -84L-80 -90M0 -126L64 -146M0 -126L-64 -146" stroke="${vein}" stroke-width="5" stroke-linecap="round" fill="none"/>`);
}
/** Fern frond: pairs of rounded fingers along a bowed stem. */
function fern(x, y, rot, s, c, vein) {
    let o = ''; const k = 11; const pt = (i) => { const t = i / k; return [Math.sin(t * 1.1) * 46, -t * 250, t * 0.95]; };
    let d = ''; for (let i = 1; i <= k; i += 1) { const [px, py, a] = pt(i); const L = 78 * Math.sin(0.35 + (i / k) * 2.5) + 12; for (const sd of [-1, 1]) { const an = -TAU / 4 + a * 0.55 + sd * 1.12; const [tx, ty] = polar(px, py, L, an); const nx = -Math.sin(an) * 11; const ny = Math.cos(an) * 11; const [mx, my] = polar(px, py, L * 0.55, an); d += `M${n(px)} ${n(py)}Q${n(mx + nx)} ${n(my + ny)} ${tx} ${ty}Q${n(mx - nx)} ${n(my - ny)} ${n(px)} ${n(py)}Z`; } }
    o += paper(d, c, 4); const st = Array.from({ length: k + 1 }, (_, i) => pt(i).slice(0, 2).map(n).join(' ')); return at(x, y, rot, s, `${o}<path d="M0 30L${st.join('L')}" stroke="${vein}" stroke-width="6" stroke-linecap="round" fill="none"/>`);
}
/** Long blade with a fold down the middle. */
const blade = (x, y, rot, s, c, dark) => at(x, y, rot, s, paper('M0 10C-46 -60 -44 -170 0 -260C44 -170 46 -60 0 10Z', c, 6) + `<path d="M0 10C46 -60 44 -170 0 -260Z" fill="${dark}" opacity=".38"/><path d="M0 24V-236" stroke="${dark}" stroke-width="4"/>`);

/* The long neck that looks into the egg. */
const neck = 'M-30 800C-36 600 34 470 56 340C74 226 66 116 150 66C214 28 330 40 366 96C388 132 366 176 316 182C262 188 216 184 204 236C190 310 214 480 300 800Z';
const plates = [[34, 420, -72], [52, 340, -78], [62, 262, -80], [72, 184, -70], [104, 112, -48], [160, 64, -24]].map(([x, y, a]) => at(x, y, a, 1, paper('M-30 12Q0 -58 30 12Z', SUN, 4))).join('');
save(D, 'dino.svg', 420, 800, [plates, paper(neck, CORAL, 8),
    '<path d="M150 800C120 640 104 520 118 400C130 290 128 226 160 200C186 240 178 320 190 420C202 540 236 660 268 800Z" fill="#F9A56C"/>',
    ...[[118, 262], [122, 330], [118, 402], [122, 476], [132, 552], [146, 632], [162, 714]].map(([x, y], i) => `<path d="M${x + 14} ${y}Q${x + 40} ${y + 12} ${x + 62 + i * 4} ${y}" stroke="#E98A4F" stroke-width="5" stroke-linecap="round" fill="none"/>`),
    ...[[84, 300, 15], [70, 372, 20], [48, 470, 24], [78, 540, 17], [30, 600, 28], [92, 660, 22], [108, 196, 12], [150, 118, 13], [186, 92, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#C94E26" opacity=".7"/>`),
    `<circle cx="252" cy="96" r="25" fill="${CREAM}"/><circle cx="258" cy="101" r="16" fill="#1D2B24"/><circle cx="263" cy="95" r="6" fill="#fff"/><path d="M226 80Q238 62 262 66" stroke="#A63C19" stroke-width="7" stroke-linecap="round" fill="none"/>`,
    '<path d="M350 146Q316 164 268 150" stroke="#8E2F10" stroke-width="6.5" stroke-linecap="round" fill="none"/><ellipse cx="346" cy="98" rx="6" ry="8" fill="#8E2F10"/><circle cx="286" cy="134" r="14" fill="#FF9F7C" opacity=".9"/>']);

/* Behind: sun, volcano, hills. */
save(D, 'back.svg', 800, 1000, [defs(rad('s', [[0, '#FFDF84'], [1, SUN]])),
    ...[250, 205].map((r, i) => `<circle cx="560" cy="300" r="${r}" fill="${SUN}" opacity="${i ? 0.35 : 0.22}"/>`), '<circle cx="560" cy="300" r="158" fill="url(#s)"/>',
    paper('M60 760L250 420Q270 392 296 420Q318 440 344 418Q370 396 388 424L600 760Z', '#8C5A6E', 8, '<path d="M250 420Q270 392 296 420Q318 440 344 418Q370 396 388 424L412 462Q396 500 372 474Q356 458 344 500Q330 552 308 506Q296 476 274 492Q244 510 228 462Z" fill="#EE6C3E"/><path d="M344 418Q370 396 388 424L600 760H400Z" fill="#5C3346" opacity=".28"/>'),
    paper('M-20 700Q160 560 360 680T820 620V1020H-20Z', G[4], 8), paper('M-20 800Q200 680 460 790T820 740V1020H-20Z', G[3], 8)]);
/* In front of the egg: the band the reader looks over. */
save(D, 'front.svg', 800, 330, [
    fern(60, 330, -34, 1.05, G[2], G[1]), fern(742, 330, 32, 1.05, G[2], G[1]), blade(210, 350, -20, 0.95, G[4], G[2]), blade(600, 350, 22, 0.95, G[4], G[2]), blade(400, 372, 4, 0.8, G[3], G[1]), monstera(120, 340, -22, 0.98, G[1], G[3]), monstera(690, 345, 24, 1, G[1], G[3]),
    fern(300, 365, -14, 0.84, G[3], G[2]), fern(505, 365, 18, 0.84, G[3], G[2]), monstera(400, 380, 2, 0.74, G[2], G[4]), monstera(12, 372, 6, 0.8, G[0], G[2]), monstera(796, 372, -8, 0.8, G[0], G[2])]);
/* Above: leaves that hang into the page from one corner. */
save(D, 'canopy.svg', 420, 380, [fern(40, -20, 152, 1.05, G[2], G[1]), blade(180, -30, 168, 0.85, G[4], G[2]), monstera(120, -40, 160, 1.1, G[1], G[3]), blade(-20, 150, 108, 0.86, G[3], G[1]), monstera(-40, 30, 118, 1.12, G[0], G[2]), fern(280, -40, 186, 0.62, G[3], G[1])]);
save(D, 'ground.svg', 800, 90, [`<path d="M0 34Q100 -8 210 26T420 24T620 22T800 34V90H0Z" fill="${G[1]}"/>`, `<path d="M0 52Q110 14 220 44T430 42T630 42T800 52V90H0Z" fill="${G[4]}"/>`, `<path d="M0 72Q120 34 240 62T450 60T640 60T800 72V92H0Z" fill="${CREAM}"/>`]);
/** Three-toed track, pointing up. */
const track = (x, y, r, s, c) => at(x, y, r, s, `<path d="M-30 22C-44 -6 -52 -38 -40 -46C-28 -52 -18 -28 -12 -14C-12 -40 -10 -66 0 -66S12 -40 12 -14C18 -28 28 -52 40 -46C52 -38 44 -6 30 22C22 40 -22 40 -30 22Z" fill="${c}"/>`);
save(D, 'tracks.svg', 220, 80, [track(34, 48, 62, 0.44, CORAL), track(84, 26, 74, 0.44, CORAL), track(134, 52, 84, 0.44, CORAL), track(186, 28, 78, 0.44, CORAL)]);
save(D, 'track.svg', 110, 110, track(55, 64, 0, 0.92, G[2]));
/* The lower half of the shell, laid over the photograph. */
const shell = (w, y, bottom, spots) => `<path d="M0 ${y}L${w * 0.12} ${y + 34}L${w * 0.24} ${y - 12}L${w * 0.38} ${y + 36}L${w * 0.52} ${y - 6}L${w * 0.66} ${y + 38}L${w * 0.78} ${y - 8}L${w * 0.9} ${y + 30}L${w} ${y - 4}V${bottom}H0Z" fill="#06281F" opacity=".25" transform="translate(0 -9)"/><path d="M0 ${y}L${w * 0.12} ${y + 34}L${w * 0.24} ${y - 12}L${w * 0.38} ${y + 36}L${w * 0.52} ${y - 6}L${w * 0.66} ${y + 38}L${w * 0.78} ${y - 8}L${w * 0.9} ${y + 30}L${w} ${y - 4}V${bottom}H0Z" fill="${CREAM}"/>${spots.map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * 1.15}" fill="#5DB6A2"/>`).join('')}`;
save(D, 'shell.svg', 300, 120, shell(300, 24, 120, [[52, 84, 13], [118, 92, 9], [176, 74, 15], [244, 88, 11]]));

/* Default cover: someone small has just looked out. */
{ const B = '#5DB6A2'; const BD = '#2F8576';
    const baby = [paper('M470 520Q490 430 540 420Q590 430 610 520Z', SUN, 8), at(390, 560, -34, 1, paper('M-46 24Q0 -92 46 24Z', SUN, 8)), at(690, 560, 34, 1, paper('M-46 24Q0 -92 46 24Z', SUN, 8)),
        paper('M540 490C712 490 800 610 792 760C786 860 770 930 770 1400H310C310 930 294 860 288 760C280 610 368 490 540 490Z', B, 12),
        '<path d="M540 740C662 740 730 800 724 880C718 962 640 1000 540 1000S362 962 356 880C350 800 418 740 540 740Z" fill="#A9DDCB"/>',
        ...[[410, 690], [670, 690]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="62" ry="70" fill="#fff"/><circle cx="${x + (x < 540 ? 10 : -10)}" cy="${y + 8}" r="44" fill="#1D2B24"/><circle cx="${x + (x < 540 ? 26 : 6)}" cy="${y - 12}" r="16" fill="#fff"/><circle cx="${x + (x < 540 ? -4 : -24)}" cy="${y + 28}" r="8" fill="#fff"/>`),
        `<path d="M350 604Q400 572 452 596M730 604Q680 572 628 596" stroke="${BD}" stroke-width="13" stroke-linecap="round" fill="none"/>`, `<ellipse cx="500" cy="806" rx="10" ry="14" fill="${BD}"/><ellipse cx="580" cy="806" rx="10" ry="14" fill="${BD}"/>`,
        '<path d="M432 872Q540 968 648 872Q640 960 540 962T432 872Z" fill="#8E2F10"/><path d="M486 934Q540 900 594 934Q572 958 540 960T486 934Z" fill="#FF8A73"/><path d="M462 894L484 932L506 908ZM618 894L596 932L574 908Z" fill="#fff"/>',
        '<circle cx="336" cy="820" r="36" fill="#FF9F7C" opacity=".85"/><circle cx="744" cy="820" r="36" fill="#FF9F7C" opacity=".85"/>', ...[[520, 560, 16], [566, 590, 11], [540, 530, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${BD}" opacity=".6"/>`)].join('');
    const spots = [[330, 1220, 44], [500, 1290, 30], [640, 1200, 50], [770, 1300, 38], [420, 1420, 46], [610, 1440, 36], [740, 1480, 26]];
    const rays = Array.from({ length: 16 }, (_, i) => `M540 860L${polar(540, 860, 1300, i * TAU / 16).join(' ')}L${polar(540, 860, 1300, i * TAU / 16 + TAU / 32).join(' ')}Z`).join('');
    save(D, 'hero-default.svg', 1080, 1920, ['<rect width="1080" height="1920" fill="#FFD977"/>', `<path d="${rays}" fill="#FFE7A6"/>`,
        '<ellipse cx="540" cy="1640" rx="420" ry="50" fill="#06281F" opacity=".2"/>', baby,
        `<path d="M196 1080L262 1140L340 1060L430 1150L520 1072L620 1156L710 1070L800 1144L884 1080C930 1420 760 1660 540 1660S150 1420 196 1080Z" fill="#06281F" opacity=".22" transform="translate(4 -16)"/><path d="M196 1080L262 1140L340 1060L430 1150L520 1072L620 1156L710 1070L800 1144L884 1080C930 1420 760 1660 540 1660S150 1420 196 1080Z" fill="${CREAM}"/><path d="M884 1080C930 1420 760 1660 540 1660C700 1600 810 1420 800 1144Z" fill="#E9D3A2" opacity=".7"/>`,
        ...spots.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${n(r * 1.15)}" fill="#EE6C3E"/>`),
        ...[[400, 1120], [680, 1120]].map(([x, y]) => paper(`M${x - 62} ${y + 6}Q${x - 66} ${y - 62} ${x} ${y - 64}T${x + 62} ${y + 6}Q${x + 50} ${y + 44} ${x + 32} ${y + 10}Q${x + 14} ${y + 52} ${x - 6} ${y + 12}Q${x - 28} ${y + 50} ${x - 38} ${y + 8}Q${x - 56} ${y + 36} ${x - 62} ${y + 6}Z`, B, 6)),
        at(-10, 0, 0, 1.25, [fern(40, -20, 152, 1.05, G[2], G[1]), blade(180, -30, 168, 0.85, G[4], G[2]), monstera(120, -40, 160, 1.1, G[1], G[3]), monstera(-40, 30, 118, 1.12, G[0], G[2])].join('')), `<g transform="translate(1090 0) scale(-1.25 1.25)">${[fern(40, -20, 152, 1.05, G[2], G[1]), blade(180, -30, 168, 0.85, G[4], G[2]), monstera(120, -40, 160, 1.1, G[1], G[3]), monstera(-40, 30, 118, 1.12, G[0], G[2])].join('')}</g>`,
        at(0, 1500, 0, 1.36, [blade(210, 350, -20, 0.95, G[4], G[2]), blade(600, 350, 22, 0.95, G[4], G[2]), fern(60, 330, -34, 1.05, G[2], G[1]), fern(742, 330, 32, 1.05, G[2], G[1]), monstera(120, 340, -22, 0.98, G[1], G[3]), monstera(690, 345, 24, 1, G[1], G[3]), monstera(400, 330, 2, 0.74, G[2], G[4])].join(''))]);
}
void rng; void blob;
