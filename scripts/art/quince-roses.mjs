/* Rosal — big engraved roses in two inks, coral and bottle green. */
import { TAU, dot, leafD, line, mix, n, path, polar, range, rng, save } from './quince-lib.mjs';

const D = 'roses'; const INK = '#12382E';
const CORAL = ['#F7B6A4', '#F29A86', '#EC7F6B', '#E0654F', '#C94B38'];
const CREAM = ['#FFF8EE', '#FDEBDD', '#FADCCB', '#F5C6B2', '#EDA892'];

/** One broad petal seen from above: outer edge at R, folded lip, hatching. */
function petal(x, y, R, a, w, inner, fill, lip, sw, r) {
    const steps = 9; const wob = r() * TAU;
    const edge = (k, s) => { const t = s * 2 - 1; const bulge = 1 - 0.22 * t * t * t * t - 0.05 * Math.exp(-t * t * 26) + 0.018 * Math.sin(s * 9 + wob); return polar(x, y, R * k * bulge, a + (t * w) / 2); };
    const outer = range(steps + 1, (i) => edge(1, i / steps));
    const root0 = polar(x, y, R * inner, a - w * 0.4); const root1 = polar(x, y, R * inner, a + w * 0.4);
    const curve = (pts) => pts.slice(1).map((p, i) => { const q = pts[i]; return i < pts.length - 2 ? `Q${p[0]} ${p[1]} ${n((p[0] + pts[i + 2][0]) / 2)} ${n((p[1] + pts[i + 2][1]) / 2)}` : `L${p[0]} ${p[1]}`; }).join('');
    const body = `M${root0.join(' ')}Q${polar(x, y, R * (inner + 0.4), a - w * 0.56).join(' ')} ${outer[0].join(' ')}${curve(outer)}Q${polar(x, y, R * (inner + 0.4), a + w * 0.56).join(' ')} ${root1.join(' ')}Z`;
    const lean = r() > 0.5;
    const thick = (s) => 0.035 + 0.15 * Math.sin(s * Math.PI) ** 0.8 * (lean ? 0.35 + 0.65 * s : 1 - 0.65 * s);
    const dip = range(steps + 1, (i) => edge(1 - thick(i / steps), i / steps)).reverse();
    const fold = `M${outer[0].join(' ')}${curve(outer)}L${dip[0].join(' ')}${curve(dip)}Z`;
    // engraver's strokes run down from the lip and fade towards the heart
    const count = Math.min(26, Math.round(w * R * 0.17)); const hatch = range(count, (i) => { const s = (i + 0.5) / count; const p = edge(1 - thick(s) - 0.012, s); const q = edge(1 - thick(s) - 0.05 - 0.13 * Math.abs(Math.sin(i * 1.7 + wob)) * (0.4 + Math.abs(s - 0.5) * 1.6), 0.5 + (s - 0.5) * 0.94); return `M${p.join(' ')}L${q.join(' ')}`; }).join('');
    return path(body, fill, `stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"`) + line(hatch, INK, n(sw * 0.62), 'opacity=".62"') + path(fold, lip, `stroke="${INK}" stroke-width="${n(sw * 0.8)}" stroke-linejoin="round"`);
}
/** A full-blown rose. */
export function rose(x, y, R, seed, inks, sw) {
    const r = rng(seed); const out = []; let off = r() * TAU;
    for (const [k, count, w, inner] of [[1, 5, 1.6, 0.3], [0.76, 5, 1.62, 0.24], [0.55, 4, 1.95, 0.2], [0.38, 3, 2.4, 0.1]]) {
        const lvl = Math.round((1 - k) * 6);
        range(count, (i) => out.push(petal(x, y, R * k * (0.96 + r() * 0.07), off + (i / count) * TAU, w, inner, inks[Math.min(4, 1 + lvl)], inks[Math.min(3, lvl)], sw, r)));
        off += 0.62 + r() * 0.3;
    }
    // the heart: crescents wound one inside the other
    out.push(dot(x, y, R * 0.25, inks[4], `stroke="${INK}" stroke-width="${sw}"`));
    range(5, (j) => {
        const rad = R * (0.25 - j * 0.045); const a0 = off + j * 2.25; const span = 3.9; const wide = 0.42 + j * 0.06;
        const outer = range(17, (i) => polar(x, y, rad, a0 + (i / 16) * span)); const inner = range(17, (i) => polar(x, y, rad * (1 - wide * Math.sin((i / 16) * Math.PI)), a0 + (i / 16) * span)).reverse();
        out.push(path(`M${[...outer, ...inner].map((p) => p.join(' ')).join('L')}Z`, inks[(j % 2) + 1], `stroke="${INK}" stroke-width="${n(sw * 0.85)}" stroke-linejoin="round"`));
    });
    return out;
}
/** Rose leaves: serrated, engraved. */
export function roseLeaf(x, y, L, a, sw, tone = 0) {
    const T = 13; const wide = (u) => 0.34 * Math.sin(Math.min(1, u) ** 0.72 * Math.PI) ** 0.85;
    const side = (s) => range(T, (i) => { const u = (i + 1) / (T + 1); const at = (d, k) => { const p = polar(x, y, L * d, a); return [p[0] - Math.sin(a) * s * L * wide(u) * k, p[1] + Math.cos(a) * s * L * wide(u) * k]; }; return [at(u, 1.05), at(u + 0.012, 0.93)]; }).flat();
    const tip = polar(x, y, L, a); const A = side(-1); const B = side(1).reverse(); const P = (pts) => pts.map((p) => `${n(p[0])} ${n(p[1])}`).join('L');
    const veins = range(6, (i) => { const t = 0.16 + i * 0.13; const m = polar(x, y, L * t, a); return [-1, 1].map((s) => `M${m.join(' ')}L${polar(m[0], m[1], L * 0.27 * Math.sin((t + 0.12) * Math.PI), a + s * 0.8).join(' ')}`).join(''); }).join('');
    const shade = range(10, (i) => { const t = 0.14 + i * 0.075; const m = polar(x, y, L * t, a); return `M${m.join(' ')}L${polar(m[0], m[1], L * 0.2 * Math.sin((t + 0.1) * Math.PI), a + 0.95).join(' ')}`; }).join('');
    return path(`M${n(x)} ${n(y)}L${P(A)}L${tip.join(' ')}L${P(B)}Z`, mix('#2B6A52', '#5E9474', tone), `stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"`) + line(`M${n(x)} ${n(y)}L${tip.join(' ')}${veins}`, INK, n(sw * 0.7)) + line(shade, INK, n(sw * 0.5), 'opacity=".55"');
}
const bud = (x, y, R, a, inks, sw) => { const at = (d, s) => { const [px, py] = polar(x, y, R * d, a); return `${n(px - Math.sin(a) * R * s)} ${n(py + Math.cos(a) * R * s)}`; }; return line(`M${at(-1.4, 0.1)}Q${at(-0.7, 0)} ${at(0, 0)}`, INK, sw * 2) + path(`M${at(0, 0)}C${at(0.1, -0.7)} ${at(1, -0.6)} ${at(1.5, -0.05)}C${at(1, 0.6)} ${at(0.1, 0.7)} ${at(0, 0)}Z`, inks[2], `stroke="${INK}" stroke-width="${sw}"`) + path(`M${at(0, 0)}C${at(0.3, 0.5)} ${at(0.9, 0.4)} ${at(1.5, -0.05)}C${at(0.9, 0)} ${at(0.4, -0.1)} ${at(0, 0)}Z`, inks[0], `stroke="${INK}" stroke-width="${n(sw * 0.8)}"`) + [-0.7, 0, 0.7].map((s) => path(leafD(...polar(x, y, 0, a), R * 0.9, a + s, 0.16), '#2B6A52', `stroke="${INK}" stroke-width="${n(sw * 0.8)}"`)).join(''); };

const DEEP = [...CORAL]; const PALE = [...CREAM];
save(D, 'rose-coral.svg', 400, 400, rose(200, 200, 186, 11, DEEP, 2.4));
save(D, 'rose-cream.svg', 400, 400, rose(200, 200, 186, 29, PALE, 2.4));
const cluster = (parts) => parts.flat(3);
save(D, 'bough.svg', 520, 440, cluster([
    [[250, 230, 250, -0.25, 0.4], [250, 230, 250, 0.35, 0], [250, 230, 210, -2.8, 0.2], [230, 240, 220, 2.6, 0.5], [260, 240, 180, 1.2, 0.1], [250, 230, 200, -1.5, 0.6], [250, 230, 210, -0.85, 0.2], [240, 230, 210, -2.2, 0]].map(([x, y, L, a, t]) => roseLeaf(x, y, L, a, 2.2, t)),
    bud(430, 90, 34, -0.7, DEEP, 2.2), bud(70, 120, 32, -2.5, PALE, 2.2), rose(330, 262, 112, 7, PALE, 2.2), rose(206, 214, 142, 5, DEEP, 2.4),
]));
save(D, 'sprig.svg', 240, 90, cluster([roseLeaf(120, 45, 104, 0.12, 1.4, 0.3), roseLeaf(120, 45, 104, Math.PI - 0.12, 1.4, 0.3), roseLeaf(120, 45, 70, -0.5, 1.4, 0), roseLeaf(120, 45, 70, Math.PI + 0.5, 1.4, 0), rose(120, 45, 38, 3, DEEP, 1.4)]));
{ // a bush in full bloom, for whoever has no photograph
    const r = rng(8); const out = ['<rect width="1080" height="1920" fill="#1D4A3A"/>'];
    const spots = [[540, 960, 300, 0], [180, 760, 200, 1], [900, 780, 210, 1], [240, 1240, 230, 0], [860, 1230, 220, 1], [540, 540, 190, 0], [540, 1440, 200, 1], [120, 420, 160, 0], [960, 440, 170, 0], [80, 1580, 190, 1], [1000, 1600, 200, 0], [540, 1800, 210, 0], [560, 180, 160, 1]];
    spots.forEach(([x, y, R]) => range(6, (i) => out.push(roseLeaf(x, y, R * (1.45 + r() * 0.3), (i / 6) * TAU + r() * 0.6, 3, r()))));
    [...spots].reverse().forEach(([x, y, R, c], i) => out.push(...rose(x, y, R, 60 + i, c ? PALE : DEEP, 3)));
    save(D, 'hero-default.svg', 1080, 1920, out.flat(3));
}
