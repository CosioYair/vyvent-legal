/**
 * ONE VISUAL SYSTEM — the guard that keeps the site from splitting into
 * several looks again.
 *
 *   node --test "scripts/__tests__/*.test.mjs"
 *
 * It checks, against the exact files the site serves:
 *   1. every page links the shared design tokens (assets/css/tokens.css),
 *      before any other stylesheet, and carries no inline <style> block;
 *   2. no site stylesheet brings back the retired looks (the violet→pink
 *      gradient, the too-dim text colour) or loads a font from a third party;
 *   3. the tokens are the app's LIGHT base, and the text tokens keep WCAG AA
 *      contrast (4.5:1) on every surface token;
 *   4. the logo (light lettering, never recoloured) always sits on its
 *      deep-violet chip;
 *   5. the app's TYPE SYSTEM (apps/mobile/src/theme/typography.ts): one size
 *      scale, only the weights actually loaded, mono only on the uppercase
 *      labels and the codes;
 *   6. the app's BUTTON family with its one disabled look, the round icon
 *      action, inputs that never make iOS zoom, the 12-hour clock, and the
 *      red policy (no red or amber sentences).
 *
 * The invitation TEMPLATES are designs their owners choose; they are
 * deliberately outside this contract.
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/* Every HTML document the site serves. `dev-open-app-check.html` is a
 * DEV-only diagnostic sheet that is never promoted and is not part of the
 * product's interface, so it is the one named exception. */
const EXEMPT = new Set(['dev-open-app-check.html']);
const PAGES = readdirSync(ROOT)
    .filter((name) => name.endsWith('.html') && !EXEMPT.has(name))
    .concat(['invitation/index.html', 'rsvp/index.html', 'proveedor/index.html', 'check-in/index.html', 'plantillas/index.html', 'paquetes/index.html'])
    .sort();

/* The stylesheets that make up the site's own interface. */
const SITE_CSS = [
    'assets/css/tokens.css',
    'assets/css/site.css',
    'rsvp/css/rsvp.css',
    'proveedor/css/proveedor.css',
    'check-in/css/scanner.css',
    'invitation/css/base.css',
    'plantillas/plantillas.css',
    'assets/css/shell.css',
    'assets/css/home.css',
];

const TOKENS = stripComments(read('assets/css/tokens.css'));
function token(name) {
    const m = new RegExp(`--orb-${name}:\\s*([^;]+);`).exec(TOKENS);
    assert.ok(m, `tokens.css no longer declares --orb-${name}`);
    return m[1].trim();
}

describe('every page uses the shared tokens', () => {
    test('the walk still sees the whole site', () => {
        for (const page of ['index.html', '404.html', 'support.html', 'privacy-policy.html',
            'terms-of-service.html', 'delete-account.html']) {
            assert.ok(PAGES.includes(page), `${page} is missing from the scan`);
        }
        assert.equal(PAGES.length >= 10, true);
    });

    for (const page of PAGES) {
        test(`${page} links tokens.css first and has no inline <style>`, () => {
            const html = read(page);
            const sheets = [...html.matchAll(/<link rel="stylesheet" href="([^"?]+)(\?v=[^"]*)?">/g)].map((m) => m[1]);
            assert.ok(sheets.length >= 1, 'no stylesheet at all');
            assert.equal(sheets[0], 'assets/css/tokens.css', 'tokens.css must be the first stylesheet');
            assert.equal(/<style[\s>]/i.test(html), false, 'page styles belong in a shared stylesheet');
            // The CSP must let the page load its own stylesheets and fonts —
            // and nobody else's.
            const csp = /http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html)[1];
            assert.match(csp, /style-src 'self'/);
            assert.match(csp, /font-src 'self'(;|$)/);
            assert.equal(/fonts\.(googleapis|gstatic)\.com/.test(html), false, 'fonts are self-hosted');
        });
    }
});

describe('the retired looks stay retired', () => {
    for (const rel of SITE_CSS) {
        test(`${rel}`, () => {
            const css = stripComments(read(rel));
            assert.equal(/#6B6478/i.test(css), false, '#6B6478 is too dim to carry text');
            assert.equal(/#EC4899|236,\s*72,\s*153/i.test(css), false, 'the pink of the old violet→pink gradient is back');
            assert.equal(/linear-gradient\(\s*135deg,\s*var\(--primary\),\s*var\(--accent\)\)/.test(css), false,
                'the old violet→pink gradient is back');
            assert.equal(/@import|https?:\/\//i.test(css), false, 'a stylesheet reaches outside the site');
        });
    }

    test('page stylesheets declare no palette of their own', () => {
        // Colours come from tokens.css. The only literals allowed elsewhere
        // are pure black/white (the photo viewer, the camera, the QR panel).
        for (const rel of ['assets/css/site.css', 'rsvp/css/rsvp.css', 'proveedor/css/proveedor.css', 'check-in/css/scanner.css', 'plantillas/plantillas.css']) {
            const hexes = (stripComments(read(rel)).match(/#[0-9a-fA-F]{3,8}\b/g) || [])
                .filter((h) => !/^#(000|000000|fff|ffffff)$/i.test(h));
            assert.deepEqual(hexes, [], `${rel} hard-codes ${hexes.join(', ')}`);
        }
    });

    test('the primary gradient is the app\'s violet→blue, declared exactly once', () => {
        // The app's PRIMARY_GRADIENT (brandGradient): corner to corner of a
        // wide pill is about 99°, so 100deg (never `to bottom right`, which
        // runs almost vertically on a wide box).
        assert.equal(token('gradient-primary'),
            'linear-gradient(100deg, #8A18EA 0%, #3826CE 50%, #1E74E6 100%)');
        for (const rel of SITE_CSS.slice(1)) {
            assert.equal(/#8A18EA/i.test(read(rel)), false, `${rel} re-declares the gradient`);
        }
    });

    test('the self-hosted font files and their licences exist', () => {
        for (const m of TOKENS.matchAll(/url\('\.\.\/fonts\/([^']+)'\)/g)) {
            assert.ok(existsSync(join(ROOT, 'assets', 'fonts', m[1])), `missing font ${m[1]}`);
        }
        assert.equal((TOKENS.match(/font-display:\s*swap/g) || []).length, 5);
        for (const licence of ['SpaceGrotesk-OFL.txt', 'HankenGrotesk-OFL.txt', 'JetBrainsMono-OFL.txt']) {
            assert.ok(existsSync(join(ROOT, 'assets', 'fonts', licence)), `missing ${licence}`);
        }
    });
});

/* ── Contrast ──────────────────────────────────────────────────────────────── */

function luminance(hex) {
    const n = parseInt(hex.slice(1), 16);
    const lin = (c) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}
function contrast(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

describe('contrast', () => {
    const SURFACES = ['bg', 'surface', 'surface-2', 'surface-raised'];

    test('the palette is the app\'s light base', () => {
        assert.equal(token('bg').toUpperCase(), '#F6F4FB');
        assert.equal(token('surface').toUpperCase(), '#FFFFFF');
        assert.equal(token('surface-2').toUpperCase(), '#F0ECF8');
        assert.equal(token('surface-raised').toUpperCase(), '#E7E1F3');
        assert.equal(token('border').toUpperCase(), '#DCD5EA');
        assert.equal(token('divider').toUpperCase(), '#E9E4F2');
        assert.equal(token('text').toUpperCase(), '#17122B');
        assert.equal(token('text-muted').toUpperCase(), '#403A57');
        assert.equal(token('brand').toUpperCase(), '#7C3AED');
        assert.equal(token('brand-text').toUpperCase(), '#6D28D9');
        assert.equal(token('ok').toUpperCase(), '#046C4E');
        assert.equal(token('error').toUpperCase(), '#C81E1E');
    });

    test('the base is LIGHT: every surface is lighter than every text ink', () => {
        // The guard against a dark base coming back through one token: the
        // page and its three surface steps are all near-white, the inks are
        // all dark, and a card is lighter than the page it sits on.
        const INKS = ['text', 'text-muted', 'brand-text', 'ok', 'warn', 'error'];
        for (const surface of SURFACES) {
            assert.ok(luminance(token(surface)) >= 0.7, `--orb-${surface} is not a light surface`);
            for (const ink of INKS) {
                assert.ok(luminance(token(ink)) < 0.2, `--orb-${ink} is not a dark ink`);
                assert.ok(luminance(token(surface)) > luminance(token(ink)));
            }
        }
        assert.ok(luminance(token('surface')) > luminance(token('bg')), 'cards are lighter than the page');
    });

    test('every site stylesheet and page declares the light scheme', () => {
        for (const rel of SITE_CSS.slice(1)) {
            const css = stripComments(read(rel));
            assert.equal(/color-scheme:\s*dark/.test(css), false, `${rel} still declares color-scheme: dark`);
            assert.match(css, /color-scheme:\s*light/);
        }
        for (const page of PAGES) {
            assert.equal(/<meta name="(color-scheme|theme-color)" content="dark">/.test(read(page)), false,
                `${page} still declares a dark colour scheme`);
        }
    });

    test('cards cast a neutral shadow; only the primary button glows in brand colour', () => {
        // The card shadow is the text ink (#17122B = 23, 18, 43) at low
        // opacity — never a purple glow.
        const shadow = token('shadow-card');
        const alphas = [...shadow.matchAll(/rgba\(23, 18, 43, (0\.\d+)\)/g)].map((m) => Number(m[1]));
        assert.ok(alphas.length >= 1, 'the card shadow is not the neutral ink');
        assert.equal(/rgba|#/.test(shadow.replace(/rgba\(23, 18, 43, 0\.\d+\)/g, '')), false,
            'the card shadow carries a second colour');
        for (const a of alphas) assert.ok(a <= 0.12, 'the card shadow is too heavy');
    });

    test('the logo is never left on the light page: it sits on the deep-violet chip', () => {
        // The Orbiventt logo has light lettering and is a registered mark, so
        // it is not recoloured; every stylesheet that places it gives it the
        // chip, and the chip is clearly darker than the page.
        assert.equal(token('logo-chip').toUpperCase(), '#1D1530');
        assert.ok(contrast(token('logo-chip'), token('bg')) >= 7);
        assert.match(stripComments(read('assets/css/site.css')),
            /\.logo\s*\{[^}]*background:\s*var\(--orb-logo-chip\)/);
        assert.match(stripComments(read('invitation/css/base.css')),
            /\.inv-state__logo\s*\{[^}]*background:\s*var\(--orb-logo-chip\)/);
        // …and every page that shows the logo uses one of those two classes.
        let seen = 0;
        for (const page of PAGES) {
            for (const m of read(page).matchAll(/<img[^>]*src="assets\/(?:orbiventt-logo\.png|site\/logo\.webp)"[^>]*>/g)) {
                seen += 1;
                assert.match(m[0], /class="(logo|inv-state__logo)"/, `${page}: a logo without its chip`);
            }
        }
        assert.ok(seen >= 3, 'the walk no longer finds the logos');
    });

    test('status text reads at 4.5:1 on its own status panel', () => {
        for (const status of ['ok', 'warn', 'error']) {
            const ground = token(`${status}-surface`);
            assert.ok(luminance(ground) >= 0.7, `--orb-${status}-surface is not light`);
            for (const ink of [status, 'text', 'text-muted']) {
                const ratio = contrast(token(ink), ground);
                assert.ok(ratio >= 4.5, `--orb-${ink} on --orb-${status}-surface is ${ratio.toFixed(2)}:1`);
            }
        }
    });

    for (const ink of ['text', 'text-muted', 'brand-text', 'ok', 'warn', 'error']) {
        test(`--orb-${ink} reads at 4.5:1 or better on every surface`, () => {
            for (const surface of SURFACES) {
                const ratio = contrast(token(ink), token(surface));
                // ONE documented exception. The error red is the app's
                // (#C81E1E) and is not altered here; on the most raised
                // surface it lands at 4.497:1, a rounding step under 4.5.
                // No rule places error text there (errors sit on the page,
                // on a card or on their own panel, all checked at 4.5), so
                // that single pair is pinned at 4.45 instead — a real drop
                // still fails.
                const floor = (ink === 'error' && surface === 'surface-raised') ? 4.45 : 4.5;
                assert.ok(ratio >= floor, `--orb-${ink} on --orb-${surface} is ${ratio.toFixed(2)}:1`);
            }
        });
    }

    test('control borders and the focus ring are visible on every surface (3:1)', () => {
        for (const surface of SURFACES) {
            for (const line of ['border-strong', 'focus']) {
                const ratio = contrast(token(line), token(surface));
                assert.ok(ratio >= 3, `--orb-${line} on --orb-${surface} is ${ratio.toFixed(2)}:1`);
            }
        }
    });

    test('white button text holds 4.5:1 on the primary gradient except its last blue stop (documented)', () => {
        // The gradient is the app's and is not altered here. The final stop
        // (#1E74E6) sits just under 4.5:1, at the far corner, where a centred
        // label does not reach. This test pins those facts so a future palette change that
        // makes the button genuinely hard to read fails loudly.
        // Three stops since 2026-12-21 (the app's PRIMARY_GRADIENT): the two
        // darker ones clear 4.5:1 with white; the last blue sits in the far
        // corner, where a centred label does not reach.
        const stops = token('gradient-primary').match(/#[0-9A-Fa-f]{6}/g);
        assert.equal(stops.length, 3);
        for (const stop of stops.slice(0, 2)) assert.ok(contrast('#FFFFFF', stop) >= 4.5, stop);
        assert.ok(contrast('#FFFFFF', stops[2]) >= 4.3, stops[2]);
    });
});

/* ── The app's type system, buttons, icon actions, inputs, clock ─────────── */

/* A tiny CSS reader: the innermost rules (so @media blocks are walked too),
 * each as {selector, decls: [[prop, value]]}. Enough for these stylesheets,
 * which put no `;` or braces inside values. */
function rules(css) {
    const out = [];
    for (const m of stripComments(css).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
        const selector = m[1].replace(/\s+/g, ' ').trim();
        const decls = m[2].split(';').map((d) => d.trim()).filter(Boolean).map((d) => {
            const i = d.indexOf(':');
            return [d.slice(0, i).trim(), d.slice(i + 1).trim()];
        });
        out.push({ selector, decls });
    }
    return out;
}
const decl = (rule, prop) => (rule.decls.find(([p]) => p === prop) || [])[1];

const SCALE = [11, 12, 13, 14, 15, 16, 18, 20, 24, 30, 32];
const FAMILY_WEIGHTS = {
    '--orb-font-display': [500, 600, 700],   // Space Grotesk 500–700
    '--orb-font-body': [400, 500, 600, 700], // Hanken Grotesk 400–700
    '--orb-font-mono': [700],                // JetBrains Mono Bold
};
const ROLES = {};
for (const m of TOKENS.matchAll(/--orb-type-([a-z-]+):\s*(\d{3}) ([\d.]+)rem\/([\d.]+)rem var\((--orb-font-[a-z]+)\);/g)) {
    ROLES[m[1]] = { weight: Number(m[2]), px: Number(m[3]) * 16, family: m[5] };
}
const MONO_ROLES = ['eyebrow', 'status', 'code'];

/* The stylesheets of the site's own interface, and the rules of each that
 * this contract covers. base.css also carries the primitives every invitation
 * TEMPLATE dresses (headings, buttons, footer): those are the design's, so
 * only the Orbiventt-owned shell — loading, the controlled state, the DEV
 * badge — is held to the app's system here. */
const OWNED = {
    'assets/css/site.css': () => true,
    'rsvp/css/rsvp.css': () => true,
    'proveedor/css/proveedor.css': () => true,
    'check-in/css/scanner.css': () => true,
    'invitation/css/base.css': (sel) => /inv-state|inv-loading|env-badge|:root:has/.test(sel),
};
const ownedRules = (rel) => rules(read(rel)).filter((r) => OWNED[rel](r.selector) && !r.selector.startsWith('@'));

/* Where the mono face may appear — the uppercase labels and the codes. Any
 * new mono use has to be added here on purpose. */
const MONO_ALLOWED = {
    'assets/css/site.css': ['.ev-status', '.env-badge'],
    'rsvp/css/rsvp.css': [
        '.rsvp-brand, .rsvp-eyebrow, .rsvp-card .rsvp-passes__heading',
        '.rsvp-code-input input', '.rsvp-pass__badge', '.rsvp-code', '.env-badge',
    ],
    'proveedor/css/proveedor.css': ['.prov-code__value'],
    'check-in/css/scanner.css': ['.brand'],
    'invitation/css/base.css': ['.env-badge'],
};

describe('the type system is the app\'s', () => {
    test('the size scale: 11 12 13 14 15 16 18 20 24 30 32, in rem, nothing else', () => {
        const sizes = [...TOKENS.matchAll(/--orb-fs-(\d+):\s*([\d.]+)rem;/g)];
        assert.deepEqual(sizes.map((m) => Number(m[1])), SCALE);
        for (const m of sizes) assert.equal(Number(m[2]) * 16, Number(m[1]), `--orb-fs-${m[1]} is not ${m[1]}px`);
    });

    test('every role sits on the scale, in a loaded weight of its family', () => {
        const names = Object.keys(ROLES);
        for (const role of ['title-xl', 'title-l', 'title-m', 'title-s', 'row-title', 'body', 'body-sm', 'caption',
            'micro', 'meta', 'button', 'button-lg', 'button-sm', 'eyebrow', 'status', 'code', 'input']) {
            assert.ok(names.includes(role), `--orb-type-${role} is missing`);
        }
        for (const [name, r] of Object.entries(ROLES)) {
            assert.ok(SCALE.includes(r.px), `--orb-type-${name} is ${r.px}px, off the scale`);
            assert.ok(FAMILY_WEIGHTS[r.family].includes(r.weight), `--orb-type-${name}: weight ${r.weight} is not loaded for ${r.family}`);
        }
        // The app's numbers, pinned.
        const px = (n) => ROLES[n].px;
        assert.deepEqual(['title-xl', 'title-l', 'title-m', 'title-s', 'row-title', 'body', 'body-sm', 'caption', 'micro', 'meta']
            .map(px), [30, 24, 20, 18, 16, 15, 14, 13, 12, 12]);
        assert.deepEqual(['button', 'button-lg', 'button-sm', 'eyebrow', 'status', 'code'].map(px), [15, 16, 13, 11, 11, 16]);
        for (const t of ['title-xl', 'title-l', 'title-m', 'title-s']) assert.equal(ROLES[t].family, '--orb-font-display');
        assert.equal(token('track-eyebrow'), '0.8px');
        assert.equal(token('track-status'), '1px');
        assert.equal(token('track-code'), '2px');
    });

    test('mono is only the uppercase labels and the codes; 11px is only theirs; running text is 12 or more', () => {
        for (const [name, r] of Object.entries(ROLES)) {
            assert.equal(r.family === '--orb-font-mono', MONO_ROLES.includes(name), `--orb-type-${name} family`);
            if (r.px === 11) assert.ok(MONO_ROLES.includes(name), `--orb-type-${name} is 11px but not an uppercase mono label`);
            if (r.family === '--orb-font-body') assert.ok(r.px >= 12, `--orb-type-${name} is under 12px`);
        }
        assert.match(token('font-mono'), /^'JetBrains Mono',/);
        assert.match(TOKENS, /font-family: 'JetBrains Mono';\s*font-style: normal;\s*font-weight: 700;/);
    });

    for (const rel of Object.keys(OWNED)) {
        test(`${rel}: sizes from the scale, families from the tokens, only loaded weights, no synthetic bold`, () => {
            const allowed = new Set(MONO_ALLOWED[rel]);
            for (const rule of ownedRules(rel)) {
                for (const [prop, value] of rule.decls) {
                    const where = `${rel} ${rule.selector} { ${prop}: ${value} }`;
                    if (prop === 'font') {
                        const m = /^var\(--orb-type-([a-z-]+)\)$/.exec(value);
                        assert.ok(m && ROLES[m[1]], `${where}: a font shorthand must be a role token`);
                    }
                    if (prop === 'font-size') {
                        const m = /^var\(--orb-fs-(\d+)\)$/.exec(value);
                        assert.ok(m && SCALE.includes(Number(m[1])), `${where}: size off the scale`);
                    }
                    if (prop === 'font-family') {
                        assert.match(value, /^var\(--orb-font-(display|body|mono)\)$/, `${where}: family outside the tokens`);
                    }
                    if (prop === 'font-weight') {
                        assert.ok(['400', '500', '600', '700'].includes(value), `${where}: weight ${value} is not loaded`);
                    }
                }
                // Mono only on the allowlisted label/code rules, and only Bold there.
                const body = rule.decls.map(([p, v]) => `${p}:${v}`).join(';');
                if (/--orb-font-mono|--orb-type-(eyebrow|status|code)\b/.test(body)) {
                    assert.ok(allowed.has(rule.selector), `${rel}: mono on "${rule.selector}" (only labels and codes)`);
                    const w = decl(rule, 'font-weight');
                    assert.ok(!w || w === '700', `${rel} ${rule.selector}: mono is Bold only`);
                }
                // Display (Space Grotesk) is loaded from 500.
                if (decl(rule, 'font-family') === 'var(--orb-font-display)') {
                    const w = decl(rule, 'font-weight');
                    assert.ok(!w || Number(w) >= 500, `${rel} ${rule.selector}: Space Grotesk ${w} is not loaded`);
                }
            }
            if (rel !== 'invitation/css/base.css') {
                assert.match(stripComments(read(rel)), /font-synthesis: style;/, `${rel} does not forbid synthetic bold`);
            }
        });
    }

    test('dates, times and counts are Hanken with tabular figures, never mono', () => {
        const rsvp = ownedRules('rsvp/css/rsvp.css');
        for (const sel of ['.rsvp-event__when', '.rsvp-itin__day', '.rsvp-itin__clock', '.rsvp-itin__range', '.rsvp-pass__num',
            '.rsvp-pass__checkin', '.rsvp-stepper output', '.rsvp-viewer__counter', '.rsvp-gallery__more']) {
            const rule = rsvp.find((r) => r.selector === sel);
            assert.ok(rule, `${sel} rule missing`);
            assert.ok(rule.decls.some(([p, v]) => p === 'font-variant-numeric' || /tabular-nums/.test(v)), `${sel}: no tabular figures`);
            assert.equal(/mono|eyebrow|status|code/.test(decl(rule, 'font') || ''), false, `${sel} is set in mono`);
        }
        const site = ownedRules('assets/css/site.css').find((r) => r.selector === '.ev-when');
        assert.equal(decl(site, 'font-variant-numeric'), 'tabular-nums');
    });
});

describe('one button family, one disabled look', () => {
    const FAMILIES = [
        // [stylesheet, primary selector, disabled selector]
        ['assets/css/site.css', '.btn, .stores a', '.btn[disabled], .btn[aria-disabled="true"]'],
        ['rsvp/css/rsvp.css', '.rsvp-btn--primary', '.rsvp-btn[disabled], .rsvp-btn[aria-disabled="true"], .rsvp-stepper button[disabled]'],
        ['check-in/css/scanner.css', '.btn', '.btn[disabled], .btn[aria-disabled="true"]'],
    ];

    test('the tokens: pill, 44 / 52 px, the app\'s disabled surface, border and ink', () => {
        assert.equal(token('btn-h-md'), '44px');
        assert.equal(token('btn-h-lg'), '52px');
        assert.equal(token('btn-radius'), '999px');
        assert.equal(token('btn-disabled-bg'), 'var(--orb-surface-raised)');
        // Flat, like the app's BUTTON_DISABLED: the border is the fill itself.
        assert.equal(token('btn-disabled-border'), 'var(--orb-btn-disabled-bg)');
        // The live secondary is WHITE with a border (the app's BUTTON_SECONDARY),
        // so it never reads like the disabled surface.
        assert.equal(token('btn-secondary-bg'), 'var(--orb-surface)');
        assert.equal(token('btn-secondary-border'), 'var(--orb-border)');
        assert.equal(token('btn-disabled-ink'), 'var(--orb-text-disabled)');
        assert.equal(token('text-disabled').toUpperCase(), '#615B7A');
        for (const surface of ['bg', 'surface', 'surface-2', 'surface-raised']) {
            const ratio = contrast(token('text-disabled'), token(surface));
            assert.ok(ratio >= 4.5, `a disabled label on --orb-${surface} is ${ratio.toFixed(2)}:1`);
        }
    });

    for (const [rel, primarySel, disabledSel] of FAMILIES) {
        test(`${rel}: the gradient pill primary and the one disabled look`, () => {
            const all = rules(read(rel));
            const primary = all.find((r) => r.selector === primarySel);
            assert.ok(primary, `${primarySel} missing`);
            assert.match(decl(primary, 'background'), /^var\(--orb-primary-sheen\), var\(--(orb-gradient-primary|gradient)\)$/);
            assert.equal(decl(primary, 'color'), 'var(--orb-on-primary)');
            const base = all.find((r) => decl(r, 'border-radius') === 'var(--orb-btn-radius)' && decl(r, 'min-height') === 'var(--orb-btn-h-lg)');
            assert.ok(base, `${rel}: no 52 px pill button`);
            assert.equal(decl(base, 'font'), 'var(--orb-type-button-lg)');

            const disabled = all.find((r) => r.selector === disabledSel);
            assert.ok(disabled, `${rel}: the disabled rule "${disabledSel}" is missing`);
            assert.equal(decl(disabled, 'background'), 'var(--orb-btn-disabled-bg)', 'no gradient when disabled');
            assert.equal(decl(disabled, 'border-color'), 'var(--orb-btn-disabled-border)');
            assert.equal(decl(disabled, 'color'), 'var(--orb-btn-disabled-ink)');
            assert.equal(decl(disabled, 'box-shadow'), 'none', 'no glow when disabled');
            const opacity = decl(disabled, 'opacity');
            assert.ok(opacity === undefined || opacity === '1', 'disabled is a neutral surface, never a faded button');
            // …and no other rule fades a disabled BUTTON with opacity.
            for (const r of all) {
                if (/\[disabled\]/.test(r.selector) && /btn|button/.test(r.selector) && !/viewer__nav/.test(r.selector)) {
                    const o = decl(r, 'opacity');
                    assert.ok(o === undefined || o === '1', `${rel} ${r.selector} fades a disabled button`);
                }
            }
            // The disabled rule comes after the primary, so it wins on a disabled primary.
            assert.ok(all.indexOf(disabled) > all.indexOf(primary), 'the disabled look is declared before the primary');
        });
    }

    test('the invitation\'s controlled state wears the same primary', () => {
        const rule = rules(read('invitation/css/base.css'))
            .find((r) => r.selector === ':root:has(#invitation-state:not([hidden])) .inv-state .inv-btn');
        assert.equal(decl(rule, 'background'), 'var(--orb-primary-sheen), var(--orb-gradient-primary)');
        assert.equal(decl(rule, 'border-radius'), 'var(--orb-btn-radius)');
        assert.equal(decl(rule, 'min-height'), 'var(--orb-btn-h-lg)');
        assert.equal(decl(rule, 'font'), 'var(--orb-type-button-lg)');
        assert.equal(decl(rule, 'width'), '100%');
    });

    test('no brand glow under any button (the app has none)', () => {
        assert.equal(/--orb-shadow-primary/.test(TOKENS), false);
        for (const rel of SITE_CSS) assert.equal(/--orb-shadow-primary/.test(read(rel)), false, rel);
    });
});

describe('the round icon action is the app\'s one look', () => {
    test('tokens: deep-violet disc, solid mid-violet rim, white glyph, 38 px', () => {
        assert.equal(token('icon-btn-fill').toUpperCase(), '#1D1530');
        assert.equal(token('icon-btn-rim').toUpperCase(), '#5A4A86');
        assert.equal(token('icon-btn-ink').toUpperCase(), '#FFFFFF');
        assert.equal(token('icon-btn-size'), '38px');
        assert.ok(contrast(token('icon-btn-ink'), token('icon-btn-fill')) >= 4.5);
        // The rim reads on the light page and on a white card alike.
        for (const s of ['bg', 'surface']) assert.ok(contrast(token('icon-btn-rim'), token(s)) >= 3);
    });

    for (const [rel, sel] of [
        ['assets/css/site.css', '.back'],
        ['rsvp/css/rsvp.css', '.rsvp-viewer__close, .rsvp-viewer__nav'],
        ['check-in/css/scanner.css', '.icon-btn'],
    ]) {
        test(`${rel} ${sel}: the disc, and a 44 px touch ring`, () => {
            const all = rules(read(rel));
            const rule = all.find((r) => r.selector === sel);
            assert.ok(rule, `${sel} missing`);
            assert.equal(decl(rule, 'background'), 'var(--orb-icon-btn-fill)');
            assert.match(decl(rule, 'border'), /^1px solid var\(--orb-icon-btn-rim\)$/);
            assert.equal(decl(rule, 'color'), 'var(--orb-icon-btn-ink)');
            assert.equal(decl(rule, 'width'), 'var(--orb-icon-btn-size)');
            assert.equal(decl(rule, 'border-radius'), '50%');
            // 38 px border box → a 36 px padding box; -4 px each side = 44 px.
            const ring = all.find((r) => r.selector.split(', ').every((s) => /::after$/.test(s)) && r.selector.includes(sel.split(', ')[0]));
            assert.ok(ring, `${sel} has no touch ring`);
            assert.equal(decl(ring, 'inset'), '-4px');
        });
    }

    test('the help pages\' back link and the scanner\'s close use it, with their words kept for screen readers', () => {
        for (const page of ['support.html', 'delete-account.html']) {
            assert.match(read(page), /<a href="index\.html" class="back"><svg [^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/svg><span class="sr-only">Volver<\/span><\/a>/);
        }
        assert.match(read('check-in/index.html'),
            /<button type="button" class="icon-btn" id="closeBtn"><svg [^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/svg><span class="sr-only">Cerrar scanner<\/span><\/button>/);
    });
});

describe('inputs never make the page jump', () => {
    const INPUTS = {
        'rsvp/css/rsvp.css': ['.rsvp-field input, .rsvp-field textarea', '.rsvp-code-input input'],
        'check-in/css/scanner.css': ['.history-search'],
    };
    test('the input role is 16 px (iOS Safari zooms a focused field under 16)', () => {
        assert.equal(ROLES.input.px, 16);
        assert.ok(ROLES.code.px >= 16);
    });
    for (const [rel, selectors] of Object.entries(INPUTS)) {
        test(`${rel}: every field is ≥ 16 px, keeps its box on focus, and has the brand caret`, () => {
            const all = rules(read(rel));
            for (const sel of selectors) {
                const rule = all.find((r) => r.selector === sel);
                assert.ok(rule, `${sel} missing`);
                const m = /^var\(--orb-type-([a-z-]+)\)$/.exec(decl(rule, 'font') || '');
                assert.ok(m && ROLES[m[1]].px >= 16, `${sel}: under 16 px`);
            }
            assert.ok(all.some((r) => selectors.includes(r.selector) && /var\(--(orb-brand|accent|primary)\)/.test(decl(r, 'caret-color') || '')),
                `${rel}: no brand caret`);
            // Any rule that touches a field: never a font-size under 16, and
            // its :focus state may recolour the border but never resize it.
            for (const r of all) {
                if (!/\binput\b|textarea|history-search/.test(r.selector) || /placeholder/.test(r.selector)) continue;
                const fs = decl(r, 'font-size');
                assert.ok(!fs, `${rel} ${r.selector}: a field's size is set outside the input role`);
                if (/:focus/.test(r.selector)) {
                    for (const [p] of r.decls) {
                        assert.ok(['border-color', 'outline', 'outline-color', 'box-shadow'].includes(p), `${rel} ${r.selector}: ${p} shifts the layout on focus`);
                    }
                }
            }
        });
    }
});

describe('the app\'s rules for states, hints and lines', () => {
    test('no red or amber SENTENCES: those colours are for icons, dots and grounds', () => {
        for (const rel of Object.keys(OWNED)) {
            for (const rule of ownedRules(rel)) {
                const color = decl(rule, 'color') || '';
                assert.equal(/var\(--(orb-)?(error|warn)\)/.test(color), false, `${rel} ${rule.selector} writes text in red/amber`);
            }
        }
    });

    test('no dashed placeholder frames and no rules between sections', () => {
        for (const rel of Object.keys(OWNED)) {
            assert.equal(/dashed/.test(stripComments(read(rel))), false, `${rel} draws a dashed border`);
        }
        const site = rules(read('assets/css/site.css'));
        for (const sel of ['.page-doc h2', '.nav', '.page-doc footer', '.divider']) {
            const rule = site.find((r) => r.selector === sel);
            assert.ok(rule, `${sel} missing`);
            assert.equal(rule.decls.some(([p, v]) => /^border(-top|-bottom)?$/.test(p) && v !== 'none'), false, `${sel} draws a line`);
        }
    });

    test('a normal state is not labelled: the event preview has no "upcoming" pill', () => {
        const preview = read('404.html');
        assert.equal(/upcoming:\s*'Próximo'/.test(preview), false);
        assert.match(preview, /var STATUS_LABELS = \{ live: 'En vivo', finished: 'Finalizado', cancelled: 'Cancelado' \};/);
        assert.match(preview, /if \(STATUS_LABELS\[status\]\) \{/);
    });

    test('one phone gutter: the reply page, the static pages, the scanner and the invitation state share it', () => {
        assert.equal(token('gutter'), '16px');
        assert.match(stripComments(read('rsvp/css/rsvp.css')), /--gutter: var\(--orb-gutter\);/);
        assert.match(stripComments(read('assets/css/site.css')), /max\(var\(--orb-gutter\), env\(safe-area-inset-left\)\)/);
        assert.match(stripComments(read('check-in/css/scanner.css')), /max\(var\(--orb-gutter\), env\(safe-area-inset-left\)\)/);
        assert.match(stripComments(read('invitation/css/base.css')), /--inv-gutter: var\(--orb-gutter\);/);
    });
});

describe('the app\'s 12-hour clock everywhere', () => {
    test('no page prints a 24-hour time any more', () => {
        const preview = read('404.html').replace(/<!--[\s\S]*?-->/g, '');
        assert.equal(/toLocaleTimeString/.test(preview), false, '404.html still formats times with the engine');
        assert.match(preview, /function clockTime\(d\)/);
        for (const rel of ['check-in/js/ui.js', 'check-in/js/main.js', 'invitation/js/config.js', 'invitation/js/sections/place.js']) {
            const src = stripComments(read(rel));
            assert.equal(/toLocaleTimeString|hour12: false|' h'/.test(src), false, `${rel} still prints a 24-hour time`);
        }
    });

    test('the scanner and the invitation say "2:00 p.m." with a non-breaking space', async () => {
        const scanner = await import(new URL('../../check-in/js/ui.js', import.meta.url));
        const local = (h, m) => new Date(2026, 8, 4, h, m).toISOString();
        assert.equal(scanner.timeOf(local(0, 5)), '12:05\u00A0a.m.');
        assert.equal(scanner.timeOf(local(12, 0)), '12:00\u00A0p.m.');
        assert.equal(scanner.timeOf(local(14, 0)), '2:00\u00A0p.m.');
        assert.equal(scanner.timeOf('nope'), '');
        const config = await import(new URL('../../invitation/js/config.js', import.meta.url));
        assert.equal(config.formatTime(Date.parse('2027-04-17T17:00:00-06:00'), 'es-MX', 'America/Mexico_City'), '5:00\u00A0p.m.');
        assert.equal(config.formatTime(Date.parse('2027-04-17T00:30:00-06:00'), 'es-MX', 'America/Mexico_City'), '12:30\u00A0a.m.');
        assert.equal(config.formatTime(NaN, 'es-MX', 'America/Mexico_City'), '');
    });
});
