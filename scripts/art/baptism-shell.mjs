/* Concha — a scallop with its hinge on top, as at the font; inside, one pearl. */
import { save, n, deg, rng } from './baptism-lib.mjs';
const D = 'baptism-shell';
const CX = 400; const CY = 60; const RIBS = 15; const SPREAD = 54;
/* Rim of the fan, measured from the hinge: the far side of a circle that hangs below it. */
const RR = 322; const CC = RR * 1.14;
const reach = (a) => CC * Math.cos(a) + Math.sqrt(Math.max(0, RR * RR - (CC * Math.sin(a)) ** 2));
const P = (k, a) => { const R = reach(a) * k; return [n(CX + Math.sin(a) * R * 1.06), n(CY + Math.cos(a) * R)]; };
const A = (i) => deg(-SPREAD + (2 * SPREAD * i) / RIBS);
/* Fan outline with one lobe per rib, at a fraction k of its size. */
const rim = (k, close = true) => { let d = close ? `M${CX - 20} ${CY - 4}L${P(k, A(0)).join(' ')}` : `M${P(k, A(0)).join(' ')}`; for (let i = 0; i < RIBS; i += 1) { const m = (A(i) + A(i + 1)) / 2; const [cx, cy] = P(k * 1.07, m); const [x, y] = P(k, A(i + 1)); d += `Q${cx} ${cy} ${x} ${y}`; } return close ? `${d}L${CX + 20} ${CY - 4}Z` : d; };
const ears = (fill, line) => `<path d="M${CX} 34H${CX - 138}C${CX - 128} 74 ${CX - 138} 104 ${CX - 156} 134L${CX - 60} 150L${CX} 100L${CX + 60} 150L${CX + 156} 134C${CX + 138} 104 ${CX + 128} 74 ${CX + 138} 34Z" fill="${fill}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>${[-1, 1].map((s) => [0, 1, 2, 3].map((i) => `<path d="M${CX + s * (132 - i * 22)} 44L${CX + s * (140 - i * 24)} ${134 + i * 3}" stroke="${line}" stroke-width="2" opacity=".45"/>`).join('')).join('')}`;
function outside() {
    const out = [ears('url(#e)', '#C98F7C'), `<path d="${rim(1)}" fill="url(#r1)"/>`]; const r = rng(3);
    for (let i = 0; i < RIBS; i += 1) {
        const a0 = A(i); const a1 = A(i + 1); const m = (a0 + a1) / 2; const [x0, y0] = P(1, a0); const [x1, y1] = P(1, a1); const [q, w] = P(1.07, m);
        out.push(`<path d="M${CX} ${CY}L${x0} ${y0}Q${q} ${w} ${x1} ${y1}Z" fill="url(#${i % 2 ? 'r1' : 'r0'})"/>`);
        const e0 = P(1, a0 + (a1 - a0) * 0.8); out.push(`<path d="M${CX} ${CY}L${e0.join(' ')}L${x1} ${y1}Z" fill="#9C5A4B" opacity=".26"/>`);
        const h0 = P(0.985, a0 + (a1 - a0) * 0.2); const h1 = P(1.02, a0 + (a1 - a0) * 0.42); out.push(`<path d="M${CX} ${CY}L${h0.join(' ')}L${h1.join(' ')}Z" fill="#FFF8F0" opacity=".5"/>`);
    }
    for (const [k, o, c] of [[0.3, 0.3, '#B56B59'], [0.44, 0.34, '#FFF4EA'], [0.56, 0.4, '#B56B59'], [0.69, 0.42, '#FFF4EA'], [0.78, 0.42, '#A95D4C'], [0.88, 0.5, '#FFF4EA'], [0.945, 0.4, '#A95D4C']]) out.push(`<path d="${rim(k * (1 + (r() - 0.5) * 0.01), false)}" fill="none" stroke="${c}" stroke-width="${n(4 + k * 10)}" opacity="${o * 0.55}"/>`);
    out.push(`<path d="${rim(1)}" fill="url(#sh)"/><path d="${rim(1)}" fill="none" stroke="#A95D4C" stroke-width="3.5" stroke-linejoin="round" opacity=".75"/>`);
    out.push(`<path d="M${CX - 62} 34H${CX + 62}Q${CX + 50} 92 ${CX} 96Q${CX - 50} 92 ${CX - 62} 34Z" fill="url(#e)" stroke="#A95D4C" stroke-width="3"/>`);
    return out.join('');
}
const outDefs = `<radialGradient id="r0" gradientUnits="userSpaceOnUse" cx="${CX}" cy="${CY}" r="660"><stop offset="0" stop-color="#FFF6EC"/><stop offset=".35" stop-color="#F9DCCB"/><stop offset=".72" stop-color="#EDB49F"/><stop offset="1" stop-color="#FBE6D8"/></radialGradient><radialGradient id="r1" gradientUnits="userSpaceOnUse" cx="${CX}" cy="${CY}" r="660"><stop offset="0" stop-color="#FFF1E4"/><stop offset=".35" stop-color="#F4CDB9"/><stop offset=".72" stop-color="#E5A28C"/><stop offset="1" stop-color="#F7D8C7"/></radialGradient><linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3E8"/><stop offset="1" stop-color="#E9B5A0"/></linearGradient><radialGradient id="sh" cx=".38" cy=".42" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#6B2F2B" stop-opacity=".36"/></radialGradient>`;
save(D, 'valve.svg', 800, 820, `<defs>${outDefs}</defs>${outside()}`);
/* Inner valve: nacre. */
const inDefs = `<radialGradient id="n" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#FFFDF8"/><stop offset=".3" stop-color="#FDEBE3"/><stop offset=".52" stop-color="#DDEFEB"/><stop offset=".72" stop-color="#F6DDE2"/><stop offset=".88" stop-color="#D3E8E6"/><stop offset="1" stop-color="#F3CDBC"/></radialGradient>`;
const inside = () => { const o = [ears('#EBC0AC', '#B77F6D'), `<path d="${rim(1)}" fill="#E9B09A" stroke="#A95D4C" stroke-width="3.5"/><path d="${rim(0.93)}" fill="url(#n)"/>`]; for (let i = 0; i <= RIBS; i += 1) { const a = P(0.52, A(i)); const b = P(0.93, A(i)); o.push(`<path d="M${a.join(' ')}L${b.join(' ')}" stroke="#C98F92" stroke-width="3" opacity=".3"/>`); } for (const k of [0.4, 0.55, 0.7, 0.82]) o.push(`<path d="${rim(k, false)}" fill="none" stroke="#fff" stroke-width="5" opacity=".5"/>`); return o.join(''); };
save(D, 'nacre.svg', 800, 820, `<defs>${inDefs}</defs>${inside()}`);
save(D, 'mask.svg', 800, 820, `<path d="${rim(0.93)}"/>`);
const pearlDefs = '<radialGradient id="pe" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".28" stop-color="#FFF6EE"/><stop offset=".55" stop-color="#F0DDDC"/><stop offset=".78" stop-color="#C9D5D8"/><stop offset=".92" stop-color="#E7CFC6"/><stop offset="1" stop-color="#B9A3A3"/></radialGradient>';
const pearl = (x, y, R) => `<circle cx="${x}" cy="${y}" r="${R}" fill="url(#pe)"/><ellipse cx="${n(x - R * 0.34)}" cy="${n(y - R * 0.4)}" rx="${n(R * 0.24)}" ry="${n(R * 0.15)}" transform="rotate(-38 ${n(x - R * 0.34)} ${n(y - R * 0.4)})" fill="#fff" opacity=".95"/>`;
save(D, 'pearl.svg', 200, 200, `<defs>${pearlDefs}</defs>${pearl(100, 100, 96)}`);
/* A string of pearls for the headings, and the lip of a wave. */
save(D, 'string.svg', 220, 40, `<defs>${pearlDefs}</defs><path d="M6 14Q110 40 214 14" fill="none" stroke="#7FA9A6" stroke-width="1.5"/>${[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => pearl(110 + i * (22 - Math.abs(i)), n(27 - i * i * 0.72), n(11 - Math.abs(i) * 1.6))).join('')}`);
const wave = (y, amp, len, c, o, ph) => { let d = `M${-len + ph} ${y}`; for (let x = -len + ph; x < 1300; x += len) d += `q${len / 4} ${-amp} ${len / 2} 0t${len / 2} 0`; return `<path d="${d}V200H-400Z" fill="${c}" opacity="${o}"/>`; };
save(D, 'wave.svg', 1200, 120, wave(46, 26, 400, '#8FC4BF', 0.45, 0) + wave(66, 24, 300, '#BFE0DB', 0.7, 60) + wave(88, 20, 240, '#F2F9F6', 1, 20));
{   // looking into the shell: it lines up with mask.svg, so the picture IS the open valve
    const r = rng(8); const at = 'translate(0 406) scale(1.35)'; const PX = 540; const PY = 1080;
    const drop = Array.from({ length: 30 }, () => { const a = r() * Math.PI * 2; const R = 250 + r() * 260; const x = PX + Math.cos(a) * R; const y = PY - 60 + Math.sin(a) * R * 0.95; const s = 5 + r() * 15; return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(s)}" fill="#fff" opacity=".28"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(s)}" fill="none" stroke="#8DB9B8" stroke-width="2" opacity=".6"/><circle cx="${n(x - s * 0.35)}" cy="${n(y - s * 0.35)}" r="${n(s * 0.24)}" fill="#fff"/>`; }).join('');
    let ribs = ''; for (let i = 0; i <= RIBS; i += 1) ribs += `<path d="M${P(0.12, A(i)).join(' ')}L${P(1.6, A(i)).join(' ')}" stroke="#C98F92" stroke-width="4" opacity=".22"/><path d="M${P(0.12, A(i + 0.18)).join(' ')}L${P(1.6, A(i + 0.18)).join(' ')}" stroke="#fff" stroke-width="7" opacity=".45"/>`;
    save(D, 'hero-default.svg', 1080, 1920, `<defs>${pearlDefs}<radialGradient id="n" gradientUnits="userSpaceOnUse" cx="${PX}" cy="${PY - 60}" r="1000"><stop offset="0" stop-color="#FFFDF8"/><stop offset=".2" stop-color="#FDEBE3"/><stop offset=".33" stop-color="#D6ECE8"/><stop offset=".45" stop-color="#F6D9DD"/><stop offset=".56" stop-color="#C6E3E0"/><stop offset=".72" stop-color="#8CC6C3"/><stop offset="1" stop-color="#3F8E91"/></radialGradient><filter id="b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="22"/></filter><radialGradient id="gl"><stop offset="0" stop-color="#FFFBEA"/><stop offset="1" stop-color="#FFFBEA" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#n)"/><g transform="${at}">${ribs}${[0.42, 0.56, 0.7, 0.84].map((k) => `<path d="${rim(k, false)}" fill="none" stroke="#fff" stroke-width="6" opacity=".55"/>`).join('')}</g><circle cx="${PX}" cy="${PY}" r="420" fill="url(#gl)"/>${drop}<ellipse cx="${PX + 14}" cy="${PY + 178}" rx="176" ry="38" fill="#8C5F66" opacity=".5" filter="url(#b)"/>${pearl(PX, PY, 190)}`);
}
