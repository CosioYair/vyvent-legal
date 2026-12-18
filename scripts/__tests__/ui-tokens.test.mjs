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
 *   3. the text tokens keep WCAG AA contrast (4.5:1) on every surface token.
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
    .concat(['invitation/index.html', 'rsvp/index.html', 'check-in/index.html'])
    .sort();

/* The stylesheets that make up the site's own interface. */
const SITE_CSS = [
    'assets/css/tokens.css',
    'assets/css/site.css',
    'rsvp/css/rsvp.css',
    'check-in/css/scanner.css',
    'invitation/css/base.css',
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
        assert.equal(PAGES.length >= 9, true);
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
        for (const rel of ['assets/css/site.css', 'rsvp/css/rsvp.css', 'check-in/css/scanner.css']) {
            const hexes = (stripComments(read(rel)).match(/#[0-9a-fA-F]{3,8}\b/g) || [])
                .filter((h) => !/^#(000|000000|fff|ffffff)$/i.test(h));
            assert.deepEqual(hexes, [], `${rel} hard-codes ${hexes.join(', ')}`);
        }
    });

    test('the primary gradient is the app\'s violet→blue, declared exactly once', () => {
        assert.equal(token('gradient-primary'),
            'linear-gradient(100deg, #8A18EA 0%, #5A18D4 27%, #3826CE 50%, #2348D6 74%, #1E74E6 100%)');
        for (const rel of SITE_CSS.slice(1)) {
            assert.equal(/#8A18EA/i.test(read(rel)), false, `${rel} re-declares the gradient`);
        }
    });

    test('the self-hosted font files and their licences exist', () => {
        for (const m of TOKENS.matchAll(/url\('\.\.\/fonts\/([^']+)'\)/g)) {
            assert.ok(existsSync(join(ROOT, 'assets', 'fonts', m[1])), `missing font ${m[1]}`);
        }
        assert.equal((TOKENS.match(/font-display:\s*swap/g) || []).length, 4);
        for (const licence of ['SpaceGrotesk-OFL.txt', 'HankenGrotesk-OFL.txt']) {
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

    test('the palette is the app\'s', () => {
        assert.equal(token('bg').toUpperCase(), '#0A0410');
        assert.equal(token('surface').toUpperCase(), '#15101F');
        assert.equal(token('surface-2').toUpperCase(), '#1E1630');
        assert.equal(token('surface-raised').toUpperCase(), '#261B3A');
        assert.equal(token('border').toUpperCase(), '#2A2336');
        assert.equal(token('text').toUpperCase(), '#F9FAFB');
        assert.equal(token('text-muted').toUpperCase(), '#9CA3AF');
        assert.equal(token('brand').toUpperCase(), '#A855F7');
    });

    for (const ink of ['text', 'text-muted', 'brand-text', 'ok', 'warn', 'error']) {
        test(`--orb-${ink} reads at 4.5:1 or better on every surface`, () => {
            for (const surface of SURFACES) {
                const ratio = contrast(token(ink), token(surface));
                assert.ok(ratio >= 4.5, `--orb-${ink} on --orb-${surface} is ${ratio.toFixed(2)}:1`);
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
        // The gradient is the app's and is not altered here. Its four darker
        // stops clear 4.5:1 with white; the final stop (#1E74E6) sits just
        // under it, at the far right edge, where a centred label does not
        // reach. This test pins those facts so a future palette change that
        // makes the button genuinely hard to read fails loudly.
        const stops = token('gradient-primary').match(/#[0-9A-Fa-f]{6}/g);
        assert.equal(stops.length, 5);
        for (const stop of stops.slice(0, 4)) assert.ok(contrast('#FFFFFF', stop) >= 4.5, stop);
        assert.ok(contrast('#FFFFFF', stops[4]) >= 4.3, stops[4]);
    });
});
