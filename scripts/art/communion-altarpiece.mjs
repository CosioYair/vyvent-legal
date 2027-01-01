/* Retablo: a gilded Mexican altarpiece. The niche is left open for the photograph. */
import { save, n, TAU, range, polar, g, flip, circle, path, line, wheat, grapes, vineLeaf, chalice, host, rng } from './communion-lib.mjs';

const L = '#3A170B'; const RED = '#9C2420'; const BLUE = '#1C5674'; const GREEN = '#2C6B57';
const DEFS = '<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9E29A"/><stop offset=".5" stop-color="#D9A545"/><stop offset="1" stop-color="#A66E20"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A6018"/><stop offset=".32" stop-color="#F6DA88"/><stop offset=".62" stop-color="#D29B3C"/><stop offset="1" stop-color="#85500F"/></linearGradient></defs>';
const A = 'url(#a)'; const B = 'url(#b)';
const box = (x, y, w, h, fill, sw = 1.3) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" stroke="${L}" stroke-width="${sw}"/>`;
const pearls = (x1, x2, y, r) => { const k = Math.floor((x2 - x1) / (r * 2.5)); return range(k + 1, (i) => circle(x1 + ((x2 - x1) * i) / k, y, r, '#FBEBB4', `stroke="${L}" stroke-width=".7"`)).join(''); };
/** A volute: a tapering scroll that curls inwards. */
const scroll = (x, y, s, dir, sw = 9) => { const p = (a, b) => `${n(x + a * s * dir)} ${n(y + b * s)}`; const d = `M${p(0, 0)}C${p(0.5, -0.1)} ${p(0.9, -0.5)} ${p(0.82, -0.85)}C${p(0.75, -1.15)} ${p(0.35, -1.15)} ${p(0.32, -0.85)}C${p(0.3, -0.62)} ${p(0.58, -0.58)} ${p(0.6, -0.78)}`; return line(d, L, sw + 2.6) + line(d, '#DDAA4A', sw) + line(d, '#FBE7A6', n(sw * 0.3), `transform="translate(${-dir * 1.2} -1.2)"`) + circle(x + 0.55 * s * dir, y - 0.8 * s, sw * 0.62, '#FBE7A6', `stroke="${L}" stroke-width="1"`); };
const acanthus = (x, y, s, a, fill) => { const p = (t, r) => polar(x, y, r * s, a + t).join(' '); let d = `M${p(-1.5, 0.14)}`; [-1, -0.5, 0, 0.5, 1].forEach((t, i) => { const r = 1 - Math.abs(t) * 0.36; d += `Q${p(t - 0.34, r * 0.72)} ${p(t, r)}Q${p(t + 0.2, r * 0.75)} ${p(t + 0.25, r * (i < 4 ? 0.52 : 0.2))}`; }); return path(`${d}L${p(1.5, 0.14)}Z`, fill, L, 1) + [-1, -0.5, 0, 0.5, 1].map((t) => line(`M${p(0, 0.08)}L${p(t, 0.76 - Math.abs(t) * 0.28)}`, L, 0.7, 'opacity=".6"')).join(''); };

/** Solomonic column: fat turns, a groove between them, a vine in the groove. */
function column(cx, top, bottom) {
    const turns = 5; const step = (bottom - top) / turns; const R = 22; const out = [`<rect x="${cx - R * 0.8}" y="${top}" width="${R * 1.6}" height="${bottom - top}" fill="#7A4A10"/>`];
    for (let i = 0; i < turns; i += 1) {
        const y = top + i * step; const up = 11;
        out.push(path(`M${cx - R} ${n(y + up + 5)}C${cx - R} ${n(y + 2)} ${cx + R * 0.7} ${n(y + 4)} ${cx + R} ${n(y - 3 + up * 0.4)}C${cx + R + 5} ${n(y + step * 0.36)} ${cx + R + 3} ${n(y + step * 0.7)} ${cx + R} ${n(y + step - 9)}C${cx + R * 0.4} ${n(y + step + 1)} ${cx - R * 0.8} ${n(y + step - 2)} ${cx - R} ${n(y + step + 4)}C${cx - R - 6} ${n(y + step * 0.72)} ${cx - R - 4} ${n(y + step * 0.42)} ${cx - R} ${n(y + up + 5)}Z`, B, L, 1.3));
        out.push(line(`M${cx - R + 5} ${n(y + step * 0.34)}Q${cx} ${n(y + step * 0.22)} ${cx + R - 5} ${n(y + step * 0.16)}M${cx - R + 4} ${n(y + step * 0.86)}Q${cx} ${n(y + step * 0.78)} ${cx + R - 4} ${n(y + step * 0.68)}`, '#7A4A10', 0.9, 'opacity=".7"'));
        out.push(vineLeaf(cx - 13, y + step * 0.64, 20, -0.3, GREEN, L, 0.8), grapes(cx + 9, y + step * 0.38, 22, { fills: ['#A32A34', '#B63B42'], line: L, sw: 0.7, shine: '#F5C1B8' }, i + 3, 8));
    }
    return [out.join(''), box(cx - 28, top - 26, 56, 7, A), acanthus(cx - 13, top + 2, 23, -1.95, A), acanthus(cx + 13, top + 2, 23, -1.2, A), acanthus(cx, top + 3, 24, -1.57, '#F0CC74'), box(cx - 25, top, 50, 5, A), box(cx - 25, bottom, 50, 6, A), box(cx - 28, bottom + 6, 56, 9, RED), box(cx - 31, bottom + 15, 62, 7, A)].join('');
}
const NICHE = 'M88 492V288A107 107 0 0 1 302 288V492Z';
const W = { grain: '#F0CC74', dark: '#A66E20', line: L, stalk: '#D9A545', sw: 0.9, bend: 0.6, stem: 26, ear: 46, size: 12, awns: 1.3, rows: 6 };
{
    const fans = range(9, (i) => { const a = Math.PI + ((i + 0.5) / 9) * Math.PI; const p1 = polar(195, 128, 54, a - 0.17); const p2 = polar(195, 128, 54, a + 0.17); const m = polar(195, 128, 66, a); return path(`M195 128L${p1.join(' ')}Q${m.join(' ')} ${p2.join(' ')}Z`, i % 2 ? '#FBEBB4' : '#E9BC5C', L, 1.1) + line(`M195 128L${polar(195, 128, 52, a).join(' ')}`, L, 0.6, 'opacity=".5"'); }).join('');
    const rosette = (x, y, r) => range(8, (i) => { const [px, py] = polar(x, y, r * 0.62, (i / 8) * TAU); return circle(px, py, r * 0.34, i % 2 ? '#F0CC74' : '#FBEBB4', `stroke="${L}" stroke-width=".8"`); }).join('') + circle(x, y, r * 0.38, RED, `stroke="${L}" stroke-width=".9"`);
    const half = [
        scroll(136, 132, 62, -1, 11), scroll(66, 140, 30, 1, 6),
        // urns over the columns
        path('M36 134H60L57 126Q66 116 62 104H34Q30 116 39 126Z', BLUE, L, 1.2), box(32, 99, 32, 6, A), ...[-0.55, 0, 0.55].map((t, i) => wheat(48, 99, -1.57 + t, { ...W, stem: 6, ear: i === 1 ? 44 : 36, bend: t * 0.8, size: 10 })), pearls(38, 58, 118, 1.8),
    ];
    save('altarpiece', 'retablo', 390, 580, [DEFS,
        // body behind everything, with the niche cut out
        path(`M10 160H380V500H10Z${NICHE}`, RED, L, 1.4, 'fill-rule="evenodd"'),
        ...[[99, 197], [291, 197]].map(([x, y], i) => [acanthus(x, y - 6, 34, i ? 2.36 : 0.78, A), rosette(x, y - 3, 12)].join('')),
        // the niche's own moulding
        line(NICHE.replace('Z', ''), L, 17), line(NICHE.replace('Z', ''), '#D9A545', 14), line(NICHE.replace('Z', ''), '#FBE7A6', 3, 'transform="translate(-1.6 -1.8)"'),
        ...range(15, (i) => { const [x, y] = polar(195, 288, 107, Math.PI + (i / 14) * Math.PI); return circle(x, y, 3, '#FFF4CF', `stroke="${L}" stroke-width=".8"`); }), ...range(8, (i) => [88, 302].map((x) => circle(x, 312 + i * 24, 3, '#FFF4CF', `stroke="${L}" stroke-width=".8"`)).join('')),
        path('M195 166L212 181Q210 200 195 208Q180 200 178 181Z', BLUE, L, 1.4), host(195, 185, 9, { body: '#FFFBEF', line: L, mark: '#A66E20' }, 0.9),
        column(43, 194, 476), flip(390, column(43, 194, 476)),
        // entablature, broken forward over each column
        box(4, 134, 382, 8, A), box(10, 142, 370, 16, BLUE), pearls(82, 308, 150, 3), box(6, 158, 378, 8, A), ...[8, 312].map((x) => box(x, 130, 70, 9, A) + box(x + 4, 139, 62, 20, GREEN) + box(x, 159, 70, 9, A) + rosette(x + 35, 149, 8)),
        // predella
        box(6, 498, 378, 8, A), box(10, 506, 370, 58, RED), box(2, 564, 386, 12, A), pearls(10, 380, 570, 2.6),
        path('M96 535Q108 512 140 516H250Q282 512 294 535Q282 558 250 554H140Q108 558 96 535Z', BLUE, '#E9BC5C', 3), path('M96 535Q108 512 140 516H250Q282 512 294 535Q282 558 250 554H140Q108 558 96 535Z', 'none', L, 0.8),
        ...[1, -1].map((s) => g(`translate(195 540) scale(${s} 1)`, [wheat(14, 6, -0.12, { ...W, stem: 14, ear: 52, bend: -0.35, size: 11 }), vineLeaf(10, 0, 18, 0.1, '#5F9A62', L, 0.7)])), grapes(195, 526, 26, { fills: ['#C4454C', '#A32A34'], line: L, sw: 0.7, shine: '#F9D0C8' }, 4, 13),
        ...[42, 348].map((x) => [box(x - 26, 511, 52, 48, GREEN), rosette(x, 535, 17)].join('')), ...[77, 313].map((x) => line(`M${x} 512V558`, '#E9BC5C', 3)),
        // pediment: the shell between two volutes, and the cross
        half.join(''), flip(390, half), path('M136 134Q135 76 195 66Q255 76 254 134Z', RED, L, 1.3), fans, path('M139 132H251V136H139Z', A, L, 1.1), circle(195, 128, 9, '#FFF4CF', `stroke="${L}" stroke-width="1.2"`),
        ...range(11, (i) => { const a = Math.PI + (i / 10) * Math.PI; return line(`M${polar(195, 52, 20, a).join(' ')}L${polar(195, 52, i % 2 ? 30 : 38, a).join(' ')}`, '#E9BC5C', 2); }), path('M191 14H199V30H214V38H199V66H191V38H176V30H191Z', A, L, 1.3),
    ]);
    // left leaf of the niche's doors: 107 × 311
    save('altarpiece', 'puerta', 107, 311, [DEFS, '<path d="M0 311V107A107 107 0 0 1 107 0V311Z" fill="#143F57"/>', line('M4 307V107A103 103 0 0 1 103 4V307Z', '#E0B04F', 6), line('M8.5 302.5V107A98.5 98.5 0 0 1 98.5 9V302.5Z', L, 0.9),
        ...range(26, (i) => { const r = rng(i + 40); const x = 18 + r() * 74; const y = 34 + r() * 256; return Math.hypot(107 - x, Math.min(0, y - 107)) < 84 ? path(`M${n(x)} ${n(y - 4)}L${n(x + 1)} ${n(y - 1)}L${n(x + 4)} ${n(y)}L${n(x + 1)} ${n(y + 1)}L${n(x)} ${n(y + 4)}L${n(x - 1)} ${n(y + 1)}L${n(x - 4)} ${n(y)}L${n(x - 1)} ${n(y - 1)}Z`, '#E9C46F', 'none', 0, 'opacity=".75"') : ''; }),
        line('M54 292Q40 240 58 190T56 92', '#E0B04F', 2.4), wheat(56, 100, -1.45, { ...W, stem: 4, ear: 52, bend: 0.25, size: 13 }), vineLeaf(50, 234, 34, 2.7, '#5F9A62', L, 0.9), vineLeaf(57, 196, 34, -0.3, '#4C8A63', L, 0.9), vineLeaf(58, 140, 30, 2.9, '#5F9A62', L, 0.9), vineLeaf(48, 270, 30, 0.2, '#4C8A63', L, 0.9), grapes(66, 214, 44, { fills: ['#C4454C', '#A32A34'], line: L, sw: 0.8, shine: '#F9D0C8' }, 8, 16), grapes(42, 156, 36, { fills: ['#C4454C', '#A32A34'], line: L, sw: 0.8, shine: '#F9D0C8' }, 5, 14)]);
    save('altarpiece', 'escudo', 120, 120, [DEFS, ...range(24, (i) => { const a = (i / 24) * TAU; return path(`M${polar(60, 60, 40, a - 0.09).join(' ')}L${polar(60, 60, i % 2 ? 53 : 59, a).join(' ')}L${polar(60, 60, 40, a + 0.09).join(' ')}Z`, '#E9BC5C', L, 0.8); }), circle(60, 60, 42, A, `stroke="${L}" stroke-width="1.4"`), circle(60, 60, 34, RED, `stroke="${L}" stroke-width="1.2"`), ...range(26, (i) => { const [x, y] = polar(60, 60, 38, (i / 26) * TAU); return circle(x, y, 1.7, '#FFF4CF'); })]);
}
/* Estofado: gold scratched through red paint. */
save('altarpiece', 'estofado', 96, 96, ['<rect width="96" height="96" fill="#6E1715"/>', ...[[0, 0], [96, 0], [0, 96], [96, 96], [48, 48]].map(([x, y]) => g(`translate(${x} ${y})`, [...range(4, (i) => g(`rotate(${i * 90})`, [line('M0 -9C10 -14 10 -30 0 -34C-10 -30 -10 -14 0 -9M7 -7C22 -8 26 -20 18 -24C12 -26 9 -19 15 -17', '#B98232', 1.1), circle(0, -22, 1.8, '#B98232')])), circle(0, 0, 4, 'none', 'stroke="#B98232" stroke-width="1.1"')]))]);
/* A carved gold cornice for section edges. */
save('altarpiece', 'cornisa', 60, 30, [DEFS, '<rect width="60" height="6" fill="#E9BC5C"/><rect y="6" width="60" height="13" fill="#143F57"/><rect y="19" width="60" height="5" fill="#D9A545"/><path d="M0 6H60M0 19H60M0 24H60" stroke="#3A170B" stroke-width="1"/>', ...[0, 20, 40, 60].map((x) => circle(x, 12.5, 3.6, '#F0CC74', `stroke="${L}" stroke-width=".8"`)), ...[10, 30, 50].map((x) => path(`M${x} 8.5L${x + 3} 12.5L${x} 16.5L${x - 3} 12.5Z`, '#C4454C', L, 0.7)), ...range(6, (i) => `<rect x="${i * 10 + 2}" y="24" width="6" height="5" fill="#B57C28" stroke="${L}" stroke-width=".8"/>`)]);
{
    const big = { ...W, sw: 3, stem: 330, ear: 330, size: 74, bend: 0.35 }; const G = { fills: ['#A32A34', '#8C2030'], line: L, sw: 3, shine: '#F9D0C8' };
    save('altarpiece', 'hero-default', 1080, 1920, ['<defs><radialGradient id="r" cx=".5" cy=".36" r=".75"><stop offset="0" stop-color="#3D8BA5"/><stop offset=".55" stop-color="#1C5674"/><stop offset="1" stop-color="#0F3245"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#r)"/>',
        ...range(90, (i) => { const r = rng(i + 7); const x = r() * 1080; const y = r() * 1920; const s = 8 + r() * 10; return path(`M${n(x)} ${n(y - s)}L${n(x + s * 0.24)} ${n(y - s * 0.24)}L${n(x + s)} ${n(y)}L${n(x + s * 0.24)} ${n(y + s * 0.24)}L${n(x)} ${n(y + s)}L${n(x - s * 0.24)} ${n(y + s * 0.24)}L${n(x - s)} ${n(y)}L${n(x - s * 0.24)} ${n(y - s * 0.24)}Z`, '#E9C46F', 'none', 0, 'opacity=".7"'); }),
        path(range(40, (i) => { const a = (i / 40) * TAU; return `M${polar(540, 640, 180, a - 0.045).join(' ')}L${polar(540, 640, i % 2 ? 330 : 420, a).join(' ')}L${polar(540, 640, 180, a + 0.045).join(' ')}Z`; }).join(''), '#EBC062', L, 2.4), host(540, 640, 190, { body: '#FFFBEF', line: L, mark: '#C9973A' }, 5),
        ...[-1, 1].flatMap((s) => [0, 1].map((i) => g(`translate(540 1450) scale(${s} 1)`, wheat(60 + i * 40, 40, -1.2 + i * 0.3, big)))), ...[-1, 1].map((s) => g(`translate(540 1330) scale(${s} 1)`, [vineLeaf(120, 100, 190, 0.6, '#4C8A63', L, 3), vineLeaf(260, 60, 170, -0.2, '#5F9A62', L, 3), grapes(250, 60, 280, G, s + 7, 24)])), chalice(540, 890, 640, { body: '#E6B854', dark: '#8F5A17', light: '#FFF3C4', line: L, gem: '#A3262B', inside: '#5E1420' }, 5)]);
}
