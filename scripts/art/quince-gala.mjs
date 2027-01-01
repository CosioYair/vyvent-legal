/* Gran gala — a velvet stage: curtain, pelmet, fringe, ballroom. */
import { FREE, TAU, dot, g, line, n, path, poly, polar, ramp, range, rng, save } from './quince-lib.mjs';

const D = 'gala';
const VELVET = ['#03231B', '#07392B', '#0C5340', '#14735A', '#2A9474'];
const GOLD = ['#7A5316', '#B9862F', '#E6C36A', '#FFF0B8', '#D9AC4B', '#8F6420'];

/** Velvet in folds: strips whose brightness follows a wave, `width(y)` wide. */
function drape(W, H, folds, strips, width, seed, bottom = () => H, steps = 14) {
    const r = rng(seed); const phase = range(folds + 2, () => 0.75 + r() * 0.5); const out = [];
    for (let i = 0; i < strips; i += 1) {
        const t = i / strips; const u = (i + 1.35) / strips; const f = t * folds; const k = phase[Math.floor(f)];
        const s = Math.max(0, 0.5 + 0.5 * Math.sin((f % 1) * TAU - 0.9) * k);
        const pts = [];
        for (let j = 0; j <= steps; j += 1) { const y = (j / steps) * bottom(t); pts.push([width(y, t), y]); }
        for (let j = steps; j >= 0; j -= 1) { const y = (j / steps) * bottom(u); pts.push([width(y, Math.min(1, u)), y]); }
        out.push(path(poly(pts), ramp(VELVET, s ** 1.5 * 0.92 + 0.04)));
    }
    return out;
}
/** Bullion fringe hanging from a curve. */
function fringe(x0, x1, yAt, len, step, seed) {
    const r = rng(seed); const out = [];
    for (let x = x0; x < x1; x += step) { const y = yAt(x); const l = len * (0.94 + r() * 0.1); out.push(`<path d="M${n(x)} ${n(y)}v${n(l)}" stroke="${ramp(GOLD, r())}" stroke-width="${n(step * 0.98)}" stroke-linecap="round"/>`); }
    const curve = (dy) => 'M' + range(41, (i) => { const x = x0 + ((x1 - x0) * i) / 40; return `${n(x)} ${n(yAt(x) + dy)}`; }).join('L');
    out.push(line(curve(0), '#7A5316', len * 0.36), line(curve(-len * 0.04), '#E6C36A', len * 0.2), line(curve(-len * 0.08), '#FFF0B8', len * 0.05));
    return out;
}

{ // one closed half; the other is mirrored in CSS
    const W = 400; const H = 900; const hem = (x) => 846 + Math.sin((x / W) * 8 * TAU - 0.9) * 5;
    save(D, 'curtain.svg', W, H, [
        '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#010E0A" stop-opacity=".75"/><stop offset=".25" stop-color="#010E0A" stop-opacity=".1"/><stop offset=".8" stop-color="#010E0A" stop-opacity="0"/><stop offset="1" stop-color="#010E0A" stop-opacity=".45"/></linearGradient></defs>',
        ...drape(W, 0, 8, 96, (y, t) => t * W, 4, () => 850, 1), `<rect width="${W}" height="850" fill="url(#s)"/>`,
        ...fringe(0, W + 2, hem, 44, 3.2, 8),
    ], FREE);
}
{ // the curtain drawn aside and tied
    const W = 260; const H = 900; const tie = 590;
    const span = (y) => { const a = 250 * (1 - 0.8 * Math.min(1, y / tie) ** 2.3); if (y <= tie) return a; const u = (y - tie) / (H - tie); return 50 + 76 * Math.sin(Math.min(1, u * 1.15) * Math.PI / 2); };
    save(D, 'swag.svg', W, H, [
        '<defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#010E0A" stop-opacity=".55"/><stop offset=".5" stop-color="#010E0A" stop-opacity="0"/></linearGradient></defs>',
        ...drape(W, H, 7, 84, (y, t) => t * span(y) , 12, () => 850, 22),
        path(poly([[0, 0], ...range(40, (i) => [span((i / 39) * 850), (i / 39) * 850]), [0, 850]]), 'url(#s)', 'opacity=".55"'),
        ...fringe(0, 127, () => 848, 44, 3.2, 3),
        path(`M0 ${tie - 26}Q34 ${tie - 18} 60 ${tie - 26}Q66 ${tie} 58 ${tie + 22}Q30 ${tie + 32} 0 ${tie + 24}Z`, '#8F6420'), path(`M0 ${tie - 20}Q34 ${tie - 12} 58 ${tie - 20}Q62 ${tie} 56 ${tie + 14}Q30 ${tie + 24} 0 ${tie + 16}Z`, '#E6C36A'),
        ...range(9, (i) => line(`M${i * 7} ${tie - 16}l-9 34`, '#A9772A', 1.6)),
        line(`M50 ${tie + 6}q16 22 10 46`, '#D9AC4B', 5), dot(60, tie + 56, 10, '#E6C36A'), dot(57, tie + 53, 3.4, '#FFF0B8'), ...range(9, (i) => line(`M${52 + i * 2} ${tie + 64}l${n((i - 4) * 1.3)} 46`, ramp(GOLD, (i * 0.37) % 1), 2.4)),
    ], FREE);
}
{ // pelmet: three swags
    const W = 900; const H = 200; const out = ['<rect width="900" height="46" fill="#07392B"/>'];
    const swag = (cx, w, h, seed) => {
        const r = rng(seed); const rows = 15; const s = [];
        for (let i = rows; i >= 0; i -= 1) { const k = i / rows; const y = 34 + (h - 34) * k; const half = (w / 2) * (0.9 + 0.1 * k); const v = 0.5 + 0.5 * Math.sin(k * TAU * 3.4 + r() * 0.5); s.push(path(`M${n(cx - half)} 26Q${cx} ${n(y * 2 - 26)} ${n(cx + half)} 26Z`, ramp(VELVET, 0.1 + v * 0.72))); }
        const at = (x) => { const t = (x - (cx - w / 2)) / w; return 26 + (h - 26) * 4 * t * (1 - t); };
        return [...fringe(cx - w / 2, cx + w / 2, at, 24, 3, seed), ...s, line('M' + range(41, (i) => { const x = cx - w / 2 + (w * i) / 40; return `${n(x)} ${n(at(x))}`; }).join('L'), '#B9862F', 7), line('M' + range(41, (i) => { const x = cx - w / 2 + (w * i) / 40; return `${n(x)} ${n(at(x) - 1.5)}`; }).join('L'), '#FFF0B8', 1.8)];
    };
    out.push(...swag(150, 320, 132, 5), ...swag(750, 320, 132, 6), ...swag(450, 320, 150, 7));
    for (const x of [0, 300, 600, 900]) out.push(...range(11, (i) => line(`M${x - 16 + i * 3.2} 70l${n((i - 5) * 0.9)} 58`, ramp(GOLD, (i * 0.41) % 1), 3)), path(`M${x - 14} 40h28l5 30h-38Z`, '#B9862F'), dot(x, 38, 15, '#8F6420'), dot(x, 37, 12, '#E6C36A'), dot(x - 3, 33, 4, '#FFF0B8'));
    out.push('<rect width="900" height="26" fill="#7A5316"/><rect y="3" width="900" height="16" fill="#D9AC4B"/><rect y="5" width="900" height="4" fill="#FFF0B8"/>', ...range(46, (i) => dot(i * 20, 13, 4.6, '#8F6420') + dot(i * 20 - 0.8, 12, 3, '#FFF0B8')));
    save(D, 'pelmet.svg', W, H, out);
}
save(D, 'fringe.svg', 200, 46, fringe(0, 201, () => 7, 34, 3.2, 2));
{ // gilded medallion for the initial
    const r = rng(3);
    save(D, 'medallion.svg', 240, 240, [
        '<defs><radialGradient id="a" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".4" stop-color="#E0B655"/><stop offset="1" stop-color="#7A5316"/></radialGradient><radialGradient id="b" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#14735A"/><stop offset="1" stop-color="#03231B"/></radialGradient></defs>',
        ...range(44, (i) => { const [x, y] = polar(120, 120, 99, (i / 44) * TAU); return g(`rotate(${n((i / 44) * 360 + 42)} ${x} ${y})`, `<ellipse cx="${x}" cy="${y}" rx="7" ry="13.5" fill="${ramp(['#D9AC4B', '#F0CF7C', '#B9862F'], r())}" stroke="#7A5316" stroke-width="1.2"/>`, `<path d="M${n(x - 2)} ${n(y - 8)}v11" stroke="#FFF0B8" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`); }),
        dot(120, 120, 92, '#7A5316'), dot(120, 120, 88, 'url(#a)'), dot(120, 120, 72, '#7A5316'), dot(120, 120, 69, 'url(#b)'),
        ...range(40, (i) => { const [x, y] = polar(120, 120, 80, (i / 40) * TAU); return dot(x, y, 3.4, '#8F6420') + dot(x - 0.7, y - 0.8, 2.2, '#FFF3C4'); }),
        '<circle cx="120" cy="120" r="62" fill="none" stroke="#D9AC4B" stroke-width="1.4"/>',
    ]);
}
{ // the ballroom
    const r = rng(41); const out = [
        '<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#062A20"/><stop offset="1" stop-color="#0F5A45"/></linearGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3CC"/><stop offset=".6" stop-color="#F3C873"/><stop offset="1" stop-color="#C98E3C"/></linearGradient><radialGradient id="h"><stop offset="0" stop-color="#FFF1BF" stop-opacity=".95"/><stop offset=".35" stop-color="#F6CE7A" stop-opacity=".42"/><stop offset="1" stop-color="#F6CE7A" stop-opacity="0"/></radialGradient><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".45"/><stop offset=".8" stop-color="#FFE7A8" stop-opacity="0"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9BE6C"/><stop offset=".45" stop-color="#8A6A35"/><stop offset="1" stop-color="#0B2F26"/></linearGradient></defs>',
        '<rect width="1080" height="1920" fill="url(#w)"/>'];
    const arch = (cx, w, top, bot, fill) => path(`M${cx - w / 2} ${bot}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${bot}Z`, fill);
    for (const [cx, w] of [[210, 250], [540, 290], [870, 250]]) {
        const top = cx === 540 ? 560 : 620;
        out.push(arch(cx, w + 56, top - 28, 1240, '#8F6420'), arch(cx, w + 44, top - 22, 1240, '#D9AC4B'), arch(cx, w + 22, top - 11, 1240, '#07392B'), arch(cx, w, top, 1240, 'url(#l)'));
        out.push(...[-1, 0, 1].map((k) => line(`M${cx + k * w * 0.25} ${top + (k ? 24 : 0)}V1240`, '#8F6420', 5)), ...[0.32, 0.55, 0.78].map((k) => line(`M${cx - w / 2} ${n(top + (1240 - top) * k)}h${w}`, '#8F6420', 5)));
        out.push(...[-1, 1].map((s) => path(`M${cx + s * w / 2} ${top + 90}Q${cx + s * w * 0.42} ${top + 330} ${cx + s * w * 0.5} ${top + 400}L${cx + s * w * 0.36} 1240H${cx + s * w / 2}Z`, '#0C5340')), dot(cx, top - 24, 20, '#E6C36A'), dot(cx - 5, top - 30, 6, '#FFF3C4'));
    }
    for (const x of [48, 375, 705, 1032]) { out.push(`<rect x="${x - 24}" y="560" width="48" height="680" fill="#0B4A39"/>`, ...[-13, 0, 13].map((d) => line(`M${x + d} 600V1200`, '#14735A', 4)), path(`M${x - 40} 560h80l-14 40h-52Z`, '#D9AC4B'), path(`M${x - 38} 1240h76l-12 -36h-52Z`, '#D9AC4B')); }
    out.push('<rect y="500" width="1080" height="16" fill="#D9AC4B"/><rect y="522" width="1080" height="5" fill="#8F6420"/>');
    out.push('<rect y="1240" width="1080" height="680" fill="url(#f)"/>');
    for (let i = -9; i <= 9; i += 1) out.push(line(`M${540 + i * 62} 1240L${540 + i * 260} 1920`, '#6B4C1E', 2.5, 'opacity=".5"'));
    for (let i = 0; i < 9; i += 1) out.push(line(`M0 ${n(1240 + i * i * 9 + i * 12)}H1080`, '#6B4C1E', 2.5, 'opacity=".45"'));
    for (const [cx, w] of [[210, 230], [540, 280], [870, 230]]) out.push(path(`M${cx - w / 2} 1246H${cx + w / 2}L${540 + (cx - 540) * 1.9 + w * 0.8} 1920H${540 + (cx - 540) * 1.9 - w * 0.8}Z`, 'url(#p)'));
    // chandelier
    out.push('<circle cx="540" cy="620" r="470" fill="url(#h)"/>', line('M540 0V330', '#B9862F', 8), line('M540 0V330', '#FFF0B8', 2));
    const tier = (y, R, k, count) => {
        const ry = R * 0.2; const o = [`<ellipse cx="540" cy="${y}" rx="${R}" ry="${n(ry)}" fill="none" stroke="#8F6420" stroke-width="13"/><ellipse cx="540" cy="${y - 2}" rx="${R}" ry="${n(ry)}" fill="none" stroke="#F0CF7C" stroke-width="6"/>`];
        for (let i = 0; i < count; i += 1) { const a = (i / count) * TAU + 0.12; const x = 540 + Math.cos(a) * R; const yy = y + Math.sin(a) * ry; o.push(`<rect x="${n(x - 5)}" y="${n(yy - 52)}" width="10" height="46" rx="2" fill="#FFF8E4"/>`, `<ellipse cx="${n(x)}" cy="${n(yy - 6)}" rx="14" ry="5" fill="#E6C36A"/>`, dot(x, yy - 66, 34, 'url(#h)'), path(`M${n(x)} ${n(yy - 84)}q11 17 0 30q-11 -13 0 -30Z`, '#FFFBE6')); }
        for (let i = 0; i < k; i += 1) { const a = (i / k) * TAU; const x = 540 + Math.cos(a) * R; const yy = y + Math.sin(a) * ry; for (let j = 0; j < 4; j += 1) o.push(path(`M${n(x)} ${n(yy + 12 + j * 15)}l5 7l-5 9l-5 -9Z`, r() > 0.4 ? '#FFFFFF' : '#CDEBDD', `opacity="${n(0.6 + r() * 0.4)}"`)); }
        return o;
    };
    const strands = (y0, R0, y1, R1) => range(22, (i) => { const a = (i / 22) * TAU; const x0 = 540 + Math.cos(a) * R0; const x1 = 540 + Math.cos(a) * R1; return line(`M${n(x0)} ${n(y0 + Math.sin(a) * R0 * 0.2)}Q${n((x0 + x1) / 2)} ${n(Math.max(y0, y1) + 34)} ${n(x1)} ${n(y1 + Math.sin(a) * R1 * 0.2)}`, i % 2 ? '#FFFFFF' : '#F6DE9B', 3, 'stroke-dasharray="1 8" opacity=".9"'); });
    out.push(path('M516 320h48l22 50l-46 40l-46 -40Z', '#D9AC4B'), ...strands(350, 40, 470, 170), ...tier(470, 170, 26, 10), ...strands(490, 120, 610, 290), ...tier(610, 290, 44, 16), ...strands(620, 260, 740, 60), ...range(5, (i) => dot(540, 742 + i * 18, 17 - i * 3, i % 2 ? '#FFFFFF' : '#CDEBDD', 'opacity=".9"')));
    save(D, 'hero-default.svg', 1080, 1920, out);
}
