/* Every design of every kind of celebration, held to the same rules.
 * KIND=birthday node --test scripts/__tests__/celebrations.test.mjs  checks one. */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDocument } from './dom-stub.mjs';
import { listTemplates, CATEGORIES } from '../../invitation/js/registry.js';
import { normalizeConfig, CELEBRATION_CATEGORY_KEYS } from '../../invitation/js/config.js';
import { demoConfig } from '../../invitation/js/demo-data.js';
import { renderInvitation } from '../../invitation/js/renderer.js';
import { calendarEventFromConfig } from '../../invitation/js/sections/actions.js';
import { buildEnvelope } from '../../invitation/js/motion.js';
import { parseRoute } from '../../invitation/js/route.js';

const INVITATION = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'invitation');
const DESIGNS = listTemplates().filter((t) => CELEBRATION_CATEGORY_KEYS.includes(t.categoryKey)
    && (!process.env.KIND || t.categoryKey === process.env.KIND));
const dirOf = (t) => join(INVITATION, 'templates', dirname(t.stylesheet));

const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

for (const t of DESIGNS) {
    describe(t.id, () => {
        const css = readFileSync(join(INVITATION, 'templates', t.stylesheet), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
        const token = (name) => new RegExp(`${name}:\\s*(#[0-9A-Fa-f]{6})`).exec(css)[1];

        test('its example is complete and every section draws', () => {
            const raw = demoConfig(t.id);
            assert.ok(raw, 'no demonstration');
            const { ok, errors, incomplete, config } = normalizeConfig(raw);
            assert.ok(ok, errors.join());
            assert.deepEqual(incomplete, []);
            const out = renderInvitation({ template: t, config, route: parseRoute('?demo=' + t.id), document: createDocument(), assetBase: 'https://x.test/a/', templateBase: 'https://x.test/t/', now: 0, pageUrl: 'x' });
            for (const id of ['hero', 'message', 'countdown', 'ceremony', 'closing']) assert.ok(out.rendered.includes(id), id);
            const refs = [...JSON.stringify(raw).matchAll(/"source":"demo","path":"([^"]+)"/g)].map((m) => m[1]);
            for (const path of refs) assert.ok(existsSync(join(INVITATION, 'assets', 'demo', path)), path);
        });
        test('every text colour reads on both of its grounds', () => {
            for (const ground of ['--inv-bg', '--inv-surface']) for (const ink of ['--inv-ink', '--inv-muted', '--inv-accent-ink']) {
                const r = ratio(token(ink), token(ground)); assert.ok(r >= 4.5, `${ink} on ${ground} is ${r.toFixed(2)}`);
            }
        });
        test('no rule can leak into another design', () => {
            const flat = css.replace(/@font-face\s*\{[^}]*\}/g, '').replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
            for (const [, selector] of flat.matchAll(/(?:^|[{}])\s*([^{}@]+)\{/g)) for (const one of selector.split(/,(?![^(]*\))/)) {
                assert.match(one, new RegExp('\\.' + t.themeClass + '(?![\\w-])'), 'unscoped: ' + one.trim());
            }
            for (const [, name] of css.matchAll(/@keyframes\s+([\w-]+)/g)) assert.ok(name.startsWith(t.templateKey.replace(/_/g, '-')), 'keyframes need the design as prefix: ' + name);
        });
        test('its files are local, present, and light enough for a phone', () => {
            const files = [...css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)].map((m) => m[1]);
            for (const file of files) {
                assert.match(file, /^((\.\.\/\.\.\/assets\/fonts\/)[\w-]+\.woff2|[\w-]+\.svg)$/, 'not a local file: ' + file);
                assert.ok(statSync(join(dirOf(t), file)).size < 160 * 1024, file + ' is too heavy');
            }
            const svgs = readdirSync(dirOf(t)).filter((f) => f.endsWith('.svg'));
            assert.ok(statSync(join(dirOf(t), 'hero-default.jpg')).size < 300 * 1024);
            for (const file of svgs) {
                const svg = readFileSync(join(dirOf(t), file), 'utf8');
                assert.ok(!/<script|<image|<foreignObject|<text|href=|NaN|undefined/.test(svg), file + ' is not self-contained');
                assert.ok(file === 'hero-default.svg' || files.includes(file), file + ' is never used');
            }
        });
        test('every font it names is declared and ships with its licence', () => {
            for (const [, family] of css.matchAll(/assets\/fonts\/([A-Za-z0-9]+)-/g)) assert.ok(existsSync(join(INVITATION, 'assets', 'fonts', family + '-OFL.txt')), family + ' has no licence');
            assert.ok(t.fonts.length > 0);
            for (const face of t.fonts) assert.ok(css.includes(`font-family: '${/"([^"]+)"/.exec(face)[1]}'`), face);
        });
        test('movement happens once, and nothing is hidden without the script', () => {
            assert.ok(!/infinite/.test(css));
            for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
                if (/opacity:\s*0[;\s}]/.test(body + '}') && !/(%|to|from)\s*$/.test(selector)) assert.match(selector, /inv-motion|is-opening|inv-envelope/, 'hidden without the script: ' + selector.trim());
            }
            assert.ok(!/\b100vw\b/.test(css));
        });
    });
}

describe('one guest of honour', () => {
    const base = { contractVersion: 1, templateKey: 'x', templateVersion: 1, sections: { hero: { honoree: ' Regina ', detail: '15', date: '2027-04-17T18:00:00-06:00' }, message: { body: 'Ven' }, ceremony: { startsAt: '2027-04-17T18:00:00-06:00', venueName: 'Jardín' } } };
    test('every celebration is a category, and asks for the honoree only', () => {
        for (const categoryKey of CELEBRATION_CATEGORY_KEYS) {
            assert.ok(CATEGORIES[categoryKey]);
            const { ok, config } = normalizeConfig({ ...base, categoryKey });
            assert.ok(ok); assert.equal(config.sections.hero.honoree, 'Regina'); assert.equal('partnerA' in config.sections.hero, false);
        }
        const couple = { ...base, categoryKey: 'birthday', sections: { ...base.sections, hero: { partnerA: 'Ana', partnerB: 'Luis', date: base.sections.hero.date } } };
        assert.equal(normalizeConfig(couple).ok, false);
        assert.equal(normalizeConfig({ ...base, categoryKey: 'wedding' }).ok, false);
    });
    test('the calendar and the closed cover speak of one person, as text', () => {
        const { config } = normalizeConfig({ ...base, categoryKey: 'baptism' });
        assert.equal(calendarEventFromConfig(config, { calendarPrefix: 'Bautizo de ' }).title, 'Bautizo de Regina');
        config.sections.hero.honoree = '<b>Ana</b>';
        const { node, button } = buildEnvelope(config, createDocument(), 'Toca el regalo');
        assert.equal(button.getAttribute('aria-label'), 'Abrir la invitación: <b>Ana</b>');
        assert.equal(node.querySelector('b'), null);
    });
});
