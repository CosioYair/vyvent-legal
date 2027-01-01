/* Sobre lacrado, Hacienda and Portada — and what every design with movement
 * owes a guest. Add the next design to DESIGNS and it is held to all of it. */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDocument } from './dom-stub.mjs';
import { resolveTemplate, listTemplates } from '../../invitation/js/registry.js';
import { normalizeConfig } from '../../invitation/js/config.js';
import { demoConfig } from '../../invitation/js/demo-data.js';
import {
    buildEnvelope, initial, fittedSize, fitCeiling, prefersStill, mountMotion,
} from '../../invitation/js/motion.js';

const INVITATION = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'invitation');
const DESIGNS = ['wedding_envelope_v1', 'wedding_hacienda_v1', 'wedding_cover_v1'];
const dirOf = (id) => join(INVITATION, 'templates', resolveTemplate(id).stylesheet.split('/')[0]);
const cssOf = (id) => readFileSync(join(dirOf(id), 'template.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (top, alpha, under) => '#' + [1, 3, 5].map((i) => Math.round(
    parseInt(top.slice(i, i + 2), 16) * alpha + parseInt(under.slice(i, i + 2), 16) * (1 - alpha),
).toString(16).padStart(2, '0')).join('');

for (const id of DESIGNS) {
    describe(id, () => {
        const t = resolveTemplate(id);
        const css = cssOf(id);
        const token = (name) => new RegExp(`${name}:\\s*(#[0-9A-Fa-f]{6})`).exec(css)[1];

        test('every text colour reads on both of its grounds', () => {
            for (const ground of ['--inv-bg', '--inv-surface']) {
                for (const ink of ['--inv-ink', '--inv-muted', '--inv-accent-ink']) {
                    const r = ratio(token(ink), token(ground));
                    assert.ok(r >= 4.5, `${ink} on ${ground} is ${r.toFixed(2)}`);
                }
            }
        });

        test('no rule can leak into another design', () => {
            const flat = css.replace(/@font-face\s*\{[^}]*\}/g, '').replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
            for (const [, selector] of flat.matchAll(/(?:^|[{}])\s*([^{}@]+)\{/g)) {
                for (const one of selector.split(/,(?![^(]*\))/)) assert.ok(one.includes('.' + t.themeClass), 'unscoped: ' + one.trim());
            }
        });

        test('its files are its own, present, and light enough for a phone', () => {
            const files = [...css.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]);
            assert.ok(files.length > 0);
            for (const file of files) {
                assert.match(file, /^(fonts\/)?[A-Za-z0-9-]+\.(woff2|svg)$/, 'not a local file: ' + file);
                assert.ok(statSync(join(dirOf(id), file)).size < 160 * 1024, file + ' is too heavy');
            }
            assert.ok(statSync(join(dirOf(id), 'hero-default.jpg')).size < 300 * 1024);
            for (const file of readdirSync(dirOf(id)).filter((f) => f.endsWith('.svg'))) {
                const svg = readFileSync(join(dirOf(id), file), 'utf8');
                assert.ok(!/<script|<image|<foreignObject|href=|NaN|undefined/.test(svg), file + ' is not self-contained');
            }
        });

        test('every font it names ships with its licence', () => {
            const shipped = readdirSync(join(dirOf(id), 'fonts'));
            const families = new Set([...css.matchAll(/fonts\/([A-Za-z]+)-/g)].map((m) => m[1]));
            for (const family of families) assert.ok(shipped.includes(family + '-OFL.txt'), family + ' has no licence');
            for (const face of t.fonts) assert.ok(css.includes(`font-family: '${/"([^"]+)"/.exec(face)[1]}'`), face);
        });

        test('movement happens once, and only when the guest accepts it', () => {
            assert.ok(!/infinite/.test(css));
            assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
            // Nothing may be hidden by the stylesheet alone.
            for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
                if (/opacity:\s*0[;\s]/.test(body) && !/(%|to)\s*$/.test(selector)) {
                    assert.match(selector, /inv-motion|is-opening/, 'hidden without the script: ' + selector.trim());
                }
            }
        });

        test('nothing sizes itself wider than a phone', () => {
            assert.ok(!/\b100vw\b/.test(css));
            assert.ok(!/text-transform:\s*uppercase[^}]*font-size:\s*0\./.test(css));
        });
    });
}

describe('text over the cover photograph', () => {
    test('reads even on a pure white photograph', () => {
        const css = cssOf('wedding_cover_v1');
        const stops = /\.inv-hero__content \{[^}]*linear-gradient\(transparent, rgba\(26, 23, 18, ([\d.]+)\) 7rem, rgba\(26, 23, 18, ([\d.]+)\)/.exec(css);
        const butter = /--tpl-butter:\s*(#\w{6})/.exec(css)[1];
        assert.ok(ratio(butter, mix('#1A1712', +stops[1], '#ffffff')) >= 3, 'names (large text)');
        assert.ok(ratio('#ffffff', mix('#1A1712', +stops[2], '#ffffff')) >= 4.5, 'date and place');
    });
});

describe('the motion layer', () => {
    const config = (id) => normalizeConfig(demoConfig(id)).config;

    test('the five earlier designs do not opt in, so nothing about them changed', () => {
        const moving = listTemplates().filter((t) => t.categoryKey === 'wedding').filter((t) => t.motion || t.opening || t.fitNames || t.fonts).map((t) => t.id);
        assert.deepEqual(moving, DESIGNS);
    });

    test('a guest who asked for less movement gets the plain page', () => {
        assert.equal(prefersStill({ matchMedia: () => ({ matches: true }) }), true);
        assert.equal(prefersStill({ matchMedia: () => ({ matches: false }) }), false);
        assert.equal(prefersStill({ matchMedia: () => { throw new Error('x'); } }), true);
    });

    /** Just enough of a window and an article to watch what mounting does. */
    function stage(win, styled = true) {
        const classes = new Set();
        const root = { classList: { add: (...c) => c.forEach((x) => classes.add(x)), remove: (...c) => c.forEach((x) => classes.delete(x)) } };
        const article = { querySelectorAll: () => [], querySelector: () => null, children: [] };
        mountMotion({ article, template: resolveTemplate('wedding_envelope_v1'), config: config('wedding_envelope_v1'), document: { documentElement: root }, window: win, isDemo: true, styled });
        return classes;
    }
    test('without IntersectionObserver, or with reduced motion, nothing is hidden', () => {
        assert.equal(stage({ matchMedia: () => ({ matches: false }) }).size, 0);
        assert.equal(stage({ matchMedia: () => ({ matches: true }), IntersectionObserver: class {} }).size, 0);
    });
    test('a stylesheet that never arrived means no envelope, not a naked one', () => {
        assert.equal(stage({ matchMedia: () => ({ matches: false }), IntersectionObserver: class {}, addEventListener() {} }, false).size, 0);
    });
    test('print, focus and silence are covered', () => {
        const js = readFileSync(join(INVITATION, 'js', 'motion.js'), 'utf8');
        const base = readFileSync(join(INVITATION, 'css', 'base.css'), 'utf8');
        assert.match(js, /beforeprint/);
        assert.match(js, /if \(!answered\)/);
        assert.match(base, /\.inv-envelope \{ display: none !important; \}/);
    });
    test('a framed photograph shows the same part as a plain one', () => {
        for (const id of ['wedding_envelope_v1', 'wedding_hacienda_v1']) {
            const css = cssOf(id);
            const down = +/\.inv-hero__art \{[^}]*object-position: 50% (\d+)%/.exec(css)[1] / 100;
            const [, top, clipTop, clipBottom] = /inv-framed \{[^}]*top: (-[\d.]+)%[^}]*inset\(([\d.]+)% 0 ([\d.]+)%/.exec(css).map(Number);
            const hidden = 16 / 9 - 5 / 4; // of the slot's width
            assert.ok(Math.abs(-top / 100 * 1.25 - hidden * down) < 0.003, id + ' offset');
            assert.ok(Math.abs(clipTop / 100 * 16 / 9 - hidden * down) < 0.003, id + ' top');
            assert.ok(Math.abs(clipBottom / 100 * 16 / 9 - hidden * (1 - down)) < 0.003, id + ' bottom');
        }
    });
    test('no design may hyphenate the name, and a cut word makes it step down', () => {
        const base = readFileSync(join(INVITATION, 'css', 'base.css'), 'utf8');
        assert.match(base, /\.inv-kit \.inv-hero__name \{[^}]*hyphens: manual/);
        for (const t of listTemplates()) {
            const rules = cssOf(t.id).match(/[^}]*\.inv-hero__names?\b[^{]*\{[^}]*\}/g) || [];
            assert.ok(!rules.some((rule) => /hyphens: auto/.test(rule)), t.id);
        }
        // A word drawn on two lines until the letters reach 40 px.
        let size = 64;
        const name = { parentNode: { getBoundingClientRect: () => ({ width: 300 }) }, style: { setProperty: (_, v) => { size = parseFloat(v); } } };
        const d = {
            documentElement: { classList: { add() {}, remove() {} } },
            createTreeWalker: () => { const q = [{ data: 'Tomás' }]; return { nextNode: () => q.shift() || null }; },
            createRange: () => ({ setStart() {}, setEnd() {}, getClientRects: () => (size > 40 ? [{ top: 0, height: 60, width: 90 }, { top: 60, height: 60, width: 50 }] : [{ top: 0, height: 40, width: 120 }]) }),
        };
        const win = { innerWidth: 390, addEventListener() {}, getComputedStyle: () => ({ fontSize: size + 'px' }), matchMedia: () => ({ matches: true }) };
        mountMotion({ article: { querySelectorAll: () => [name] }, template: {}, config: {}, document: d, window: win });
        assert.ok(size <= 40 && size > 36, String(size));
    });
    test('an error half-way undoes itself', () => {
        // The stub has no scrollTo / insertBefore: the envelope throws.
        assert.equal(stage({ matchMedia: () => ({ matches: false }), IntersectionObserver: class { observe() {} } }).size, 0);
    });

    test('the envelope is one named button and carries the couple as text', () => {
        const cfg = config('wedding_envelope_v1');
        cfg.sections.hero.partnerA = '<b>Ana</b>';
        const { node, button } = buildEnvelope(cfg, createDocument());
        assert.equal(button.tagName.toLowerCase(), 'button');
        assert.equal(button.getAttribute('type'), 'button');
        assert.match(button.getAttribute('aria-label'), /^Abrir la invitación de /);
        assert.equal(node.querySelector('b'), null);
    });

    test('initials survive accents, spaces and symbols', () => {
        assert.equal(initial('  ángela'), 'Á');
        assert.equal(initial('"Ñoño"'), 'Ñ');
        assert.equal(initial('123'), '');
        assert.equal(initial(null), '');
    });

    test('names fill the column without swallowing the photograph', () => {
        assert.equal(fittedSize(100, 350, 175, 40, 500), 200);
        assert.equal(fittedSize(100, 350, 10, 40, 170), 170);
        assert.equal(fittedSize(0, 350, 10, 40, 170), null);
        assert.ok(fitCeiling(354, 844, 5) < fitCeiling(354, 844, 2));
        assert.ok(fitCeiling(700, 860, 2) * 2 < 860 * 0.45);
    });
});
