/* Azucenas: Lilium candidum as an old botanical plate would print it. */
import { save, n, g, flip, circle, line, path, blade, lily, lilyBud, range, rng, polar, wheat, grapes, vineLeaf, tendril, chalice, host } from './communion-lib.mjs';

const O = { petal: '#FFFEF8', shade: '#D9E0CB', line: '#33432F', throat: '#C9D58C', pollen: '#D9861F', leaf: '#7F9A5C', stamen: '#8FA068', pistil: '#B9C77E', sw: 1.05 };
const GREENS = ['#6F8F55', '#86A267', '#5E7F4B'];
/** One flowering stem on the left; its mirror closes the frame. */
const stem = () => {
    const d = 'M205 556C140 540 66 480 44 380C28 300 34 220 66 140'; const out = [];
    const leaves = [[186, 550, 74, 2.75, 0], [160, 540, 78, -2.6, 1], [150, 535, 60, 2.3, 2], [118, 512, 80, -2.95, 1], [106, 500, 60, -0.7, 0], [84, 472, 74, -2.55, 2], [74, 456, 62, -0.85, 1], [58, 424, 60, -2.3, 0], [52, 402, 62, -0.95, 2], [44, 366, 48, -2.15, 1], [42, 340, 60, -0.95, 0], [40, 300, 44, -2.1, 2], [41, 272, 50, -1, 1]];
    leaves.forEach(([x, y, len, a, k], i) => out.push(blade(x, y, len, a, 0.1, GREENS[k], O.line, 1, i % 2 ? 0.1 : -0.1)));
    out.push(line(d, O.line, 5), line(d, '#86A267', 3.2));
    const ped = (p) => line(p, O.line, 3.6) + line(p, '#86A267', 2.1);
    out.push(ped('M46 235Q40 222 46 208'), ped('M66 140Q88 104 124 86'), ped('M58 160Q50 140 52 122'), ped('M66 140Q96 118 128 124'));
    out.push(lilyBud(124, 86, 66, -0.95, O), lilyBud(98, 101, 54, -1.35, O), lily(46, 212, 55, 2.6, O, 5, 0.82), lily(132, 124, 50, 0.4, O, 12, 0.78), lily(64, 116, 70, -2.2, O, 3, 0.84));
    return out;
};
const knot = [path('M195 552C170 530 140 534 146 552C150 566 176 562 195 556C214 562 240 566 244 552C250 534 220 530 195 552Z', '#F2E3C4', O.line, 1.1), path('M190 556Q176 586 158 598L172 598L176 608Q194 584 197 558ZM200 556Q214 586 232 598L218 598L214 608Q196 584 193 558Z', '#F2E3C4', O.line, 1.1), path('M186 546H204V564H186Z', '#E6D1A6', O.line, 1.1), line('M160 544Q176 546 186 552M230 544Q214 546 204 552', O.line, 0.7)];
save('lilies', 'varas', 430, 616, g('translate(20 0)', [...stem(), flip(390, stem()), ...knot]));
save('lilies', 'flor', 150, 130, [blade(75, 100, 62, -2.7, 0.12, GREENS[0], O.line, 1, 0.1), blade(75, 100, 62, -0.44, 0.12, GREENS[1], O.line, 1, -0.1), lily(75, 66, 56, -1.57, O, 4, 0.94)]);
{
    // The plate inside the lilies: chalice, host, wheat and vine, printed in the same inks.
    const D = O.line; const r = rng(8); const w = { grain: '#E9C877', dark: '#B98E3B', line: D, stalk: '#A9B27A', shine: '#FFF9DF', sw: 2.8, stem: 420, ear: 340, size: 72, awns: 2 }; const G = { fills: ['#A9BE7C', '#95AD68', '#B9CB90'], line: D, sw: 2.8, shine: '#FBFDEB' };
    save('lilies', 'hero-default', 1080, 1920, ['<defs><radialGradient id="p" cx=".5" cy=".36" r=".7"><stop offset="0" stop-color="#FFFEF6"/><stop offset="1" stop-color="#E6E6CE"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#p)"/>',
        ...range(200, () => circle(r() * 1080, r() * 1920, 0.8 + r() * 1.8, '#A89B6C', `opacity="${n(0.12 + r() * 0.2)}"`)),
        ...range(72, (i) => { const a = (i / 72) * Math.PI * 2; return line(`M${polar(540, 520, 232, a).join(' ')}L${polar(540, 520, i % 2 ? 300 : i % 4 ? 350 : 420, a).join(' ')}`, '#C09A48', i % 2 ? 2 : 3.4); }),
        ...[-1, 1].flatMap((s) => [0, 1, 2].map((i) => g(`translate(540 1470) scale(${s} 1)`, wheat(40 + i * 30, 20, -1.27 + i * 0.22, { ...w, stem: 470 - i * 100, bend: 0.2 + i * 0.12 })))),
        ...[-1, 1].map((s) => g(`translate(540 1330) scale(${s} 1)`, [blade(60, 180, 330, 0.5, 0.1, GREENS[0], D, 2.6, 0.08), blade(60, 180, 300, 0.05, 0.1, GREENS[1], D, 2.6, -0.08), vineLeaf(150, 60, 190, 0.35, '#86A267', D, 2.8), vineLeaf(300, 40, 160, -0.35, '#9DB37D', D, 2.8), tendril(330, 60, 120, -0.8, 1, D, 3), grapes(260, 90, 270, G, s + 9, 22)])),
        chalice(540, 800, 690, { body: '#EBCB7E', dark: '#A97F31', light: '#FFF9DF', line: D, gem: '#86A267', inside: '#7C5A20' }, 4), host(540, 520, 205, { body: '#FFFFFB', line: D, mark: '#C09A48' }, 4),
        // engraver's hatching on the shaded side of the cup
        line(range(12, (i) => `M${660 + i * 4} ${856 + i * 14}l${34 - i * 4} ${-8}`).join(''), D, 1.6, 'opacity=".45"')]);
}
