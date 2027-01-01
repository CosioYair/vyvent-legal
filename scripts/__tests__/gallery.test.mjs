/* The gallery is generated: it may never lag behind the registry. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listTemplates } from '../../invitation/js/registry.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const html = readFileSync(join(ROOT, 'plantillas', 'index.html'), 'utf8');
const shown = [...html.matchAll(/data-id="([a-z0-9_]+)"/g)].map((m) => m[1]);

test('plantillas/index.html is what the generator writes today', () => {
    execFileSync(process.execPath, [join(ROOT, 'scripts', 'make-gallery.mjs'), '--check']);
});

test('shows every design that has a demonstration, once, in the registry\'s order', () => {
    // Tu diseño is the organizer's own artwork: there is nothing to show.
    assert.deepEqual(shown, listTemplates().filter((t) => t.categoryKey !== 'custom').map((t) => t.id));
});

test('every cover belongs to a design', () => {
    for (const f of readdirSync(join(ROOT, 'invitation', 'assets', 'covers'))) {
        assert.ok(shown.includes(f.replace('.jpg', '')), f + ' has no design');
    }
    for (const id of shown) assert.ok(existsSync(join(ROOT, 'invitation', 'assets', 'covers', id + '.jpg')));
});

test('every card works as a plain link, without the script', () => {
    for (const id of shown) assert.ok(html.includes(`href="invitation/?demo=${id}"`));
});

test('closing a design gives the reader their place back, and the bar lights the kind on screen', () => {
    const js = readFileSync(join(ROOT, 'plantillas', 'plantillas.js'), 'utf8');
    const css = readFileSync(join(ROOT, 'plantillas', 'plantillas.css'), 'utf8');
    assert.match(js, /scrollRestoration = 'manual'/);
    assert.match(js, /openedFrom = \{ index: current, y: scrollY \}/);
    assert.match(js, /top: openedFrom\.y/);
    assert.match(css, /\.kinds a\[aria-current\]/);
});
