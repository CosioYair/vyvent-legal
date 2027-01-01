/* AUTHORING ONLY — draws the shapes of birthday_cinema: `node scripts/art/birthday-cinema.mjs`. */
import { TAU, defs, lin, n, polar, rad, rng, save, star } from './birthday-kit.mjs';

const RED = ['#2E060D', '#5A0F1C', '#8C1A2A', '#B52B37']; const GOLD = ['#8A5A17', '#E9B44C', '#FFE3A0']; const CREAM = '#FFF3D8'; const INK = '#3A0A12';
const dir = 'cinema';
const gold = lin('g', [[0, GOLD[2]], [0.45, GOLD[1]], [1, GOLD[0]]]);

/* A pair of curtains, tied back, with the light of the screen between them. */
{
    const pleat = lin('p', [[0, RED[0]], [0.3, RED[2]], [0.5, RED[3]], [0.72, RED[1]], [1, RED[0]]], 1, 0);
    const half = () => {
        let out = '';
        for (let i = 5; i >= 0; i -= 1) {
            const a = i * 66 - 10; const b = a + 74; const tie = (v) => n(v * 0.43); const foot = (v) => n(v * 0.66);
            out += `<path d="M${a} -10C${a + 6} 300 ${tie(a) + 40} 470 ${tie(a)} 640C${tie(a) + 6} 760 ${foot(a)} 860 ${foot(a)} 1010H${foot(b)}C${foot(b)} 860 ${tie(b) + 6} 760 ${tie(b)} 640C${tie(b) + 40} 470 ${b + 6} 300 ${b} -10Z" fill="url(#p)"/>`;
        }
        return out + `<path d="M-10 622Q90 672 178 628L180 652Q90 700 -10 650Z" fill="url(#g)"/>`;
    };
    save(dir, 'curtain.svg', 800, 1000, [
        defs(pleat, gold, rad('l', [[0, '#7A1826'], [0.6, '#4A0B17'], [1, '#2E060D']], 0.5, 0.42, 0.62)),
        '<rect width="800" height="1000" fill="url(#l)"/>',
        ...Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * TAU; const [x1, y1] = polar(400, 420, 900, a); const [x2, y2] = polar(400, 420, 900, a + 0.14); return `<path d="M400 420L${x1} ${y1}L${x2} ${y2}Z" fill="${GOLD[1]}" opacity=".07"/>`; }),
        half(), `<g transform="translate(800 0) scale(-1 1)">${half()}</g>`,
    ], ' preserveAspectRatio="none"');
}

/* The scalloped valance, one tile wide, with its gold fringe. */
{
    const W = 200; let fringe = '';
    for (let i = 0; i <= 25; i += 1) { const x = i * 8; const y = 62 + 46 * Math.sin((x / W) * Math.PI); fringe += `<path d="M${x} ${n(y - 4)}v20" stroke="${i % 2 ? GOLD[1] : GOLD[2]}" stroke-width="4.4" stroke-linecap="round"/>`; }
    save(dir, 'valance.svg', W, 130, [
        defs(lin('v', [[0, RED[0]], [0.25, RED[2]], [0.5, RED[3]], [0.75, RED[2]], [1, RED[0]]], 1, 0)),
        fringe, `<path d="M0 0H${W}V62Q${W / 2} 154 0 62Z" fill="url(#v)"/>`,
        ...[0.3, 0.5, 0.7].map((k) => `<path d="M${W * k} 0Q${n(W * (0.5 + (k - 0.5) * 0.7))} 60 ${n(W * (0.5 + (k - 0.5) * 0.5))} ${k === 0.5 ? 100 : 92}" stroke="${RED[0]}" stroke-width="3" fill="none" opacity=".45"/>`),
        `<path d="M0 62Q${W / 2} 154 ${W} 62" fill="none" stroke="${GOLD[1]}" stroke-width="5"/>`,
    ]);
}

/* The crown over the marquee: a deco fan with its steps. */
{
    let rays = '';
    for (let i = 0; i < 13; i += 1) { const a = Math.PI + ((i + 0.5) / 13) * Math.PI; const [x, y] = polar(400, 210, 188, a); const [p, q] = polar(400, 210, 92, a); rays += `<path d="M${p} ${q}L${x} ${y}" stroke="url(#g)" stroke-width="${i % 2 ? 9 : 15}" stroke-linecap="round"/>`; }
    const step = (x, w, h) => `<rect x="${x}" y="${210 - h}" width="${w}" height="${h}" rx="5" fill="url(#g)"/><rect x="${x + 7}" y="${217 - h}" width="${w - 14}" height="${h}" rx="3" fill="${RED[1]}"/>`;
    save(dir, 'crown.svg', 800, 210, [defs(gold), step(92, 616, 34), step(152, 496, 66), step(204, 392, 96),
        `<path d="M196 210A204 204 0 0 1 604 210Z" fill="${RED[0]}" stroke="url(#g)" stroke-width="8"/>`, rays,
        `<path d="M318 210A82 82 0 0 1 482 210Z" fill="url(#g)"/>`, star(400, 180, 34, 14, 5, -Math.PI / 2, `fill="${RED[1]}"`)]);
}

const kernel = (x, y, s, r) => { const a = n(r() * 360); return `<g transform="translate(${n(x)} ${n(y)}) rotate(${a}) scale(${n(s)})"><path d="M-6 -30C14 -44 34 -26 28 -8C46 0 40 28 20 26C14 44 -14 42 -18 26C-40 28 -44 2 -28 -6C-34 -24 -20 -36 -6 -30Z" fill="#FFF0C4"/><path d="M-22 22C-10 40 14 42 20 26C34 27 42 12 36 2C34 16 22 20 14 14C8 28 -10 30 -22 22Z" fill="#F2C766"/><path d="M-14 -8Q0 -20 12 -6M-6 8Q4 2 14 8" stroke="#E0A33A" stroke-width="4" stroke-linecap="round" fill="none"/></g>`; };
save(dir, 'kernel.svg', 100, 100, kernel(50, 50, 1.08, () => 0.03));

/* A reel between two short rules. */
save(dir, 'reel.svg', 240, 80, [defs(gold), '<path d="M4 40H82M158 40H236" stroke="#E9B44C" stroke-width="5" stroke-linecap="round"/><path d="M22 52H82M158 52H218M22 28H82M158 28H218" stroke="#E9B44C" stroke-width="2.4" stroke-linecap="round"/>',
    `<path fill-rule="evenodd" fill="url(#g)" d="M120 4a36 36 0 1 1 0 72a36 36 0 1 1 0 -72Z${Array.from({ length: 5 }, (_, i) => { const [x, y] = polar(120, 40, 20.5, -Math.PI / 2 + (i / 5) * TAU); return `M${n(x - 8.6)} ${y}a8.6 8.6 0 1 0 17.2 0a8.6 8.6 0 1 0 -17.2 0Z`; }).join('')}M116 40a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z"/>`]);

/* The poster, for when there is no photograph: popcorn in the beam. */
{
    const r = rng(41); const kernels = []; let burst = '';
    for (let i = 0; i < 24; i += 1) { const a = (i / 24) * TAU; const [x1, y1] = polar(540, 900, 1500, a); const [x2, y2] = polar(540, 900, 1500, a + TAU / 48); burst += `<path d="M540 900L${x1} ${y1}L${x2} ${y2}Z" fill="#C4343A"/>`; }
    for (let i = 0; i < 46; i += 1) { const t = r(); kernels.push([220 + 640 * r(), 790 - 150 * Math.sin(t * Math.PI) * r(), 1.55 + r() * 0.5]); }
    kernels.sort((a, b) => a[1] - b[1]);
    const flying = [[250, 470, 1.7], [410, 360, 2], [560, 500, 1.6], [700, 350, 1.8], [850, 480, 2], [330, 580, 1.4], [760, 590, 1.5], [540, 270, 1.4]];
    const top = 780; const bottom = 1450; const L = (k) => 210 + 660 * k; const B = (k) => 300 + 480 * k; let box = '';
    for (let i = 0; i < 9; i += 1) { const a = i / 9; const b = (i + 1) / 9; box += `<path d="M${n(L(a))} ${top}A${n(330 / 9)} ${n(330 / 9)} 0 0 1 ${n(L(b))} ${top}L${n(B(b))} ${bottom}H${n(B(a))}Z" fill="${i % 2 ? CREAM : '#C4242F'}"/>`; }
    save(dir, 'hero-default.svg', 1080, 1920, [
        defs(rad('h', [[0, '#FFD98A'], [0.45, '#FFD98A', 0.35], [1, '#FFD98A', 0]], 0.5, 0.5, 0.5), lin('s', [[0, '#3A0A12', 0], [1, '#3A0A12', 0.5]]), lin('d', [[0, '#3A0A12', 0.35], [0.25, '#3A0A12', 0], [0.7, '#fff', 0.12], [1, '#3A0A12', 0.4]], 1, 0)),
        '<rect width="1080" height="1920" fill="#A3202B"/>', burst, '<circle cx="540" cy="800" r="640" fill="url(#h)"/>',
        `<ellipse cx="540" cy="1462" rx="360" ry="46" fill="${INK}" opacity=".45"/>`,
        ...flying.map(([x, y, s]) => kernel(x, y, s, r)), ...kernels.map(([x, y, s]) => kernel(x, y, s, r)),
        box, `<path d="M${L(0)} ${top}H${L(1)}L${B(1)} ${bottom}H${B(0)}Z" fill="url(#d)"/>`,
        `<ellipse cx="540" cy="1120" rx="196" ry="150" fill="${CREAM}" stroke="#E9B44C" stroke-width="16"/>`, star(540, 1130, 118, 50, 5, -Math.PI / 2, 'fill="#E9A32F"'), star(540, 1130, 76, 32, 5, -Math.PI / 2, 'fill="#FFD36B"'),
        '<rect y="1500" width="1080" height="420" fill="url(#s)"/>',
    ]);
}
