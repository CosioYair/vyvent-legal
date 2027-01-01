/* AUTHORING SCRIPT: artwork for the eight graduation designs.
 *
 *   node scripts/art/graduation.mjs
 *
 * Writes self-contained SVG (shapes only) into each design's own directory.
 * `hero-default.svg` is the source of `hero-default.jpg`. */
import { save, n, TAU, rng, polar, line, path, range, smooth, inside, cap, flatCap } from './graduation-lib.mjs';

/** Security-print interlace: a closed curve whose radius swings, repeated in phase. */
const rosette = (cx, cy, R, amp, lobes, turns, k2 = 0) => range(turns).map((t) => {
    const ph = (t / turns) * TAU;
    return line(range(181).map((i) => { const a = (i / 180) * TAU; return polar(cx, cy, R + amp * Math.sin(lobes * a + ph) + k2 * Math.sin(lobes * 2 * a - ph), a); }), true);
}).join('');

/* ── Diploma ────────────────────────────────────────────────────────────── */
{
    const D = 'diploma'; const G = '#2F5D4A'; const RED = '#A3202F';
    // Frame for border-image: 60 px corners, a 180 px edge that repeats seamlessly.
    const wave = (len, amp, periods, phases, at) => range(phases).map((p) => line(range(61).map((i) => {
        const t = i / 60; const y = Math.sin(t * TAU * periods + (p / phases) * TAU) * amp; return at(t * len, y);
    }))).join('');
    const band = (at) => path(wave(180, 13, 3, 6, at) + wave(180, 6, 6, 4, at), `fill="none" stroke="${G}" stroke-width=".75"`);
    const corner = (x, y) => path(rosette(x, y, 15, 9, 8, 6), `fill="none" stroke="${G}" stroke-width=".7"`) + path(rosette(x, y, 6, 3, 6, 3), `fill="none" stroke="${RED}" stroke-width=".8"`);
    save(D, 'marco.svg', 300, 300, [
        band((s, y) => [60 + s, 30 + y]), band((s, y) => [60 + s, 270 + y]), band((s, y) => [30 + y, 60 + s]), band((s, y) => [270 + y, 60 + s]),
        corner(30, 30), corner(270, 30), corner(30, 270), corner(270, 270),
        `<path d="M4 4H296V296H4ZM8 8H292V292H8ZM52 52H248V248H52ZM56 56H244V244H56Z" fill="none" stroke="${G}" stroke-width="1"/>`,
    ]);
    save(D, 'roseta.svg', 300, 300, [path(rosette(150, 150, 106, 36, 12, 7), `fill="none" stroke="${G}" stroke-width=".8"`), path(rosette(150, 150, 62, 22, 10, 6), `fill="none" stroke="${RED}" stroke-width=".7"`), path(rosette(150, 150, 28, 12, 8, 5), `fill="none" stroke="${G}" stroke-width=".7"`)]);
    // Gold foil: a pleated edge, embossed rings and a star.
    const star = (cx, cy, R, r, k, off = -TAU / 4) => line(range(k * 2).map((i) => polar(cx, cy, i % 2 ? r : R, off + (i / (k * 2)) * TAU)), true);
    const foil = (cx, cy, k) => [
        path(star(cx, cy + 3 * k, 92 * k, 83 * k, 40), 'fill="#3A2408" opacity=".3"'), path(star(cx, cy, 92 * k, 83 * k, 40), 'fill="url(#oro)"'),
        path(range(40).map((i) => line([polar(cx, cy, 74 * k, (i / 40) * TAU), polar(cx, cy, 90 * k, (i / 40) * TAU)])).join(''), `stroke="#8A5E14" stroke-width="${1.3 * k}" opacity=".55"`),
        `<circle cx="${cx}" cy="${cy}" r="${72 * k}" fill="url(#oro2)" stroke="#8A5E14" stroke-width="${1.6 * k}"/><circle cx="${cx}" cy="${cy}" r="${64 * k}" fill="none" stroke="#FFF1BF" stroke-width="${1.4 * k}"/>`,
    ].join('');
    const GOLD = '<defs><linearGradient id="oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE7A6"/><stop offset=".4" stop-color="#D9A53A"/><stop offset=".62" stop-color="#F6DC8F"/><stop offset="1" stop-color="#A87320"/></linearGradient><linearGradient id="oro2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F7E09B"/><stop offset=".5" stop-color="#D6A33B"/><stop offset="1" stop-color="#B9832A"/></linearGradient><linearGradient id="seda" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7C1522"/><stop offset=".45" stop-color="#C93445"/><stop offset="1" stop-color="#8B1826"/></linearGradient></defs>';
    const tails = (cx, y, k) => path(`M${cx - 34 * k} ${y}L${cx - 58 * k} ${y + 130 * k}L${cx - 34 * k} ${y + 112 * k}L${cx - 14 * k} ${y + 136 * k}L${cx - 2 * k} ${y}Z`, 'fill="url(#seda)"') + path(`M${cx + 34 * k} ${y}L${cx + 58 * k} ${y + 130 * k}L${cx + 34 * k} ${y + 112 * k}L${cx + 14 * k} ${y + 136 * k}L${cx + 2 * k} ${y}Z`, 'fill="url(#seda)"');
    save(D, 'sello.svg', 200, 260, [GOLD, tails(100, 110, 1), foil(100, 96, 1), path(star(100, 96, 40, 16, 5), 'fill="#8A5E14" opacity=".55" transform="translate(1.5 2)"'), path(star(100, 96, 40, 16, 5), 'fill="#FCEBB0"')]);
    // The ribbon tied round the scroll: band, bow, tails, blank foil for the initial.
    const loop = (s) => path(`M150 150C${150 + s * 30} 96 ${150 + s * 118} 84 ${150 + s * 124} 128C${150 + s * 128} 168 ${150 + s * 60} 176 150 150Z`, 'fill="url(#seda)" stroke="#6B0F1B" stroke-width="1.5"') + path(`M${150 + s * 26} 144C${150 + s * 56} 122 ${150 + s * 92} 118 ${150 + s * 104} 130C${150 + s * 90} 146 ${150 + s * 56} 152 ${150 + s * 26} 144Z`, 'fill="#5E0C17" opacity=".55"');
    save(D, 'mono.svg', 300, 300, [GOLD, '<path d="M128 100H172V200H128Z" fill="url(#seda)"/><path d="M134 100V200M166 100V200" stroke="#F08A95" stroke-width="1.4" opacity=".55"/>', tails(150, 158, 0.95), loop(-1), loop(1), foil(150, 150, 0.62)]);
    // One end-to-end roller of parchment with its spiral ends.
    const spiral = (x) => path(line(range(60).map((i) => { const a = (i / 59) * TAU * 2.6; const r = 24 * (1 - i / 62); return [x + Math.cos(a) * r * 0.42, 30 + Math.sin(a) * r]; })), 'fill="none" stroke="#8C6A36" stroke-width="1.6"');
    save(D, 'rollo.svg', 400, 60, ['<defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9AE78"/><stop offset=".28" stop-color="#FBF1D8"/><stop offset=".62" stop-color="#E7D2A4"/><stop offset="1" stop-color="#A98A52"/></linearGradient></defs>',
        '<path d="M16 5H384V55H16Z" fill="url(#p)"/><ellipse cx="16" cy="30" rx="10.5" ry="25" fill="#EAD7AC" stroke="#A98A52"/><ellipse cx="384" cy="30" rx="10.5" ry="25" fill="#EAD7AC" stroke="#A98A52"/>', spiral(16), spiral(384)]);
    // Portrait vignette: torch and open book over engraved rays.
    const r = rng(9); const E = [];
    E.push('<rect width="1080" height="1920" fill="#EFE6CB"/>');
    range(150).forEach((i) => { const a = (i / 150) * TAU; const [x1, y1] = polar(540, 780, 215 + (i % 2) * 26, a); const [x2, y2] = polar(540, 780, 1300, a); E.push(path(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, `stroke="${G}" stroke-width="${i % 2 ? 2.2 : 4}" opacity="${i % 2 ? 0.45 : 0.7}"`)); });
    E.push(path(rosette(540, 780, 176, 30, 16, 8), `fill="#F8F1DC" stroke="${G}" stroke-width="2.2"`));
    // Flame.
    const flame = (k, f) => path(`M540 ${n(800 - 0)}C${n(540 - 120 * k)} ${n(800 - 60 * k)} ${n(540 - 92 * k)} ${n(800 - 200 * k)} ${n(540 - 18 * k)} ${n(800 - 330 * k)}C${n(540 - 10 * k)} ${n(800 - 262 * k)} ${n(540 + 34 * k)} ${n(800 - 240 * k)} ${n(540 + 44 * k)} ${n(800 - 292 * k)}C${n(540 + 128 * k)} ${n(800 - 180 * k)} ${n(540 + 104 * k)} ${n(800 - 50 * k)} 540 800Z`, `fill="${f}" stroke="${RED}" stroke-width="5"`);
    E.push(flame(1, '#C6404C'), flame(0.72, '#E9A06B'), flame(0.42, '#F8E3AE'));
    // Torch with column flutes.
    E.push(path('M430 800H650L622 868H458Z', `fill="#F3E7C4" stroke="${G}" stroke-width="7"`), path('M470 868H610L574 1290H506Z', `fill="#F3E7C4" stroke="${G}" stroke-width="7"`));
    E.push(path(range(9).map((i) => `M${n(478 + i * 15.5)} 874L${n(509 + i * 7.8)} 1286`).join(''), `stroke="${G}" stroke-width="3.4"`), path(range(12).map((i) => `M${n(446 + i * 17)} 806L${n(466 + i * 13.4)} 862`).join(''), `stroke="${G}" stroke-width="3.4"`));
    // Open book, page curves hatched towards the gutter.
    const page = (s) => {
        const X = (v) => 540 + s * v; let o = path(`M${X(0)} 1330C${X(90)} 1240 ${X(300)} 1230 ${X(420)} 1280L${X(420)} 1090C${X(300)} 1040 ${X(90)} 1050 ${X(0)} 1140Z`, `fill="#FBF5E2" stroke="${G}" stroke-width="7" stroke-linejoin="round"`);
        o += path(range(9).map((i) => { const y = 1130 + i * 17; return `M${X(70)} ${y - 12}C${X(150)} ${y - 46} ${X(290)} ${y - 48} ${X(382)} ${y - 18}`; }).join(''), `fill="none" stroke="${G}" stroke-width="3" stroke-dasharray="${s > 0 ? '150 9 90 9' : '110 9 140 9'}"`);
        o += path(range(12).map((i) => `M${X(6 + i * 4)} ${n(1150 - i * 5)}L${X(6 + i * 4)} ${n(1322 - i * 4.6)}`).join(''), `stroke="${G}" stroke-width="2"`);
        return o + path(`M${X(0)} 1356C${X(90)} 1266 ${X(300)} 1256 ${X(440)} 1306L${X(420)} 1280C${X(300)} 1230 ${X(90)} 1240 ${X(0)} 1330Z`, `fill="${RED}" stroke="${G}" stroke-width="5"`);
    };
    E.push(page(-1), page(1));
    // Laurel under the book.
    const leaf = (x, y, L, a) => { const [tx, ty] = polar(x, y, L, a); const [mx, my] = polar(x, y, L * 0.5, a); const w = L * 0.2; const [ux, uy] = [-Math.sin(a) * w, Math.cos(a) * w]; return path(`M${n(x)} ${n(y)}Q${n(mx + ux * 1.7)} ${n(my + uy * 1.7)} ${n(tx)} ${n(ty)}Q${n(mx - ux * 1.7)} ${n(my - uy * 1.7)} ${n(x)} ${n(y)}Z`, `fill="#DCE0C0" stroke="${G}" stroke-width="4"`) + path(`M${n(x)} ${n(y)}L${n(tx)} ${n(ty)}` + range(5).map((i) => { const t = 0.2 + i * 0.13; const [px, py] = polar(x, y, L * t, a); return `M${n(px)} ${n(py)}L${n(px + ux * 0.75 + Math.cos(a) * 9)} ${n(py + uy * 0.75 + Math.sin(a) * 9)}`; }).join(''), `stroke="${G}" stroke-width="2.4"`); };
    for (const s of [-1, 1]) range(6).forEach((i) => { const a = TAU / 4 - s * (0.12 + i * 0.13); const [x, y] = polar(540, 900, 570, a); const t = a - s * TAU / 4; E.push(leaf(x, y, 104 - i * 4, t - 0.55), leaf(x, y, 104 - i * 4, t + 0.55)); });
    save(D, 'hero-default.svg', 1080, 1920, E);
}

/* ── Birretes ───────────────────────────────────────────────────────────── */
{
    const D = 'caps'; const C = { red: '#E8442A', sun: '#FFBE2E', pink: '#FFA9BF', green: '#0B5B45', cream: '#FFF3DC', ink: '#17130F' };
    const skins = [
        { board: C.ink, side: '#3A332B', skull: '#2A241E', inner: '#4A4238', cord: C.sun },
        { board: C.cream, side: '#D9C7A3', skull: '#EADBBB', inner: '#C9B58D', cord: C.red },
        { board: C.red, side: '#A82B16', skull: '#C73820', inner: '#8E2411', cord: C.cream },
        { board: C.sun, side: '#C98A0C', skull: '#E3A21B', inner: '#B0780A', cord: C.green },
        { board: C.pink, side: '#D9718C', skull: '#EC8FA8', inner: '#C45F7A', cord: C.ink },
    ];
    const pose = [{ turn: 0.55, tilt: 1.02, roll: -0.22 }, { turn: 1.0, tilt: 0.86, roll: 0.3 }, { turn: 0.3, tilt: 2.15, roll: 0.35 }, { turn: 0.8, tilt: 1.12, roll: 0.12 }, { turn: 0.35, tilt: 0.7, roll: -0.42 }];
    const one = (i, x, y, s, skin = i) => flatCap(cap(x, y, s, pose[i]), { ...skins[skin], sw: s * 0.05 });
    [0, 1, 2].forEach((i, k) => save(D, `birrete-${k + 1}.svg`, 300, 300, one(i, 148, i === 2 ? 165 : 128, 96)));
    const B = [[0, 0, 540, 640, C.cream], [540, 0, 540, 420, C.pink], [540, 420, 540, 520, C.red], [0, 640, 540, 560, C.green], [540, 940, 540, 560, C.cream], [0, 1200, 540, 720, C.pink], [540, 1500, 540, 420, C.sun]];
    save(D, 'hero-default.svg', 1080, 1920, [
        ...B.map(([x, y, w, h, f]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`),
        `<path d="M0 640A540 540 0 0 1 540 1180V640Z" fill="${C.red}"/><circle cx="810" cy="1220" r="270" fill="${C.green}"/><path d="M540 420A540 520 0 0 1 1080 940H540Z" fill="${C.sun}"/><path d="M0 1200H540V1470A270 270 0 0 1 0 1470Z" fill="${C.cream}"/>`,
        one(0, 290, 330, 235, 2), one(4, 230, 960, 200), one(1, 800, 1680, 190),
    ]);
}

/* ── Generación ─────────────────────────────────────────────────────────── */
{
    const D = 'varsity'; const W = '#7A1A2B'; const CR = '#F6E9CC'; const AU = '#EDAE2C';
    // Chenille: short looped stitches packed at random inside a shape.
    const loops = (test, box, step, len, seed, tones, sw) => {
        const r = rng(seed); const bins = tones.map(() => '');
        for (let y = box[1]; y < box[3]; y += step) for (let x = box[0]; x < box[2]; x += step) {
            const px = x + (r() - 0.5) * step; const py = y + (r() - 0.5) * step; if (!test([px, py])) continue;
            const a = r() * TAU; const [ex, ey] = [Math.cos(a) * len, Math.sin(a) * len];
            bins[Math.floor(r() * tones.length)] += `M${n(px)} ${n(py)}q${n(ex * 0.5 - ey * 0.5)} ${n(ey * 0.5 + ex * 0.5)} ${n(ex)} ${n(ey)}`;
        }
        return bins.map((d, i) => (d ? path(d, `fill="none" stroke="${tones[i]}" stroke-width="${sw}" stroke-linecap="round"`) : '')).join('');
    };
    const wool = (w, h, step, seed) => { const r = rng(seed); const bin = ['', '', '']; for (let i = 0; i < (w * h) / (step * step); i += 1) { const a = r() * TAU; bin[i % 3] += `M${n(r() * w)} ${n(r() * h)}l${n(Math.cos(a) * step * 0.9)} ${n(Math.sin(a) * step * 0.9)}`; } return ['#651122', '#8F2A3B', '#6E1626'].map((c, i) => path(bin[i], `stroke="${c}" stroke-width="1.1" opacity=".55"`)).join(''); };
    save(D, 'lana.svg', 160, 160, [`<rect width="160" height="160" fill="${W}"/>`, wool(160, 160, 6, 4)]);
    // Ribbed knit: tile 12 wide, stripes across.
    const knit = (h, stripes) => [...stripes.map(([y, hh, f]) => `<rect y="${y}" width="12" height="${hh}" fill="${f}"/>`), `<path d="M0 0H3.4V${h}H0Z" fill="#3A0410" opacity=".3"/><path d="M5.4 0H7.6V${h}H5.4Z" fill="#FFF" opacity=".2"/><path d="M3.4 0H4.2V${h}H3.4ZM11 0H12V${h}H11Z" fill="#000" opacity=".14"/>`];
    save(D, 'puno.svg', 12, 72, knit(72, [[0, 72, W], [14, 12, CR], [30, 12, AU], [46, 12, CR]]));
    const rr = (x, y, w, h, q) => `M${x + q} ${y}H${x + w - q}Q${x + w} ${y} ${x + w} ${y + q}V${y + h - q}Q${x + w} ${y + h} ${x + w - q} ${y + h}H${x + q}Q${x} ${y + h} ${x} ${y + h - q}V${y + q}Q${x} ${y} ${x + q} ${y}Z`;
    const circle = (cx, cy, R) => (p) => Math.hypot(p[0] - cx, p[1] - cy) < R;
    const poly = (pts) => (p) => inside(p, pts);
    const starPts = (cx, cy, R, k = 0.42, off = -TAU / 4) => range(10).map((i) => polar(cx, cy, i % 2 ? R * k : R, off + (i / 10) * TAU));
    const gold = ['#F6C24B', '#E09A17', '#FAD27A', '#D18A0C']; const cream = ['#FFF6E0', '#EAD8B2', '#F7E9CB', '#DCC696']; const wine = ['#8D2336', '#6A1021', '#A2354A', '#5A0B1A'];
    // Star patch and the round patch that carries the initial.
    const sp = starPts(75, 79, 56);
    save(D, 'estrella.svg', 150, 150, [path(line(starPts(75, 82, 74, 0.5), true), 'fill="#2C050D" opacity=".35" stroke="#2C050D" stroke-width="8" stroke-linejoin="round"'), path(line(starPts(75, 78, 72, 0.5), true), `fill="${CR}" stroke="${CR}" stroke-width="8" stroke-linejoin="round"`), path(line(sp, true), `fill="#C98510" stroke="#C98510" stroke-width="6" stroke-linejoin="round"`), loops(poly(starPts(75, 79, 58)), [10, 10, 140, 145], 4.4, 5, 7, gold, 2.6)]);
    save(D, 'parche.svg', 220, 220, ['<circle cx="110" cy="115" r="103" fill="#2C050D" opacity=".4"/>', `<circle cx="110" cy="110" r="103" fill="${CR}"/><circle cx="110" cy="110" r="98" fill="none" stroke="#B79C63" stroke-width="1.6" stroke-dasharray="6 4"/><circle cx="110" cy="110" r="90" fill="#C98510"/>`, loops((p) => circle(110, 110, 88)(p), [18, 18, 202, 202], 4.2, 6, 12, gold, 3)]);
    const broche = '<defs><radialGradient id="b" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFFDF4"/><stop offset=".5" stop-color="#EADDB9"/><stop offset="1" stop-color="#A88F5B"/></radialGradient></defs>';
    const snap =  '<circle cx="31" cy="33" r="24" fill="#2C050D" opacity=".45"/><circle cx="30" cy="30" r="24" fill="url(#b)"/><circle cx="30" cy="30" r="16" fill="none" stroke="#A88F5B" stroke-width="1.5"/><path d="M18 24Q22 16 31 15" stroke="#FFF" stroke-width="3" fill="none" stroke-linecap="round"/>';
    save(D, 'broche.svg', 60, 60, [broche, snap]);
    save(D, 'broches.svg', 60, 190, [broche, snap]);
    // Illustration: the whole chenille emblem sewn on wool.
    const c = cap(540, 890, 285, { turn: 0.785, tilt: 1.08, roll: -0.06 }); const H = [];
    H.push(`<rect width="1080" height="1920" fill="${W}"/>`, wool(1080, 1920, 11, 21).replace(/stroke-width="1.1"/g, 'stroke-width="2.2"'));
    const stripe = (y) => `<rect x="0" y="${y}" width="1080" height="30" fill="${CR}"/><rect x="0" y="${y + 46}" width="1080" height="30" fill="${AU}"/><path d="M0 ${y + 6}H1080M0 ${y + 24}H1080M0 ${y + 52}H1080M0 ${y + 70}H1080" stroke="#8A6A2C" stroke-width="2" stroke-dasharray="12 8" opacity=".6"/>`;
    H.push(stripe(60), stripe(1790));
    H.push('<circle cx="540" cy="975" r="476" fill="#2C050D" opacity=".4"/>', `<circle cx="540" cy="960" r="472" fill="${CR}"/><circle cx="540" cy="960" r="459" fill="none" stroke="#B79C63" stroke-width="5" stroke-dasharray="20 12"/><circle cx="540" cy="960" r="440" fill="#5A0B1A"/>`);
    H.push(loops((p) => { const d = Math.hypot(p[0] - 540, p[1] - 960); return d < 428 && d > 352; }, [100, 520, 980, 1400], 15, 19, 5, gold, 9));
    H.push(loops((p) => circle(540, 960, 348)(p), [180, 600, 900, 1320], 16, 19, 6, wine, 9));
    const felt = (pts, f) => path(line(pts, true), `fill="${f}" stroke="${f}" stroke-width="26" stroke-linejoin="round"`);
    H.push('<g transform="translate(0 12)" opacity=".4">', felt(c.skull, '#2C050D'), felt(c.board, '#2C050D'), '</g>', felt(c.skull, AU), felt(c.board, AU), felt(c.tassel, AU));
    H.push(path(line(c.skull, true), 'fill="#DCC696"'), loops(poly(c.skull), [250, 700, 830, 1200], 13, 16, 8, ['#EAD8B2', '#CDB581', '#DCC696'], 8), path(line(c.board, true), `fill="#EAD8B2"`), loops(poly(c.board), [120, 600, 960, 1150], 13, 16, 9, cream, 8));
    H.push(path(c.cord, `fill="none" stroke="#6A1021" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"`), path(line(c.tassel, true), 'fill="#6A1021" stroke="#6A1021" stroke-width="10"'), loops(poly(c.tassel), [700, 880, 960, 1200], 9, 14, 3, ['#C4495C', '#A2354A', '#D8687A'], 6), path(line(c.button, true), 'fill="#A2354A" stroke="#6A1021" stroke-width="10"'));
    [[372, 1168, 44], [540, 1232, 58], [668, 1180, 40]].forEach(([x, y, R], i) => H.push(path(line(starPts(x, y, R + 12, 0.46), true), `fill="${CR}" stroke="${CR}" stroke-width="10" stroke-linejoin="round"`), path(line(starPts(x, y, R), true), 'fill="#C98510"'), loops(poly(starPts(x, y, R)), [x - 70, y - 70, x + 70, y + 70], 8, 10, 30 + i, gold, 6)));
    save(D, 'hero-default.svg', 1080, 1920, H);
}

/* ── Primera plana ──────────────────────────────────────────────────────── */
{
    const D = 'newspaper'; const K = '#17140F';
    // The front-page photograph, printed: caps against a bright sky, as halftone.
    const caps = [[380, 560, 215, { turn: 0.5, tilt: 1.0, roll: -0.3 }], [800, 760, 165, { turn: 0.9, tilt: 0.9, roll: 0.3 }], [250, 960, 120, { turn: 0.3, tilt: 2.2, roll: 0.4 }], [620, 1060, 130, { turn: 0.7, tilt: 1.15, roll: -0.12 }], [850, 420, 95, { turn: 0.4, tilt: 0.75, roll: 0.5 }], [900, 1130, 88, { turn: 0.6, tilt: 2.1, roll: -0.4 }], [170, 340, 80, { turn: 1.1, tilt: 1, roll: 0.2 }], [420, 1210, 74, { turn: 0.5, tilt: 0.95, roll: 0.35 }]].map(([x, y, s, o]) => cap(x, y, s, o));
    // The old college along the bottom edge: a domed tower, two wings of windows, trees.
    const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    const mass = [rect(440, 1400, 200, 520), rect(470, 1330, 140, 80), rect(120, 1610, 840, 310), [[380, 1610], [540, 1520], [700, 1610]], rect(534, 1150, 12, 80)];
    const holes = [...range(5).map((i) => rect(160 + i * 50, 1660, 26, 78)), ...range(5).map((i) => rect(694 + i * 50, 1660, 26, 78)), ...range(5).map((i) => rect(160 + i * 50, 1790, 26, 78)), ...range(5).map((i) => rect(694 + i * 50, 1790, 26, 78)), ...range(5).map((i) => rect(424 + i * 50, 1660, 32, 260)), rect(492, 1348, 18, 50), rect(531, 1348, 18, 50), rect(570, 1348, 18, 50)];
    const r = rng(14); const trees = range(16).map((i) => [i < 8 ? -20 + i * 22 : 910 + (i - 8) * 26, 1730 + r() * 130, 52 + r() * 30]);
    const tone = (p) => {
        if (p[1] > 1100) {
            if (trees.some(([x, y, R]) => Math.hypot(p[0] - x, p[1] - y) < R)) return 1.1;
            if (Math.hypot(p[0] - 540, p[1] - 1470) < 34) return 0.12;
            if (holes.some((h) => inside(p, h))) return 0.16;
            if (mass.some((m) => inside(p, m)) || (p[1] < 1332 && Math.hypot(p[0] - 540, (p[1] - 1332) * 0.72) < 72)) return p[0] > 540 ? 1.1 : 0.74;
        }
        for (const c of caps) {
            if (!c.below && (inside(p, c.tassel))) return 0.45;
            const inBoard = inside(p, c.board);
            if (c.below ? inside(p, c.skull) : false) return inside(p, c.rim) ? 0.62 : 1.1;
            if (inBoard) return inside(p, c.face) ? 1.05 : 0.4;
            if (inside(p, c.skull)) return 1.1;
        }
        const d = Math.hypot(p[0] - 560, p[1] - 1500); const ray = Math.sin(Math.atan2(p[1] - 1500, p[0] - 560) * 26) * 0.07;
        return Math.min(0.42, Math.max(0.03, (d / 1500) * 0.34 - 0.02 + ray));
    };
    const halftone = (w, h, step, fn) => {
        const bins = new Map(); const s = step / Math.SQRT2;
        for (let j = -1; j * s < h + s; j += 1) for (let i = -1; i * step < w + step; i += 1) {
            const p = [i * step + (j % 2 ? step / 2 : 0), j * s]; const q = Math.round(fn(p) * 16) / 16; if (q <= 0) continue;
            bins.set(q, (bins.get(q) || '') + `M${n(p[0])} ${n(p[1])}h0`);
        }
        return [...bins].map(([q, d]) => path(d, `stroke-width="${n(step * 1.12 * Math.sqrt(q))}"`)).join('\n');
    };
    save(D, 'hero-default.svg', 1080, 1920, ['<rect width="1080" height="1920" fill="#EDE6D6"/>', `<g stroke="${K}" stroke-linecap="round" fill="none">`, halftone(1080, 1920, 19, tone), '</g>']);
    // Column of set type, greeked; a caps engraving for the foot of the page.
    const dance = [[60, 52, 34, { turn: 0.5, tilt: 1, roll: -0.25 }], [168, 40, 26, { turn: 0.3, tilt: 2.2, roll: 0.4 }], [272, 54, 38, { turn: 0.8, tilt: 1.05, roll: 0.15 }], [384, 40, 27, { turn: 0.9, tilt: 0.85, roll: 0.45 }], [486, 52, 34, { turn: 0.55, tilt: 1.05, roll: -0.12 }]];
    save(D, 'birretes.svg', 540, 110, dance.map(([x, y, s, o]) => flatCap(cap(x, y, s, o), { board: K, side: '#6B6353', skull: K, inner: '#6B6353', cord: '#A8201A', sw: 2.4 })));
    save(D, 'trama.svg', 12, 12, `<path d="M3 3h0M9 9h0" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/>`);
    save(D, 'tijeras.svg', 60, 40, `<g fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"><circle cx="12" cy="10" r="7"/><circle cx="12" cy="30" r="7"/><path d="M18 14L54 32M18 26L54 8"/></g>`);
}

/* ── Plano ──────────────────────────────────────────────────────────────── */
{
    const D = 'blueprint'; const L = '#E6F3FF'; const F = '#8FC4EE';
    const s = 330; const o = { turn: 0.785, tilt: 0.98 }; const cx = 540; const b = cap(cx, 720, s, o); const k = cap(cx, 1270, s, o);
    const S = (d, w, op = 1, dash = '', c = L) => path(d, `fill="none" stroke="${c}" stroke-width="${w}" opacity="${op}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}`);
    const arrow = (x, y, a, z = 20) => line([polar(x, y, z, a + 2.78), [x, y], polar(x, y, z, a - 2.78)]);
    const dim = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1); return S(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, 2.6, 1, '', F) + S(arrow(x2, y2, a) + arrow(x1, y1, a + Math.PI), 2.6, 1, '', F); };
    const ring = (r, z, c) => line(range(73).map((i) => c.P(Math.cos((i / 72) * TAU) * r, Math.sin((i / 72) * TAU) * r, z)));
    const H = ['<rect width="1080" height="1920" fill="#0F4078"/>'];
    H.push(S(range(37).map((i) => `M${i * 30} 0V1920`).join('') + range(65).map((i) => `M0 ${i * 30}H1080`).join(''), 1, 0.13), S(range(8).map((i) => `M${i * 150} 0V1920`).join('') + range(13).map((i) => `M0 ${i * 150}H1080`).join(''), 1.6, 0.2));
    // Construction: axis, plumb lines from the board's corners, sight circles.
    H.push(S(`M${cx} 300V1660`, 2.4, 0.9, '46 12 8 12', F), S(b.top.map((p, i) => `M${n(p[0])} ${n(p[1])}V${i === 1 ? 1000 : 1500}`).join(''), 2, 0.55, '10 12', F));
    H.push(S(ring(0.6, 0, b), 2.6, 0.75, '14 10', F), S(ring(0.6, 0.02, k), 6), S(ring(0.63, -0.56, k), 6));
    // Skullcap: the visible sides and its contour rings.
    const side = [k.P(0.6 * Math.cos(-0.785), 0.6 * Math.sin(-0.785), 0), k.P(0.63 * Math.cos(-0.785), 0.63 * Math.sin(-0.785), -0.56)]; const side2 = [k.P(-0.6 * Math.cos(-0.785), -0.6 * Math.sin(-0.785), 0), k.P(-0.63 * Math.cos(-0.785), -0.63 * Math.sin(-0.785), -0.56)];
    const half = (z, r) => line(range(37).map((i) => { const a = -0.785 + (i / 36) * Math.PI; return k.P(Math.cos(a) * r, Math.sin(a) * r, z); }));
    H.push(path(line(k.skull, true), 'fill="#0F4078"'), S(ring(0.6, 0.02, k), 6), S(half(-0.56, 0.63), 7), S(line(side) + line(side2), 7), S([-0.14, -0.28, -0.42].map((z) => half(z, 0.605 - z * 0.05)).join(''), 2.2, 0.7));
    H.push(S(range(19).map((i) => { const a = -0.785 + (i / 18) * Math.PI; return line([k.P(Math.cos(a) * 0.6, Math.sin(a) * 0.6, 0.02), k.P(Math.cos(a) * 0.63, Math.sin(a) * 0.63, -0.56)]); }).join(''), 1.8, 0.5));
    // The board, with its diagonals and thickness.
    H.push(path(line(b.board, true), 'fill="#0F4078" fill-opacity=".86"'), S(line(b.board, true), 7), S(line(b.top, true), 5), S(line([b.top[0], b.top[2]]) + line([b.top[1], b.top[3]]), 2.2, 0.7, '20 10 5 10', F), S(line([-0.8, 0.8].flatMap((v) => [b.P(-v, -0.8, 0.05), b.P(v, 0.8, 0.05)]).slice(0, 0).concat([b.P(-0.86, -0.86, 0.05), b.P(0.86, -0.86, 0.05), b.P(0.86, 0.86, 0.05), b.P(-0.86, 0.86, 0.05)]), true), 2, 0.6));
    H.push(S(ring(0.09, 0.05, b), 4), S(ring(0.09, 0.34, b), 6), S(ring(0.09, 0.42, b), 6), S(line([b.P(0.064, -0.064, 0.34), b.P(0.064, -0.064, 0.42)]) + line([b.P(-0.064, 0.064, 0.34), b.P(-0.064, 0.064, 0.42)]), 6));
    // Cord and tassel to the right, detail bubble.
    const e = b.P(1, 0.1, 0.05); H.push(S(`M${b.P(0, 0, 0.42).map(n).join(' ')}Q${n(cx + 180)} ${n(560)} ${n(e[0])} ${n(e[1])}V${n(e[1] + 130)}`, 5)); const ty = e[1] + 130;
    H.push(path(`M${n(e[0] - 17)} ${n(ty)}H${n(e[0] + 17)}L${n(e[0] + 34)} ${n(ty + 175)}H${n(e[0] - 34)}Z`, `fill="#0F4078" stroke="${L}" stroke-width="5"`), S(range(5).map((i) => `M${n(e[0] - 11 + i * 5.5)} ${n(ty + 12)}L${n(e[0] - 23 + i * 11.5)} ${n(ty + 175)}`).join(''), 2.4), S(`M${n(e[0] - 21)} ${n(ty + 24)}H${n(e[0] + 21)}`, 5));
        // Dimensions.
    H.push(S(`M90 ${n(k.P(0, 0, 0)[1])}H300M90 ${n(k.P(0, 0, -0.56)[1])}H300`, 2, 0.8, '', F), dim(115, k.P(0, 0, 0)[1], 115, k.P(0, 0, -0.56)[1]));
        H.push(S(range(2).map((i) => { const [x, y] = i ? [910, 1475] : [190, 1480]; return `M${x - 70} ${y}H${x + 70}M${x} ${y - 70}V${y + 70}M${x + 45} ${y}A45 45 0 1 1 ${x - 45} ${y}A45 45 0 1 1 ${x + 45} ${y}`; }).join(''), 2.2, 0.8, '', F));
    save(D, 'hero-default.svg', 1080, 1920, H);
    // Registration marks and dimension lines that sit round any photograph.
    save(D, 'cotas.svg', 400, 420, [S('M20 8V34M380 8V34M392 40H366M392 400H366', 1.2, 0.9, '', F), dimSmall(20, 18, 380, 18), dimSmall(384, 40, 384, 400)]);
    function dimSmall(x1, y1, x2, y2) { const a = Math.atan2(y2 - y1, x2 - x1); return S(`M${x1} ${y1}L${x2} ${y2}`, 1.2, 1, '', F) + S(arrow(x2, y2, a, 9) + arrow(x1, y1, a + Math.PI, 9), 1.2, 1, '', F); }
    save(D, 'compas.svg', 200, 200, [S('M100 20L48 176M100 20L152 176M100 6V20', 3), S('M74 98H126', 2.4), `<circle cx="100" cy="24" r="11" fill="#0B3262" stroke="${L}" stroke-width="3"/>`, S(line(range(31).map((i) => polar(100, 24, 160, 0.7 + (i / 30) * 1.75))), 1.6, 0.9, '9 6', F), S('M12 176H188', 1.4, 0.7, '20 6 4 6', F)]);
    save(D, 'cruz.svg', 40, 40, S('M20 4V36M4 20H36M30 20A10 10 0 1 1 10 20A10 10 0 1 1 30 20', 1.6, 1, '', F));
}

/* ── Pizarrón ───────────────────────────────────────────────────────────── */
{
    const D = 'chalk'; const r = rng(88);
    // A chalk stroke: a few jittered passes with skips, the way the stick drags.
    const chalk = (pts, w, c = '#F4F1E6', o = 0.9) => {
        const dense = []; for (let i = 0; i < pts.length - 1; i += 1) { const m = Math.max(2, Math.round(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) / (w * 3.2))); for (let j = 0; j < m; j += 1) dense.push([pts[i][0] + ((pts[i + 1][0] - pts[i][0]) * j) / m, pts[i][1] + ((pts[i + 1][1] - pts[i][1]) * j) / m]); } dense.push(pts[pts.length - 1]);
        const pass = (jit, ww, op, dash) => path(line(dense.map((p) => [p[0] + (r() - 0.5) * jit, p[1] + (r() - 0.5) * jit])), `fill="none" stroke="${c}" stroke-width="${n(ww)}" opacity="${n(op * 10) / 10}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}`);
        return pass(w * 0.35, w * 0.75, o * 0.75, '') + pass(w * 0.9, w * 0.34, o, `${n(w * 5)} ${n(w * 0.8)} ${n(w * 2.4)} ${n(w * 0.6)}`) + pass(w * 1.3, w * 0.2, o * 0.7, `${n(w * 1.6)} ${n(w * 1.1)}`);
    };
    const arc = (cx, cy, rx, ry, a, b, k = 24) => range(k + 1).map((i) => { const t = a + ((b - a) * i) / k; return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; });
    const curve = (p0, p1, p2, k = 14) => range(k + 1).map((i) => { const t = i / k; return [0, 1].map((d) => (1 - t) ** 2 * p0[d] + 2 * t * (1 - t) * p1[d] + t * t * p2[d]); });
    const Y = '#FFE08A'; const P = '#FFB9A6'; const B = '#BFE3F2';
    const star = (x, y, R, w, c) => chalk(range(6).map((i) => polar(x, y, R, -TAU / 4 + (i * 2 * TAU) / 5)), w, c);
    const atom = (x, y, R, w, c) => [0, 1, 2].map((i) => { const a = (i * TAU) / 6; return chalk(arc(0, 0, R, R * 0.36, 0, TAU).map(([px, py]) => [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)]), w, c); }).join('') + chalk(arc(x, y, R * 0.09, R * 0.09, 0, TAU, 8), w * 1.6, c);
    const bulb = (x, y, R, w, c) => chalk(arc(x, y, R, R, 2.2, 2.2 + 5.0), w, c) + chalk([[x - R * 0.58, y + R * 0.8], [x - R * 0.4, y + R * 1.25], [x + R * 0.4, y + R * 1.25], [x + R * 0.58, y + R * 0.8]], w, c) + chalk([[x - R * 0.36, y + R * 1.45], [x + R * 0.36, y + R * 1.45]], w, c) + chalk([[x - R * 0.3, y + R * 1.2], [x - R * 0.34, y + R * 0.1], [x - R * 0.12, y + R * 0.35], [x, y + R * 0.1], [x + R * 0.12, y + R * 0.35], [x + R * 0.34, y + R * 0.1], [x + R * 0.3, y + R * 1.2]], w * 0.7, c) + range(7).map((i) => { const a = -Math.PI * 1.08 + (i / 6) * Math.PI * 1.16; return chalk([polar(x, y, R * 1.3, a), polar(x, y, R * 1.62, a)], w, c); }).join('');
    const flask = (x, y, s, w, c) => chalk([[x - s * 0.2, y - s], [x - s * 0.2, y - s * 0.35], [x - s * 0.72, y + s * 0.7], [x - s * 0.6, y + s * 0.85], [x + s * 0.6, y + s * 0.85], [x + s * 0.72, y + s * 0.7], [x + s * 0.2, y - s * 0.35], [x + s * 0.2, y - s]], w, c) + chalk([[x - s * 0.32, y - s], [x + s * 0.32, y - s]], w, c) + chalk(curve([x - s * 0.46, y + s * 0.2], [x - s * 0.2, y + s * 0.05], [x, y + s * 0.2]).concat(curve([x, y + s * 0.2], [x + s * 0.2, y + s * 0.35], [x + s * 0.46, y + s * 0.2])), w * 0.8, c) + [[-0.15, 0.5, 0.08], [0.2, 0.6, 0.06], [0.05, -0.05, 0.06]].map(([a, b, q]) => chalk(arc(x + s * a, y + s * b, s * q, s * q, 0, TAU, 8), w * 0.7, c)).join('');
    const triangle = (x, y, s, w, c) => chalk([[x, y], [x + s, y], [x, y - s * 0.8], [x, y]], w, c) + chalk([[x + s * 0.13, y], [x + s * 0.13, y - s * 0.13], [x, y - s * 0.13]], w * 0.8, c) + chalk(arc(x + s, y, s * 0.26, s * 0.26, Math.PI, Math.PI + 0.67, 6), w * 0.8, c);
    const book = (x, y, s, w, c) => [-1, 1].map((k) => chalk(curve([x, y], [x + k * s * 0.4, y - s * 0.34], [x + k * s, y - s * 0.12]).concat([[x + k * s, y - s * 0.72]], curve([x + k * s, y - s * 0.72], [x + k * s * 0.4, y - s * 0.94], [x, y - s * 0.6])), w, c) + [0.2, 0.34].map((q) => chalk(curve([x + k * s * 0.16, y - s * (q + 0.02)], [x + k * s * 0.46, y - s * (q + 0.22)], [x + k * s * 0.84, y - s * (q + 0.08)]), w * 0.6, c)).join('')).join('') + chalk([[x, y], [x, y - s * 0.6]], w, c);
    const graph = (x, y, s, w, c, c2) => chalk([[x, y - s], [x, y], [x + s * 1.25, y]], w, c) + chalk([[x - s * 0.08, y - s * 0.9], [x, y - s], [x + s * 0.08, y - s * 0.9]], w, c) + chalk(range(25).map((i) => [x + (i / 24) * s * 1.15, y - s * 0.45 - Math.sin((i / 24) * TAU * 1.5) * s * 0.32]), w * 1.1, c2);
    const board = (w, h, seed) => { const q = rng(seed); return `<defs><filter id="polvo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="38"/></filter></defs><rect width="${w}" height="${h}" fill="#24413A"/><g filter="url(#polvo)">${range(16).map(() => `<ellipse cx="${n(q() * w)}" cy="${n(q() * h)}" rx="${n(120 + q() * 260)}" ry="${n(24 + q() * 50)}" fill="#E8F0E6" opacity="${n(0.4 + q() * 0.6) / 10}" transform="rotate(${n(-24 + q() * 20)} ${n(w / 2)} ${n(h / 2)})"/>`).join('')}</g>`; };
    // The big cap: outline, then shading rubbed on with the side of the chalk.
    const c = cap(540, 830, 330, { turn: 0.785, tilt: 1.02, roll: -0.07 }); const loop = (p) => p.concat([p[0]]);
    const shade = (poly, gap, a, w, col, op) => { const xs = poly.map((p) => p[0]); const ys = poly.map((p) => p[1]); let o = ''; const [ca, sa] = [Math.cos(a), Math.sin(a)]; const [mx, my] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2]; for (let d = -700; d < 700; d += gap) { let run = []; for (let t = -700; t < 700; t += 9) { const p = [mx + ca * t - sa * d, my + sa * t + ca * d]; if (inside(p, poly)) run.push(p); else if (run.length) { if (run.length > 1) o += chalk([run[0], run[run.length - 1]], w, col, op); run = []; } } } return o; };
    save(D, 'hero-default.svg', 1080, 1920, [board(1080, 1920, 3),
        shade(c.skull.filter(Boolean), 20, 1.25, 7, '#F4F1E6', 0.55), path(line(c.board, true), 'fill="#24413A"'), shade(c.face, 26, -0.42, 6, '#F4F1E6', 0.38),
        chalk(loop(c.top), 12), chalk(loop(c.board), 9), chalk(c.skull.filter((p) => !inside(p, c.board)), 11), chalk(loop(c.button), 9, Y),
        chalk([[540, 800], c.P(1, 0.12, 0.05), [c.knot[0], c.knot[1]]], 9, Y), ...range(5).map((i) => chalk([[c.knot[0] - 12 + i * 6, c.knot[1] + 12], [c.knot[0] - 34 + i * 17, c.tassel[2][1] + 10]], 8, Y)), chalk([[c.knot[0] - 20, c.knot[1] + 14], [c.knot[0] + 20, c.knot[1] + 14]], 11, Y),
        book(540, 1400, 260, 10, B), bulb(200, 470, 78, 8, Y), atom(860, 460, 125, 7, B), star(545, 420, 60, 8, P), star(960, 1270, 42, 7, Y), star(120, 1190, 48, 7, P),
        triangle(110, 1640, 200, 8, P), graph(740, 1640, 190, 8, '#F4F1E6', Y), star(480, 1590, 36, 7, B)]);
    save(D, 'marco-gis.svg', 400, 400, chalk([[14, 18], [388, 10], [391, 388], [10, 392], [13, 12]], 4) + chalk([[4, 26], [396, 22]], 2.4, '#F4F1E6', 0.6) + chalk([[384, 4], [386, 396]], 2.4, '#F4F1E6', 0.6));
    save(D, 'garabatos-1.svg', 400, 160, [bulb(62, 62, 26, 3.4, Y), atom(322, 74, 50, 3, B), star(196, 40, 18, 3, P), star(236, 104, 11, 2.6, '#F4F1E6'), star(150, 116, 12, 2.6, Y)]);
    save(D, 'garabatos-2.svg', 400, 170, [flask(58, 88, 58, 3.4, P), graph(278, 146, 92, 3.4, '#F4F1E6', Y), book(178, 142, 58, 3.4, B)]);
    save(D, 'raya.svg', 300, 24, chalk(range(31).map((i) => [6 + i * 9.6, 12 + Math.sin(i * 1.05) * 4.5]), 3.6, Y));
    save(D, 'casilla.svg', 100, 100, chalk([[8, 10], [92, 7], [94, 92], [7, 94], [9, 8]], 3.4));
    save(D, 'gises.svg', 240, 31, ['<rect x="18" y="18" width="70" height="13" rx="4" fill="#F7F4EA"/><rect x="18" y="26" width="70" height="5" rx="2" fill="#C9C4B2"/><rect x="100" y="19" width="48" height="12" rx="4" fill="#FFE08A"/><rect x="100" y="26" width="48" height="5" rx="2" fill="#D9B24A"/><rect x="160" y="9" width="66" height="13" rx="3" fill="#8A5A33"/><rect x="160" y="21" width="66" height="10" fill="#E8E3D3"/><path d="M160 25H226" stroke="#A9A491" stroke-width="1.6"/>']);
    save(D, 'gis.svg', 60, 60, '<g transform="rotate(38 30 30)"><rect x="24" y="8" width="13" height="42" rx="4" fill="#FBF8EE"/><rect x="33" y="8" width="4" height="42" rx="2" fill="#CFC9B6"/></g>');
}

/* ── Pase de abordar ────────────────────────────────────────────────────── */
{
    const D = 'boarding'; const T = '#0D3B45'; const O = '#F2683C';
    const plane = (x, y, s, a, f, g) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-12 8L-58 74H-34L34 12Z" fill="${g}"/><path d="M-14 -8L-40 -62H-22L30 -12Z" fill="${g}"/><path d="M-96 -44H-76L-48 -10H-88Z" fill="${g}"/><path d="M-100 -4C-96 -15 -60 -17 60 -15C92 -14 108 -4 108 2C104 10 84 15 58 15H-40C-74 14 -98 6 -100 -4Z" fill="${f}"/><path d="M-84 8L-110 28H-92L-50 12Z" fill="${g}"/><path d="M72 -13C86 -11 96 -7 101 -3H78Z" fill="${g}"/><path d="M-50 -4H58" stroke="${g}" stroke-width="5" stroke-dasharray="6 7"/></g>`;
    // Travel poster: the sun comes up over a sea of clouds.
    const puff = (y, R, seed, f) => { const q = rng(seed); let x = -60; let d = `M-80 ${y}H1160V1920H-80Z`; while (x < 1160) { const k = R * (0.6 + q() * 0.75); d += `M${n(x - k)} ${y}a${n(k)} ${n(k)} 0 1 1 ${n(k * 2)} 0a${n(k)} ${n(k)} 0 1 1 ${n(-k * 2)} 0Z`; x += k * 1.15; } return path(d, `fill="${f}"`); };
    const sky = ['#F2683C', '#F47F45', '#F79A54', '#FAB568', '#FCCB80'];
    save(D, 'hero-default.svg', 1080, 1920, [
        `<rect width="1080" height="1920" fill="#D9512B"/>`, ...sky.map((f, i) => `<circle cx="540" cy="1190" r="${1010 - i * 165}" fill="${f}"/>`), '<circle cx="540" cy="1190" r="235" fill="#FFF0CF"/>',
        path('M-40 1330L190 1010L300 1130L470 880L640 1110L760 1000L1140 1370V1500H-40Z', 'fill="#B5472F"'), path('M470 880L400 985L455 1010L490 975L540 1020L556 996ZM190 1010L132 1090L190 1112L240 1064Z', 'fill="#FFE2B8"'),
        puff(1350, 105, 4, '#F9B98A'), puff(1450, 125, 9, '#FBD3A8'), puff(1590, 135, 15, '#2C7A80'), puff(1720, 135, 22, '#17585F'), puff(1850, 130, 31, T),
        path('M-20 1090Q380 1010 688 668', 'fill="none" stroke="#FFF6E2" stroke-width="13" stroke-linecap="round" stroke-dasharray="1 34"'), plane(780, 560, 1.75, -34, '#FFF9EC', T),
    ]);
    save(D, 'ruta.svg', 150, 16, `<circle cx="8" cy="8" r="5.4" fill="none" stroke="${O}" stroke-width="3"/><path d="M24 8H128" stroke="${O}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0 9.4"/><circle cx="142" cy="8" r="7" fill="${O}"/>`);
    save(D, 'avion.svg', 220, 150, plane(110, 78, 0.92, -12, '#FFF9EC', '#FFC46B'));
    save(D, 'avion-tinta.svg', 220, 150, plane(110, 78, 0.92, 0, T, O));
    const q = rng(40); let x = 4; let bars = ''; while (x < 312) { const w = [2, 2, 3, 5, 7][Math.floor(q() * 5)]; bars += `M${x} 0h${w}v60h-${w}z`; x += w + [2, 3, 4, 6][Math.floor(q() * 4)]; }
    save(D, 'barras.svg', 320, 60, path(bars, `fill="${T}"`));
    // One seamless tile: every puff that crosses an edge is drawn on both sides.
    save(D, 'nubes.svg', 480, 90, [['#17585F', 58, 34, 3], ['#1F6E77', 78, 28, 8]].map(([f, y, R, seed]) => { const p = rng(seed); let x = 0; let d = `M0 ${y}H480V90H0Z`; while (x < 470) { const k = R * (0.65 + p() * 0.55); for (const o of [-480, 0, 480]) d += `M${n(x + o - k)} ${y}a${n(k)} ${n(k)} 0 1 1 ${n(k * 2)} 0a${n(k)} ${n(k)} 0 1 1 ${n(-k * 2)} 0Z`; x += k * 1.1; } return path(d, `fill="${f}"`); }));
    // Rubber stamp: worn double ring with wings of short bars.
    const p = rng(6); const worn = range(70).map(() => { const [a, b] = polar(100, 100, 58 + p() * 40, p() * TAU); return `<circle cx="${n(a)}" cy="${n(b)}" r="${n(0.8 + p() * 2.2)}" fill="#FFF6E2"/>`; }).join('');
    save(D, 'sello.svg', 200, 200, [`<circle cx="100" cy="100" r="96" fill="#FFF6E2"/><g fill="none" stroke="#C8401B"><circle cx="100" cy="100" r="88" stroke-width="7"/><circle cx="100" cy="100" r="58" stroke-width="3.5"/></g>`, path(range(36).map((i) => line([polar(100, 100, i % 3 ? 70 : 65, (i / 36) * TAU), polar(100, 100, 78, (i / 36) * TAU)])).join(''), 'stroke="#C8401B" stroke-width="4"'), worn]);
}

/* ── Laurel ─────────────────────────────────────────────────────────────── */
{
    const D = 'laurel'; const AU = '#DDB867'; const G = '#0F3325';
    const leaf = (x, y, L, a, w, sw) => {
        const [ux, uy] = [-Math.sin(a), Math.cos(a)]; const at = (t, s) => { const [px, py] = polar(x, y, L * t, a); return [px + ux * w * s, py + uy * w * s]; };
        const f = (p) => `${n(p[0])} ${n(p[1])}`; const wid = (t) => Math.sin(Math.PI * Math.min(1, t * 0.98)) ** 0.85 * 0.98;
        return path(`M${f([x, y])}C${f(at(0.25, -1.25))} ${f(at(0.7, -1.2))} ${f(at(1, 0))}C${f(at(0.7, 1.2))} ${f(at(0.25, 1.25))} ${f([x, y])}Z`, `fill="${G}" stroke="${AU}" stroke-width="${sw}" stroke-linejoin="round"`)
            + path(`M${f([x, y])}L${f(at(0.93, 0))}` + range(9).map((i) => { const t = 0.14 + i * 0.09; return `M${f(at(t, 0))}L${f(at(t + 0.09, wid(t + 0.09) * 0.86))}`; }).join(''), `stroke="${AU}" stroke-width="${n(sw * 0.62)}" fill="none"`);
    };
    const wreath = (cx, cy, R, L, w, sw, count) => [-1, 1].map((s) => {
        let o = path(line(range(40).map((i) => polar(cx, cy, R, TAU / 4 - s * (-0.1 + (i / 39) * 2.55)))), `fill="none" stroke="${AU}" stroke-width="${n(sw * 1.8)}" stroke-linecap="round"`);
        for (let i = 0; i < count; i += 1) {
            const a = TAU / 4 - s * (0.13 + (i / count) * 2.42); const [x, y] = polar(cx, cy, R, a); const t = a - s * TAU / 4; const k = 1 - (i / count) * 0.32;
            o += leaf(x, y, L * k, t + s * 0.62, w * k, sw) + leaf(x, y, L * k, t - s * 0.58, w * k, sw);
            if (i % 2) { const [bx, by] = polar(cx, cy, R - s * 0 - L * 0.16, a + s * 0.02); o += `<circle cx="${n(bx)}" cy="${n(by)}" r="${n(w * 0.34)}" fill="${AU}"/>`; }
        }
        const [ex, ey] = polar(cx, cy, R, TAU / 4 - s * 2.45); return o + leaf(ex, ey, L * 0.62, TAU / 4 - s * 2.45 - s * TAU / 4, w * 0.6, sw);
    }).join('') + path(`M${cx - 34} ${cy + R + 26}Q${cx} ${cy + R - 6} ${cx + 34} ${cy + R - 24}M${cx + 34} ${cy + R + 26}Q${cx} ${cy + R - 6} ${cx - 34} ${cy + R - 24}`, `fill="none" stroke="${AU}" stroke-width="${sw * 2.4}" stroke-linecap="round"`);
    save(D, 'corona.svg', 600, 600, wreath(300, 296, 232, 72, 13.5, 2, 13));
    save(D, 'canto.svg', 400, 400, [`<g fill="none" stroke="${AU}"><circle cx="200" cy="200" r="197" stroke-width="1.6"/><circle cx="200" cy="200" r="174" stroke-width="1.2"/></g>`, path(range(120).map((i) => line([polar(200, 200, 179, (i / 120) * TAU), polar(200, 200, i % 5 ? 188 : 193, (i / 120) * TAU)])).join(''), `stroke="${AU}" stroke-width="1.5"`)]);
    save(D, 'rama.svg', 200, 40, [leaf(100, 20, 44, 0.18, 8, 1.3), leaf(100, 20, 44, Math.PI - 0.18, 8, 1.3), leaf(100, 20, 38, -0.45, 7, 1.3), leaf(100, 20, 38, Math.PI + 0.45, 7, 1.3), path('M8 26H60M140 26H192', `stroke="${AU}" stroke-width="1.2"`), `<circle cx="100" cy="20" r="4.4" fill="${AU}"/>`]);
    // The owl of the academy, on its book.
    const H = [`<rect width="1080" height="1920" fill="${G}"/>`]; const cx = 540; const cy = 960; const st = (w, f = 'none') => `fill="${f}" stroke="${AU}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
    H.push(path(range(180).map((i) => { const a = (i / 180) * TAU; return line([polar(cx, cy, 330 + (i % 2) * 70, a), polar(cx, cy, 1300, a)]); }).join(''), `stroke="${AU}" stroke-width="2.6" opacity=".55"`));
    const body = 'M540 610C700 600 790 690 778 850C772 1010 700 1150 540 1180C380 1150 308 1010 302 850C290 690 380 600 540 610Z';
    H.push(`<defs><clipPath id="c"><path d="${body}"/></clipPath><clipPath id="pe"><path d="M540 850C640 850 682 920 672 1010C660 1100 610 1160 540 1176C470 1160 420 1100 408 1010C398 920 440 850 540 850Z"/></clipPath></defs>`, path(body, st(9, G)));
    const scallop = (x, y, w, h) => `M${n(x - w)} ${n(y)}Q${n(x - w * 0.9)} ${n(y + h)} ${n(x)} ${n(y + h * 1.25)}Q${n(x + w * 0.9)} ${n(y + h)} ${n(x + w)} ${n(y)}`;
    let fe = ''; let ha = ''; range(9).forEach((j) => range(9).forEach((i) => { const x = 396 + i * 36 + (j % 2 ? 18 : 0); const y = 868 + j * 34; fe += scallop(x, y, 18, 20); ha += `M${x} ${y + 2}V${y + 16}M${x - 7} ${y + 4}V${y + 13}M${x + 7} ${y + 4}V${y + 13}`; }));
    H.push(`<g clip-path="url(#pe)">${path(fe, st(3.6))}${path(ha, st(2.2))}</g>`);
    // Wings: three tiers of long feathers each side.
    for (const s of [-1, 1]) {
        const X = (v) => cx + s * v; H.push(path(`M${X(128)} 846C${X(262)} 830 ${X(286)} 960 ${X(232)} 1190C${X(200)} 1180 ${X(120)} 1080 ${X(128)} 846Z`, st(8, G)));
        range(6).forEach((i) => { const x0 = 142 + i * 20; H.push(path(`M${X(x0)} ${860 - i * 2}C${X(x0 + 34)} ${950 + i * 6} ${X(x0 + 30)} ${1040 + i * 14} ${X(x0 + 34 - i * 6)} ${1086 + i * 17}`, st(4))); });
        H.push(path(range(16).map((i) => `M${X(150 + (i % 4) * 26)} ${884 + i * 13}l${s * 15} 11`).join(''), st(2.6)));
        // Ear tufts and brow.
        H.push(path(`M${X(18)} 716C${X(90)} 640 ${X(170)} 610 ${X(246)} 520C${X(262)} 610 ${X(258)} 690 ${X(222)} 740Z`, st(8, G)), path(range(9).map((i) => `M${X(60 + i * 20)} ${n(690 - i * 9)}L${X(84 + i * 18)} ${n(672 - i * 14)}`).join(''), st(3)));
        // Facial disc.
        const ex = X(112); const ey = 772; H.push(`<circle cx="${ex}" cy="${ey}" r="106" ${st(7, G)}/>`, path(range(56).map((i) => line([polar(ex, ey, 62, (i / 56) * TAU), polar(ex, ey, i % 2 ? 88 : 99, (i / 56) * TAU)])).join(''), st(3)), `<circle cx="${ex}" cy="${ey}" r="54" fill="${AU}"/><circle cx="${ex}" cy="${ey}" r="33" fill="${G}"/><circle cx="${ex - 12}" cy="${ey - 12}" r="10" fill="#FFF3D0"/>`);
        // Talons.
        H.push(path([0, 1, 2].map((i) => `M${X(46 + i * 24)} 1168q${s * 4} 34 ${s * -4} 58`).join(''), st(15)));
    }
    H.push(path('M540 786L508 836L540 902L572 836Z', st(6, AU)), path('M540 700L522 760H558Z', st(5, G)));
    const pg = (s) => { const X = (v) => cx + s * v; return path(`M${X(0)} 1330C${X(80)} 1262 ${X(230)} 1250 ${X(330)} 1290V1222C${X(230)} 1180 ${X(80)} 1192 ${X(0)} 1262Z`, st(8, G)) + path(range(5).map((i) => `M${X(26)} ${1262 + i * 12}C${X(100)} ${1210 + i * 12} ${X(230)} ${1200 + i * 12} ${X(316)} ${1234 + i * 11}`).join(''), st(2.8)); };
    H.push(pg(-1), pg(1));
    save(D, 'hero-default.svg', 1080, 1920, H);
}
