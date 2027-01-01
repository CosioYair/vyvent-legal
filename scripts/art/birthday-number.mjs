/* AUTHORING ONLY — El número: cut-paper shapes, dense enough to fill a numeral. */
import { save, rng, n, pick, polar, star, blob, TAU } from './birthday-kit.mjs';

const D = 'number'; const INK = '#14110F'; const C = ['#E2231A', '#1D3FBB', '#F06A9B', '#0D7A5F', '#14110F', '#FF7A1A'];
/** A seaweed cut-out: a stem with rounded fingers. */
const alga = (x, y, L, a, c, r) => { let o = ''; const k = 5; for (let i = 0; i < k; i += 1) { const [px, py] = polar(x, y, L * (i + 0.4) / k, a); for (const s of [-1, 1]) { const l = L * (0.34 - i * 0.035) * (0.85 + r() * 0.3); const [tx, ty] = polar(px, py, l, a + s * 0.95); o += `<path d="M${px} ${py}Q${n((px + tx) / 2 + Math.cos(a) * l * 0.25)} ${n((py + ty) / 2 + Math.sin(a) * l * 0.25)} ${tx} ${ty}" stroke-width="${n(L * 0.12)}"/>`; } } const [ex, ey] = polar(x, y, L, a); return `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round">${o}<path d="M${n(x)} ${n(y)}L${ex} ${ey}" stroke-width="${n(L * 0.13)}"/></g>`; };
const candle = (x, y, h, c) => `<g transform="translate(${x} ${y})"><rect x="-17" y="0" width="34" height="${h}" fill="${c}"/><path d="M-17 ${h * 0.2}L17 ${h * 0.05}V${h * 0.2}L-17 ${h * 0.35}ZM-17 ${h * 0.6}L17 ${h * 0.45}V${h * 0.6}L-17 ${h * 0.75}Z" fill="#F9B4CB"/><path d="M0 -70C28 -36 26 -8 0 -8S-28 -36 0 -70Z" fill="#FFB400"/><path d="M0 -44C13 -26 12 -12 0 -12S-13 -26 0 -44Z" fill="#E2231A"/></g>`;
const r = rng(44); const cells = []; const W = 1080; const cols = 4; const S = W / cols;
for (let row = 0; row < 8; row += 1) for (let col = 0; col < cols; col += 1) {
    const x = col * S; const y = row * S - 120; const B = [C[0], C[1], C[2], C[3], C[5]]; const bg = B[(col * 2 + row * 3 + (row % 2)) % B.length]; let f = pick(r, C); while (f === bg) f = pick(r, C); let g = pick(r, C); while (g === bg || g === f) g = pick(r, C);
    const cx = x + S / 2; const cy = y + S / 2; const kind = (col + row * 5) % 8; let o = `<rect x="${n(x - 1)}" y="${n(y - 1)}" width="${S + 2}" height="${S + 2}" fill="${bg}"/>`;
    if (kind === 0) o += alga(cx - 20, cy + 95, 200, -1.45, f, r);
    else if (kind === 1) o += star(cx, cy, 122, 52, 7, 0.3, `fill="${f}"`) + `<circle cx="${cx}" cy="${cy}" r="26" fill="${g}"/>`;
    else if (kind === 2) o += [-70, 0, 70].map((d, i) => candle(cx + d, cy - 10 + (i % 2) * -16, 140 + (i % 2) * 16, i % 2 ? f : g)).join('');
    else if (kind === 3) o += `<path d="M${x} ${y + S}A${S} ${S} 0 0 1 ${x + S} ${y}V${y + S}Z" fill="${f}"/><path d="M${x + S * 0.45} ${y + S}A${S * 0.55} ${S * 0.55} 0 0 1 ${x + S} ${y + S * 0.45}V${y + S}Z" fill="${g}"/>`;
    else if (kind === 4) o += `<g fill="${f}">${[0, 1, 2, 3].map((k) => `<ellipse cx="${cx}" cy="${n(cy - 62)}" rx="42" ry="60" transform="rotate(${k * 90 + 45} ${cx} ${cy})"/>`).join('')}</g><circle cx="${cx}" cy="${cy}" r="24" fill="${g}"/>`;
    else if (kind === 5) o += [0, 1, 2, 3, 4].map((k) => `<path d="M${x} ${n(y + 34 + k * 54)}q${n(S / 8)} -38 ${n(S / 4)} 0t${n(S / 4)} 0t${n(S / 4)} 0t${n(S / 4)} 0" fill="none" stroke="${f}" stroke-width="20"/>`).join('');
    else if (kind === 6) o += `<circle cx="${cx}" cy="${cy}" r="112" fill="${f}"/><circle cx="${cx}" cy="${cy}" r="66" fill="${g}"/><circle cx="${cx}" cy="${cy}" r="26" fill="${bg}"/>`;
    else { const pts = []; for (let i = 0; i < 9; i += 1) { const [px, py] = polar(cx, cy, 78 + r() * 44, i * TAU / 9); pts.push([px, py]); } o += `<path d="${blob(pts)}" fill="${f}"/>` + [[-30, -20], [32, 6], [-6, 44]].map(([a, b]) => `<circle cx="${cx + a}" cy="${cy + b}" r="13" fill="${g}"/>`).join(''); }
    cells.push(o);
}
save(D, 'hero-default.svg', 1080, 1920, [`<rect width="1080" height="1920" fill="${INK}"/>`, ...cells]);
