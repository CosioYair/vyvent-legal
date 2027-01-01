/* Rosario: pearl beads on a silver chain, strung around the photograph; lace. */
import { save, n, TAU, range, polar, g, flip, circle, path, line, rng } from './communion-lib.mjs';

const L = '#5F6B70';
const DEFS = '<defs><radialGradient id="p" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#FBF6EE"/><stop offset=".72" stop-color="#DCD6D2"/><stop offset="1" stop-color="#A5A7AA"/></radialGradient><radialGradient id="q" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".4" stop-color="#F6DFD6"/><stop offset=".8" stop-color="#D9AFA4"/><stop offset="1" stop-color="#A97D74"/></radialGradient><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FCFDFD"/><stop offset=".4" stop-color="#C3CBCE"/><stop offset=".62" stop-color="#F2F5F6"/><stop offset="1" stop-color="#8A979C"/></linearGradient></defs>';
const S = 'url(#s)';
const bead = (x, y, r, big) => circle(x + 1.4, y + 2.4, r, '#6A5A4C', 'opacity=".22"') + circle(x, y, r, big ? 'url(#q)' : 'url(#p)', `stroke="${big ? '#A97D74' : '#9B9C9E'}" stroke-width=".7"`) + `<ellipse cx="${n(x - r * 0.34)}" cy="${n(y - r * 0.4)}" rx="${n(r * 0.26)}" ry="${n(r * 0.18)}" fill="#FFF" opacity=".95" transform="rotate(-34 ${n(x - r * 0.34)} ${n(y - r * 0.4)})"/>`;
const link = (x, y, a) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="2.7" ry="1.6" fill="none" stroke="${L}" stroke-width="1.1" transform="rotate(${n(a * 57.3)} ${n(x)} ${n(y)})"/>`;
{
    const cx = 195; const cy = 208; const rx = 172; const ry = 194; const P = (t) => [cx + rx * Math.sin(t), cy + ry * Math.cos(t)];
    // even spacing along the ellipse, starting beside the medal at the bottom
    const T = []; let acc = 0; const N = 4000; let prev = P(0); const cum = [0]; for (let i = 1; i <= N; i += 1) { const q = P((i / N) * TAU); acc += Math.hypot(q[0] - prev[0], q[1] - prev[1]); cum.push(acc); prev = q; }
    const pos = (d) => { let i = cum.findIndex((c) => c >= d); if (i < 1) i = 1; return (i / N) * TAU; };
    const slots = []; for (let d = 0; d < 5; d += 1) { for (let i = 0; i < 10; i += 1) slots.push(0); if (d < 4) slots.push(1); }
    const gapEnds = 30; const step = (acc - gapEnds * 2) / (slots.length + 3); let at = gapEnds; const beads = []; const chain = [];
    slots.forEach((big) => { at += big ? step * 1.45 : 0; const [x, y] = P(pos(at)); beads.push(bead(x, y, big ? 9 : 7.1, big)); at += big ? step * 1.45 : step; });
    for (let d = 14; d < acc - 14; d += 5.4) { const t = pos(d); const [x, y] = P(t); const [x2, y2] = P(t + 0.01); chain.push(link(x, y, Math.atan2(y2 - y, x2 - x))); }
    const down = [446, 468, 485, 502, 524]; const drop = range(23, (i) => link(cx, 428 + i * 5, Math.PI / 2)).join('');
    const arm = (a, len) => g(`translate(${cx} 575) rotate(${a})`, [path(`M-5.4 -4L-4.6 ${-len + 8}Q-11 ${-len + 6} -10 ${-len}Q-9 ${-len - 6} -4 ${-len - 4}Q-3 ${-len - 11} 0 ${-len - 11}Q3 ${-len - 11} 4 ${-len - 4}Q9 ${-len - 6} 10 ${-len}Q11 ${-len + 6} 4.6 ${-len + 8}L5.4 -4Z`, S, L, 1), line(`M0 -9V${-len + 7}`, L, 0.7, 'opacity=".7"'), circle(0, -len - 1, 2.2, '#FFF', `stroke="${L}" stroke-width=".6"`)]);
    save('rosary', 'rosario', 390, 660, [DEFS, ...chain, ...beads,
        drop, ...down.map((y, i) => bead(cx, y, i === 0 || i === 4 ? 9 : 7.1, i === 0 || i === 4)),
        // the medal that joins the loop
        `<ellipse cx="${cx + 1.5}" cy="${cy + ry + 3}" rx="16" ry="20" fill="#6A5A4C" opacity=".25"/><ellipse cx="${cx}" cy="${cy + ry}" rx="16" ry="20" fill="${S}" stroke="${L}" stroke-width="1.1"/><ellipse cx="${cx}" cy="${cy + ry}" rx="12.4" ry="16" fill="none" stroke="${L}" stroke-width=".8"/>`, path(`M${cx - 1.4} ${cy + ry - 9}H${cx + 1.4}V${cy + ry - 4}H${cx + 6}V${cy + ry - 1.2}H${cx + 1.4}V${cy + ry + 9}H${cx - 1.4}V${cy + ry - 1.2}H${cx - 6}V${cy + ry - 4}H${cx - 1.4}Z`, L),
        g('translate(2 3)', path(`M${cx - 4} 545H${cx + 4}V572H${cx + 30}V580H${cx + 4}V640H${cx - 4}V580H${cx - 30}V572H${cx - 4}Z`, '#6A5A4C', 'none', 0, 'opacity=".22"')), circle(cx, 538, 4.4, 'none', `stroke="${L}" stroke-width="1.6"`), arm(180, 58), arm(0, 22), arm(-90, 26), arm(90, 26),
        ...range(16, (i) => line(`M${polar(cx, 575, 9, (i / 16) * TAU).join(' ')}L${polar(cx, 575, i % 2 ? 14 : 18, (i / 16) * TAU).join(' ')}`, L, 0.9)), circle(cx, 575, 8.6, S, `stroke="${L}" stroke-width="1"`), bead(cx, 575, 5, 1)]);
    save('rosary', 'cuentas', 132, 24, [DEFS, ...range(14, (i) => link(i * 10 + 1, 12, 0)), ...range(6, (i) => bead(11 + i * 22, 12, i === 3 ? 9 : 7.4, i === 3))]);
    save('rosary', 'tres', 120, 30, [DEFS, ...range(12, (i) => link(5 + i * 10, 15, 0)), bead(38, 15, 8, 0), bead(60, 15, 10.5, 1), bead(82, 15, 8, 0)]);
    save('rosary', 'perla', 100, 100, [DEFS, '<ellipse cx="53" cy="56" rx="43" ry="42" fill="#6A5A4C" opacity=".25"/>', circle(50, 50, 45, 'url(#p)', 'stroke="#A5A7AA" stroke-width="1"'), '<ellipse cx="31" cy="26" rx="12" ry="7" fill="#FFF" opacity=".95" transform="rotate(-38 31 26)"/>']);
}
/* Lace: one scallop, repeated. */
{
    const W = 96; const petals = (x, y, r, k, w) => range(k, (i) => g(`translate(${x} ${y}) rotate(${(i / k) * 360})`, path(`M0 -2.6C${w} ${-r * 0.4} ${w} ${-r * 0.8} 0 ${-r}C${-w} ${-r * 0.8} ${-w} ${-r * 0.4} 0 -2.6Z`, 'none', '#FFFFFF', 1.7))).join('');
    const net = range(9, (i) => `M${i * 12} 0L${i * 12 - 40} 40M${i * 12 - 12} 0L${i * 12 + 28} 40`).join('');
    save('rosary', 'encaje', W, 84, [`<defs><clipPath id="e"><path d="M0 0H96V34Q90 40 86 46Q78 78 48 80Q18 78 10 46Q6 40 0 34Z"/></clipPath></defs>`, '<path d="M0 0H96V34Q90 40 86 46Q78 78 48 80Q18 78 10 46Q6 40 0 34Z" fill="#FFFFFF" opacity=".5"/>', `<g clip-path="url(#e)">${line(net, '#FFFFFF', 0.8, 'opacity=".8"')}</g>`, line('M0 3H96M0 8H96', '#FFFFFF', 1.8), ...range(12, (i) => circle(4 + i * 8, 14, 2, 'none', 'stroke="#FFFFFF" stroke-width="1.3"')), petals(48, 46, 21, 8, 7), circle(48, 46, 3.4, '#FFFFFF'), line('M0 34Q6 40 10 46Q18 78 48 80Q78 78 86 46Q90 40 96 34', '#FFFFFF', 3.4), ...range(13, (i) => { const a = Math.PI * 0.06 + (i / 12) * Math.PI * 0.88; const [x, y] = polar(48, 44, 31, a); return circle(x, y * 0.98, 2.1, 'none', 'stroke="#FFFFFF" stroke-width="1.3"'); }), petals(0, 28, 11, 6, 4), petals(96, 28, 11, 6, 4)]);
}
/* Without a photograph: a prayer card printed in blind relief. */
{
    const r = rng(4); const rose = (x, y, R, seed) => { const k = rng(seed); return range(5, (ring) => range(7 - ring, (i) => { const a = (i / (7 - ring)) * TAU + ring * 0.7 + k() * 0.2; const d = R * (0.62 - ring * 0.13); const [px, py] = polar(x, y, d, a); return `<ellipse cx="${px}" cy="${py}" rx="${n(R * (0.42 - ring * 0.05))}" ry="${n(R * (0.34 - ring * 0.045))}" transform="rotate(${n(a * 57.3 + 90)} ${px} ${py})" fill="${['#EBCFC4', '#F2DDD3', '#F7E8DF', '#EFD5CA', '#E2BDB0'][ring]}" stroke="#B98C80" stroke-width="2"/>`; }).join('')).join(''); };
    const leaf = (x, y, len, a) => { const c = (d, s) => { const [px, py] = polar(x, y, d * len, a); return `${n(px - Math.sin(a) * s * len)} ${n(py + Math.cos(a) * s * len)}`; }; return path(`M${c(0, 0)}C${c(0.3, -0.3)} ${c(0.75, -0.25)} ${c(1, 0)}C${c(0.75, 0.25)} ${c(0.3, 0.3)} ${c(0, 0)}Z`, r() > 0.5 ? '#9DB3A6' : '#B4C5B8', '#5D7A6E', 2) + line(`M${c(0, 0)}L${c(0.9, 0)}`, '#5D7A6E', 1.4); };
    const wreath = range(46, (i) => { const a = (i / 46) * TAU; const [x, y] = [540 + Math.cos(a) * 330, 900 + Math.sin(a) * 430]; return leaf(x, y, 118, a + (i % 2 ? 2.2 : 1.1)); });
    save('rosary', 'hero-default', 1080, 1920, ['<defs><radialGradient id="k" cx=".5" cy=".46" r=".6"><stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#DCE3DF"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#k)"/>', path(range(56, (i) => `M${polar(540, 860, 150, (i / 56) * TAU - 0.03).join(' ')}L${polar(540, 860, i % 2 ? 236 : 290, (i / 56) * TAU).join(' ')}L${polar(540, 860, 150, (i / 56) * TAU + 0.03).join(' ')}Z`).join(''), '#E8CFA8'), ...wreath,
        rose(540, 1330, 120, 3), rose(410, 1290, 88, 9), rose(670, 1290, 88, 14), rose(310, 1210, 62, 5), rose(770, 1210, 62, 6), rose(540, 470, 70, 7), rose(450, 488, 50, 8), rose(630, 488, 50, 11),
        // the dove, wings open, over the host
        circle(540, 860, 146, '#FFFFFC', 'stroke="#C9A973" stroke-width="5"'), circle(540, 860, 126, 'none', 'stroke="#C9A973" stroke-width="2"'), path('M530 776H550V826H590V846H550V944H530V846H490V826H530Z', '#C9A973')]);
}
