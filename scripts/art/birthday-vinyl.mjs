/* AUTHORING ONLY — Vinilo: the record, the stripes and a default sleeve. */
import { save, defs, rad, lin, n, polar, TAU, rng } from './birthday-kit.mjs';

const D = 'vinyl'; const C = ['#B5391A', '#E57A22', '#F0B03A', '#F7E3B8']; const BROWN = '#3B1C10';
const petals = (x, y, R, k, w, fill, rot = 0) => Array.from({ length: k }, (_, i) => `<ellipse cx="${x}" cy="${n(y - R * 0.6)}" rx="${n(R * w)}" ry="${n(R * 0.42)}" fill="${fill}" transform="rotate(${n(rot + (i * 360) / k)} ${x} ${y})"/>`).join('');
{ // the record: grooves, two bands of light, a sun on its label
    let o = defs(rad('d', [[0, '#3A2A24'], [0.6, '#1E1512'], [1, '#120C0A']]), lin('s', [[0, '#fff', 0.34], [1, '#fff', 0]], 1, 0)); o += '<circle cx="300" cy="300" r="298" fill="url(#d)"/>';
    for (let r = 120; r < 292; r += 5.2) o += `<circle cx="300" cy="300" r="${n(r)}" fill="none" stroke="${Math.round(r) % 4 ? '#000' : '#5A463D'}" stroke-width="${r % 40 < 5 ? 3 : 1.3}" opacity=".62"/>`;
    for (const a of [-0.95, 2.19]) for (const [w, op] of [[0.34, 0.09], [0.22, 0.1], [0.11, 0.14]]) { const p = polar(300, 300, 292, a - w); const q = polar(300, 300, 292, a + w); o += `<path d="M300 300L${p.join(' ')}A292 292 0 0 1 ${q.join(' ')}Z" fill="#FFE9C9" opacity="${op}"/>`; }
    o += `<circle cx="300" cy="300" r="106" fill="${C[1]}"/>` + Array.from({ length: 18 }, (_, i) => { const p = polar(300, 300, 106, i * TAU / 18); const q = polar(300, 300, 106, i * TAU / 18 + TAU / 36); return `<path d="M300 300L${p.join(' ')}A106 106 0 0 1 ${q.join(' ')}Z" fill="${C[2]}"/>`; }).join('');
    o += `<circle cx="300" cy="300" r="106" fill="none" stroke="${C[3]}" stroke-width="5"/><circle cx="300" cy="300" r="56" fill="${C[0]}"/><circle cx="300" cy="300" r="44" fill="none" stroke="${C[3]}" stroke-width="3"/>${petals(300, 300, 36, 8, 0.2, C[3])}<circle cx="300" cy="300" r="12" fill="${C[2]}"/><circle cx="300" cy="300" r="6" fill="#120C0A"/>`;
    save(D, 'disc.svg', 600, 600, o);
}
/* Four stripes that come down the side and turn along the floor. */
{ const w = 34; let o = ''; [BROWN, C[0], C[1], C[2]].forEach((c, i) => { const r = 250 - i * w; o += `<path d="M${800 - 17 - i * w} -10V${n(330)}A${r} ${r} 0 0 1 ${800 - 17 - i * w - r} ${n(330 + r)}H-10" fill="none" stroke="${c}" stroke-width="${w + 0.8}"/>`; }); save(D, 'stripes.svg', 800, 600, o); }
{ let o = ''; [BROWN, C[0], C[1], C[2]].forEach((c, i) => { o += `<circle cx="200" cy="200" r="${200 - i * 30}" fill="${c}"/>`; }); o += `<circle cx="200" cy="200" r="80" fill="${C[3]}"/>`; save(D, 'arch.svg', 400, 200, o); }
/* Wallpaper: ogees, the way a hallway in 1974 had them. */
{ const T = 120; const og = (x, y, k, f) => `<path d="M${x} ${y - 58 * k}C${x + 14 * k} ${y - 30 * k} ${x + 54 * k} ${y - 26 * k} ${x + 54 * k} ${y}S${x + 14 * k} ${y + 30 * k} ${x} ${y + 58 * k}C${x - 14 * k} ${y + 30 * k} ${x - 54 * k} ${y + 26 * k} ${x - 54 * k} ${y}S${x - 14 * k} ${y - 30 * k} ${x} ${y - 58 * k}Z" fill="${f}"/>`;
    let o = `<rect width="${T}" height="${T}" fill="#A03115"/>`; for (const [x, y] of [[60, 60], [0, 0], [T, 0], [0, T], [T, T]]) o += og(x, y, 0.96, '#B5391A') + og(x, y, 0.62, '#A03115') + og(x, y, 0.34, '#C4501F'); save(D, 'ogee.svg', T, T, o); }
save(D, 'flower.svg', 200, 200, petals(100, 100, 98, 8, 0.24, C[0]) + petals(100, 100, 72, 8, 0.2, C[2]) + `<circle cx="100" cy="100" r="24" fill="${BROWN}"/><circle cx="100" cy="100" r="10" fill="${C[3]}"/>`);

/* Default sleeve: a sun with sound waves, a flower field. */
{ const r = rng(3); let o = `<rect width="1080" height="1920" fill="${C[3]}"/>`; const S = [BROWN, C[0], C[1], C[2], C[3], C[0], C[1], C[2]];
    S.forEach((c, i) => { o += `<circle cx="540" cy="1010" r="${n(640 - i * 66)}" fill="${c}"/>`; });
    o += `<circle cx="540" cy="1010" r="112" fill="${C[3]}"/>`;
    o += `<path d="M0 1080Q270 960 540 1080T1080 1080V1920H0Z" fill="${BROWN}"/><path d="M0 1190Q270 1070 540 1190T1080 1190V1920H0Z" fill="${C[0]}"/><path d="M0 1300Q270 1180 540 1300T1080 1300V1920H0Z" fill="${C[1]}"/><path d="M0 1410Q270 1290 540 1410T1080 1410V1920H0Z" fill="${C[2]}"/>`;
    const fl = (x, y, R, a, b) => `<path d="M${x} ${y}V${y + R * 3.4}" stroke="${BROWN}" stroke-width="${n(R * 0.14)}"/><path d="M${x} ${y + R * 2.2}Q${x + R} ${y + R * 1.3} ${x + R * 1.1} ${y + R * 1.9}Q${x + R * 0.5} ${y + R * 2.4} ${x} ${y + R * 2.5}Z" fill="${BROWN}"/>` + petals(x, y, R, 8, 0.24, a) + petals(x, y, R * 0.7, 8, 0.2, b) + `<circle cx="${x}" cy="${y}" r="${n(R * 0.24)}" fill="${BROWN}"/>`;
    for (const [x, y, R, a, b] of [[190, 1180, 120, C[3], C[1]], [900, 1210, 130, C[3], C[0]], [545, 1290, 105, C[3], C[0]], [360, 1420, 84, C[0], C[3]], [735, 1430, 88, C[0], C[3]], [90, 1480, 76, C[0], C[3]], [1000, 1520, 70, C[0], C[3]]]) o += fl(x, y, R, a, b);
    save(D, 'hero-default.svg', 1080, 1920, o); void r; }
