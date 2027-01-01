/* "Pruébala con tu nombre": the visitor's words reach the example, and only from this site. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { applyTry, readTry } from '../../invitation/js/try.js';
import { demoConfig } from '../../invitation/js/demo-data.js';
import { normalizeConfig } from '../../invitation/js/config.js';
import { listTemplates } from '../../invitation/js/registry.js';

const win = (value, parentOrigin = 'https://orbiventt.com') => ({
    location: { origin: 'https://orbiventt.com' }, parent: { location: { origin: parentOrigin } },
    sessionStorage: { getItem: () => (typeof value === 'string' ? value : JSON.stringify(value)) },
});

test('only a page of this site that frames the example can name it', () => {
    assert.deepEqual(readTry(win({ name: ' Ana <b>  Sofía ', date: '2027-05-01' })), { name: 'Ana b Sofía', partner: '', date: '2027-05-01' });
    assert.equal(readTry(win({ name: 'Ana' }, 'https://otro.example')), null);
    const top = win({ name: 'Ana' }); top.parent = top;
    assert.equal(readTry(top), null, 'opened on its own, an example is always the example');
    assert.equal(readTry(win('no es json')), null);
    assert.equal(readTry(win({ name: '', date: 'mañana' })), null);
    assert.equal(readTry(win({ name: 'x'.repeat(90) })).name.length, 40);
});

test('every design wears the name and the day, and stays valid', () => {
    for (const t of listTemplates().filter((x) => x.categoryKey !== 'custom')) {
        const before = demoConfig(t.id);
        const { ok, config } = normalizeConfig(applyTry(before, { name: 'Zoé Áurea', partner: 'Íker', date: '2028-02-29' }));
        assert.ok(ok, t.id);
        const hero = config.sections.hero;
        assert.equal(hero.honoree ?? hero.partnerA, 'Zoé Áurea', t.id);
        if (!hero.honoree) assert.equal(hero.partnerB, 'Íker', t.id);
        const text = JSON.stringify(applyTry(before, { name: 'Zoé Áurea', partner: 'Íker', date: '2028-02-29' }).sections);
        assert.ok(text.includes('"date":"2028-02-29T'), t.id);
        const old = before.sections.hero.honoree ?? before.sections.hero.partnerA;
        assert.ok(!new RegExp(`(?<!\\p{L})${old}(?!\\p{L})`, 'u').test(text), `${t.id}: still says ${old}`);
    }
});

test('with nothing to wear it is the same example', () => {
    const c = demoConfig('quince_gala_v1');
    assert.equal(applyTry(c, null), c);
    assert.deepEqual(applyTry(c, { name: '', partner: '', date: '' }).sections, c.sections);
});
