/* Drawing tools for the first communion collection: wheat, vine, lilies,
 * chalice and host. Shapes only; every scatter is seeded, so a re-run gives
 * the same files byte for byte. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TPL = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'invitation', 'templates');
export const save = (design, name, w, h, body, attr = '') => {
    const dir = join(TPL, 'communion-' + design); mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, name + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${attr}>\n${[].concat(body).join('\n')}\n</svg>\n`);
};
export const n = (v) => +v.toFixed(1);
export const TAU = Math.PI * 2;
export const rng = (seed) => { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const polar = (x, y, r, a) => [n(x + Math.cos(a) * r), n(y + Math.sin(a) * r)];
export const range = (k, f) => Array.from({ length: k }, (_, i) => f(i));
/** A point `d` along and `s` across an axis that leaves (x,y) at angle `a`. */
export const at = (x, y, a, d, s) => `${n(x + Math.cos(a) * d - Math.sin(a) * s)} ${n(y + Math.sin(a) * d + Math.cos(a) * s)}`;
export const g = (t, body) => `<g transform="${t}">${[].concat(body).join('')}</g>`;
export const flip = (w, body) => g(`translate(${w} 0) scale(-1 1)`, body);
export const circle = (x, y, r, fill, extra = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
export const path = (d, fill, stroke = 'none', sw = 0, extra = '') => `<path d="${d}" fill="${fill}"${stroke === 'none' ? '' : ` stroke="${stroke}" stroke-width="${sw}"`} ${extra}/>`;
export const line = (d, stroke, sw, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

/** Walk a bending stem: [x, y, angle] at each of `count`+1 stops. */
export function walk(x, y, a, len, bend, count) {
    const pts = []; let cx = x; let cy = y; let ca = a;
    for (let i = 0; i <= count; i += 1) { pts.push([cx, cy, ca]); cx += Math.cos(ca) * len / count; cy += Math.sin(ca) * len / count; ca += bend / count; }
    return pts;
}
export const through = (pts) => { let d = `M${n(pts[0][0])} ${n(pts[0][1])}`; for (let i = 1; i < pts.length - 1; i += 1) d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n((pts[i][0] + pts[i + 1][0]) / 2)} ${n((pts[i][1] + pts[i + 1][1]) / 2)}`; const l = pts[pts.length - 1]; return d + `L${n(l[0])} ${n(l[1])}`; };

/** A blade: long leaf along `a`, `fat` wide, with its midrib. */
export function blade(x, y, len, a, fat, fill, stroke, sw, curl = 0) {
    const c = (d, s) => at(x, y, a, len * d, len * s);
    return path(`M${c(0, 0)}C${c(0.25, -fat + curl * 0.3)} ${c(0.7, -fat * 0.8 + curl)} ${c(1, curl * 1.4)}C${c(0.7, fat * 0.8 + curl)} ${c(0.25, fat + curl * 0.3)} ${c(0, 0)}Z`, fill, stroke, sw)
        + (stroke === 'none' ? '' : line(`M${c(0.04, 0)}Q${c(0.5, curl * 0.7)} ${c(0.92, curl * 1.25)}`, stroke, n(sw * 0.6), 'opacity=".6"'));
}

/** An ear of wheat on its stem. (x,y) is the foot; `o`: grain, dark, line, awn, sw, bend, stem, ear, size */
export function wheat(x, y, a, o) {
    const stem = walk(x, y, a, o.stem, o.bend * 0.45, 8); const [ex, ey, ea] = stem[8];
    const rows = o.rows || 8; const ear = walk(ex, ey, ea, o.ear, o.bend * 0.55, rows); const s = o.size; const out = [];
    out.push(line(through(stem), o.line, n(o.sw * 1.7)), line(through(stem), o.stalk || o.grain, n(o.sw * 0.8)));
    const awn = (px, py, pa, side, k) => { const L = s * (o.awns ?? 3) * k; return line(`M${n(px)} ${n(py)}Q${at(px, py, pa, L * 0.5, side * L * 0.2)} ${at(px, py, pa, L, side * L * 0.24)}`, o.awn || o.line, n(o.sw * 0.55)); };
    const grain = (px, py, pa, side, k) => {
        const L = s * k; const t = pa + side * 0.52; const c = (d, w) => at(px, py, t, d * L, w * L);
        return path(`M${c(0, 0)}C${c(0.2, -0.36)} ${c(0.75, -0.34)} ${c(1.08, 0)}C${c(0.75, 0.34)} ${c(0.2, 0.36)} ${c(0, 0)}Z`, o.grain, o.line, o.sw)
            + path(`M${c(0.05, 0)}C${c(0.3, side * 0.3)} ${c(0.75, side * 0.3)} ${c(1.04, 0)}Q${c(0.55, side * 0.06)} ${c(0.05, 0)}Z`, o.dark, 'none', 0, 'opacity=".75"')
            + line(`M${c(0.2, -side * 0.1)}L${c(0.7, -side * 0.12)}`, o.shine || '#fff', n(o.sw * 0.7), 'opacity=".55"');
    };
    for (let i = 0; i < rows; i += 1) { const [px, py, pa] = ear[i]; const k = 1 - Math.abs(i - rows * 0.35) / (rows * 1.9); for (const side of [-1, 1]) { const tip = at(px, py, pa + side * 0.52, s * k, 0).split(' ').map(Number); out.push(awn(tip[0], tip[1], pa + side * 0.2, side, k)); } }
    for (let i = rows - 1; i >= 0; i -= 1) { const [px, py, pa] = ear[i]; const k = 1 - Math.abs(i - rows * 0.35) / (rows * 1.9); if (i === rows - 1) { const e = ear[rows]; out.push(awn(e[0], e[1], e[2], 0.3, 0.8), grain(px, py, pa, 0.01, k)); } out.push(grain(px, py, pa, -1, k), grain(px, py, pa, 1, k)); }
    return out.join('');
}

/** A bunch of grapes hanging from (x,y). `o`: fills[], line, sw, shine */
export function grapes(x, y, size, o, seed = 1, count = 22) {
    const r = rng(seed); const R = size * 0.13; const out = [line(`M${n(x)} ${n(y - size * 0.16)}Q${n(x + R * 0.5)} ${n(y - size * 0.05)} ${n(x)} ${n(y + size * 0.1)}`, o.line, n(o.sw * 1.8))]; const list = [];
    const widths = [2, 4, 5, 4.6, 4, 3, 2, 1]; let left = count;
    widths.forEach((w, row) => { const k = Math.min(left, Math.round(w)); left -= k; for (let i = 0; i < k; i += 1) list.push([x + (i - (k - 1) / 2) * R * 1.62 + (r() - 0.5) * R * 0.5, y + R * 0.9 + row * R * 1.42 + (r() - 0.5) * R * 0.5, R * (0.92 + r() * 0.16)]); });
    list.sort((p, q) => p[1] - q[1]).reverse();
    for (const [gx, gy, gr] of list) {
        const f = o.fills[Math.floor(r() * o.fills.length)];
        out.push(circle(gx, gy, gr, f, `stroke="${o.line}" stroke-width="${o.sw}"`),
            line(`M${polar(gx, gy, gr * 0.72, 0.35).join(' ')}A${n(gr * 0.72)} ${n(gr * 0.72)} 0 0 1 ${polar(gx, gy, gr * 0.72, 1.9).join(' ')}`, o.line, n(o.sw * 0.7), 'opacity=".55"'),
            circle(gx - gr * 0.34, gy - gr * 0.36, gr * 0.2, o.shine, 'opacity=".85"'));
    }
    return out.join('');
}

/** A five-lobed vine leaf: its stalk at (x,y), its tip along `a`. */
export function vineLeaf(x, y, size, a, fill, stroke, sw) {
    const lobes = [[-2.15, 0.62], [-1.12, 0.92], [0, 1.12], [1.12, 0.92], [2.15, 0.62]]; const cx = x + Math.cos(a) * size * 0.42; const cy = y + Math.sin(a) * size * 0.42; const p = (t, r) => polar(cx, cy, r * size * 0.62, a + t).join(' ');
    let d = `M${n(x + Math.cos(a) * size * 0.2)} ${n(y + Math.sin(a) * size * 0.2)}Q${p(-2.75, 0.75)} ${p(-2.45, 0.72)}`;
    lobes.forEach(([t, r], i) => { d += `L${p(t - 0.2, r * 0.8)}L${p(t - 0.13, r * 0.95)}L${p(t, r * 1.08)}L${p(t + 0.13, r * 0.95)}L${p(t + 0.2, r * 0.8)}`; d += i < 4 ? `Q${p(t + 0.42, r * 0.66)} ${p((t + lobes[i + 1][0]) / 2, 0.5)}` : ''; });
    d += `L${p(2.45, 0.72)}Q${p(2.75, 0.75)} ${n(x + Math.cos(a) * size * 0.2)} ${n(y + Math.sin(a) * size * 0.2)}Z`;
    let v = ''; for (const [t, r] of lobes) { v += `M${n(x + Math.cos(a) * size * 0.2)} ${n(y + Math.sin(a) * size * 0.2)}L${p(t, r * 0.88)}`; const [mx, my] = p(t, r * 0.5).split(' ').map(Number); for (const s of [-1, 1]) v += `M${mx} ${my}L${polar(mx, my, size * 0.16, a + t + s * 0.6).join(' ')}`; }
    return path(d, fill, stroke, sw, 'stroke-linejoin="round"') + line(v, stroke, n(sw * 0.6), 'opacity=".6"') + line(`M${n(x)} ${n(y)}L${n(x + Math.cos(a) * size * 0.22)} ${n(y + Math.sin(a) * size * 0.22)}`, stroke, n(sw * 1.6));
}
/** A curling tendril. */
export function tendril(x, y, size, a, side, stroke, sw) {
    const p = (d, s) => at(x, y, a, d * size, s * size * side);
    return line(`M${p(0, 0)}C${p(0.35, -0.3)} ${p(0.75, -0.2)} ${p(0.85, 0.08)}C${p(0.92, 0.34)} ${p(0.58, 0.42)} ${p(0.55, 0.2)}C${p(0.54, 0.06)} ${p(0.72, 0.04)} ${p(0.72, 0.16)}`, stroke, sw);
}

/** An open lily seen three-quarters, facing `a`. `o`: petal, shade, line, throat, pollen, sw */
export function lily(x, y, R, a, o, seed = 1, squash = 0.72) {
    const r = rng(seed); const out = [];
    const petal = (t, L, w, back) => {
        // The bloom is a disc seen at an angle: squash across the facing axis.
        const ux = Math.cos(t) * squash; const uy = Math.sin(t); const len = L * Math.hypot(ux, uy); const pa = a + Math.atan2(uy, ux); const c = (d, s) => at(x, y, pa, d * len, s * L * w);
        const curl = (r() - 0.5) * 0.35; const col = back ? o.shade : o.petal;
        let h = ''; for (const s of [-0.5, -0.28, 0.28, 0.5]) h += `M${c(0.3, s * 0.8)}Q${c(0.55, s * 1.1)} ${c(0.8, s * 0.62 + curl * 0.4)}`;
        return path(`M${c(0.03, 0)}C${c(0.2, -0.55)} ${c(0.55, -1.05)} ${c(0.86, -0.42 + curl)}Q${c(0.98, -0.1 + curl)} ${c(1.08, curl * 1.7)}Q${c(0.95, 0.2 + curl)} ${c(0.84, 0.46 + curl)}C${c(0.55, 1.05)} ${c(0.2, 0.55)} ${c(0.03, 0)}Z`, col, o.line, o.sw, 'stroke-linejoin="round"')
            + path(`M${c(0.05, 0)}C${c(0.25, 0.4)} ${c(0.6, 0.85)} ${c(0.84, 0.44 + curl)}Q${c(0.6, 0.3)} ${c(0.05, 0)}Z`, o.shade, 'none', 0, 'opacity=".6"')
            + path(`M${c(0.03, 0)}C${c(0.14, -0.4)} ${c(0.36, -0.28)} ${c(0.52, 0)}C${c(0.36, 0.28)} ${c(0.14, 0.4)} ${c(0.03, 0)}Z`, o.throat, 'none', 0, 'opacity=".55"')
            + line(`M${c(0.06, 0)}Q${c(0.5, curl * 0.3)} ${c(1, curl * 1.4)}`, o.line, n(o.sw * 0.75), 'opacity=".75"') + line(h, o.line, n(o.sw * 0.45), 'opacity=".45"');
    };
    range(3, (i) => out.push(petal((i / 3) * TAU + 0.52, R * 0.97, 0.36, true)));
    range(3, (i) => out.push(petal((i / 3) * TAU + 0.52 + TAU / 6, R, 0.42, false)));
    range(6, (i) => { const t = (i / 6) * TAU + 0.25; const L = R * (0.46 + r() * 0.06); const px = Math.cos(t) * squash * L + R * 0.12; const py = Math.sin(t) * L * 0.72; const [ex, ey] = [x + Math.cos(a) * px - Math.sin(a) * py, y + Math.sin(a) * px + Math.cos(a) * py]; const pa = Math.atan2(ey - y, ex - x);
        out.push(line(`M${n(x)} ${n(y)}Q${n((x + ex) / 2 + Math.cos(a) * R * 0.08)} ${n((y + ey) / 2 + Math.sin(a) * R * 0.08)} ${n(ex)} ${n(ey)}`, o.stamen || o.line, n(o.sw * 0.9)), `<ellipse cx="${n(ex)}" cy="${n(ey)}" rx="${n(R * 0.035)}" ry="${n(R * 0.085)}" fill="${o.pollen}" stroke="${o.line}" stroke-width="${n(o.sw * 0.5)}" transform="rotate(${n(pa * 57.3 + 14)} ${n(ex)} ${n(ey)})"/>`); });
    const [sx, sy] = polar(x, y, R * 0.6, a); out.push(line(`M${n(x)} ${n(y)}L${sx} ${sy}`, o.stamen || o.line, n(o.sw * 1.6)), circle(sx, sy, R * 0.045, o.pistil || o.pollen, `stroke="${o.line}" stroke-width="${n(o.sw * 0.5)}"`));
    return out.join('');
}
/** The trumpet behind a bloom, or a closed bud: foot at (x,y). */
export function lilyBud(x, y, len, a, o, open = 0) {
    const c = (d, s) => at(x, y, a, len * d, len * s); const w = 0.15 + open * 0.06;
    return path(`M${c(0, 0)}C${c(0.15, -0.05)} ${c(0.45, -w * 0.8)} ${c(0.72, -w)}Q${c(0.92, -w * 0.8)} ${c(1.05, -0.02)}Q${c(0.92, w * 0.8)} ${c(0.72, w)}C${c(0.45, w * 0.8)} ${c(0.15, 0.05)} ${c(0, 0)}Z`, o.petal, o.line, o.sw)
        + path(`M${c(0, 0)}C${c(0.3, 0.05)} ${c(0.7, 0.05)} ${c(1.04, 0)}Q${c(0.92, w * 0.8)} ${c(0.72, w)}C${c(0.45, w * 0.8)} ${c(0.15, 0.05)} ${c(0, 0)}Z`, o.shade, 'none', 0, 'opacity=".8"')
        + path(`M${c(0, 0)}C${c(0.15, -0.04)} ${c(0.3, -0.07)} ${c(0.42, 0)}C${c(0.3, 0.07)} ${c(0.15, 0.04)} ${c(0, 0)}Z`, o.leaf, 'none', 0, 'opacity=".55"')
        + line(`M${c(0.03, 0)}Q${c(0.5, 0.05)} ${c(1.02, 0)}M${c(0.3, -0.05)}Q${c(0.6, -0.1)} ${c(0.95, -0.03)}`, o.line, n(o.sw * 0.6), 'opacity=".6"');
}

/** A chalice, its rim centred on (cx, top). `f`: body, dark, light, line; sw */
export function chalice(cx, top, h, f, sw) {
    const u = h / 100; const X = (v) => n(cx + v * u); const Y = (v) => n(top + v * u);
    const side = (s) => `C${X(s * 27)} ${Y(26)} ${X(s * 17)} ${Y(40)} ${X(s * 5)} ${Y(45)}L${X(s * 4)} ${Y(51)}Q${X(s * 12)} ${Y(53)} ${X(s * 12)} ${Y(57)}Q${X(s * 12)} ${Y(61)} ${X(s * 4)} ${Y(63)}C${X(s * 5)} ${Y(76)} ${X(s * 9)} ${Y(83)} ${X(s * 26)} ${Y(91)}Q${X(s * 28)} ${Y(95)} ${X(s * 26)} ${Y(97)}`;
    const body = `M${X(-27)} ${Y(0)}${side(-1)}A${n(26 * u)} ${n(5 * u)} 0 0 0 ${X(26)} ${Y(97)}`;
    const right = `M${X(27)} ${Y(0)}${side(1)}`;
    return path(`${body}Q${X(28)} ${Y(95)} ${X(26)} ${Y(91)}C${X(9)} ${Y(83)} ${X(5)} ${Y(76)} ${X(4)} ${Y(63)}Q${X(12)} ${Y(61)} ${X(12)} ${Y(57)}Q${X(12)} ${Y(53)} ${X(4)} ${Y(51)}L${X(5)} ${Y(45)}C${X(17)} ${Y(40)} ${X(27)} ${Y(26)} ${X(27)} ${Y(0)}Z`, f.body, f.line, sw, 'stroke-linejoin="round"')
        + path(`${right}L${X(12)} ${Y(97)}Q${X(8)} ${Y(82)} ${X(2)} ${Y(64)}L${X(5)} ${Y(57)}L${X(2)} ${Y(50)}Q${X(16)} ${Y(30)} ${X(17)} ${Y(1)}Z`, f.dark, 'none', 0, 'opacity=".55"')
        + path(`M${X(-23)} ${Y(5)}Q${X(-22)} ${Y(26)} ${X(-9)} ${Y(38)}Q${X(-16)} ${Y(22)} ${X(-16)} ${Y(5)}Z`, f.light, 'none', 0, 'opacity=".75"')
        + `<ellipse cx="${n(cx)}" cy="${n(top)}" rx="${n(27 * u)}" ry="${n(5.2 * u)}" fill="${f.inside || f.dark}" stroke="${f.line}" stroke-width="${sw}"/>`
        + line(`M${X(-25.5)} ${Y(15)}Q${X(0)} ${Y(22)} ${X(25.5)} ${Y(15)}M${X(-11.5)} ${Y(57)}Q${X(0)} ${Y(60)} ${X(11.5)} ${Y(57)}M${X(-23)} ${Y(90)}Q${X(0)} ${Y(97)} ${X(23)} ${Y(90)}`, f.line, n(sw * 0.8))
        + range(5, (i) => circle(cx + (i - 2) * 9.2 * u, top + (26 - Math.abs(i - 2) * 1.2) * u, 1.8 * u, f.gem || f.light, `stroke="${f.line}" stroke-width="${n(sw * 0.6)}"`)).join('');
}
/** The host: a wafer with its edge and a plain cross. */
export function host(cx, cy, r, f, sw) {
    const k = r * 0.52; const w = r * 0.07;
    return circle(cx, cy, r, f.body, `stroke="${f.line}" stroke-width="${sw}"`) + circle(cx, cy, r * 0.88, 'none', `stroke="${f.line}" stroke-width="${n(sw * 0.6)}" opacity=".6"`)
        + path(`M${n(cx - w)} ${n(cy - k)}H${n(cx + w)}V${n(cy - k * 0.32)}H${n(cx + k * 0.72)}V${n(cy - k * 0.32 + 2 * w)}H${n(cx + w)}V${n(cy + k)}H${n(cx - w)}V${n(cy - k * 0.32 + 2 * w)}H${n(cx - k * 0.72)}V${n(cy - k * 0.32)}H${n(cx - w)}Z`, f.mark || f.line, 'none', 0, 'opacity=".8"');
}
