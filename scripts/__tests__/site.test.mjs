/* The pages that present Orbiventt: generated, true and safe. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listTemplates } from '../../invitation/js/registry.js';
import { TRY_KEY } from '../../invitation/js/try.js';
import { PACKAGES, GROWTH } from '../site-data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (file) => readFileSync(join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
const PRESENT = ['index.html', 'paquetes/index.html', 'plantillas/index.html'];
const WRITTEN = ['support.html', 'delete-account.html', 'privacy-policy.html', 'terms-of-service.html'];

test('the pages are what the generator writes today', () => {
    execFileSync(process.execPath, [join(ROOT, 'scripts', 'make-site.mjs'), '--check']);
});

test('every page has the same five destinations, and says where the reader is', () => {
    for (const page of [...PRESENT, ...WRITTEN]) {
        const nav = /<nav class="tabs"[\s\S]*?<\/nav>/.exec(read(page))?.[0] ?? '';
        assert.deepEqual([...nav.matchAll(/<li[^>]*><a href="([^"]+)"/g)].map((m) => m[1]),
            ['index.html', 'plantillas/', 'index.html#descargar', 'paquetes/', 'support.html'], page);
        assert.equal((nav.match(/aria-current="page"/g) || []).length, 1, page);
    }
});

test('every link of ours leads to a page and a place that exist', () => {
    for (const page of [...PRESENT, ...WRITTEN]) {
        for (const [, href] of read(page).matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
            if (/^(https:|mailto:)/.test(href)) continue;
            const [, path, hash] = /^([^?#]*)(?:\?[^#]*)?(?:#(.*))?$/.exec(href);
            const file = path === '' ? page : path.endsWith('/') ? path + 'index.html' : path;
            assert.ok(existsSync(join(ROOT, file)), `${page} → ${href}`);
            if (hash) assert.ok(new RegExp(`(?:id|data-id)="${hash}"`).test(read(file)), `${page} → ${href}`);
        }
    }
});

test('nothing from another company runs, draws or listens here', () => {
    for (const page of PRESENT) {
        const html = read(page);
        const csp = /Content-Security-Policy" content="([^"]+)"/.exec(html)[1];
        for (const rule of ["default-src 'self'", "script-src 'self'", "style-src 'self'", "connect-src 'none'", "object-src 'none'", "form-action 'none'"]) {
            assert.ok(csp.includes(rule), page);
        }
        assert.doesNotMatch(csp, /https?:|unsafe/);
        for (const [, src] of html.matchAll(/<(?:img|script|iframe)\b[^>]*\bsrc="([^"]+)"/g)) assert.doesNotMatch(src, /^(https?:)?\/\//, page);
        assert.doesNotMatch(html, /\sstyle="|\son[a-z]+="/, page);
    }
    for (const js of ['assets/site/site.js', 'assets/site/home.js']) {
        assert.doesNotMatch(read(js), /innerHTML|insertAdjacentHTML|fetch\(|document\.cookie|localStorage|eval\(/, js);
    }
});

test('"para siempre" is said of the photos only, and always with what it depends on', () => {
    for (const page of PRESENT) {
        const html = read(page);
        assert.doesNotMatch(html, /ilimitad/i, page);
        if (/para siempre/i.test(html)) assert.match(html, /Orbiventt siga en operación/, page);
    }
    for (const p of PACKAGES) {
        for (const l of p.includes) {
            if (/3 años/.test(l.title + l.detail)) assert.match(l.title, /^Videos/, `${p.name}: only the videos have a date`);
            if (/proveedores/i.test(l.title)) assert.doesNotMatch(l.detail, /años|siempre/);
        }
        assert.ok(p.includes.some((l) => /^Videos/.test(l.title) && /extenderlos/.test(l.detail)), `${p.name}: they can be extended`);
        assert.ok(p.includes.some((l) => /fotos.*para siempre/i.test(`${l.title} ${l.detail}`)), p.name);
    }
});

test('both pages show the same packages, each with its price, its size and its gesture', () => {
    const css = read('assets/css/home.css');
    for (const page of ['index.html', 'paquetes/index.html']) {
        const html = read(page);
        for (const p of PACKAGES) {
            const from = html.indexOf(`pack--${p.slug}" data-gesture>`);
            const card = html.slice(from, html.indexOf('\n                </li>', from));
            assert.ok(from > 0 && card.includes(`>${p.name}</h3>`) && card.includes(`hasta ${p.guests} invitados`) && card.includes(`$${p.price} `), `${page} ${p.name}`);
            assert.ok(css.includes(`.pack--${p.slug}.is-moving`), p.name);
        }
    }
});

test('an event that grows: the prices of the server, and moving up costs the difference', () => {
    const html = read('paquetes/index.html');
    const price = (name) => PACKAGES.find((p) => p.name === name).price;
    for (const m of GROWTH.moves) {
        assert.ok(Math.abs(m.price - (price(m.to) - price(m.from))) <= 1, `${m.from} a ${m.to}`);
        assert.ok(html.includes(`<dt>De ${m.from} a ${m.to}</dt><dd>$${m.price}</dd>`));
    }
    assert.ok(html.includes(`<dt>${GROWTH.space.gb} GB más</dt><dd>$${GROWTH.space.price}</dd>`));
    for (const r of GROWTH.bigRenewals) assert.ok(html.includes(`<dt>Galaxia con ${r.gb} GB</dt><dd>$${r.price}</dd>`));
    assert.deepEqual([...GROWTH.moves.map((m) => m.price), GROWTH.space.price, ...GROWTH.bigRenewals.map((r) => r.price)], [149, 249, 399, 299, 699, 999]);
});

test('while nothing can be paid, the prices say so beside them', () => {
    for (const page of ['index.html', 'paquetes/index.html']) assert.match(read(page), /class="prices__soon">El pago llegará pronto/, page);
});

test('"con tu nombre" keeps the words in the tab: the key both pages agree on, never an address', () => {
    const js = read('assets/site/home.js');
    assert.ok(js.includes(`const TRY_KEY = '${TRY_KEY}';`));
    assert.match(js, /sessionStorage\.setItem\(TRY_KEY/);
    assert.ok(js.includes("frame.src = 'invitation/?demo=' + design.id;"));
    const kinds = JSON.parse(/id="designs">([\s\S]*?)<\/script>/.exec(read('index.html'))[1]);
    assert.deepEqual(kinds.flatMap((k) => k.designs.map((d) => d.id)), listTemplates().filter((t) => t.categoryKey !== 'custom').map((t) => t.id));
    for (const k of kinds) for (const d of k.designs) assert.ok(d.name, d.id + ' suggests nobody');
    for (const k of kinds) assert.match(js, new RegExp(`\\b${k.key}: '`), k.key + ' has no question');
});

test('movement is a courtesy: still for who asks for stillness, and never endless', () => {
    for (const css of ['assets/css/shell.css', 'assets/css/home.css', 'plantillas/plantillas.css']) {
        assert.match(read(css), /prefers-reduced-motion/);
        assert.doesNotMatch(read(css), /infinite/);
    }
});

test('the side bar of an invitation wears the colours of its design', () => {
    assert.match(read('invitation/css/base.css'), /scrollbar-color: var\(--inv-accent-ink\) var\(--inv-bg\)/);
    for (const t of listTemplates()) {
        const css = read('invitation/templates/' + t.stylesheet);
        assert.match(css, /--inv-accent-ink:/, t.id);
        assert.doesNotMatch(css, /scrollbar-color:/, t.id);
    }
});
