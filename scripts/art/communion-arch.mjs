/* Capilla blanca: limewashed walls, a deep arched window and clear daylight. */
import { save, n, range, polar, g, circle, path, line, wheat, rng } from './communion-lib.mjs';

/* The window: a thick wall seen from inside. The opening is left empty. */
{
    const inner = 'M44 372V150A86 86 0 0 1 216 150V372Z'; const outer = 'M14 392V140A116 116 0 0 1 246 140V392Z';
    save('arch', 'ventana', 260, 410, ['<defs><linearGradient id="j" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B9AC9A"/><stop offset=".16" stop-color="#CFC4B3"/><stop offset=".5" stop-color="#E6DDCF"/><stop offset=".85" stop-color="#FFFBF1"/><stop offset="1" stop-color="#FFF5DD"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF9E8"/><stop offset="1" stop-color="#DACDB9"/></linearGradient></defs>',
        path(`${outer}${inner}`, 'url(#j)', 'none', 0, 'fill-rule="evenodd"'), path('M14 392L44 372H216L246 392Z', 'url(#s)'), path('M6 392H254V402H6Z', '#FFFCF4'), path('M6 402H254L250 410H10Z', '#C9BCA8'),
        line('M44 372V150A86 86 0 0 1 216 150V372', '#A99A85', 1.2, 'opacity=".7"'), line('M14 392V140A116 116 0 0 1 246 140V392', '#FFFFFF', 1.6, 'opacity=".9"'),
        // a fanlight: its bars stay in the arch, clear of the faces below
        line('M44 150H216M130 150V64M130 150L69 89M130 150L191 89M98 150A32 32 0 0 1 162 150', '#6B4A35', 3.6), line('M44 148.9H216M129 150V65', '#A98262', 1)]);
    // the same window, thrown on the wall by the sun
    const P = (u, v) => `${n(u * 268 + (1 - v) * 118 + v * 6)} ${n(12 + v * 500 + (u - 0.5) * (1 - v) * 46)}`; const curve = (a, b, r = 0.5) => range(25, (i) => { const t = a + ((b - a) * i) / 24; return P(0.5 - r * Math.cos(t), 0.33 - 0.33 * (r / 0.5) * Math.sin(t)); }).join('L');
    save('arch', 'luz', 400, 520, ['<defs><linearGradient id="z" x1=".7" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#FFFEF7"/><stop offset=".6" stop-color="#FFF5D9"/><stop offset="1" stop-color="#FFEFC8" stop-opacity=".55"/></linearGradient><filter id="b" x="-.05" y="-.05" width="1.1" height="1.1"><feGaussianBlur stdDeviation="1.6"/></filter></defs>',
        g('', `<g filter="url(#b)">${path(`M${P(0, 1)}L${curve(0, Math.PI)}L${P(1, 1)}Z`, 'url(#z)')}${line(`M${P(0, 0.33)}L${P(1, 0.33)}M${P(0.5, 0.33)}L${P(0.5, 0)}M${P(0.5, 0.33)}L${P(0.15, 0.1)}M${P(0.5, 0.33)}L${P(0.85, 0.1)}M${curve(0, Math.PI, 0.19)}`, '#CDB994', 6, 'opacity=".75"')}</g>`)]);
}
/* A clay jar with wheat, standing on the floor. */
{
    const W = { grain: '#E2BC74', dark: '#B98945', line: '#7A5A30', stalk: '#C6A35E', shine: '#FFF6DA', sw: 0.8, size: 11, ear: 54, awns: 2, rows: 7 };
    save('arch', 'jarron', 196, 232, g('translate(22 4)', ['<defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D98F68"/><stop offset=".3" stop-color="#C6734C"/><stop offset="1" stop-color="#8A4528"/></linearGradient></defs>',
        '<ellipse cx="58" cy="219" rx="56" ry="8" fill="#6E5B47" opacity=".28"/>',
        ...[[-0.42, 88, -0.5], [-0.22, 104, -0.3], [-0.05, 112, 0.12], [0.14, 100, 0.35], [0.36, 86, 0.6], [-0.6, 66, -0.6], [0.54, 64, 0.7]].map(([t, s, b]) => wheat(76 + t * 14, 148, -1.57 + t * 0.8, { ...W, stem: s * 0.86, bend: b })),
        path('M58 138H94Q92 150 98 158Q118 172 112 198Q108 216 92 219H60Q44 216 40 198Q34 172 54 158Q60 150 58 138Z', 'url(#c)'), path('M55 134H97V141H55Z', '#D98F68'), line('M41 184Q76 194 111 184M42 190Q76 200 110 190', '#F0C6A4', 1.4, 'opacity=".75"')]));
}
save('arch', 'espiga', 200, 60, [wheat(8, 44, -0.2, { grain: '#D9B06A', dark: '#B08443', line: '#7A5A30', stalk: '#C6A35E', shine: '#FFF6DA', sw: 0.9, size: 12, ear: 66, awns: 2, bend: 0.12, stem: 92, rows: 8 })]);
{
    const r = rng(31); const field = range(620, () => { const t = r(); const y = 1290 + t * t * 640; const x = r() * 1120 - 20; const s = 0.4 + t * 1.5; return { y, x, s }; }).sort((a, b) => a.y - b.y);
    save('arch', 'hero-default', 1080, 1920, ['<defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB6C4"/><stop offset=".45" stop-color="#CFE0DC"/><stop offset=".68" stop-color="#FBEBC9"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#F1E6D3"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EBCB86"/><stop offset="1" stop-color="#B9822F"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#k)"/>',
        circle(800, 560, 74, '#FFF8E2'), circle(800, 560, 120, '#FFF8E2', 'opacity=".35"'), path('M0 1090Q180 980 380 1050T760 1010T1080 1060V1320H0Z', '#A9BDA3'), path('M0 1180Q260 1080 520 1150T1080 1120V1400H0Z', '#8AA37F'),
        // the chapel
        path('M330 1310V900H700V1310Z', 'url(#w)'), path('M700 900L900 960V1310H700Z', '#D8C9B2'), path('M300 905L515 800L730 905V918H300Z', '#C6734C'), path('M700 896L920 962V976L700 916Z', '#A65A38'),
        path('M430 820V640Q430 560 515 545Q600 560 600 640V820Z', 'url(#w)'), path('M600 640V820L640 836V660Q640 590 545 548Q600 570 600 640Z', '#D8C9B2'), path('M470 800V680A45 45 0 0 1 560 680V800Z', '#8FB6C4'), path('M492 716Q494 676 515 674Q536 676 538 716L546 732H484Z', '#A8793A'), circle(515, 738, 8, '#7A5524'), path('M510 470H520V494H542V504H520V548H510V504H488V494H510Z', '#7A5524'),
        path('M455 1310V1120A60 60 0 0 1 575 1120V1310Z', '#8A4528'), path('M515 1062V1310', 'none', '#6B3420', 5), path('M380 1130V1070A24 24 0 0 1 428 1070V1130ZM602 1130V1070A24 24 0 0 1 650 1070V1130Z', '#6F95A3'), path('M760 1160V1100A22 26 0 0 1 804 1108V1168Z', '#5F8492'),
        ...[[180, 1290, 130], [980, 1270, 150]].map(([x, y, s]) => path(`M${x - s * 0.09} ${y}Q${x} ${y - s} ${x} ${y - s * 1.3}Q${x + 6} ${y - s} ${x + s * 0.12} ${y}Z`, '#6B5238') + range(26, () => { const [px, py] = polar(x, y - s * 1.7, r() * s * 0.9, r() * 6.28); return circle(px, py * 1, s * (0.16 + r() * 0.16), ['#7E9A76', '#93AC88', '#6C8A66'][Math.floor(r() * 3)]); }).join('')),
        path('M0 1300Q300 1262 600 1290T1080 1280V1920H0Z', 'url(#f)'), ...field.map(({ x, y, s }) => line(`M${n(x)} ${n(y + 60 * s)}Q${n(x + 4 * s)} ${n(y + 20 * s)} ${n(x + 2 * s)} ${n(y)}`, '#C99A48', n(1.8 * s)) + `<ellipse cx="${n(x + 2 * s)}" cy="${n(y - 12 * s)}" rx="${n(5 * s)}" ry="${n(18 * s)}" fill="${r() > 0.5 ? '#F3D58E' : '#DDB05C'}" transform="rotate(${n(r() * 26 - 8)} ${n(x)} ${n(y)})"/>`)]);
}
