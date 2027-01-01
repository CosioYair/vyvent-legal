/* AUTHORING ONLY — Neón: a painted brick wall and bent glass tubes. */
import { save, defs, rad, lin, rng, n, star } from './birthday-kit.mjs';

const D = 'neon';
const PINK = ['#FF2E83', '#FFD9E8']; const CYAN = ['#16D9EA', '#DDFBFF']; const GOLD = ['#FFB52E', '#FFF1CC']; const GREEN = ['#2FE38C', '#DBFFEC'];
/** One tube: halo, glass, core, and its two black end caps. */
function tube(d, [c, core], w = 7, caps = []) {
    const s = (sw, col, o) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${n(sw)}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
    return [7.4, 6.4, 5.4, 4.5, 3.7, 3, 2.4, 1.9].map((k, i) => s(w * k, c, n(3 + i * 1.1) / 100)).join('') + s(w * 1.25, c, 1) + s(w * 0.55, core, 1)
        + caps.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${n(w * 0.95)}" fill="#120A0D"/><circle cx="${x}" cy="${y}" r="${n(w * 0.4)}" fill="#4A353C"/>`).join('');
}
/** Running-bond brick, tile safe. `k` scales the light on it. */
function bricks(W, H, bw, bh, seed, tones, mortar) {
    const r = rng(seed); let o = `<rect width="${W}" height="${H}" fill="${mortar}"/>`; const rows = H / bh; const cols = W / bw;
    for (let j = 0; j < rows; j += 1) for (let i = 0; i < cols; i += 1) {
        const x = i * bw + (j % 2 ? bw / 2 : 0); const y = j * bh; const c = tones[Math.floor(r() * tones.length)]; const g = 3; const jx = r() * 2; const jy = r() * 1.6; const chip = r();
        for (const X of x + bw > W ? [x, x - W] : [x]) {
            const w = bw - g * 2 - jx; const h = bh - g * 2 - jy; const X0 = X + g; const Y0 = y + g;
            o += `<rect x="${n(X0)}" y="${n(Y0)}" width="${n(w)}" height="${n(h)}" rx="2.5" fill="${c}"/><path d="M${n(X0 + 2)} ${n(Y0 + 1)}H${n(X0 + w - 2)}" stroke="#fff" stroke-width="1.4" opacity=".09"/><path d="M${n(X0 + 2)} ${n(Y0 + h - 1)}H${n(X0 + w - 2)}" stroke="#000" stroke-width="2.4" opacity=".35"/>`;
            if (chip < 0.3) o += `<circle cx="${n(X0 + w * (0.2 + chip * 2))}" cy="${n(Y0 + h * 0.55)}" r="${n(1.2 + chip * 5)}" fill="#000" opacity=".22"/>`;
            if (chip > 0.6) o += `<path d="M${n(X0 + w * 0.15)} ${n(Y0 + h * 0.4)}h${n(w * 0.3)}M${n(X0 + w * 0.5)} ${n(Y0 + h * 0.66)}h${n(w * 0.28)}" stroke="#fff" stroke-width="1.6" opacity=".05"/>`;
        }
    }
    return o;
}
const TONES = ['#3A1C22', '#431F26', '#33181E', '#4A232A', '#3D1D24', '#2E161B'];
save(D, 'wall.svg', 480, 320, bricks(480, 320, 80, 32, 12, TONES, '#170B0F'));
/* A long drink with its olive. */
save(D, 'glass.svg', 220, 330, [
    tube('M110 292V172L26 60H194L118 160', CYAN, 8, [[118, 160]]), tube('M58 300H166', CYAN, 8, [[58, 300], [166, 300]]),
    tube('M46 84Q78 70 110 86T174 84', PINK, 6), tube('M84 138L160 22', GOLD, 6, [[160, 22]]),
    tube('M126 58A17 17 0 1 0 128 56', GREEN, 6)]);
save(D, 'arrow.svg', 400, 120, [
    tube('M20 26H300Q352 26 352 70V92', GOLD, 7, [[20, 26]]), tube('M322 70L352 100L382 70', GOLD, 7, [[322, 70], [382, 70]]),
    ...[50, 95, 140, 185, 230, 275].map((x) => `<circle cx="${x}" cy="56" r="15" fill="#FFB52E" opacity=".18"/><circle cx="${x}" cy="56" r="8" fill="#FFB52E"/><circle cx="${x}" cy="56" r="4.6" fill="#FFF1CC"/>`)]);

/* Default cover: a palm against a striped sun. */
const sunLines = Array.from({ length: 8 }, (_, i) => { const y = 1010 + i * 36; const h = Math.sqrt(Math.max(0, 330 * 330 - (y - 830) ** 2)); return tube(`M${n(540 - h)} ${y}H${n(540 + h)}`, i > 4 ? PINK : GOLD, 11); }).join('');
const fronds = [[-250, 60, -120, -90], [-215, -90, -110, -130], [-95, -190, -80, -120], [90, -190, 70, -125], [215, -90, 110, -130], [250, 60, 125, -90]];
const palm = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${tube('M0 0Q-34 260 -14 620', GREEN, 11, [[-14, 620]])}${fronds.map(([a, b, c, d]) => tube(`M0 0Q${c} ${d} ${a} ${b}`, GREEN, 11)).join('')}${tube('M-26 26A20 20 0 1 0 -24 24', GOLD, 8)}${tube('M22 36A20 20 0 1 0 24 34', GOLD, 8)}</g>`;
save(D, 'hero-default.svg', 1080, 1920, [
    defs(rad('p', [[0, '#FF2E83', 0.55], [0.5, '#FF2E83', 0.2], [1, '#FF2E83', 0]], 0.5, 0.45, 0.6), rad('v', [[0, '#000', 0], [1, '#000', 0.62]], 0.5, 0.46, 0.75)),
    `<g transform="scale(2.25)">${bricks(480, 864, 80, 32, 12, TONES, '#170B0F')}</g>`, '<rect width="1080" height="1920" fill="url(#p)"/>',
    tube('M210 995A332 332 0 1 1 870 995', PINK, 13, [[210, 995], [870, 995]]), sunLines, palm(560, 700, 1.12),
    tube('M200 1420Q290 1370 380 1420T560 1420T740 1420T900 1420', CYAN, 12), tube('M270 1500Q350 1455 430 1500T590 1500T750 1500T830 1490', CYAN, 12),
    ...[[190, 420, 46], [880, 330, 58], [830, 560, 30], [330, 270, 34]].map(([x, y, R], i) => tube(/d="([^"]+)"/.exec(star(x, y, R, R * 0.42, 4, -1.57, ''))[1], i % 2 ? CYAN : GOLD, 7)),
    '<rect width="1080" height="1920" fill="url(#v)"/>']);
