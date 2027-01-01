/* Tiara — everything is one gold line on ivory. */
import { dot, line, n, range, save } from './quince-lib.mjs';

const D = 'tiara'; const GOLD = '#B8913F';
const GRAD = '<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1080" y2="0"><stop offset="0" stop-color="#C9A55A"/><stop offset=".3" stop-color="#A67C2D"/><stop offset=".5" stop-color="#D9BB74"/><stop offset=".7" stop-color="#A67C2D"/><stop offset="1" stop-color="#C9A55A"/></linearGradient></defs>';
{ // enters from the left edge, crosses itself into a crown, leaves to the right
    const H = 440; const base = 390; const arcY = (x) => base - 46 * (1 - ((x - 540) / 330) ** 2);
    const peaks = [[250, 130], [345, 190], [440, 236], [540, 292], [640, 236], [735, 190], [830, 130]];
    let d = `M0 ${base + 8}C80 ${base + 34} 150 ${base + 20} 210 ${base}`;
    peaks.forEach(([x, h], i) => {
        const y0 = arcY(x); const top = y0 - h; const w = 47; const loop = h * 0.09 + 7; const mid = i < 6 ? (x + peaks[i + 1][0]) / 2 : 0;
        const k = h * 0.013; const [px, py] = i ? [(x + peaks[i - 1][0]) / 2 - 15, arcY((x + peaks[i - 1][0]) / 2) - 22] : [0, 0];
        // rises on a curve, loops round a drop at the top, comes down across its neighbour
        d += `C${i ? `${n(px + 19 * k)} ${n(py - 36 * k)}` : `236 ${base - 10}`} ${n(x - w * 0.62)} ${n(top + loop * 2 + h * 0.2)} ${x} ${n(top + loop * 2)}C${n(x + loop * 1.35)} ${n(top + loop * 1.05)} ${n(x + loop * 0.8)} ${n(top - loop * 0.4)} ${x} ${n(top - loop * 0.4)}C${n(x - loop * 0.8)} ${n(top - loop * 0.4)} ${n(x - loop * 1.35)} ${n(top + loop * 1.05)} ${x} ${n(top + loop * 2)}`;
        const by = arcY(mid) - 22;
        d += i < 6 ? `C${n(x + w * 0.62)} ${n(top + loop * 2 + h * 0.2)} ${n(mid + 15 - 19 * k)} ${n(by - 36 * k)} ${n(mid + 15)} ${n(by)}C${n(mid + 32)} ${n(by + 32)} ${n(mid - 32)} ${n(by + 32)} ${n(mid - 15)} ${n(by)}`
            : `C${n(x + w * 0.62)} ${n(top + loop * 2 + h * 0.2)} 844 ${base - 10} 870 ${base}`;
    });
    d += `C930 ${base + 20} 1000 ${base + 34} 1080 ${base + 8}`;
    const band = (dy) => 'M' + range(41, (i) => { const x = 210 + i * 16.5; return `${n(x)} ${n(arcY(x) + dy)}`; }).join('L');
    save(D, 'crown.svg', 1080, H, [GRAD, line(d, 'url(#g)', 3.6), line(band(24), 'url(#g)', 3.6), line(band(38), 'url(#g)', 1.8),
        ...peaks.map(([x, h]) => { const loop = h * 0.09 + 7; const y = arcY(x) - h; return dot(x, y + loop * 0.6, loop * 0.34, GOLD) + line(`M${x} ${n(y + loop * 2 + 4)}v${n(h * 0.2)}`, 'url(#g)', 1.8) + dot(x, y + loop * 2 + 10 + h * 0.2, 5.4, GOLD) + dot(x, y + loop * 2 + 22 + h * 0.2, 3, GOLD); }),
        ...range(20, (i) => { const x = 240 + i * 31.6; return dot(x, arcY(x) + 31, 2.6, GOLD); })]);
}
{ // the divider: the same line, one small loop
    save(D, 'thread.svg', 320, 60, [line('M0 40C60 48 110 44 140 38C168 32 178 10 160 10C142 10 152 32 180 38C210 44 260 48 320 40', '#B8913F', 1.8), dot(160, 20, 2.6, GOLD)]);
}
{ // the gown, also in one line
    const out = [GRAD, '<rect width="1080" height="1920" fill="#FBF8F1"/>'];
    const L = (d, w = 4.4) => out.push(line(d, 'url(#g)', w));
    const cx = 540; const top = 560; const waist = 890; const hem = 1640;
    // bodice: sweetheart, shoulders fall into sleeves
    L(`M${cx - 122} ${top + 66}C${cx - 118} ${top + 10} ${cx - 34} ${top + 6} ${cx} ${top + 64}C${cx + 34} ${top + 6} ${cx + 118} ${top + 10} ${cx + 122} ${top + 66}C${cx + 118} ${top + 190} ${cx + 74} ${waist - 70} ${cx + 70} ${waist}C${cx + 40} ${waist + 34} ${cx + 14} ${waist + 48} ${cx} ${waist + 62}C${cx - 14} ${waist + 48} ${cx - 40} ${waist + 34} ${cx - 70} ${waist}C${cx - 74} ${waist - 70} ${cx - 118} ${top + 190} ${cx - 122} ${top + 66}`);
    for (const s of [-1, 1]) {
        L(`M${cx + s * 122} ${top + 66}C${cx + s * 170} ${top - 10} ${cx + s * 236} ${top + 30} ${cx + s * 232} ${top + 96}C${cx + s * 230} ${top + 140} ${cx + s * 170} ${top + 160} ${cx + s * 116} ${top + 126}`);
        L(`M${cx + s * 134} ${top + 86}C${cx + s * 170} ${top + 40} ${cx + s * 214} ${top + 60} ${cx + s * 214} ${top + 104}`, 2.4);
        L(`M${cx + s * 60} ${top + 40}C${cx + s * 74} ${top + 170} ${cx + s * 40} ${waist - 90} ${cx + s * 30} ${waist + 28}`, 2.4);
        // skirt
        L(`M${cx + s * 70} ${waist}C${cx + s * 190} ${waist + 60} ${cx + s * 380} ${waist + 330} ${cx + s * 446} ${hem - 60}`);
    }
    L(`M${cx} ${top + 64}V${waist + 62}`, 2.4);
    range(7, (i) => { const y = top + 100 + i * 36; const w = 13 - i * 0.9; L(`M${cx - w} ${y}L${cx + w} ${y + 24}M${cx + w} ${y}L${cx - w} ${y + 24}`, 2.4); });
    // hem: one scalloped wave
    const hemAt = (t) => [cx - 446 + 892 * t, hem - 60 + Math.sin(t * Math.PI) * 74];
    let d = `M${hemAt(0).map(n).join(' ')}`; range(9, (i) => { const a = hemAt((i + 0.5) / 9); const b = hemAt((i + 1) / 9); d += `Q${n(a[0])} ${n(a[1] + 44)} ${n(b[0])} ${n(b[1])}`; }); L(d);
    // pleats from waist to each scallop, overskirt swags with bows
    range(8, (i) => { const t = (i + 1) / 9; const [x, y] = hemAt(t); const w = (t - 0.5) * 2; L(`M${n(cx + w * 62)} ${n(waist + 40 * (1 - Math.abs(w)) + 6)}C${n(cx + w * 190)} ${n(waist + 190)} ${n(x - w * 34)} ${n(y - 260)} ${n(x)} ${n(y)}`, 2.4); });
    const sw = (t, k) => { const w = (t - 0.5) * 2; return [cx + w * (90 + k * 336), waist + 60 + k * 420 + (1 - w * w) * 60]; };
    for (const k of [0.42, 0.8]) { const count = 5; let s = `M${sw(0, k).map(n).join(' ')}`; range(count, (i) => { const m = sw((i + 0.5) / count, k); const e = sw((i + 1) / count, k); s += `Q${n(m[0])} ${n(m[1] + 74)} ${n(e[0])} ${n(e[1])}`; }); L(s, 3.4); range(count - 1, (i) => { const [x, y] = sw((i + 1) / count, k); L(`M${n(x)} ${n(y)}c-30 -30 -46 6 0 0c46 6 30 -30 0 0m0 0l-12 34m12 -34l12 34`, 3); }); }
    // the line goes on, both ways
    L(`M${n(hemAt(0)[0])} ${n(hemAt(0)[1])}C60 1610 40 1650 0 1660M${n(hemAt(1)[0])} ${n(hemAt(1)[1])}C1020 1610 1040 1650 1080 1660`);
    save(D, 'hero-default.svg', 1080, 1920, out);
}
