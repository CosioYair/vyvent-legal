/* Cajita musical — a peach and mint box, its mirror, its dancer. */
import { TAU, blob, dot, g, line, n, path, polar, range, rng, save } from './quince-lib.mjs';

const D = 'musicbox'; const GOLD = '#C98F3F'; const LINE = '#8A4B3C';
const DEFS = '<linearGradient id="au" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7DFA0"/><stop offset=".5" stop-color="#D9A94F"/><stop offset="1" stop-color="#A9762B"/></linearGradient><linearGradient id="pe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBC9AE"/><stop offset="1" stop-color="#EE9F82"/></linearGradient><linearGradient id="mi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEFDC"/><stop offset="1" stop-color="#93D3B5"/></linearGradient>';
/* The dancer. Feet at (0,0), about 300 tall. */
function dancer() {
    const skin = '#E0AC86'; const o = []; const S = (d, w, c = skin) => line(d, c, w);
    // standing leg on pointe, the other foot drawn to the knee
    o.push(path('M-9 -132C-13 -96 -7 -64 -6 -40C-6 -26 -5 -12 0 0C5 -12 6 -26 7 -40C10 -66 13 -100 9 -132Z', skin), path('M8 -132C40 -112 50 -92 44 -82C38 -72 18 -70 6 -62L4 -70C14 -78 24 -86 26 -92C20 -100 4 -108 -4 -120Z', skin));
    o.push(path('M-6.4 -34C-5 -14 -3 -6 0 2C3 -6 5 -14 6.8 -34Q0 -28 -6.4 -34Z', '#F08F78'), S('M-6 -36L7 -44M7 -36L-6 -46M-6 -48L6 -56', 1.8, '#F08F78'), path('M14 -76C8 -72 2 -66 -2 -58C4 -56 12 -60 18 -66Z', '#F08F78'));
    // tutu, four layers of tulle
    const tulle = (rx, ry, y, c, op, seed) => { const r = rng(seed); return path(blob(range(30, (i) => { const a = (i / 30) * TAU; const k = i % 2 ? 1 : 0.93; const [x, yy] = [Math.cos(a) * rx * k, Math.sin(a) * ry * k + (Math.sin(a) > 0 ? r() * 3 : 0)]; return [x, y + yy]; })), c, `opacity="${op}"`); };
    o.push(tulle(102, 25, -136, '#F6A98F', 1, 1), tulle(98, 21, -141, '#FBC6B1', 1, 2), tulle(92, 17, -146, '#FFE0D2', 1, 3), tulle(74, 12, -150, '#FFF3EA', 1, 4), ...range(17, (i) => { const a = Math.PI * (0.03 + 0.94 * (i / 16)); return line(`M${n(Math.cos(a) * 18)} ${n(-152 + Math.sin(a) * 3)}L${n(Math.cos(a) * 92)} ${n(-139 + Math.sin(a) * 18)}`, '#F2A488', 1.1, 'opacity=".7"'); }));
    // arms in fifth, behind the head
    o.push(S('M-15 -214C-42 -232 -46 -268 -12 -298', 8.4), S('M15 -214C42 -232 46 -268 12 -298', 8.4), path('M-15 -302Q-6 -306 -2 -300Q-8 -294 -16 -294Z', skin), path('M15 -302Q6 -306 2 -300Q8 -294 16 -294Z', skin));
    // bodice
    o.push(path('M-17 -212C-12 -219 -5 -217 0 -210C5 -217 12 -219 17 -212C17 -192 12 -172 13 -152Q0 -146 -13 -152C-12 -172 -17 -192 -17 -212Z', '#F08F78'), path('M-13 -153Q0 -147 13 -153L12 -160Q0 -154 -12 -160Z', '#FFE0D2'), ...[-196, -184, -172].map((y) => dot(0, y, 2, '#FFF3EA')), path('M-14 -214Q0 -230 14 -214Q6 -217 0 -209Q-6 -217 -14 -214Z', skin), path('M-5 -232H5V-218H-5Z', skin));
    // head, bun and small crown
    o.push(dot(0, -266, 9.4, '#5A322C'), `<ellipse cx="0" cy="-243" rx="13.4" ry="15.6" fill="${skin}"/>`, path('M-14 -240C-17 -262 -8 -266 0 -266C8 -266 17 -262 14 -240C13 -250 8 -254 0 -254C-8 -254 -13 -250 -14 -240Z', '#5A322C'), line('M-7.4 -241q2.4 2.4 4.8 0M2.6 -241q2.4 2.4 4.8 0', '#5A322C', 1.4), line('M-2.6 -234q2.6 2 5.2 0', '#C9543F', 1.5), dot(-8, -236.4, 2.3, '#E98F76'), dot(8, -236.4, 2.3, '#E98F76'), path('M-10 -257L-7 -264L-3.6 -259L0 -267L3.6 -259L7 -264L10 -257Q0 -261 -10 -257Z', '#D9A94F'));
    return o;
}
save(D, 'dancer.svg', 220, 330, g('translate(110 318)', dancer()));
/** Repoussé ornament: a symmetrical scroll. */
const scroll = (x, y, s, c = '#FFF3EA', w = 3) => [-1, 1].map((k) => g(`translate(${x} ${y}) scale(${k * s} ${s})`, line('M4 0C24 -22 58 -20 60 2C60 16 42 18 40 6C40 -2 48 -4 52 0M4 2C20 16 38 24 62 22C82 20 92 8 108 10', c, w), path('M60 20q14 -22 34 -22q-10 18 -34 22Z', c), path('M30 -12q0 -18 -14 -26q-4 18 14 26Z', c))).join('') + dot(x, y, 6 * s, c);
{ // front of the box
    save(D, 'box.svg', 640, 330, [`<defs>${DEFS}</defs>`, '<ellipse cx="320" cy="316" rx="300" ry="13" fill="#4A2B2A" opacity=".18"/>',
        ...[70, 570].map((x) => path(`M${x - 34} 276H${x + 34}C${x + 38} 292 ${x + 20} 298 ${x + 16} 316H${x - 16}C${x - 20} 298 ${x - 38} 292 ${x - 34} 276Z`, 'url(#au)')),
        path('M38 36H602L590 262Q588 280 570 280H70Q52 280 50 262Z', 'url(#pe)'), path('M50 262Q52 280 70 280H570Q588 280 590 262L591 244H49Z', 'url(#au)'), path('M20 14Q20 4 32 4H608Q620 4 620 14V34Q620 44 608 44H32Q20 44 20 34Z', 'url(#au)'), line('M30 12H610', '#FFF3D0', 3), ...range(29, (i) => dot(40 + i * 20, 27, 4, '#FFF3D0')),
        path('M96 70H544Q552 70 551 78L545 218Q544 226 536 226H104Q96 226 95 218L89 78Q88 70 96 70Z', 'url(#mi)', `stroke="${GOLD}" stroke-width="5"`), scroll(320, 176, 1.75, '#FFFFFF', 2.4), ...[[116, 94], [524, 94], [120, 204], [520, 204]].map(([x, y]) => [0, 1, 2, 3, 4].map((i) => dot(...polar(x, y, 7, (i / 5) * TAU), 5, '#F6A98F')).join('') + dot(x, y, 4, '#FFF3D0'))]);
}
save(D, 'lid.svg', 640, 170, [`<defs>${DEFS}</defs>`, path('M34 150C34 60 130 14 320 14S606 60 606 150Z', 'url(#pe)'), path('M34 150C34 60 130 14 320 14S606 60 606 150', 'none', `stroke="${GOLD}" stroke-width="6"`), path('M92 148C100 84 180 50 320 50S540 84 548 148Z', 'url(#mi)', `stroke="${GOLD}" stroke-width="4"`), scroll(320, 118, 1.35, '#FFFFFF', 2.8), path('M20 146H620V160Q620 168 610 168H30Q20 168 20 160Z', 'url(#au)'), dot(320, 14, 13, 'url(#au)')]);
{ // the open lid from inside: scalloped shell with an oval window (cut out)
    const N = 11;
    const pts = range(N + 1, (i) => { const a = Math.PI + (i / N) * Math.PI; return [320 + Math.cos(a) * 288, 336 + Math.sin(a) * 296]; });
    let d = 'M32 700V336'; pts.slice(1).forEach(([x, y], i) => { const [px, py] = pts[i]; const r = Math.hypot(x - px, y - py) * 0.56; d += `A${n(r)} ${n(r)} 0 0 1 ${n(x)} ${n(y)}`; }); d += 'V700Z';
    const oval = 'M320 92C452 92 540 214 540 366S452 640 320 640S100 518 100 366S188 92 320 92Z';
    save(D, 'shell.svg', 640, 700, [`<defs>${DEFS}</defs>`, path(d + oval, 'url(#mi)', `fill-rule="evenodd" stroke="${GOLD}" stroke-width="7" stroke-linejoin="round"`),
        ...pts.slice(1, -1).map(([x, y]) => { const a = Math.atan2(y - 366, x - 320); const e = [320 + Math.cos(a) * 232, 366 + Math.sin(a) * 286]; return line(`M${n(x)} ${n(y)}L${n(e[0])} ${n(e[1])}`, '#7FC4A4', 3); }),
        path(oval, 'none', 'stroke="url(#au)" stroke-width="20"'), path(oval, 'none', 'stroke="#FFF3D0" stroke-width="3" transform="translate(12.8 14.6) scale(.96)"'),
        ...range(44, (i) => { const a = (i / 44) * TAU; return dot(320 + Math.cos(a) * 220, 366 + Math.sin(a) * 274, 3.4, '#FFF3D0'); }),
        ...[[70, 640], [570, 640]].map(([x, y]) => range(6, (i) => dot(...polar(x, y, 15, (i / 6) * TAU), 11, '#F6A98F')).join('') + dot(x, y, 9, '#FFF3D0'))]);
}
{ // the key, and the lock where the initial goes
    save(D, 'key.svg', 120, 200, [`<defs>${DEFS}</defs>`, '<rect x="0" y="92" width="52" height="16" fill="url(#au)"/>', path('M52 100C44 40 74 10 94 22C112 34 104 72 74 92V108C104 128 112 166 94 178C74 190 44 160 52 100Z', 'url(#au)', `stroke="${LINE}" stroke-width="2"`), '<ellipse cx="84" cy="52" rx="9" ry="15" transform="rotate(20 84 52)" fill="#FFF3EA"/><ellipse cx="84" cy="148" rx="9" ry="15" transform="rotate(-20 84 148)" fill="#FFF3EA"/>']);
    save(D, 'lock.svg', 160, 160, [`<defs>${DEFS}</defs>`, path('M80 150C20 108 8 78 14 50C20 22 58 14 80 44C102 14 140 22 146 50C152 78 140 108 80 150Z', '#4A2B2A', 'opacity=".25" transform="translate(3 5)"'), path('M80 150C20 108 8 78 14 50C20 22 58 14 80 44C102 14 140 22 146 50C152 78 140 108 80 150Z', 'url(#au)', `stroke="${LINE}" stroke-width="2"`), path('M80 136C34 102 22 78 27 55C32 34 62 32 80 62C98 32 128 34 133 55C138 78 126 102 80 136Z', '#FFF3EA')]);
    save(D, 'note.svg', 240, 60, [line('M10 34C60 14 90 50 120 30S180 14 230 34', GOLD, 2.4), ...[[64, 30, 0.9], [176, 24, 0.9]].map(([x, y, s]) => g(`translate(${x} ${y}) scale(${s})`, '<ellipse cx="0" cy="12" rx="7" ry="5" transform="rotate(-20 0 12)" fill="#E98468"/>', line('M6.4 10V-14Q16 -10 16 0', '#E98468', 3))), ...range(6, (i) => dot(...polar(120, 30, 9, (i / 6) * TAU), 6.6, '#F6A98F')), dot(120, 30, 5, '#FFF3D0')]);
}
{ // painted theatre behind the dancer
    const r = rng(9); const out = [`<defs>${DEFS}<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0B4"/><stop offset=".45" stop-color="#D8F1E2"/><stop offset=".62" stop-color="#FFE9DA"/><stop offset="1" stop-color="#FBBFA3"/></linearGradient></defs>`, '<rect width="1080" height="1920" fill="url(#sk)"/>'];
    range(28, (i) => { const a = (i / 28) * TAU; const w = TAU / 90; out.push(path(`M540 960L${polar(540, 960, 1300, a - w).join(' ')}L${polar(540, 960, 1300, a + w).join(' ')}Z`, '#FFFFFF', 'opacity=".34"')); });
    out.push(dot(540, 960, 250, '#FFF6E6'), dot(540, 960, 300, '#FFF6E6', 'opacity=".4"'));
    const cloud = (x, y, s, c) => g(`translate(${x} ${y}) scale(${s})`, path('M-150 40C-200 40 -200 -20 -146 -20C-140 -70 -70 -86 -44 -46C-20 -96 70 -90 78 -34C130 -50 180 -10 150 40Z', c));
    out.push(cloud(200, 640, 0.9, '#FFFFFF'), cloud(890, 560, 0.8, '#FFFFFF'), cloud(120, 1010, 0.8, '#FFF3EA'), cloud(980, 960, 0.8, '#FFF3EA'));
    range(34, () => { const x = 90 + r() * 900; const y = 330 + r() * 560; const s = 7 + r() * 14; if (Math.hypot(x - 540, y - 960) > 300) out.push(path(`M${n(x)} ${n(y - s)}Q${n(x)} ${n(y)} ${n(x + s)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y + s)}Q${n(x)} ${n(y)} ${n(x - s)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y - s)}Z`, '#FFFFFF')); });
    for (const [y, c, a] of [[1210, '#A9DCC4', 70], [1300, '#7CC4A4', 60], [1420, '#F6A98F', 40]]) out.push(path(`M0 ${y}Q180 ${y - a * 2} 360 ${y - a * 0.3}T720 ${y - a * 0.5}T1080 ${y - a}V1920H0Z`, c));
    // theatre drapes and garland
    for (const s of [1, -1]) out.push(g(s > 0 ? '' : 'translate(1080 0) scale(-1 1)', path('M0 0H330C300 420 240 700 60 860C130 1100 130 1500 110 1920H0Z', '#EE9F82'), ...[60, 130, 200, 270].map((x) => line(`M${x} 0C${x - 10} 400 ${n(x * 0.7)} 680 30 860`, '#D97F62', 5, 'opacity=".6"')), path('M0 830Q50 850 86 830L92 872Q50 896 0 880Z', 'url(#au)')));
    out.push(path('M0 0H1080V250Q990 340 900 250Q810 340 720 250Q630 340 540 250Q450 340 360 250Q270 340 180 250Q90 340 0 250Z', '#F6A98F'), path('M0 250Q90 340 180 250Q270 340 360 250Q450 340 540 250Q630 340 720 250Q810 340 900 250Q990 340 1080 250', 'none', 'stroke="url(#au)" stroke-width="16"'));
    save(D, 'hero-default.svg', 1080, 1920, out);
}
