/* Vitral — a lancet of leaded glass. Every pane is one path inside black lead. */
import { save, n, TAU, polar, deg, rng, pick, mix, blade } from './baptism-lib.mjs';
const D = 'baptism-stained'; const LEAD = '#0B0A14';
const JEWEL = ['#B3202C', '#E0A126', '#1F5FA8', '#1E8060', '#6E3B8E', '#D86A2B', '#2F93B8', '#C23B6B'];
const defs = JEWEL.map((c, i) => `<radialGradient id="j${i}" cx=".45" cy=".4" r=".8"><stop offset="0" stop-color="${mix(c, '#FFF3C8', 0.55)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, '#0B0A14', 0.42)}"/></radialGradient>`).join('') + '<radialGradient id="jw" cx=".45" cy=".4" r=".8"><stop offset="0" stop-color="#FFFDF2"/><stop offset="1" stop-color="#E9C77A"/></radialGradient>';
const pane = (d, i) => `<path d="${d}" fill="url(#j${i})" stroke="${LEAD}" stroke-width="7" stroke-linejoin="round"/>`;
const gem = (x, y, s) => `<circle cx="${n(x)}" cy="${n(y)}" r="${s}" fill="url(#jw)" stroke="${LEAD}" stroke-width="5"/>`;
/* The lancet as a polyline from the left foot over the apex to the right foot, at a given inset. */
const spine = (inset) => { const R = 600 - inset; const L = []; const y0 = 900 - inset; const steps = 4; for (let i = 0; i < steps; i += 1) L.push([inset, y0 + (520 - y0) * (i / steps)]); const top = Math.acos(300 / R); for (let i = 0; i <= 5; i += 1) { const a = top * (i / 5); L.push([600 - Math.cos(a) * R, 520 - Math.sin(a) * R]); } return [...L, ...L.slice(0, -1).reverse().map(([x, y]) => [600 - x, y])]; };
{
    const out = []; const A = spine(6); const B = spine(56); const C = spine(76); const order = [0, 1, 3, 2, 5, 6, 0, 3, 1];
    for (let i = 0; i < A.length - 1; i += 1) {
        const q = [A[i], A[i + 1], B[i + 1], B[i]]; const m = q.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]);
        out.push(pane(`M${q.map((p) => p.map(n).join(' ')).join('L')}Z`, order[Math.min(i, A.length - 2 - i)])); out.push(gem(m[0], m[1], 11));
    }
    // foot of the window
    for (let i = 0; i < 6; i += 1) { const w = (600 - 112) / 6; const x = 56 + i * w; out.push(pane(`M${n(x)} 844h${n(w)}v50h${n(-w)}Z`, [2, 1, 0, 0, 1, 2][i])); out.push(gem(x + w / 2, 869, 11)); }
    // a string of pearls inside the coloured band
    for (let i = 0; i < B.length - 1; i += 1) for (const t of [0.12, 0.37, 0.62, 0.87]) { const x = (B[i][0] + (B[i + 1][0] - B[i][0]) * t + C[i][0] + (C[i + 1][0] - C[i][0]) * t) / 2; const y = (B[i][1] + (B[i + 1][1] - B[i][1]) * t + C[i][1] + (C[i + 1][1] - C[i][1]) * t) / 2; if (y < 838) out.push(`<circle cx="${n(x)}" cy="${n(y)}" r="7.5" fill="#F4E3B0" stroke="${LEAD}" stroke-width="3.5"/>`); }
    const outline = (i) => `M${i} ${900 - i}V520A${600 - i} ${600 - i} 0 0 1 300 ${n(520 - Math.sqrt((600 - i) ** 2 - 90000))}A${600 - i} ${600 - i} 0 0 1 ${600 - i} 520V${900 - i}Z`;
    save(D, 'window.svg', 600, 900, `<defs>${defs}</defs><path d="${outline(1)}${outline(80)}" fill="${LEAD}" fill-rule="evenodd"/>${out.join('')}<path d="${outline(3)}M${0} 0${outline(78)}" fill="none" stroke="#2A2740" stroke-width="4"/>`);
    save(D, 'arch.svg', 600, 900, `<path d="${outline(76)}"/>`);
    // the same pointed arch, tight to its box, for the gallery
    const w = 400; const R = 400; save(D, 'lancet.svg', 400, 500, `<path d="M0 500V${n(Math.sqrt(R * R - 40000))}A${R} ${R} 0 0 1 200 0A${R} ${R} 0 0 1 ${w} ${n(Math.sqrt(R * R - 40000))}V500Z"/>`);
}
/* Rose window for the headings and the end of the page. */
function rose(R, cx, cy, sw) {
    const out = []; const P = (r0, a) => polar(cx, cy, r0, a);
    const petal = (r0, r1, a, w, i) => { const [x0, y0] = P(r0, a - w); const [x1, y1] = P(r1 * 0.84, a - w * 0.98); const [x2, y2] = P(r1 * 0.84, a + w * 0.98); const [x3, y3] = P(r0, a + w); const [tx, ty] = P(r1 * 1.12, a); return `<path d="M${x0} ${y0}L${x1} ${y1}Q${tx} ${ty} ${x2} ${y2}L${x3} ${y3}Z" fill="url(#j${i})" stroke="${LEAD}" stroke-width="${sw}" stroke-linejoin="round"/>`; };
    out.push(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${LEAD}"/>`);
    for (let i = 0; i < 24; i += 1) { const a0 = i * TAU / 24; const a1 = (i + 1) * TAU / 24; const [a, b] = [P(R * 0.97, a0), P(R * 0.97, a1)]; const [c, d] = [P(R * 0.84, a1), P(R * 0.84, a0)]; out.push(`<path d="M${a.join(' ')}L${b.join(' ')}L${c.join(' ')}L${d.join(' ')}Z" fill="url(#j${[0, 2, 1, 2][i % 4]})" stroke="${LEAD}" stroke-width="${sw}"/>`); }
    for (let i = 0; i < 12; i += 1) { out.push(petal(R * 0.4, R * 0.8, i * TAU / 12, TAU / 24, [2, 0, 6, 3][i % 4])); const [gx, gy] = P(R * 0.76, (i + 0.5) * TAU / 12); out.push(`<circle cx="${gx}" cy="${gy}" r="${n(R * 0.055)}" fill="url(#jw)" stroke="${LEAD}" stroke-width="${sw * 0.7}"/>`); }
    for (let i = 0; i < 6; i += 1) out.push(petal(R * 0.13, R * 0.4, (i + 0.5) * TAU / 6, TAU / 12, [1, 7][i % 2]));
    return out.join('') + `<circle cx="${cx}" cy="${cy}" r="${n(R * 0.15)}" fill="url(#jw)" stroke="${LEAD}" stroke-width="${sw}"/>`;
}
save(D, 'rose.svg', 400, 400, `<defs>${defs}</defs>${rose(196, 200, 200, 5)}`);
{   // a course of glass that divides the page
    const out = [`<rect width="480" height="60" fill="${LEAD}"/>`]; const seq = [2, 0, 1, 3, 6, 5];
    for (let i = 0; i < 6; i += 1) { const x = i * 80; out.push(pane(`M${x + 40} 6L${x + 74} 30L${x + 40} 54L${x + 6} 30Z`, seq[i]), pane(`M${x} 4H${x + 34}L${x} 27Z`, seq[(i + 2) % 6]), pane(`M${x + 80} 4H${x + 46}L${x + 80} 27Z`, seq[(i + 3) % 6]), pane(`M${x} 56H${x + 34}L${x} 33Z`, seq[(i + 4) % 6]), pane(`M${x + 80} 56H${x + 46}L${x + 80} 33Z`, seq[(i + 5) % 6]), gem(x + 40, 30, 8)); }
    save(D, 'course.svg', 480, 60, `<defs>${defs}</defs>${out.join('')}`);
}
{   // the picture: the dove comes down through a golden glory
    const r = rng(12); const cx = 540; const cy = 700; const out = []; const seg = 28; const radii = [150, 300, 470, 680, 930, 1240, 1560]; const tone = [['#F8D77A', '#F3C04F', '#FBE7A6'], ['#EDAA3A', '#F0BF55', '#E08A2E'], ['#D9632B', '#C93F33', '#E58A35'], ['#7A3C93', '#A32E62', '#54459E'], ['#2A5FAE', '#2B7FB8', '#354F9E'], ['#1C4488', '#1F6E93', '#274A86']];
    const J = radii.map(() => Array.from({ length: seg }, () => (r() - 0.5) * 0.4)); const Rj = radii.map((q, k) => Array.from({ length: seg }, () => q * (1 + (r() - 0.5) * (k ? 0.12 : 0.03))));
    const at = (k, i) => { const m = i % seg; return polar(cx, cy, Rj[k][m], ((m + (k % 2) * 0.5 + J[k][m] * 0.6) / seg) * TAU); };
    for (let k = 0; k < 6; k += 1) for (let i = 0; i < seg; i += 1) { const c = pick(tone[k], r); const q = [at(k, i), at(k + 1, i), at(k + 1, i + 1), at(k, i + 1)]; const id = `h${k}_${i}`; out.push(`<radialGradient id="${id}"><stop offset="0" stop-color="${mix(c, '#FFF6D6', 0.42)}"/><stop offset="1" stop-color="${mix(c, '#120E22', 0.16)}"/></radialGradient><path d="M${q.map((p) => p.join(' ')).join('L')}Z" fill="url(#${id})" stroke="${LEAD}" stroke-width="${k < 2 ? 6 : 8}" stroke-linejoin="round"/>`); }
    // dove, front view, wings wide, descending
    const W = []; const g = (d, f) => W.push(`<path d="${d}" fill="${f}" stroke="${LEAD}" stroke-width="7" stroke-linejoin="round"/>`);
    for (const s of [-1, 1]) { const rot = (a) => (s > 0 ? deg(a) : Math.PI - deg(a)); for (let i = 0; i < 7; i += 1) g(blade(cx + s * 34, cy - 10, 372 - i * 34, rot(-38 + i * 15), 0.13, 1, s * 0.18), i % 2 ? 'url(#d1)' : 'url(#d0)'); for (let i = 0; i < 5; i += 1) g(blade(cx + s * 28, cy, 190 - i * 14, rot(-30 + i * 19), 0.2, 1, s * 0.15), 'url(#d2)'); }
    for (const a of [-126, -108, -90, -72, -54]) g(blade(cx, cy - 60, 250 - Math.abs(a + 90) * 1.1, deg(a), 0.15, 1), 'url(#d1)');
    g(`M${cx} ${cy - 120}C${cx + 78} ${cy - 90} ${cx + 84} ${cy + 40} ${cx + 40} ${cy + 118}C${cx + 46} ${cy + 168} ${cx + 24} ${cy + 190} ${cx} ${cy + 214}C${cx - 24} ${cy + 190} ${cx - 46} ${cy + 168} ${cx - 40} ${cy + 118}C${cx - 84} ${cy + 40} ${cx - 78} ${cy - 90} ${cx} ${cy - 120}Z`, 'url(#d0)');
    g(`M${cx - 13} ${cy + 186}L${cx} ${cy + 236}L${cx + 13} ${cy + 186}Q${cx} ${cy + 200} ${cx - 13} ${cy + 186}Z`, '#E89A2D');
    W.push(`<circle cx="${cx - 20}" cy="${cy + 152}" r="6" fill="${LEAD}"/><circle cx="${cx + 20}" cy="${cy + 152}" r="6" fill="${LEAD}"/>`);
    // water at the foot
    const water = []; for (let k = 0; k < 6; k += 1) { const y = 1390 + k * 92; let x = -60 - r() * 80; while (x < 1100) { const w = 130 + r() * 130; const c = pick(['#1F7FA8', '#2B9CB8', '#1B5C96', '#4DB6C4', '#17497F'], r); water.push(`<path d="M${n(x)} ${y}q${n(w / 4)} -44 ${n(w / 2)} 0t${n(w / 2)} 0V${y + 130}H${n(x)}Z" fill="${mix(c, '#EFFBFF', k < 1 ? 0.35 : 0.06)}" stroke="${LEAD}" stroke-width="8"/>`); x += w; } }
    save(D, 'hero-default.svg', 1080, 1920, `<defs><linearGradient id="d0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DDE6F2"/></linearGradient><linearGradient id="d1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6F4EA"/><stop offset="1" stop-color="#C7D3E6"/></linearGradient><linearGradient id="d2"><stop offset="0" stop-color="#FFFDF5"/><stop offset="1" stop-color="#EFE3BE"/></linearGradient><radialGradient id="l" cx="540" cy="700" r="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".3"/><stop offset=".6" stop-color="#FFF6D0" stop-opacity="0"/><stop offset="1" stop-color="#0B0A14" stop-opacity=".45"/></radialGradient></defs><rect width="1080" height="1920" fill="${LEAD}"/>${out.join('')}<circle cx="${cx}" cy="${cy}" r="158" fill="#FFF4CC" stroke="${LEAD}" stroke-width="7"/>${W.join('')}${water.join('')}<rect width="1080" height="1920" fill="url(#l)"/>`);
}
