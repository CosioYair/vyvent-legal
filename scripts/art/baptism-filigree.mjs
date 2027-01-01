/* Filigrana — silver wire coiled by hand: every wire is drawn dark, pale and lit. */
import { save, n, TAU, polar, deg, rng } from './baptism-lib.mjs';
const D = 'baptism-filigree';
const wire = (d, w) => `<path d="${d}" stroke="#4C565B" stroke-width="${n(w * 1.5)}"/><path d="${d}" stroke="#AEB9BE" stroke-width="${n(w)}"/><path d="${d}" stroke="#F7FAFA" stroke-width="${n(w * 0.38)}" transform="translate(${n(-w * 0.16)} ${n(-w * 0.2)})"/>`;
/* All wires of one gauge travel as a single path, so three strokes light them all. */
const wires = (list, w) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${wire(list.join(''), w)}</g>`;
const spiral = (x, y, R, a0, turns, dir, inner = 0.12) => { let d = ''; const N = Math.ceil(turns * 14); for (let i = 0; i <= N; i += 1) { const t = i / N; const [px, py] = polar(x, y, R * (1 - t * (1 - inner)), a0 + dir * t * turns * TAU); d += `${i ? 'L' : 'M'}${px} ${py}`; } return d; };
const grain = (x, y, s) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(s)}" fill="url(#g)"/>`;
const defs = '<defs><radialGradient id="g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".4" stop-color="#CBD4D7"/><stop offset="1" stop-color="#4A5459"/></radialGradient></defs>';
const rope = (cx, cy, R, count, s) => { let o = ''; for (let i = 0; i < count; i += 1) { const a = (i / count) * TAU; const [x1, y1] = polar(cx, cy, R - s, a); const [x2, y2] = polar(cx, cy, R + s, a + (TAU / count) * 0.95); o += `M${x1} ${y1}L${x2} ${y2}`; } return o; };
const circle = (cx, cy, R) => `M${n(cx - R)} ${cy}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0`;
/* A petal frame filled with two mirrored coils. */
function petal(cx, cy, r0, r1, a, half, coils, beads, frames) {
    const p = (r, s) => polar(cx, cy, r, a + s); const [x0, y0] = p(r0, 0); const [x1, y1] = p(r1, 0); const c = (r, s) => p(r, s * half).join(' ');
    frames.push(`M${x0} ${y0}C${c(r0 + (r1 - r0) * 0.12, -1.5)} ${c(r1 * 0.99, -1.35)} ${x1} ${y1}C${c(r1 * 0.99, 1.35)} ${c(r0 + (r1 - r0) * 0.12, 1.5)} ${x0} ${y0}`);
    const L = r1 - r0; for (const s of [-1, 1]) { const [sx, sy] = p(r0 + L * 0.57, s * half * 0.5); coils.push(spiral(sx, sy, L * 0.245, a - s * 1.2, 2.3, s)); const [qx, qy] = p(r0 + L * 0.27, s * half * 0.3); coils.push(spiral(qx, qy, L * 0.125, a - s * 1.4, 1.6, s)); }
    const [bx, by] = p(r0 + L * 0.84, 0); beads.push(grain(bx, by, L * 0.062)); const [tx, ty] = p(r1 + L * 0.075, 0); beads.push(grain(tx, ty, L * 0.075));
}
function medal(cx, cy, S) {
    const coils = []; const beads = []; const frames = []; const thin = [];
    const N = 16; for (let i = 0; i < N; i += 1) { petal(cx, cy, S * 0.665, S * 0.93, (i / N) * TAU - Math.PI / 2, TAU / N / 2, coils, beads, frames); const [x, y] = polar(cx, cy, S * 0.862, ((i + 0.5) / N) * TAU - Math.PI / 2); thin.push(spiral(x, y, S * 0.034, 0, 1.6, 1)); beads.push(grain(...polar(cx, cy, S * 0.915, ((i + 0.5) / N) * TAU - Math.PI / 2), S * 0.013)); }
    for (let i = 0; i < 64; i += 1) beads.push(grain(...polar(cx, cy, S * 0.572, (i / 64) * TAU), S * 0.0155));
    return `${wires(frames, S * 0.0125)}${wires(coils, S * 0.0078)}${wires(thin, S * 0.0065)}${wires([circle(cx, cy, S * 0.662), circle(cx, cy, S * 0.598), circle(cx, cy, S * 0.545)], S * 0.011)}${wires([rope(cx, cy, S * 0.63, 84, S * 0.017)], S * 0.0085)}${beads.join('')}`;
}
{
    const S = 390; const cx = 400; const cy = 480; const bail = []; const b = [];
    bail.push('M400 24C368 40 368 92 400 112C432 92 432 40 400 24', 'M400 6C346 30 346 104 400 126C454 104 454 30 400 6'); for (let i = 0; i < 3; i += 1) b.push(grain(400, 48 + i * 20, 6));
    const drops = [[-24, 0.8], [0, 1.1], [24, 0.8]].map(([d, k]) => { const [x, y] = polar(cx, cy, S * 0.985, deg(90 - d)); const h = 92 * k; const w = 30 * k; return wires([`M${x} ${y}V${n(y + 12)}`, `M${x} ${n(y + 12)}C${n(x - w * 1.5)} ${n(y + h * 0.62)} ${n(x - w)} ${n(y + h)} ${x} ${n(y + h)}C${n(x + w)} ${n(y + h)} ${n(x + w * 1.5)} ${n(y + h * 0.62)} ${x} ${n(y + 12)}`], 4.4) + wires([spiral(x - w * 0.42, y + h * 0.72, w * 0.4, 0, 1.7, 1), spiral(x + w * 0.42, y + h * 0.72, w * 0.4, Math.PI, 1.7, -1)], 2.8) + grain(x, y + h + 9, 8 * k) + grain(x, y + h * 0.42, 5 * k); }).join('');
    save(D, 'medal.svg', 800, 1000, `${defs}${wires(bail, 6)}${b.join('')}${medal(cx, cy, S)}${drops}`);
}
{   // one chain, link by link
    const o = []; for (let i = 0; i < 4; i += 1) { const y = i * 30; o.push(`M20 ${y + 1}a7 9 0 1 1 0 18a7 9 0 1 1 0 -18`, `M20 ${y + 14}v14`); }
    save(D, 'chain.svg', 40, 120, wires(o, 2.6));
}
{   // a scroll for the headings
    const c = []; const b = []; for (const s of [-1, 1]) { const f = s > 0 ? 0 : Math.PI; c.push(spiral(170 + s * 34, 30, 15, f, 2.2, s), spiral(170 + s * 68, 32, 11, f, 2, -s), spiral(170 + s * 95, 30, 8, f, 1.8, s)); c.push(`M${170 + s * 12} 44Q${170 + s * 70} 58 ${170 + s * 150} 30`); b.push(grain(170 + s * 154, 29, 4), grain(170 + s * 52, 20, 3), grain(170 + s * 82, 20, 2.6)); }
    save(D, 'scroll.svg', 340, 62, `${defs}${wires(c, 2.3)}${wires(['M170 8L184 30L170 52L156 30Z'], 2.8)}${grain(170, 30, 6)}${b.join('')}`);
    // corner of the pass, same hand
    const k = [spiral(46, 46, 30, Math.PI, 2.6, 1), spiral(104, 30, 18, Math.PI, 2.2, 1), spiral(30, 104, 18, -Math.PI / 2, 2.2, -1), spiral(144, 20, 10, Math.PI, 1.8, 1), spiral(20, 144, 10, -Math.PI / 2, 1.8, -1), 'M4 196V4H196'];
    save(D, 'corner.svg', 200, 200, `${defs}${wires(k, 3)}${grain(76, 76, 6)}${grain(196, 4, 5)}${grain(4, 196, 5)}`);
}
{   // velvet: short pile brushed by hand
    save(D, 'velvet.svg', 320, 320, '<defs><filter id="v" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .5" numOctaves="2" seed="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .75 0 0 0 0 .95 0 0 0 0 .85 .5 .3 0 0 -.3"/></filter><filter id="c" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".009" numOctaves="2" seed="9" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 .08 0 0 0 0 .06 1.6 0 0 0 -.55"/></filter></defs><rect width="320" height="320" fill="#1D3B33"/><rect width="320" height="320" filter="url(#c)" opacity=".6"/><rect width="320" height="320" filter="url(#v)" opacity=".32"/>');
}
/* The plate inside the medal when there is no photograph: an engraved cross and glory. */
{
    const r = rng(6); const cx = 540; const cy = 960; let rays = ''; for (let i = 0; i < 180; i += 1) { const a = (i / 180) * TAU; const [x0, y0] = polar(cx, cy, 250 + (i % 2) * 14, a); const [x1, y1] = polar(cx, cy, 560 + (i % 5) * 70 + r() * 40, a); rays += `M${x0} ${y0}L${x1} ${y1}`; }
    const arm = (w, L, flare) => { let d = ''; for (let k = 0; k < 4; k += 1) { const a = k * TAU / 4 - Math.PI / 2; const len = k === 2 ? L * 1.42 : L; const q = (u, v) => `${n(cx + Math.cos(a) * u - Math.sin(a) * v)} ${n(cy - 40 + Math.sin(a) * u + Math.cos(a) * v)}`; d += `M${q(0, -w)}L${q(len - flare, -w)}Q${q(len - flare * 0.4, -w * 1.1)} ${q(len, -w * 1.9)}Q${q(len + flare * 0.4, 0)} ${q(len, w * 1.9)}Q${q(len - flare * 0.4, w * 1.1)} ${q(len - flare, w)}L${q(0, w)}Z`; } return d; };
    const olive = [-1, 1].map((s) => { let o = ''; for (let i = 0; i < 11; i += 1) { const a = deg(90 - s * (16 + i * 11)); const [x, y] = polar(cx, cy, 330, a); for (const t of [-1, 1]) { const b = a - s * Math.PI / 2 + t * 0.6; const [tx, ty] = polar(x, y, 74, b); const [m1x, m1y] = polar(x, y, 40, b - 0.35); const [m2x, m2y] = polar(x, y, 40, b + 0.35); o += `M${x} ${y}Q${m1x} ${m1y} ${tx} ${ty}Q${m2x} ${m2y} ${x} ${y}Z`; } } return o; }).join('');
    save(D, 'hero-default.svg', 1080, 1920, `<defs><radialGradient id="s" cx=".4" cy=".4" r=".8"><stop offset="0" stop-color="#FAFBFA"/><stop offset=".35" stop-color="#D7DDDE"/><stop offset=".7" stop-color="#9FAAAE"/><stop offset="1" stop-color="#69757A"/></radialGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#BAC4C7"/><stop offset="1" stop-color="#7B878C"/></linearGradient><filter id="d" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="5" dy="8" stdDeviation="6" flood-color="#2E3A3E" flood-opacity=".6"/></filter></defs><rect width="1080" height="1920" fill="url(#s)"/><path d="${rays}" stroke="#5F6B70" stroke-width="3" opacity=".55"/><path d="${rays}" stroke="#fff" stroke-width="1.4" opacity=".7" transform="translate(-2.4 -2)"/><path d="${olive}" fill="url(#c)" stroke="#6B777B" stroke-width="2.5" filter="url(#d)"/><path d="${arm(34, 214, 60)}" fill="url(#c)" filter="url(#d)"/><circle cx="${cx}" cy="${cy - 40}" r="46" fill="url(#c)" stroke="#7B878C" stroke-width="3"/><circle cx="${cx}" cy="${cy - 40}" r="22" fill="#F9FBFB" stroke="#8D989C" stroke-width="3"/>`);
}
