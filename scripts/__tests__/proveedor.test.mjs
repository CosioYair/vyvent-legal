/**
 * INVITACIÓN DE PROVEEDOR (web page for a provider without an account) —
 * contract tests.
 *
 *   node --test "scripts/__tests__/*.test.mjs"
 *
 * The page runs here whole: the real app.js, ui.js and backend.js against a
 * recorded fetch, so what is asserted is what would travel. Most of it pins a
 * boundary: the link code lives in sessionStorage only; the card key lives in
 * localStorage only, is written only when the server returns one, and is sent
 * only for the card this browser owns; the server surface is four RPCs and
 * one upload; remote text is always TEXT (the DOM stub's innerHTML throws).
 * The claim code ("Llevar mis eventos a la app") is asked for with the key in a
 * POST body; only the code reaches the screen and the app's deep link.
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { createDocument, serialize } from './dom-stub.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PAGE = join(ROOT, 'proveedor');
const read = (...p) => readFileSync(join(PAGE, ...p), 'utf8');
const stripComments = (src) => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const HTML = read('index.html');
const CSS = stripComments(read('css', 'proveedor.css'));
const jsFiles = () => readdirSync(join(PAGE, 'js')).filter((f) => f.endsWith('.js'));

const { WEB_BUILD, SHARED_DIRS, DEV_SUPABASE_REF, DEV_SITE_ORIGIN, devToProd } = await import(
    pathToFileURL(join(ROOT, 'scripts', 'web-env.mjs')).href
);
const load = (file) => import(pathToFileURL(join(PAGE, 'js', file)).href);
const session = await load('session.js');
const backend = await load('backend.js');
const cards = await load('card.js');
const icons = await load('icons.js');
const photos = await load('photo.js');
const ui = await load('ui.js');
const claims = await load('claim.js');
/* The vendored QR encoder the reply page ships (a UMD build), and the site's
 * own QR READER (the scanner's), so a drawn code can be read back here. */
const jsQR = (() => {
    const module = { exports: {} };
    new Function('exports', 'module', 'define', readFileSync(join(ROOT, 'check-in', 'js', 'vendor', 'jsqr.js'), 'utf8'))(module.exports, module, undefined);
    return typeof module.exports === 'function' ? module.exports : module.exports.default;
})();
const qrcode = new Function('exports', 'module', 'define', readFileSync(join(ROOT, 'rsvp', 'vendor', 'qrcode-generator.js'), 'utf8') + '\nreturn qrcode;')();
const { createApp } = await load('app.js');

/* ── fixtures ──────────────────────────────────────────────────────────────── */

const CODE = 'ABCDEFGHJKLM';
const KEY = 'a'.repeat(64);
const NEW_KEY = 'b'.repeat(64);
const SUPA = 'https://mfaymuisnpfdolqogktx.supabase.co';
const ENV = { supaUrl: SUPA, supaAnon: 'anon' };
const PATH = '11111111-1111-4111-8111-111111111111/22222222-2222-4222-8222-222222222222.jpg';
const OLD_PATH = '11111111-1111-4111-8111-111111111111/33333333-3333-4333-8333-333333333333.jpg';
const PUBLIC = SUPA + '/storage/v1/object/public/';
const NOW = Date.parse('2026-12-28T18:00:00Z');

/** The seeded categories, as the DEV server returned them on 2026-12-28. */
const CATEGORIES = [
    ['dj', 'DJ', 'musical-notes', '#A855F7'], ['fotografia', 'Fotografía', 'camera', '#EC4899'],
    ['video', 'Video', 'videocam', '#F472B6'], ['catering', 'Catering', 'restaurant', '#F97316'],
    ['sonido_iluminacion', 'Sonido e iluminación', 'bulb', '#FBBF24'], ['bartender', 'Bartender', 'wine', '#34D399'],
    ['inflables', 'Inflables', 'balloon', '#60A5FA'], ['decoracion', 'Decoración', 'sparkles', '#C084FC'],
    ['venue', 'Venue / Salón', 'business', '#818CF8'], ['hospedaje', 'Hospedaje / Airbnb', 'bed', '#2DD4BF'],
    ['planner', 'Planner', 'clipboard', '#22D3EE'], ['animacion', 'Animación', 'happy', '#FB7185'],
    ['seguridad', 'Seguridad', 'shield-checkmark', '#94A3B8'], ['otro', 'Otro', 'briefcase', '#94A3B8'],
].map(([id, label, icon, color]) => ({ id, label, icon, color }));

const CARD = {
    id: 'c1', display_name: 'DJ Memo Luna', category_id: 'dj', custom_category_label: null, avatar_path: OLD_PATH,
    contact: { whatsapp: '523312345678', instagram: 'djmemo', link: 'https://djmemo.mx/set' },
};

function payload(over = {}) {
    return {
        status: 'ok',
        event: {
            id: 'e1', title: 'Boda de Ana', description: null,
            starts_at: '2027-04-17T23:00:00Z', ends_at: '2027-04-18T03:00:00Z',
            address: 'Calle Hidalgo 12, Colima', latitude: 19.2433, longitude: -103.7247,
            is_cancelled: false, is_finished: false, cover_path: 'u1/cover.jpg', itinerary: [],
            organizer: { display_name: 'Ana Ruiz', avatar_path: 'u1/avatar.jpg' },
            ...(over.event || {}),
        },
        invitation: {
            provider_name: 'DJ Prueba', role_category_id: 'dj', role_label_override: null, role_label: 'DJ',
            message: 'Llega a las 6 para montar', response_status: 'pending', decline_note: null, responded_at: null,
            accepting_responses: true,
            ...(over.invitation || {}),
        },
        card: over.card || null,
        card_is_yours: over.card_is_yours || false,
        remembered_card: over.remembered_card || null,
        categories: over.categories || CATEGORIES,
    };
}
const accepted = (over = {}) => payload({ card: CARD, card_is_yours: true, ...over, invitation: { response_status: 'accepted', ...(over.invitation || {}) } });

function storage(initial = {}) {
    const store = { ...initial };
    return {
        store, writes: [],
        getItem: (k) => (k in store ? store[k] : null),
        setItem(k, v) { this.writes.push([k, v]); store[k] = v; },
        removeItem: (k) => { delete store[k]; },
    };
}

function fakeWindow({ hash = '#c=ABCD-EFGH-JKLM', key = null, clipboard = undefined } = {}) {
    return {
        ...(clipboard === undefined ? {} : { navigator: { clipboard } }),
        location: { hash, search: '', pathname: '/vyvent-legal/proveedor/' },
        sessionStorage: storage(),
        localStorage: storage(key ? { [session.CARD_KEY]: JSON.stringify({ key }) } : {}),
        history: { calls: [], replaceState(...a) { this.calls.push(a); } },
    };
}

const ok = (body) => ({ ok: true, status: 200, json: async () => body });
const refusedWith = (message) => ({ ok: false, status: 400, json: async () => ({ code: 'P0001', message }) });
const settle = async () => { for (let i = 0; i < 40; i += 1) await new Promise((r) => setImmediate(r)); };

/**
 * The page against a scripted server. `server` maps an RPC name (or 'upload')
 * to a reply, or to a list consumed in order whose last entry repeats.
 */
async function open(server, { win = fakeWindow(), photo = null, stores = null, qr = null } = {}) {
    const calls = [];
    const script = Object.fromEntries(Object.entries(server).map(([k, v]) => [k, Array.isArray(v) ? [...v] : [v]]));
    const fetchStub = async (url, init) => {
        const name = url.includes('/storage/') ? 'upload' : url.split('/').pop();
        calls.push({ name, url, init, body: name === 'upload' ? init.body : JSON.parse(init.body) });
        const queue = script[name];
        assert.ok(queue, `unexpected call: ${name}`);
        const reply = queue.length > 1 ? queue.shift() : queue[0];
        if (reply instanceof Error) throw reply;
        return typeof reply.json === 'function' ? reply : ok(structuredClone(reply));
    };
    const opts = { env: ENV, fetch: fetchStub };
    const document = createDocument();
    const page = { node: null, draws: 0, ahead: 0 };
    const app = createApp({
        win,
        api: {
            resolveLink: (c, k) => backend.resolveLink(c, k, opts),
            requestTicket: (c) => backend.requestTicket(c, opts),
            uploadPhoto: (p, b) => backend.uploadPhoto(p, b, opts),
            respond: (c, k, a) => backend.respond(c, k, a, opts),
            createClaimCode: (k) => backend.createClaimCode(k, opts),
        },
        preparePhoto: async () => photo,
        now: () => NOW + page.ahead,
        draw: (model, handlers) => {
            page.draws += 1;
            page.node = ui.renderApp(model, handlers, {
                document, now: NOW, imageUrl: backend.imageUrlResolver(SUPA),
                stores: stores || [{ label: 'Descargar Orbiventt', url: 'https://play.google.com/x' }],
                qrcode: qr,
            });
        },
    });
    await app.start();
    const hidden = (n) => { for (let x = n; x; x = x.parentNode) if (x.hasAttribute('hidden')) return true; return false; };
    const api = {
        app, win, calls, page,
        get text() { return page.node.textContent; },
        get html() { return serialize(page.node); },
        all: (sel) => page.node.querySelectorAll(sel).filter((n) => !hidden(n)),
        id: (id) => page.node.querySelector(`[id="${id}"]`),
        shown: (id) => !hidden(page.node.querySelector(`[id="${id}"]`)),
        buttons: () => api.all('button').map((b) => b.textContent),
        button: (label) => api.all('button').find((b) => b.textContent === label),
        async tap(label) {
            const b = api.button(label);
            assert.ok(b, `no button "${label}" among: ${api.buttons().join(' | ')}`);
            assert.ok(!b.disabled, `"${label}" is disabled`);
            b.dispatch('click');
            await settle();
        },
        async pick(file = { name: 'f.png' }) {
            const input = api.id('prov-photo');
            input.files = [file];
            input.dispatch('change');
            await settle();
        },
        category(id) {
            for (const r of page.node.querySelectorAll('[name="prov-category"]')) r.checked = r.value === id;
            api.id('prov-cat-' + id).dispatch('change');
        },
        errors: () => api.all('.rsvp-error').map((e) => e.textContent).filter(Boolean),
        sent: (name) => calls.filter((c) => c.name === name).map((c) => c.body),
        view: () => { const v = page.node.querySelector('[data-view]'); return v && v.getAttribute('data-view'); },
    };
    return api;
}

const RESPONDED = { status: 'ok', changed: true, response_status: 'accepted', card: CARD, card_key: null };
const R = 'provider_link_resolve';
const W = 'provider_link_respond';
const T = 'provider_link_upload_ticket';
const C = 'provider_claim_code_create';
/** The one action a confirmed provider gets when this browser holds the card's key. */
const TAKE = 'Llevar mis eventos a la app';

/* ── the two secrets ───────────────────────────────────────────────────────── */

describe('the link code', () => {
    test('is read from the fragment, kept in sessionStorage only, and stripped from the address bar', async () => {
        const p = await open({ [R]: payload() });
        assert.equal(p.win.sessionStorage.store[session.CODE_KEY], CODE);
        assert.deepEqual(p.win.history.calls, [[null, '', '/vyvent-legal/proveedor/']]);
        assert.deepEqual(p.win.localStorage.writes, []);
        assert.deepEqual(p.sent(R), [{ p_code: CODE, p_card_key: null }]);
    });

    test('survives a reload of the bare URL, and its storage key is not the guest page\'s', async () => {
        const win = fakeWindow({ hash: '' });
        win.sessionStorage.store[session.CODE_KEY] = CODE;
        const p = await open({ [R]: payload() }, { win });
        assert.equal(p.view(), 'prompt');
        assert.deepEqual(win.history.calls, []);
        assert.notEqual(session.CODE_KEY, 'orb.rsvp.code');
    });

    test('is forgotten when the server says not_found, and never drawn, logged or put in the title', async () => {
        const p = await open({ [R]: { status: 'not_found' } });
        assert.equal(p.win.sessionStorage.store[session.CODE_KEY], undefined);
        const shown = await open({ [R]: payload() });
        assert.equal(/ABCDEFGHJKLM|ABCD-EFGH-JKLM/.test(shown.html), false);
        for (const f of jsFiles()) {
            const src = stripComments(read('js', f));
            assert.equal(/console\.|document\.title/.test(src), false, f);
            if (f !== 'session.js') assert.equal(/localStorage|sessionStorage/.test(src), false, `${f} touches storage`);
        }
    });

    test('without one the page asks for it; errors stay on that form', async () => {
        const p = await open({ [R]: [{ status: 'not_found' }, { status: 'rate_limited' }, new Error('offline'), payload()] }, { win: fakeWindow({ hash: '' }) });
        assert.match(p.text, /¿Tienes un código de proveedor\?/);
        const type = async (v) => { p.id('prov-code').value = v; await p.tap('Continuar'); };
        await type('corto');
        assert.deepEqual(p.errors(), [ui.COPY.codeShape]);
        assert.equal(p.calls.length, 0);
        await type('abcd-efgh-jklm');
        assert.deepEqual(p.errors(), [ui.COPY.codeNotFound]);
        await type(CODE);
        assert.deepEqual(p.errors(), [ui.COPY.rateLimited]);
        await type(CODE);
        assert.deepEqual(p.errors(), [ui.COPY.codeOffline]);
        await type(CODE);
        assert.equal(p.view(), 'prompt');
    });
});

describe('the card key', () => {
    test('is read from localStorage and sent when resolving; a corrupted one is ignored', async () => {
        const p = await open({ [R]: payload() }, { win: fakeWindow({ key: KEY }) });
        assert.equal(p.sent(R)[0].p_card_key, KEY);
        for (const bad of ['garbage', '{}', JSON.stringify({ key: 'short' }), JSON.stringify({ key: KEY + '!' })]) {
            const win = fakeWindow();
            win.localStorage.store[session.CARD_KEY] = bad;
            assert.equal(session.readCardKey(win), null, bad);
        }
    });

    test('is written only when the server returns one, as {key}, and never reaches the page or sessionStorage', async () => {
        const first = await open({ [R]: [payload(), accepted()], [W]: { ...RESPONDED, card_key: NEW_KEY } });
        await first.tap('Confirmar participación');
        await first.tap('Confirmar participación');
        assert.deepEqual(first.win.localStorage.writes, [['orb.providerCard.v1', JSON.stringify({ key: NEW_KEY })]]);
        assert.equal(first.sent(R).at(-1).p_card_key, NEW_KEY, 'the new key was not used to read the answer back');
        assert.equal(JSON.stringify(first.win.sessionStorage.store).includes(NEW_KEY), false);
        assert.equal(first.html.includes(NEW_KEY), false);

        const again = await open({ [R]: accepted(), [W]: RESPONDED }, { win: fakeWindow({ key: KEY }) });
        await again.tap('Editar mis datos');
        await again.tap('Guardar mis datos');
        assert.deepEqual(again.win.localStorage.writes, []);
    });

    test('storage that throws (private mode) keeps the page working, with the key in memory', async () => {
        const win = fakeWindow();
        const boom = () => { throw new Error('blocked'); };
        win.localStorage = { getItem: boom, setItem: boom };
        const p = await open({ [R]: [payload(), accepted()], [W]: { ...RESPONDED, card_key: NEW_KEY } }, { win });
        await p.tap('Confirmar participación');
        await p.tap('Confirmar participación');
        assert.equal(p.view(), 'accepted');
        await p.tap('Editar mis datos');
        await p.tap('Guardar mis datos');
        assert.equal(p.sent(W)[1].p_card_key, NEW_KEY);
    });
});

/* ── server surface ────────────────────────────────────────────────────────── */

describe('backend', () => {
    test('exactly four RPCs, nothing else', async () => {
        const urls = [];
        const opts = { env: ENV, fetch: async (u) => { urls.push(u); return ok({ status: 'ok' }); } };
        for (const name of [R, T, W, C]) assert.ok(await backend.callRpc(name, {}, opts));
        for (const name of ['guest_resolve_invitation', 'guest_respond', 'create_event_provider_link', 'get_event_web_providers',
            'withdraw_event_provider_link', 'provider_claim_preview', 'provider_claim_confirm', 'provider_claim_request',
            'provider_link_account_accept', 'toString', '__proto__']) {
            assert.equal(await backend.callRpc(name, {}, opts), null, name);
        }
        assert.deepEqual(urls, [R, T, W, C].map((n) => `${SUPA}/rest/v1/rpc/${n}`));
    });

    test('one upload URL: a ticket-shaped path in provider-cards, as image/jpeg with the anon key', async () => {
        const seen = [];
        const opts = { env: ENV, fetch: async (u, i) => { seen.push([u, i]); return { ok: true }; } };
        const blob = { size: 10, type: 'image/jpeg' };
        assert.equal(await backend.uploadPhoto(PATH, blob, opts), true);
        for (const bad of ['../x.jpg', 'a/b.jpg', PATH + '?x=1', PATH.replace('.jpg', '.png'), 'https://evil/x.jpg', '', null]) {
            assert.equal(await backend.uploadPhoto(bad, blob, opts), false, String(bad));
        }
        assert.equal(seen.length, 1);
        assert.equal(seen[0][0], `${SUPA}/storage/v1/object/provider-cards/${PATH}`);
        assert.equal(seen[0][1].method, 'POST');
        assert.deepEqual(seen[0][1].headers, { apikey: 'anon', Authorization: 'Bearer anon', 'Content-Type': 'image/jpeg' });
        assert.equal(seen[0][1].body, blob);
        assert.equal(await backend.uploadPhoto(PATH, blob, { env: ENV, fetch: async () => ({ ok: false, status: 400 }) }), false);
        // The page has no other way out: `fetch(` appears in no other module.
        for (const f of jsFiles()) {
            const src = stripComments(read('js', f));
            if (f !== 'backend.js') assert.equal(/fetch\(/.test(src), false, f);
            assert.equal(/XMLHttpRequest|sendBeacon|WebSocket|gtag|analytics/i.test(src), false, f);
        }
    });

    test('fails closed: no configuration, network error, non-400 failure, a body that is not an object', async () => {
        assert.equal(await backend.callRpc(R, {}, { env: {}, fetch: async () => ok({}) }), null);
        assert.equal(await backend.callRpc(R, {}, { env: ENV, fetch: async () => { throw new Error('x'); } }), null);
        assert.equal(await backend.callRpc(R, {}, { env: ENV, fetch: async () => ({ ok: false, status: 500, json: async () => ({ message: 'boom' }) }) }), null);
        assert.equal(await backend.callRpc(R, {}, { env: ENV, fetch: async () => ok([1]) }), null);
    });

    test('fetch is called bare — a browser throws "Illegal invocation" on `something.fetch()`', async () => {
        const browserFetch = async function () {
            if (this !== undefined && this !== globalThis) throw new TypeError('Illegal invocation');
            return ok({ status: 'ok' });
        };
        assert.ok(await backend.resolveLink(CODE, null, { env: ENV, fetch: browserFetch }));
        assert.equal(await backend.uploadPhoto(PATH, { size: 1 }, { env: ENV, fetch: browserFetch }), true);
    });

    test('image URLs come from three buckets only', () => {
        const url = backend.imageUrlResolver(SUPA);
        assert.equal(url('provider-cards', PATH), PUBLIC + 'provider-cards/' + PATH);
        assert.equal(url('event-photos', 'u1/a b.jpg'), PUBLIC + 'event-photos/u1/a%20b.jpg');
        assert.equal(url('avatars', 'u1/a.jpg'), PUBLIC + 'avatars/u1/a.jpg');
        for (const [bucket, path] of [['provider-cards', 'x.jpg'], ['provider-cards', null], ['invitation-media', 'x.jpg'], ['stories', 'x.jpg'], ['event-photos', '../x']]) {
            assert.equal(url(bucket, path), null, `${bucket} ${path}`);
        }
    });
});

/* ── states ────────────────────────────────────────────────────────────────── */

describe('states', () => {
    test('loading', () => {
        const node = ui.renderApp({ phase: 'loading' }, {}, { document: createDocument() });
        assert.match(node.textContent, /Buscando tu invitación…/);
    });

    test('not_found, rate_limited and a dead network look the same; only the last two offer a retry', async () => {
        for (const [reply, retry] of [[{ status: 'not_found' }, false], [{ status: 'rate_limited' }, true], [new Error('offline'), true]]) {
            const p = await open({ [R]: [reply, payload()] });
            assert.match(p.text, /Esta invitación no está disponible\./);
            assert.deepEqual(p.buttons(), retry ? ['Reintentar'] : []);
            if (retry) { await p.tap('Reintentar'); assert.equal(p.view(), 'prompt'); }
        }
    });

    test('pending: the event, the organizer\'s message, the role, and one question with one primary', async () => {
        const p = await open({ [R]: payload({ event: { itinerary: [{ id: 'i1', title: 'Montaje', starts_at: '2027-04-17T22:00:00Z', duration_minutes: 60, location_source: 'none' }] } }) });
        for (const s of ['Te invita Ana Ruiz', 'Boda de Ana', 'sábado, 17 de abril de 2027 · 5:00', 'Calle Hidalgo 12, Colima',
            'Llega a las 6 para montar', 'Tu servicio en el evento', 'Montaje', 'Te invitaron como proveedor', 'Este enlace es tu llave']) {
            assert.ok(p.text.includes(s), s);
        }
        const maps = p.all('a').find((a) => a.textContent === 'Abrir en Maps');
        assert.equal(maps.getAttribute('href'), 'https://www.google.com/maps/search/?api=1&query=19.243300%2C-103.724700');
        assert.equal(p.all('.rsvp-event__cover')[0].getAttribute('src'), PUBLIC + 'event-photos/u1/cover.jpg');
        assert.deepEqual(p.buttons(), ['Confirmar participación', 'No puedo']);
        assert.equal(p.all('.rsvp-btn--primary').length, 1);
        assert.equal(p.all('.rsvp-warning').length, 1);
    });

    test('an event with no cover, message, address or itinerary draws none of them', async () => {
        const p = await open({ [R]: payload({ event: { cover_path: null, address: null, latitude: null, longitude: null }, invitation: { message: null } }) });
        assert.equal(p.all('.rsvp-event__cover').length, 0);
        assert.equal(p.all('.prov-message').length, 0);
        assert.equal(p.all('.rsvp-itin').length, 0);
        assert.equal(/Abrir en Maps/.test(p.text), false);
    });

    test('cancelled and finished: a banner, read-only; an accepted card stays visible', async () => {
        for (const [event, copy] of [[{ is_cancelled: true, is_finished: true }, 'Este evento fue cancelado.'], [{ is_finished: true }, 'Este evento ya terminó.']]) {
            const closed = { event, invitation: { accepting_responses: false } };
            const pending = await open({ [R]: payload(closed) });
            assert.equal(pending.all('.rsvp-banner')[0].textContent, copy);
            assert.deepEqual(pending.buttons(), []);
            assert.equal(pending.all('.rsvp-warning').length, 0);
            const remembered = await open({ [R]: payload({ ...closed, remembered_card: CARD }) });
            assert.deepEqual(remembered.buttons(), []);
            const done = await open({ [R]: accepted(closed) });
            assert.match(done.text, /Tu respuesta: participas/);
            assert.deepEqual(done.buttons(), []);
            assert.equal(done.all('.prov-promo').length, event.is_cancelled ? 0 : 1);
            const no = await open({ [R]: payload({ ...closed, invitation: { accepting_responses: false, response_status: 'declined' } }) });
            assert.match(no.text, /Tu respuesta: no participas/);
            assert.deepEqual(no.buttons(), []);
        }
    });
});

/* ── a remembered card ─────────────────────────────────────────────────────── */

describe('a browser that already holds a card', () => {
    const start = (more = {}) => open({ [R]: [payload({ remembered_card: CARD }), accepted()], [W]: RESPONDED, ...more }, { win: fakeWindow({ key: KEY }) });

    test('is asked "¿Eres …?" and confirms in one tap with its own data and key', async () => {
        const p = await start();
        assert.match(p.text, /¿Eres DJ Memo Luna\?/);
        assert.equal(p.all('.prov-avatar')[0].getAttribute('src'), PUBLIC + 'provider-cards/' + OLD_PATH);
        assert.deepEqual(p.buttons(), ['Sí, confirmar', 'Editar mis datos', 'No puedo', 'No soy yo']);
        await p.tap('Sí, confirmar');
        assert.deepEqual(p.sent(W), [{
            p_code: CODE, p_card_key: KEY, p_status: 'accepted', p_display_name: 'DJ Memo Luna', p_category_id: 'dj',
            p_custom_label: null, p_contact: CARD.contact, p_avatar_path: null, p_note: null,
        }]);
        assert.match(p.text, /¡Listo! Ana Ruiz ya sabe que participas/);
    });

    test('"Editar mis datos" opens the form with that card and answers with the key', async () => {
        const p = await start();
        await p.tap('Editar mis datos');
        assert.equal(p.id('prov-name').value, 'DJ Memo Luna');
        assert.equal(p.id('prov-whatsapp').value, '523312345678');
        assert.equal(p.id('prov-instagram').value, 'djmemo');
        assert.equal(p.id('prov-link').value, 'https://djmemo.mx/set');
        await p.tap('Confirmar participación');
        assert.equal(p.sent(W)[0].p_card_key, KEY);
    });

    test('"No soy yo" starts from the invitation, never sends the key, and keeps the new one', async () => {
        const p = await open({ [R]: [payload({ remembered_card: CARD }), accepted()], [W]: [refusedWith('Un aviso del servidor.'), { ...RESPONDED, card_key: NEW_KEY }] }, { win: fakeWindow({ key: KEY }) });
        await p.tap('No soy yo');
        assert.equal(p.id('prov-name').value, 'DJ Prueba');
        assert.equal(p.id('prov-whatsapp').value, '');
        assert.equal(p.all('img').some((i) => (i.getAttribute('src') || '').includes('provider-cards')), false, 'the other person\'s photo is shown');
        await p.tap('Confirmar participación');
        await p.tap('Confirmar participación');
        assert.equal(p.sent(W).length, 2);
        for (const body of p.sent(W)) assert.equal(body.p_card_key, null);
        assert.equal(JSON.parse(p.win.localStorage.store[session.CARD_KEY]).key, NEW_KEY);
    });

    test('a refused one-tap shows the server\'s words and gives the buttons back', async () => {
        const p = await start({ [W]: refusedWith('Elige tu servicio.') });
        await p.tap('Sí, confirmar');
        assert.deepEqual(p.errors(), ['Elige tu servicio.']);
        assert.ok(p.button('Sí, confirmar') && !p.button('Sí, confirmar').disabled);
    });
});

/* ── the form ──────────────────────────────────────────────────────────────── */

describe('the card form', () => {
    const form = async (server = {}, over = {}, opts = {}) => {
        const p = await open({ [R]: [payload(over), accepted()], [W]: { ...RESPONDED, card_key: NEW_KEY }, ...server }, opts);
        await p.tap('Confirmar participación');
        assert.equal(p.view(), 'form');
        return p;
    };

    test('starts from the invitation: the name and the service, and says who will see the contact', async () => {
        const p = await form();
        assert.equal(p.id('prov-name').value, 'DJ Prueba');
        assert.equal(p.id('prov-cat-dj').checked, true);
        assert.equal(p.shown('prov-custom'), false);
        assert.ok(p.text.includes('Las personas del evento podrán ver estos datos para contactarte.'));
        assert.equal(p.all('.prov-avatar__text')[0].textContent, 'DP');
        const other = await form({}, { invitation: { role_category_id: 'otro', role_label_override: 'Mariachi', role_label: 'Mariachi' } });
        assert.equal(other.id('prov-cat-otro').checked, true);
        assert.equal(other.shown('prov-custom'), true);
        assert.equal(other.id('prov-custom').value, 'Mariachi');
    });

    test('sends the complete answer, normalized, without a key', async () => {
        const p = await form();
        p.id('prov-name').value = '  Casa Colima ';
        p.category('hospedaje');
        p.id('prov-whatsapp').value = '+52 (33) 1234-5678';
        p.id('prov-instagram').value = '@casa.colima';
        p.id('prov-link').value = 'airbnb.mx/h/casa-colima';
        await p.tap('Confirmar participación');
        assert.deepEqual(p.sent(W), [{
            p_code: CODE, p_card_key: null, p_status: 'accepted', p_display_name: 'Casa Colima', p_category_id: 'hospedaje',
            p_custom_label: null, p_contact: { whatsapp: '523312345678', instagram: 'casa.colima', link: 'https://airbnb.mx/h/casa-colima' },
            p_avatar_path: null, p_note: null,
        }]);
    });

    test('"Otro" asks what the service is and sends it; leaving it drops it', async () => {
        const p = await form();
        p.category('otro');
        assert.equal(p.shown('prov-custom'), true);
        await p.tap('Confirmar participación');
        assert.deepEqual(p.errors(), [cards.MESSAGES.custom]);
        p.id('prov-custom').value = 'Mariachi';
        await p.tap('Confirmar participación');
        assert.equal(p.sent(W)[0].p_category_id, 'otro');
        assert.equal(p.sent(W)[0].p_custom_label, 'Mariachi');
        const q = await form();
        q.category('otro');
        q.id('prov-custom').value = 'Mariachi';
        q.category('dj');
        assert.equal(q.shown('prov-custom'), false);
        await q.tap('Confirmar participación');
        assert.equal(q.sent(W)[0].p_custom_label, null);
    });

    test('the link field speaks the service\'s language', async () => {
        const p = await form();
        const label = () => p.all('label').find((l) => l.getAttribute('for') === 'prov-link').textContent;
        assert.equal(label(), 'Tu página o enlace (opcional)');
        p.category('hospedaje');
        assert.equal(label(), 'Enlace de tu anuncio (opcional)');
        assert.equal(p.id('prov-link').getAttribute('placeholder'), 'airbnb.mx/h/tu-lugar');
        p.category('venue');
        assert.equal(label(), 'Enlace de tu lugar (opcional)');
        p.category('dj');
        assert.equal(label(), 'Tu página o enlace (opcional)');
    });

    test('a mistake is explained in its own field and nothing travels', async () => {
        const cases = [
            ['name', { name: ' ' }], ['name', { name: 'x'.repeat(81) }], ['category', { categoryId: 'nope' }],
            ['custom', { categoryId: 'otro', custom: 'ab' }], ['custom', { categoryId: 'otro', custom: 'x'.repeat(41) }],
            ['whatsapp', { whatsapp: '1234567' }], ['whatsapp', { whatsapp: '1'.repeat(16) }],
            ['instagram', { instagram: 'con espacio' }], ['instagram', { instagram: 'x'.repeat(31) }],
            ['link', { link: 'http://x.com' }], ['link', { link: 'javascript:alert(1)' }], ['link', { link: 'sin punto' }],
            ['link', { link: 'x.com/<b>' }], ['link', { link: 'x.com/' + 'a'.repeat(300) }],
        ];
        for (const [field, raw] of cases) {
            assert.equal(cards.checkCard({ name: 'Ana', categoryId: 'dj', ...raw }, CATEGORIES).field, field, JSON.stringify(raw));
        }
        assert.deepEqual(cards.checkCard({ name: 'Ana', categoryId: 'dj' }, CATEGORIES).card.contact, {});
        const p = await form();
        p.id('prov-whatsapp').value = '123';
        await p.tap('Confirmar participación');
        assert.deepEqual(p.errors(), [cards.MESSAGES.whatsapp]);
        assert.deepEqual(p.sent(W), []);
        p.id('prov-whatsapp').value = '1234';
        p.id('prov-whatsapp').dispatch('input');
        assert.deepEqual(p.errors(), [], 'the error stayed while the field was being corrected');
        p.id('prov-instagram').value = '@casa';
        p.id('prov-instagram').dispatch('input');
        assert.equal(p.id('prov-instagram').value, 'casa', 'the drawn @ is doubled');
    });

    test('the server\'s message is shown word for word, what was typed stays, and the button comes back', async () => {
        const message = 'Escribe un enlace válido, por ejemplo https://airbnb.mx/h/tu-lugar.';
        const p = await form({ [W]: refusedWith(message) });
        p.id('prov-name').value = 'Otro nombre';
        await p.tap('Confirmar participación');
        assert.deepEqual(p.errors(), [message]);
        assert.equal(p.id('prov-name').value, 'Otro nombre');
        assert.equal(p.button('Confirmar participación').disabled, false);
        const offline = await form({ [W]: new Error('offline') });
        await offline.tap('Confirmar participación');
        assert.deepEqual(offline.errors(), [ui.COPY.offline]);
        const limited = await form({ [W]: { status: 'rate_limited' } });
        await limited.tap('Confirmar participación');
        assert.deepEqual(limited.errors(), [ui.COPY.rateLimited]);
    });

    test('a link withdrawn meanwhile becomes the unavailable state', async () => {
        const p = await form({ [W]: { status: 'not_found' } });
        await p.tap('Confirmar participación');
        assert.match(p.text, /Esta invitación no está disponible\./);
        assert.equal(p.win.sessionStorage.store[session.CODE_KEY], undefined);
    });

    test('while it is being typed, coming back to the tab does not redraw it', async () => {
        const p = await form();
        const draws = p.page.draws;
        await p.app.refresh();
        assert.equal(p.page.draws, draws);
        assert.equal(p.sent(R).length, 1);
    });
});

/* ── the photo ─────────────────────────────────────────────────────────────── */

describe('the photo', () => {
    const ready = () => ({ blob: { type: 'image/jpeg', size: 1000 }, url: 'blob:x/1' });
    const TICKET = { status: 'ok', bucket: 'provider-cards', path: PATH };
    const mine = (server = {}) => open({ [R]: accepted(), [W]: RESPONDED, ...server }, { win: fakeWindow({ key: KEY }), photo: ready() });

    test('a new one: ticket, upload, then its path in the answer', async () => {
        const p = await mine({ [T]: TICKET, upload: { status: 'ok' } });
        await p.tap('Editar mis datos');
        await p.pick();
        assert.equal(p.all('.prov-avatar')[0].getAttribute('src'), 'blob:x/1');
        assert.equal(p.sent(T).length, 0, 'a ticket was spent before the answer was sent');
        await p.tap('Guardar mis datos');
        assert.deepEqual(p.calls.map((c) => c.name).slice(1, 4), [T, 'upload', W]);
        assert.deepEqual(p.sent(T), [{ p_code: CODE }]);
        assert.equal(p.sent(W)[0].p_avatar_path, PATH);
        assert.match(p.text, /Tus datos quedaron guardados/);
    });

    test('untouched keeps the stored one (null, no ticket); "Quitar" removes it (empty)', async () => {
        const keep = await mine();
        await keep.tap('Editar mis datos');
        await keep.tap('Guardar mis datos');
        assert.equal(keep.sent(W)[0].p_avatar_path, null);
        assert.equal(keep.sent(W)[0].p_card_key, KEY);
        const drop = await mine();
        await drop.tap('Editar mis datos');
        await drop.tap('Quitar');
        assert.equal(drop.all('.prov-avatar__text')[0].textContent, 'DM');
        assert.equal(drop.button('Quitar'), undefined);
        await drop.tap('Guardar mis datos');
        assert.equal(drop.sent(W)[0].p_avatar_path, '');
    });

    test('when it cannot be saved the answer is not blocked: it can go without it', async () => {
        for (const server of [{ [T]: { status: 'rate_limited' } }, { [T]: TICKET, upload: { ok: false, status: 403, json: async () => ({}) } }, { [T]: new Error('x') }]) {
            const p = await mine(server);
            await p.tap('Editar mis datos');
            assert.equal(p.button('Guardar sin foto'), undefined);
            await p.pick();
            await p.tap('Guardar mis datos');
            assert.deepEqual(p.errors(), [ui.COPY.photoFailed]);
            assert.deepEqual(p.sent(W), []);
            await p.tap('Guardar sin foto');
            assert.equal(p.sent(W)[0].p_avatar_path, null);
            assert.equal(p.view(), 'accepted');
        }
    });

    test('a ticket refused because the event closed says so, verbatim', async () => {
        const p = await mine({ [T]: refusedWith('Este evento fue cancelado.') });
        await p.tap('Editar mis datos');
        await p.pick();
        await p.tap('Guardar mis datos');
        assert.deepEqual(p.errors(), ['Este evento fue cancelado.']);
    });

    test('a file that is not a picture is refused politely', async () => {
        const p = await open({ [R]: accepted() }, { win: fakeWindow({ key: KEY }), photo: null });
        await p.tap('Editar mis datos');
        await p.pick();
        assert.deepEqual(p.errors(), [ui.COPY.photoUnreadable]);
        assert.equal(p.button('Guardar mis datos').disabled, false);
    });

    test('is cropped to the centred square and stepped down until it fits 280 KB', async () => {
        assert.deepEqual(photos.centredSquare(4000, 3000), { x: 500, y: 0, side: 3000 });
        assert.deepEqual(photos.centredSquare(300, 900), { x: 0, y: 300, side: 300 });
        assert.equal(photos.SIDE, 512);
        assert.equal(photos.MAX_BYTES, 280 * 1024);
        const tried = [];
        const canvas = (sizeAt, type = 'image/jpeg') => ({ toBlob: (cb, t, q) => { tried.push(q); cb({ type, size: sizeAt(q) }); } });
        const blob = await photos.encodeWithin(canvas((q) => q * 400 * 1024), photos.MAX_BYTES);
        assert.ok(blob.size <= photos.MAX_BYTES);
        assert.deepEqual(tried, [0.88, 0.8, 0.7]);
        assert.equal(await photos.encodeWithin(canvas(() => 1e9), photos.MAX_BYTES), null);
        assert.equal(await photos.encodeWithin(canvas(() => 1, 'image/png'), photos.MAX_BYTES), null);
    });
});

/* ── answered ──────────────────────────────────────────────────────────────── */

describe('an answered link', () => {
    test('accepted here: the answer, the card with its contact, edit, leave, and the app without promises', async () => {
        const p = await open({ [R]: accepted() }, { win: fakeWindow({ key: KEY }) });
        assert.match(p.text, /Tu respuesta: participas/);
        for (const s of ['DJ Memo Luna', 'WhatsApp 523312345678', 'Instagram @djmemo']) assert.ok(p.text.includes(s), s);
        const link = p.all('a').find((a) => a.textContent === 'djmemo.mx/set');
        assert.equal(link.getAttribute('href'), 'https://djmemo.mx/set');
        assert.equal(link.getAttribute('rel'), 'noopener noreferrer');
        assert.deepEqual(p.buttons(), ['Editar mis datos', 'Ya no puedo participar', TAKE]);
        assert.ok(p.text.includes('Crea tu perfil de proveedor en Orbiventt'));
        assert.equal(p.all('a').find((a) => a.textContent === 'Descargar Orbiventt').getAttribute('href'), 'https://play.google.com/x');
        assert.equal(/automátic/i.test(p.text), false);
    });

    test('accepted on another browser: read-only as that name; "Soy yo" answers with a NEW card, without a key', async () => {
        const p = await open({ [R]: [accepted({ card_is_yours: false }), accepted()], [W]: { ...RESPONDED, card_key: NEW_KEY } }, { win: fakeWindow({ key: KEY }) });
        assert.match(p.text, /Confirmado como DJ Memo Luna/);
        assert.deepEqual(p.buttons(), ['Soy yo, actualizar mis datos', 'Ya no puedo participar']);
        await p.tap('Soy yo, actualizar mis datos');
        assert.equal(p.id('prov-name').value, 'DJ Memo Luna');
        assert.ok(p.all('.prov-avatar').some((i) => (i.getAttribute('src') || '').endsWith(OLD_PATH)), 'the current photo is not shown');
        assert.equal(/vuelve a elegirla/.test(p.text), false);
        await p.tap('Guardar mis datos');
        assert.equal(p.sent(W)[0].p_card_key, null);
        assert.equal(p.sent(W)[0].p_avatar_path, null, 'null lets the server carry the photo over');
        assert.equal(JSON.parse(p.win.localStorage.store[session.CARD_KEY]).key, NEW_KEY);
    });

    test('declining: an optional note, then "Cambiar mi respuesta"', async () => {
        const declined = payload({ invitation: { response_status: 'declined', decline_note: 'Ya tengo evento ese día' } });
        const p = await open({ [R]: [payload(), declined], [W]: { status: 'ok', changed: true, response_status: 'declined' } });
        await p.tap('No puedo');
        assert.match(p.text, /¿Quieres dejarle un mensaje al organizador\?/);
        p.id('prov-note').value = '  Ya tengo evento ese día ';
        await p.tap('Enviar respuesta');
        assert.deepEqual(p.sent(W), [{
            p_code: CODE, p_card_key: null, p_status: 'declined', p_display_name: null, p_category_id: null,
            p_custom_label: null, p_contact: null, p_avatar_path: null, p_note: 'Ya tengo evento ese día',
        }]);
        assert.match(p.text, /Ana Ruiz ya sabe que no participas\./);
        assert.deepEqual(p.win.localStorage.writes, []);
        await p.tap('Cambiar mi respuesta');
        assert.deepEqual(p.buttons(), ['Confirmar participación', 'No puedo']);

        const back = await open({ [R]: declined });
        assert.match(back.text, /Tu respuesta: no participas/);
        assert.match(back.text, /“Ya tengo evento ese día”/);
    });

    test('leaving after accepting sends a decline with an empty note as null', async () => {
        const p = await open({ [R]: accepted(), [W]: { status: 'ok', changed: true, response_status: 'declined' } }, { win: fakeWindow({ key: KEY }) });
        await p.tap('Ya no puedo participar');
        await p.tap('Enviar respuesta');
        assert.equal(p.sent(W)[0].p_status, 'declined');
        assert.equal(p.sent(W)[0].p_note, null);
    });

    test('if the read-back fails, the answer the server already gave is shown', async () => {
        const p = await open({ [R]: [payload(), new Error('offline')], [W]: { ...RESPONDED, card_key: NEW_KEY } });
        await p.tap('Confirmar participación');
        await p.tap('Confirmar participación');
        assert.match(p.text, /¡Listo! Ana Ruiz ya sabe que participas/);
        assert.deepEqual(p.buttons(), ['Editar mis datos', 'Ya no puedo participar', TAKE]);
    });

    test('coming back to the tab picks up a withdrawn link', async () => {
        const p = await open({ [R]: [payload(), { status: 'not_found' }] });
        await p.app.refresh();
        assert.match(p.text, /Esta invitación no está disponible\./);
    });
});

/* ── taking the events to an Orbiventt profile ─────────────────────────────── */

describe('the claim code: "Llevar mis eventos a la app"', () => {
    const CLAIM = 'K7M2QX9P';
    const OTHER_CLAIM = 'AB12CD34';
    const issued = (code = CLAIM) => ({ status: 'ok', code, expires_at: '2026-12-29T18:15:00Z' });
    const mine = (server, o = {}) => open({ [R]: accepted(), ...server }, { win: fakeWindow({ key: KEY }), ...o });
    const block = (p) => p.all('.prov-claim')[0];
    const state = (p) => block(p) && block(p).getAttribute('data-state');
    // The DOM stub matches simple selectors only, so "inside the block" is asked of the block.
    const notices = (p) => block(p).querySelectorAll('.prov-notice').map((n) => n.textContent);
    const storeLinks = (p) => p.all('a').filter((a) => a.getAttribute('href') === 'https://play.google.com/x');

    test('the code is 8 characters, shown XXXX-XXXX, and the deep link is exactly vyvent://provider-claim?c=CODE', () => {
        assert.equal(claims.validClaimCode(CLAIM), CLAIM);
        assert.equal(claims.displayClaimCode(CLAIM), 'K7M2-QX9P');
        assert.equal(claims.claimDeepLink(CLAIM), 'vyvent://provider-claim?c=K7M2QX9P');
        for (const bad of ['', 'K7M2QX9', 'K7M2QX9PA', 'k7m2qx9p', 'K7M2-QX9P', 'K7M2 X9P', 'K7M2QX9&', KEY, null, undefined, 12345678, {}]) {
            assert.equal(claims.validClaimCode(bad), null, String(bad));
            assert.equal(claims.displayClaimCode(bad), '', String(bad));
            assert.equal(claims.claimDeepLink(bad), null, String(bad));
            assert.equal(claims.claimQrNode(bad, qrcode, createDocument()), null, String(bad));
        }
    });

    test('shown only in the confirmed state of the browser that holds the card key', async () => {
        const p = await mine({});
        assert.equal(state(p), 'claim-idle');
        assert.deepEqual(p.all('.rsvp-btn--primary').map((b) => b.textContent), [TAKE], 'one primary on the screen');
        assert.ok(block(p).parentNode.getAttribute('class').includes('prov-promo'), 'inside the benefits card');
        assert.equal(storeLinks(p).length, 1, 'the store link stays');
        assert.equal(p.sent(C).length, 0, 'nothing is asked for before the tap');

        // Without a key: another device, private mode on a later visit.
        const other = await open({ [R]: accepted({ card_is_yours: false }) });
        assert.equal(other.view(), 'accepted-other');
        assert.equal(other.button(TAKE), undefined);
        assert.equal(other.all('.prov-claim').length, 0);
        assert.ok(other.text.includes(ui.COPY.claimAskOrganizer));
        assert.equal(storeLinks(other).length, 1);
        // A key that is not this link's card: the same.
        const stranger = await open({ [R]: accepted({ card_is_yours: false }) }, { win: fakeWindow({ key: KEY }) });
        assert.equal(stranger.button(TAKE), undefined);

        // Not confirmed: unanswered, remembered, declined, listed and pending, the forms.
        const HERS = { ...CARD, id: 'c2', display_name: 'Sonido Luna' };
        for (const reply of [
            payload(), payload({ remembered_card: CARD }), payload({ invitation: { response_status: 'declined' } }),
            payload({ card: HERS, invitation: { source: 'listed' } }),
        ]) {
            const q = await open({ [R]: reply }, { win: fakeWindow({ key: KEY }) });
            assert.equal(q.button(TAKE), undefined, q.view());
            assert.equal(q.all('.prov-claim').length, 0);
            assert.equal(q.text.includes(ui.COPY.claimAskOrganizer), false);
        }
        await p.tap('Editar mis datos');
        assert.equal(p.button(TAKE), undefined, 'not while editing');
        // A cancelled event is nothing to take anywhere.
        const cancelled = await mine({ [R]: accepted({ event: { is_cancelled: true }, invitation: { accepting_responses: false } }) });
        assert.equal(cancelled.all('.prov-claim').length, 0);
    });

    test('a key the browser could not store still works for this visit (it lives in memory)', async () => {
        const win = fakeWindow();
        win.localStorage.setItem = () => { throw new Error('private mode'); };
        const p = await open({ [R]: [payload(), accepted()], [W]: { ...RESPONDED, card_key: NEW_KEY }, [C]: issued() }, { win });
        await p.tap('Confirmar participación');
        await p.tap('Confirmar participación');
        assert.equal(/quedan guardados en este navegador/.test(p.text), false);
        await p.tap(TAKE);
        assert.deepEqual(p.sent(C), [{ p_card_key: NEW_KEY }]);
        assert.equal(state(p), 'claim-code');
    });

    test('ok: the code, copy, "Abrir Orbiventt", three steps with the store, the validity, another code', async () => {
        const p = await mine({ [C]: issued() });
        await p.tap(TAKE);
        assert.deepEqual(p.sent(C), [{ p_card_key: KEY }]);
        assert.equal(state(p), 'claim-code');
        assert.deepEqual(p.all('.prov-code__value').map((n) => n.textContent), ['K7M2-QX9P']);
        // A reader hears the title and then the code one character at a time.
        const box = p.all('.prov-code')[0];
        assert.equal(box.getAttribute('role'), 'group');
        assert.equal(box.getAttribute('aria-label'), 'Tu código para la app');
        assert.equal(p.all('.prov-code__value')[0].getAttribute('aria-hidden'), 'true');
        assert.deepEqual(box.querySelectorAll('.prov-code__spoken').map((n) => n.textContent), ['K 7 M 2 Q X 9 P']);
        assert.equal(ui.spokenClaimCode('nope'), '');

        const opener = p.all('a').filter((a) => (a.getAttribute('href') || '').startsWith('vyvent:'));
        assert.equal(opener.length, 1);
        assert.equal(opener[0].getAttribute('href'), 'vyvent://provider-claim?c=K7M2QX9P');
        assert.equal(opener[0].textContent, 'Abrir Orbiventt');
        assert.equal(opener[0].getAttribute('target'), null, 'a custom scheme opens in place');
        assert.deepEqual(p.all('.rsvp-btn--primary').map((b) => b.textContent), ['Abrir Orbiventt'], 'one primary on the screen');

        assert.deepEqual(p.all('.prov-step').map((n) => n.querySelector('p').textContent), [
            'Descarga Orbiventt y crea tu cuenta', 'Crea tu perfil de proveedor',
            'Toca «Abrir Orbiventt» o escribe este código en Perfil → Sumar eventos',
        ]);
        assert.deepEqual(p.all('.prov-step__n').map((n) => n.textContent), ['1', '2', '3']);
        assert.equal(storeLinks(p).length, 1, 'the store link is not repeated');
        assert.ok(p.all('.prov-step')[0].querySelectorAll('a').includes(storeLinks(p)[0]), 'it lives in step 1');

        assert.ok(p.text.includes('Este código sirve durante 15 minutos y una sola vez. Puedes generar otro cuando quieras.'));
        assert.equal(/2026-12-29|18:15|expires|\d{4}-\d{2}-\d{2}T/.test(p.text), false, 'a raw timestamp is on screen');
        assert.deepEqual(p.buttons().slice(-2), ['Copiar código', 'Generar otro código']);
        assert.deepEqual(notices(p), []);
        assert.equal(p.all('.prov-qr').length, 0, 'no QR without the encoder (a phone)');
    });

    test('each refusal is one calm line, the store link stays, and the action can be tried again', async () => {
        for (const [reply, said] of [
            [{ status: 'nothing_to_claim' }, ui.COPY.claimNothing],
            [{ status: 'not_found' }, ui.COPY.claimNotFound],
            [{ status: 'rate_limited' }, ui.COPY.claimRateLimited],
            [new Error('offline'), ui.COPY.claimOffline],
            [{ ok: false, status: 500, json: async () => ({}) }, ui.COPY.claimOffline],
            [refusedWith('algo del servidor'), ui.COPY.claimOffline],
            [{ status: 'ok', code: 'not a code', expires_at: 'x' }, ui.COPY.claimOffline],
            [{ status: 'ok' }, ui.COPY.claimOffline],
        ]) {
            const p = await mine({ [C]: [reply, issued()] });
            await p.tap(TAKE);
            assert.equal(state(p), 'claim-idle', said);
            assert.deepEqual(notices(p), [said]);
            assert.equal(block(p).querySelector('.prov-notice').getAttribute('role'), 'status');
            assert.deepEqual(p.errors(), [], 'not an error banner');
            assert.equal(p.all('.prov-code__value').length, 0);
            assert.equal(p.all('a').some((a) => (a.getAttribute('href') || '').startsWith('vyvent:')), false);
            assert.equal(storeLinks(p).length, 1);
            assert.equal(p.view(), 'accepted', 'the confirmed answer is still there');
            await p.tap(TAKE);
            assert.equal(state(p), 'claim-code');
            assert.deepEqual(notices(p), []);
        }
        const four = [ui.COPY.claimNothing, ui.COPY.claimNotFound, ui.COPY.claimRateLimited, ui.COPY.claimOffline];
        assert.equal(new Set(four).size, 4, 'each outcome has its own words');
    });

    test('double tap: one request, and the button says it is working', async () => {
        let release;
        const gate = new Promise((r) => { release = r; });
        const slow = { json: async () => { await gate; return issued(); }, ok: true, status: 200 };
        const p = await mine({ [C]: slow });
        const first = p.button(TAKE);
        first.dispatch('click');
        first.dispatch('click');
        assert.equal(first.disabled, true);
        await settle();
        assert.equal(state(p), 'claim-busy');
        const busy = block(p).querySelector('button');
        assert.equal(busy.textContent, 'Generando tu código…');
        assert.equal(busy.disabled, true);
        busy.dispatch('click');
        void p.app.handlers.onAppCode();
        await p.app.refresh();
        assert.equal(state(p), 'claim-busy', 'a refresh does not unlock it');
        await settle();
        assert.equal(p.sent(C).length, 1);
        release();
        await settle();
        assert.equal(state(p), 'claim-code');
        assert.equal(p.sent(C).length, 1);
    });

    test('"Generar otro código" replaces the code; if it fails, the one on screen stays', async () => {
        const p = await mine({ [C]: [issued(), issued(OTHER_CLAIM), { status: 'rate_limited' }] });
        await p.tap(TAKE);
        await p.tap('Generar otro código');
        assert.deepEqual(p.all('.prov-code__value').map((n) => n.textContent), ['AB12-CD34']);
        assert.equal(p.all('a').find((a) => a.textContent === 'Abrir Orbiventt').getAttribute('href'), 'vyvent://provider-claim?c=AB12CD34');
        await p.tap('Generar otro código');
        assert.deepEqual(p.all('.prov-code__value').map((n) => n.textContent), ['AB12-CD34']);
        assert.deepEqual(notices(p), [ui.COPY.claimRateLimited]);
        assert.equal(p.sent(C).length, 3);
        // Coming back to the tab keeps the code where it was.
        await p.app.refresh();
        assert.deepEqual(p.all('.prov-code__value').map((n) => n.textContent), ['AB12-CD34']);
    });

    test('a code past its 15 minutes leaves the screen and says so; a new one can be asked for', async () => {
        const p = await mine({ [C]: [issued(), issued(OTHER_CLAIM)] });
        await p.tap(TAKE);
        p.page.ahead = 13 * 60000;
        assert.equal(p.app.expireClaim(), false, 'still alive at 13 minutes');
        assert.equal(state(p), 'claim-code');
        p.page.ahead = 14 * 60000;
        assert.equal(p.app.expireClaim(), true);
        assert.equal(state(p), 'claim-idle');
        assert.deepEqual(notices(p), [ui.COPY.claimExpired]);
        assert.equal(p.all('.prov-code__value').length, 0);
        assert.equal(p.all('a').filter((a) => (a.getAttribute('href') || '').startsWith('vyvent:')).length, 0, 'no dead deep link');
        assert.equal(p.app.expireClaim(), false, 'it expires once');
        await p.tap(TAKE);
        assert.deepEqual(p.all('.prov-code__value').map((n) => n.textContent), ['AB12-CD34']);
        assert.deepEqual(notices(p), []);
    });

    test('coming back to the tab after the code expired shows it as expired', async () => {
        const p = await mine({ [C]: issued() });
        await p.tap(TAKE);
        p.page.ahead = 20 * 60000;
        await p.app.refresh();
        assert.equal(state(p), 'claim-idle');
        assert.deepEqual(notices(p), [ui.COPY.claimExpired]);
    });

    test('a code that arrives while a form is open does not redraw the form', async () => {
        let release;
        const gate = new Promise((r) => { release = r; });
        const slow = { json: async () => { await gate; return issued(); }, ok: true, status: 200 };
        const p = await mine({ [C]: slow });
        p.button(TAKE).dispatch('click');
        await settle();
        await p.tap('Editar mis datos');
        const draws = p.page.draws;
        const form = p.page.node;
        release();
        await settle();
        assert.equal(p.page.draws, draws, 'nothing was drawn under the form');
        assert.equal(p.page.node, form);
        assert.equal(p.app.model.claim.code, CLAIM, 'the code is kept for the next draw');
        await p.tap('Cancelar');
        assert.equal(state(p), 'claim-code');
    });

    test('answering a link that was taken to a profile meanwhile ends on the final screen, not on "no disponible"', async () => {
        const p = await mine({ [R]: [accepted(), { status: 'claimed' }], [W]: { status: 'not_found' } });
        await p.tap('Editar mis datos');
        await p.tap('Guardar mis datos');
        assert.equal(p.view(), 'claimed');
    });

    test('copy: the code alone goes to the clipboard; a browser without one says so calmly', async () => {
        const written = [];
        const withClipboard = await mine({ [C]: issued() }, { win: fakeWindow({ key: KEY, clipboard: { writeText: async (t) => { written.push(t); } } }) });
        await withClipboard.tap(TAKE);
        await withClipboard.tap('Copiar código');
        assert.deepEqual(written, [CLAIM]);
        assert.deepEqual(withClipboard.all('.prov-code__status').map((n) => n.textContent), ['Código copiado.']);
        assert.equal(withClipboard.all('.prov-code__status')[0].getAttribute('aria-live'), 'polite');

        for (const clipboard of [undefined, null, {}, { writeText: async () => { throw new Error('denied'); } }, { writeText: () => { throw new Error('insecure'); } }]) {
            const p = await mine({ [C]: issued() }, { win: fakeWindow({ key: KEY, clipboard }) });
            await p.tap(TAKE);
            await p.tap('Copiar código');
            assert.deepEqual(p.all('.prov-code__status').map((n) => n.textContent), [ui.COPY.claimCopyFailed]);
            assert.deepEqual(p.errors(), []);
            assert.deepEqual(p.all('.prov-code__value').map((n) => n.textContent), ['K7M2-QX9P'], 'the code stays readable');
            assert.equal(p.button('Copiar código').disabled, false);
        }
    });

    test('the card key appears in no URL, no attribute and no text the page builds', async () => {
        const p = await mine({ [C]: [issued(), issued(OTHER_CLAIM)] }, { qr: qrcode });
        await p.tap(TAKE);
        await p.tap('Generar otro código');
        await p.tap('Copiar código');
        for (const call of p.calls) assert.equal(call.url.includes(KEY), false, call.url);
        assert.equal(p.calls.find((c) => c.name === C).url, `${SUPA}/rest/v1/rpc/${C}`);
        assert.equal(p.html.includes(KEY), false, 'the key was drawn');
        for (const node of p.page.node.querySelectorAll('*')) {
            for (const [name, value] of node.attributes) assert.equal(String(value).includes(KEY), false, name);
        }
        assert.deepEqual(p.win.history.calls.filter((c) => JSON.stringify(c).includes(KEY)), []);
        assert.deepEqual(Object.values(p.win.sessionStorage.store).filter((v) => String(v).includes(KEY)), []);
        // The only things that carry the code out: the deep link and the screen.
        const hrefs = p.page.node.querySelectorAll('a').map((a) => a.getAttribute('href'));
        assert.deepEqual(hrefs.filter((h) => h.includes(OTHER_CLAIM)), ['vyvent://provider-claim?c=AB12CD34']);
        for (const f of jsFiles()) {
            const src = stripComments(read('js', f));
            assert.equal(/console\.|location\.(href|assign|replace)|window\.open/.test(src), false, f);
        }
        // claim.js never sees the key: it has no way to put it in a link.
        assert.equal(/cardKey|card_key|localStorage/.test(read('js', 'claim.js')), false);
    });

    test('on a computer the same deep link is also a QR, drawn with the reply page\'s encoder and readable', async () => {
        const two = [{ label: 'App Store', url: 'https://apps.apple.com/x' }, { label: 'Google Play', url: 'https://play.google.com/x' }];
        const p = await mine({ [C]: issued() }, { qr: qrcode, stores: two });
        assert.equal(p.all('.prov-qr').length, 0);
        await p.tap(TAKE);
        const qr = p.all('.prov-qr');
        assert.equal(qr.length, 1);
        assert.equal(qr[0].getAttribute('role'), 'img');
        assert.ok(qr[0].getAttribute('aria-label'));
        const path = qr[0].querySelector('path').getAttribute('d');
        assert.match(path, /^(M\d+ \d+h\d+v1h-\d+z)+$/);
        assert.deepEqual(p.all('.prov-step')[0].querySelectorAll('a').map((a) => a.textContent), ['App Store', 'Google Play']);

        // Read it back with the site's own scanner library.
        const total = Number(qr[0].getAttribute('viewBox').split(' ')[2]);
        const scale = 6;
        const side = total * scale;
        const pixels = new Uint8ClampedArray(side * side * 4).fill(255);
        for (const m of path.matchAll(/M(\d+) (\d+)h(\d+)/g)) {
            const [x, y, len] = [Number(m[1]), Number(m[2]), Number(m[3])];
            for (let py = y * scale; py < (y + 1) * scale; py += 1) {
                for (let px = x * scale; px < (x + len) * scale; px += 1) {
                    const i = (py * side + px) * 4;
                    pixels[i] = 0; pixels[i + 1] = 0; pixels[i + 2] = 0;
                }
            }
        }
        const read = jsQR(pixels, side, side);
        assert.ok(read, 'the QR could not be read');
        assert.equal(read.data, 'vyvent://provider-claim?c=K7M2QX9P');
        assert.equal(read.data.includes(KEY), false);

        const main = stripComments(readFileSync(join(PAGE, 'js', 'main.js'), 'utf8'));
        assert.match(main, /typeof window\.qrcode === 'function' && !onMobile\(\) \? window\.qrcode : null/);
        assert.match(main, /qrcode: QRCODE/);
    });
});

describe('a link whose event already lives in an Orbiventt profile (claimed)', () => {
    const TITLE = 'Este evento ya está en un perfil de Orbiventt';

    test('opening it: a friendly final state with the store link, not an error and not "not found"', async () => {
        const p = await open({ [R]: { status: 'claimed' } }, { win: fakeWindow({ key: KEY }) });
        assert.equal(p.page.node.getAttribute('data-state'), 'claimed');
        assert.equal(p.view(), 'claimed');
        assert.deepEqual(p.all('h1').map((h) => h.textContent), [TITLE]);
        assert.ok(p.text.includes('Ábrelo en la app para verlo.'));
        assert.equal(p.all('a').find((a) => a.textContent === 'Descargar Orbiventt').getAttribute('href'), 'https://play.google.com/x');
        assert.equal(/no está disponible|No encontramos|Reintentar/.test(p.text), false);
        assert.deepEqual(p.buttons(), []);
        assert.deepEqual(p.errors(), []);
        for (const sel of ['.rsvp-state', '.rsvp-banner', '.rsvp-warning', '.prov-claim', '.prov-promo']) assert.equal(p.all(sel).length, 0, sel);
        assert.equal(p.all('.prov-badge').length, 1);
        assert.equal(p.html.includes(KEY), false);
        // The link stays in this tab: a reload shows the same screen.
        assert.equal(p.win.sessionStorage.store[session.CODE_KEY], CODE);
    });

    test('typing its code leads to the same screen', async () => {
        const p = await open({ [R]: { status: 'claimed' } }, { win: fakeWindow({ hash: '' }) });
        p.id('prov-code').value = 'abcd-efgh-jklm';
        await p.tap('Continuar');
        assert.equal(p.view(), 'claimed');
        assert.deepEqual(p.all('h1').map((h) => h.textContent), [TITLE]);
    });

    test('coming back from the app after taking the event: the confirmed screen becomes the final one', async () => {
        const p = await open({ [R]: [accepted(), { status: 'claimed' }], [C]: { status: 'ok', code: 'K7M2QX9P', expires_at: 'x' } }, { win: fakeWindow({ key: KEY }) });
        await p.tap(TAKE);
        assert.equal(p.all('.prov-code__value').length, 1);
        await p.app.refresh();
        assert.equal(p.view(), 'claimed');
        for (const sel of ['.prov-code__value', '.prov-claim']) assert.equal(p.all(sel).length, 0, sel);
        assert.equal(p.app.model.claim, null);
    });

    test('an older server never says it: every other answer keeps its screen', async () => {
        assert.match((await open({ [R]: { status: 'not_found' } })).text, /Esta invitación no está disponible\./);
        assert.match((await open({ [R]: { status: 'rate_limited' } })).text, /Esta invitación no está disponible\./);
        assert.equal((await open({ [R]: accepted() }, { win: fakeWindow({ key: KEY }) })).view(), 'accepted');
    });
});

/* ── remote text, icons, colours ───────────────────────────────────────────── */

describe('a provider the organizer registered (listed)', () => {
    const HERS = { ...CARD, id: 'c9', display_name: 'Banquetes Lupita', category_id: 'catering' };
    const listed = (over = {}) => payload({ card: HERS, ...over, invitation: { source: 'listed', role_category_id: 'catering', role_label: 'Catering', ...(over.invitation || {}) } });
    const gone = (over = {}) => listed({ ...over, invitation: { response_status: 'declined', ...(over.invitation || {}) } });
    const joined = (over = {}) => listed({ card_is_yours: true, ...over, invitation: { response_status: 'accepted' } });
    const declinedOk = { status: 'ok', changed: true, response_status: 'declined' };

    test('pending: a hero says they are in an Orbiventt event, who added them, which event, when, where and how they appear', async () => {
        const p = await open({ [R]: listed() });
        const hero = p.all('.prov-hero')[0];
        assert.equal(p.all('.prov-hero').length, 1);
        assert.equal(p.page.node.firstChild.firstChild, hero, 'the hero is the first thing on the page');
        assert.ok(hero.textContent.startsWith('Evento en Orbiventt' + 'Ya formas parte de este evento'));
        assert.equal(p.all('h1').length, 1);
        assert.equal(p.all('h1')[0].textContent, 'Ya formas parte de este evento');
        assert.equal(hero.querySelector('.rsvp-event__cover').getAttribute('src'), PUBLIC + 'event-photos/u1/cover.jpg');
        assert.equal(hero.querySelector('.rsvp-event__avatar').getAttribute('src'), PUBLIC + 'avatars/u1/avatar.jpg');
        for (const s of ['Ana Ruiz te registró como proveedor de Catering.', 'Boda de Ana', 'sábado, 17 de abril de 2027 · 5:00',
            'Calle Hidalgo 12, Colima', 'Así te ven los invitados', 'Banquetes Lupita', 'WhatsApp 523312345678', 'Instagram @djmemo',
            'Sin instalar nada', 'Sin crear cuenta']) assert.ok(hero.textContent.includes(s), s);
        assert.equal(hero.querySelectorAll('.prov-card').length, 1);
        // The rest of the event follows, once: nothing of the hero is repeated.
        assert.equal(p.all('.rsvp-event').length, 1);
        assert.equal(p.text.split('Boda de Ana').length, 2);
        for (const s of ['Detalles del evento', 'Llega a las 6 para montar', 'Abrir en Maps', ui.COPY.warningTitle]) assert.ok(p.text.includes(s), s);
        assert.equal(/Te invit|Confirmar participación/.test(p.text), false);
        assert.deepEqual(p.buttons(), ['Sí, soy yo', 'No participo en este evento']);
        assert.deepEqual(hero.querySelectorAll('button').map((b) => b.textContent), ['Sí, soy yo', 'No participo en este evento']);
        assert.equal(p.all('.rsvp-btn--primary').length, 1);
    });

    test('pending: an event with nothing else written draws no details card, and a missing organizer name still reads', async () => {
        const p = await open({ [R]: listed({ event: { latitude: null, longitude: null, address: null, organizer: { display_name: null, avatar_path: null } }, invitation: { message: null } }) });
        assert.equal(p.all('.prov-details').length, 0);
        assert.ok(p.text.includes('El organizador te registró como proveedor de Catering.'));
        assert.equal(p.all('.rsvp-event__avatar').length, 0);
    });

    test('without a contact the hero asks for one instead of claiming it is shown', async () => {
        const bare = await open({ [R]: listed({ card: { ...HERS, contact: {} } }) });
        assert.match(bare.text, /agrega tu WhatsApp o tu Instagram/);
        assert.equal(/revisa que tus datos estén bien/.test(bare.text), false);
        const full = await open({ [R]: listed() });
        assert.match(full.text, /revisa que tus datos estén bien/);
    });

    test('what the app adds: four verified benefits in equal cards, ending in the store link, promising nothing about this event', async () => {
        const p = await open({ [R]: listed() });
        const promo = p.all('.prov-promo');
        assert.equal(promo.length, 1);
        assert.ok(promo[0].textContent.includes(ui.COPY.promoTitle));
        const perks = promo[0].querySelectorAll('.prov-perk');
        assert.ok(perks.length >= 3 && perks.length <= 4, `${perks.length} benefits`);
        assert.equal(perks.length, ui.APP_BENEFITS.length);
        assert.deepEqual(ui.APP_BENEFITS.map((b) => b.title), ['Tu perfil', 'Tu portafolio', 'Invitaciones', 'Tus eventos']);
        perks.forEach((perk, i) => {
            assert.equal(perk.querySelectorAll('svg').length, 1, 'one icon each');
            assert.deepEqual(perk.querySelectorAll('p').map((n) => n.textContent), [ui.APP_BENEFITS[i].title, ui.APP_BENEFITS[i].detail]);
            assert.ok(ui.APP_BENEFITS[i].detail.length <= 70, 'one line of text, not a paragraph');
            assert.ok(icons.ICONS[ui.APP_BENEFITS[i].icon], ui.APP_BENEFITS[i].icon);
        });
        const store = promo[0].querySelectorAll('a');
        assert.deepEqual(store.map((a) => [a.textContent, a.getAttribute('href')]), [['Descargar Orbiventt', 'https://play.google.com/x']]);
        assert.equal(promo[0].childNodes[promo[0].childNodes.length - 1].getAttribute('class'), 'prov-stores', 'the section ends in the store link');
        assert.equal(promo[0].querySelectorAll('button').length, 0, 'no claim button yet');
        // Nothing may promise what does not exist: this event or link moving to an account.
        assert.equal(/Pronto|próximamente|este (evento|enlace)|automátic|reclam/i.test(promo[0].textContent), false);
        assert.match(CSS, /\.prov-perks \{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);[^}]*grid-auto-rows: 1fr;/);
    });

    test('"Pronto podrás llevar este evento a tu perfil…" is gone from every screen and from the source', async () => {
        const src = jsFiles().map((f) => read('js', f)).join('\n') + HTML;
        assert.equal(/Pronto podrás/i.test(src), false);
        assert.equal(/Lo que ganas al confirmar/.test(src), false);
        for (const reply of [listed(), listed({ remembered_card: CARD }), joined(), gone(), payload(), accepted()]) {
            const p = await open({ [R]: reply }, { win: fakeWindow({ key: KEY }) });
            assert.equal(/Pronto podrás|llevar este evento a tu perfil/i.test(p.text), false);
        }
    });

    test('"Sí, soy yo": the organizer\'s data and photo to correct; no key; the returned key is kept', async () => {
        const p = await open({ [R]: [listed(), joined()], [W]: { ...RESPONDED, card_key: NEW_KEY } });
        await p.tap('Sí, soy yo');
        assert.match(p.text, /Revisa los datos que puso Ana Ruiz/);
        assert.equal(p.id('prov-name').value, 'Banquetes Lupita');
        assert.equal(p.id('prov-whatsapp').value, '523312345678');
        assert.ok(p.id('prov-cat-catering').checked);
        assert.ok(p.all('.prov-avatar')[0].getAttribute('src').endsWith(OLD_PATH));
        p.id('prov-name').value = 'Banquetes Lupita MX';
        await p.tap('Confirmar participación');
        const [body] = p.sent(W);
        assert.deepEqual([body.p_status, body.p_card_key, body.p_avatar_path, body.p_display_name], ['accepted', null, null, 'Banquetes Lupita MX']);
        assert.equal(JSON.parse(p.win.localStorage.store[session.CARD_KEY]).key, NEW_KEY);
        assert.match(p.text, /¡Listo! Ana Ruiz ya sabe que participas/);
        // The confirmed state: a check, how they appear, where the data stays, and the app.
        assert.equal(p.all('.prov-done')[0].querySelectorAll('.prov-badge').length, 1);
        assert.equal(p.all('.prov-done')[0].getAttribute('role'), 'status');
        assert.ok(p.text.includes('Tus datos quedan guardados en este navegador'));
        assert.ok(p.all('.prov-saved')[0].textContent.includes('otro enlace de Orbiventt en este mismo navegador'));
        assert.equal(p.all('.prov-promo').length, 1);
        assert.equal(p.all('.prov-hero').length, 0);
    });

    test('"saved in this browser" is said only when the browser really kept the key', async () => {
        // Storage that throws (private mode, some in-app browsers): the answer still works, the note is not claimed.
        const win = fakeWindow();
        win.localStorage = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); }, removeItem() {} };
        const blocked = await open({ [R]: [listed(), joined()], [W]: { ...RESPONDED, card_key: NEW_KEY } }, { win });
        await blocked.tap('Sí, soy yo');
        await blocked.tap('Confirmar participación');
        assert.match(blocked.text, /¡Listo! Ana Ruiz ya sabe que participas/);
        assert.equal(blocked.all('.prov-saved').length, 0);
        assert.equal(/guardados en este navegador/.test(blocked.text), false);
        assert.equal(blocked.sent(R).pop().p_card_key, NEW_KEY, 'the key is still held in memory');

        // Somebody else's browser looking at a confirmed link: nothing of theirs is saved here.
        const other = await open({ [R]: joined({ card_is_yours: false }) });
        assert.equal(other.all('.prov-saved').length, 0);

        // The invited flow shares the confirmed card and the note.
        const invited = await open({ [R]: [payload(), accepted()], [W]: { ...RESPONDED, card_key: NEW_KEY } });
        await invited.tap('Confirmar participación');
        invited.id('prov-name').value = 'DJ Memo Luna';
        invited.category('dj');
        await invited.tap('Confirmar participación');
        assert.ok(invited.text.includes(ui.COPY.savedTitle));
        const back = await open({ [R]: accepted() }, { win: fakeWindow({ key: KEY }) });
        assert.ok(back.text.includes(ui.COPY.savedTitle));
    });

    test('its photo: "Quitar" sends empty, a new one sends its path', async () => {
        const gonePhoto = await open({ [R]: listed(), [W]: RESPONDED });
        await gonePhoto.tap('Sí, soy yo');
        await gonePhoto.tap('Quitar');
        await gonePhoto.tap('Confirmar participación');
        assert.equal(gonePhoto.sent(W)[0].p_avatar_path, '');

        const fresh = await open({ [R]: listed(), [T]: { status: 'ok', path: PATH }, upload: {}, [W]: RESPONDED }, { photo: { blob: { size: 9 }, url: 'blob:x' } });
        await fresh.tap('Sí, soy yo');
        await fresh.pick();
        await fresh.tap('Confirmar participación');
        assert.equal(fresh.sent(W)[0].p_avatar_path, PATH);
    });

    test('a browser with its own card offers it in one tap, with its key; "No soy yo" goes to the organizer\'s data', async () => {
        const start = () => open({ [R]: [listed({ remembered_card: CARD }), joined()], [W]: RESPONDED }, { win: fakeWindow({ key: KEY }) });
        const p = await start();
        assert.match(p.text, /¿Eres DJ Memo Luna\?/);
        assert.deepEqual(p.buttons(), ['Sí, confirmar', 'Editar mis datos', 'No participo en este evento', 'No soy yo']);
        assert.equal(p.all('.rsvp-btn--primary').length, 1);
        await p.tap('Sí, confirmar');
        assert.deepEqual([p.sent(W)[0].p_card_key, p.sent(W)[0].p_display_name], [KEY, 'DJ Memo Luna']);

        const other = await start();
        await other.tap('No soy yo');
        assert.equal(other.id('prov-name').value, 'Banquetes Lupita');
        await other.tap('Confirmar participación');
        assert.equal(other.sent(W)[0].p_card_key, null);
    });

    test('"No participo" is confirmed before it is sent, and "Cancelar" sends nothing', async () => {
        const p = await open({ [R]: [listed(), gone()], [W]: declinedOk });
        await p.tap('No participo en este evento');
        assert.match(p.text, /dejarán de mostrarse en el evento/);
        assert.equal(p.sent(W).length, 0);
        await p.tap('Cancelar');
        assert.equal(p.sent(W).length, 0);
        assert.equal(p.view(), 'listed');
        await p.tap('No participo en este evento');
        await p.tap('Quitarme del evento');
        assert.deepEqual([p.sent(W)[0].p_status, p.sent(W)[0].p_note], ['declined', null]);
        assert.match(p.text, /Ya no apareces en este evento/);
        assert.match(p.text, /Ana Ruiz ya sabe que no participas\./);
    });

    test('declined: a mistake can be undone', async () => {
        const p = await open({ [R]: [gone(), joined()], [W]: { ...RESPONDED, card_key: NEW_KEY } });
        assert.match(p.text, /Ya no apareces en este evento/);
        assert.equal(/Ya formas parte|ya sabe/.test(p.text), false);
        assert.deepEqual(p.buttons(), ['Sí participo']);
        await p.tap('Sí participo');
        assert.deepEqual(p.buttons(), ['Sí, soy yo', 'Cancelar']);
        await p.tap('Sí, soy yo');
        await p.tap('Confirmar participación');
        assert.equal(p.sent(W)[0].p_status, 'accepted');
    });

    test('declined by the browser that owns the card: its card once, answered with the key', async () => {
        const p = await open({ [R]: [gone({ card: CARD, card_is_yours: true }), joined()], [W]: RESPONDED }, { win: fakeWindow({ key: KEY }) });
        await p.tap('Sí participo');
        assert.equal(p.all('.prov-card').length, 1);
        await p.tap('Sí, confirmar');
        assert.equal(p.sent(W)[0].p_card_key, KEY);
    });

    test('accepted: later visits say it was confirmed', async () => {
        const p = await open({ [R]: joined() }, { win: fakeWindow({ key: KEY }) });
        assert.match(p.text, /Confirmaste tu participación/);
        assert.deepEqual(p.buttons(), ['Editar mis datos', 'Ya no puedo participar', TAKE]);
    });

    test('cancelled or finished, on a server without can_decline: the banner, nothing to answer', async () => {
        for (const [event, said] of [[{ is_cancelled: true }, /fue cancelado/], [{ is_finished: true }, /ya terminó/]]) {
            const p = await open({ [R]: listed({ event, invitation: { accepting_responses: false } }) });
            assert.match(p.text, said);
            assert.deepEqual(p.buttons(), []);
        }
    });
});

/* ── "No participo" has its own gate ───────────────────────────────────────── */

describe('can_decline: "No participo" stays open after the event closed', () => {
    const HERS = { ...CARD, id: 'c9', display_name: 'Banquetes Lupita', category_id: 'catering' };
    const FINISHED = [{ is_finished: true }, 'Este evento ya terminó.', 'No participé en este evento', /Si no participaste/];
    const CANCELLED = [{ is_cancelled: true, is_finished: true }, 'Este evento fue cancelado.', 'No participo en este evento', /Si no ibas a participar/];
    const closed = (event, over = {}) => payload({ ...over, event, invitation: { accepting_responses: false, can_decline: true, ...(over.invitation || {}) } });
    const listedClosed = (event, over = {}) => closed(event, { card: HERS, ...over, invitation: { source: 'listed', role_label: 'Catering', ...(over.invitation || {}) } });
    const declinedOk = { status: 'ok', changed: true, response_status: 'declined' };

    test('the rule: can_decline decides when it is sent; without it, declining closes with accepting', () => {
        assert.equal(ui.canDecline({ accepting_responses: false, can_decline: true }), true);
        assert.equal(ui.canDecline({ accepting_responses: true, can_decline: false }), false);
        assert.equal(ui.canDecline({ accepting_responses: true }), true);
        assert.equal(ui.canDecline({ accepting_responses: false }), false);
        assert.equal(ui.canDecline({ accepting_responses: false, can_decline: 'yes' }), false, 'only a real boolean counts');
        assert.equal(ui.canDecline(null), false);
    });

    test('a registered provider on an ended or cancelled event: what happened, said first, and only the decline', async () => {
        for (const [event, said, label, hint] of [FINISHED, CANCELLED]) {
            const p = await open({ [R]: [listedClosed(event), listedClosed(event, { invitation: { response_status: 'declined' } })], [W]: declinedOk });
            assert.equal(p.all('.rsvp-banner')[0].textContent, said);
            assert.equal(p.page.node.firstChild, p.all('.rsvp-banner')[0], 'the banner opens the page');
            assert.equal(p.view(), 'closed');
            assert.match(p.text, /Ya no se puede confirmar/);
            assert.match(p.text, hint);
            assert.ok(p.text.includes('Ana Ruiz te registró como proveedor de Catering.'));
            assert.ok(p.text.includes('Banquetes Lupita'));
            assert.deepEqual(p.buttons(), [label]);
            assert.equal(p.all('.rsvp-btn--primary').length, 0, 'nothing to accept');
            assert.equal(/Sí, soy yo|Confirmar participación|Sí, confirmar/.test(p.text), false);
            assert.equal(p.all('.prov-hero').length, 0);

            await p.tap(label);
            assert.equal(p.view(), 'decline');
            assert.match(p.text, /dejarán de mostrarse en el evento/);
            assert.match(p.text, /esta respuesta no se podrá cambiar después/);
            assert.equal(p.sent(W).length, 0);
            await p.tap('Cancelar');
            assert.equal(p.view(), 'closed');
            await p.tap(label);
            await p.tap('Quitarme del evento');
            assert.deepEqual([p.sent(W)[0].p_status, p.sent(W)[0].p_card_key], ['declined', null]);
            assert.match(p.text, /Ya no apareces en este evento/);
            assert.deepEqual(p.buttons(), [], 'a closed event cannot be re-joined');
        }
    });

    test('an invited provider (no listing) can say it too, and one who had accepted can still step out', async () => {
        const [event, , label] = FINISHED;
        const invited = await open({ [R]: [closed(event), closed(event, { invitation: { response_status: 'declined' } })], [W]: declinedOk });
        assert.ok(invited.text.includes('Ana Ruiz te invitó como proveedor de DJ.'));
        assert.deepEqual(invited.buttons(), [label]);
        await invited.tap(label);
        await invited.tap('Enviar respuesta');
        assert.equal(invited.sent(W)[0].p_status, 'declined');
        assert.match(invited.text, /Ana Ruiz ya sabe que no participaste\./);

        const remembered = await open({ [R]: closed(event, { remembered_card: CARD }) }, { win: fakeWindow({ key: KEY }) });
        assert.deepEqual(remembered.buttons(), [label], 'a remembered card offers no one-tap confirm on a closed event');

        const done = await open({ [R]: closed(event, { card: CARD, card_is_yours: true, invitation: { response_status: 'accepted' } }) }, { win: fakeWindow({ key: KEY }) });
        assert.match(done.text, /Tu respuesta: participas/);
        // An event that ended is still an experience to take to the profile; a cancelled one is not.
        assert.deepEqual(done.buttons(), event.is_cancelled ? [label] : [label, TAKE]);

        const no = await open({ [R]: closed(event, { invitation: { response_status: 'declined' } }) });
        assert.deepEqual(no.buttons(), []);
    });

    test('absent (older server): today\'s behaviour — closed events offer nothing, open ones offer both', async () => {
        for (const event of [FINISHED[0], CANCELLED[0]]) {
            for (const reply of [
                payload({ event, invitation: { accepting_responses: false } }),
                payload({ event, card: HERS, invitation: { accepting_responses: false, source: 'listed' } }),
                accepted({ event, invitation: { accepting_responses: false } }),
            ]) {
                assert.equal('can_decline' in reply.invitation, false);
                const p = await open({ [R]: reply }, { win: fakeWindow({ key: KEY }) });
                // Nothing to answer; a confirmed, finished event can still go to the profile.
                const confirmed = reply.invitation.response_status === 'accepted' && !event.is_cancelled;
                assert.deepEqual(p.buttons(), confirmed ? [TAKE] : []);
                assert.equal(p.all('.rsvp-warning').length, 0);
            }
        }
        assert.deepEqual((await open({ [R]: payload() })).buttons(), ['Confirmar participación', 'No puedo']);
        assert.deepEqual((await open({ [R]: payload({ card: HERS, invitation: { source: 'listed' } }) })).buttons(), ['Sí, soy yo', 'No participo en este evento']);
    });

    test('accepting still depends on accepting_responses alone, and can_decline false hides every decline', async () => {
        const open1 = await open({ [R]: payload({ invitation: { can_decline: true } }) });
        assert.deepEqual(open1.buttons(), ['Confirmar participación', 'No puedo']);
        const noDecline = await open({ [R]: payload({ invitation: { can_decline: false } }) });
        assert.deepEqual(noDecline.buttons(), ['Confirmar participación']);
        const listedNo = await open({ [R]: payload({ card: HERS, invitation: { source: 'listed', can_decline: false } }) });
        assert.deepEqual(listedNo.buttons(), ['Sí, soy yo']);
        const acceptedNo = await open({ [R]: accepted({ invitation: { can_decline: false } }) }, { win: fakeWindow({ key: KEY }) });
        assert.deepEqual(acceptedNo.buttons(), ['Editar mis datos', TAKE]);
        const neither = await open({ [R]: payload({ event: { is_finished: true }, invitation: { accepting_responses: false, can_decline: false } }) });
        assert.deepEqual(neither.buttons(), []);
    });
});

describe('a new card on a link that already shows somebody', () => {
    test('"No soy yo" never inherits the other person\'s photo', async () => {
        const over = { card: CARD, card_is_yours: true, invitation: { response_status: 'declined' } };
        const p = await open({ [R]: payload(over), [W]: { ...RESPONDED, card_key: NEW_KEY } }, { win: fakeWindow({ key: KEY }) });
        await p.tap('Cambiar mi respuesta');
        await p.tap('No soy yo');
        await p.tap('Confirmar participación');
        assert.deepEqual([p.sent(W)[0].p_card_key, p.sent(W)[0].p_avatar_path], [null, '']);
    });
});

describe('what the server and other people wrote', () => {
    const hostile = '<img src=x onerror=alert(1)>';

    test('is always text, on every screen', async () => {
        const bad = { ...CARD, display_name: hostile, category_id: 'otro', custom_category_label: hostile.slice(0, 40), contact: { whatsapp: hostile, instagram: hostile, link: 'javascript:alert(1)' }, avatar_path: hostile };
        const over = {
            event: { title: hostile, address: hostile, description: hostile, organizer: { display_name: hostile, avatar_path: hostile }, cover_path: 'javascript:alert(1)' },
            invitation: { message: hostile, role_label: hostile, provider_name: hostile, decline_note: hostile },
            categories: [...CATEGORIES, { id: 'x"><b>', label: hostile, icon: hostile, color: '"><script>' }],
        };
        const screens = [
            (await open({ [R]: payload(over) })), (await open({ [R]: payload({ ...over, remembered_card: bad }) })),
            (await open({ [R]: accepted({ ...over, card: bad }) })), (await open({ [R]: accepted({ ...over, card: bad, card_is_yours: false }) })),
            (await open({ [R]: payload({ ...over, invitation: { ...over.invitation, response_status: 'declined' } }) })),
        ];
        const form = await open({ [R]: payload(over) });
        await form.tap('Confirmar participación');
        for (const p of [...screens, form]) {
            assert.equal(p.html.includes('<img src=x'), false);
            assert.equal(p.html.includes('<script'), false);
            for (const a of p.all('a')) assert.match(a.getAttribute('href'), /^https:\/\//);
            for (const i of p.all('img')) assert.match(i.getAttribute('src'), new RegExp('^' + SUPA));
        }
    });

    test('no module builds markup from a string', () => {
        for (const f of jsFiles()) {
            const src = stripComments(read('js', f));
            for (const w of ['innerHTML', 'outerHTML', 'insertAdjacentHTML', 'document.write', 'eval(', 'new Function', '.style', "el('form'"]) {
                assert.equal(src.includes(w), false, `${f} contains ${w}`);
            }
        }
    });

    test('every seeded category has its own local icon; an unknown one gets the briefcase', () => {
        const document = createDocument();
        const drawn = (name) => serialize(icons.serviceIcon(name, document));
        for (const c of CATEGORIES.filter((x) => x.id !== 'otro')) {
            assert.ok(icons.ICONS[c.icon], c.icon);
            assert.notEqual(drawn(c.icon), drawn('briefcase'), c.icon);
        }
        for (const odd of ['nope', 'constructor', null, '"><b>']) assert.equal(drawn(odd), drawn('briefcase'));
        for (const d of Object.values(icons.ICONS)) assert.match(d, /^M[-0-9a-zA-Z ,.]+$/);
    });

    test('initials read at 4.5:1 on every seeded colour; a value that is not a colour is never used', () => {
        for (const c of CATEGORIES) assert.equal(cards.initialsGround(c.color).fill, c.color, c.id);
        assert.equal(cards.initialsGround('#111111').ink, 'light');
        for (const bad of ['red', '#fff', 'url(x)', null, '#7A7A7A;']) assert.equal(cards.initialsGround(bad), null, String(bad));
        assert.equal(cards.initials('DJ Memo Luna'), 'DM');
        assert.equal(cards.initials('¡Tacos!'), 'T');
        assert.equal(cards.initials('  '), '');
    });
});

/* ── the page ──────────────────────────────────────────────────────────────── */

describe('page', () => {
    const visible = HTML.replace(/<!--[\s\S]*?-->/g, '');

    test('CSP: the reply page\'s, plus blob: for the photo preview and nothing else', () => {
        const csp = (h) => /Content-Security-Policy" content="([^"]+)"/.exec(h)[1];
        const guest = csp(readFileSync(join(ROOT, 'rsvp', 'index.html'), 'utf8'));
        assert.equal(csp(HTML).replace(" 'self' blob: https:", " 'self' https:"), guest);
        assert.equal(/unsafe-inline/.test(csp(HTML)), false);
        assert.ok(devToProd(HTML).includes('connect-src https://') && !devToProd(HTML).includes(DEV_SUPABASE_REF));
    });

    test('noindex, no-referrer, generic title and preview, no inline code, no form, no foreign host', () => {
        assert.match(HTML, /<meta name="robots" content="noindex, nofollow">/);
        assert.match(HTML, /<meta name="referrer" content="no-referrer">/);
        assert.match(HTML, /<title>Invitación de proveedor · Orbiventt<\/title>/);
        assert.match(HTML, /og:title" content="Tu participación como proveedor en un evento de Orbiventt"/);
        assert.match(HTML, /<base href="\/vyvent-legal\/">/);
        assert.equal(/<script(?![^>]*src=)|<style|style="|<form/.test(visible), false);
        for (const m of visible.matchAll(/https?:\/\/[^"'\s<>;]+/g)) {
            assert.ok(m[0].startsWith(`https://${DEV_SUPABASE_REF}.supabase.co`) || m[0].startsWith(DEV_SITE_ORIGIN), m[0]);
        }
    });

    test('is promoted with the site, and every edge carries WEB_BUILD', () => {
        assert.ok(SHARED_DIRS.includes('proveedor') && SHARED_DIRS.includes('rsvp'));
        const refs = [...visible.matchAll(/(?:script src|script type="module" src|stylesheet" href)="([^"?]+)(?:\?v=([^"]*))?"/g)];
        assert.deepEqual(refs.map((m) => m[1]), ['assets/css/tokens.css', 'rsvp/css/rsvp.css', 'proveedor/css/proveedor.css', 'env.js', 'app-store-links.js', 'rsvp/vendor/qrcode-generator.js', 'proveedor/js/main.js']);
        for (const m of refs) assert.equal(m[2], WEB_BUILD, m[1]);
        let edges = 0;
        for (const f of jsFiles()) {
            for (const m of read('js', f).matchAll(/from\s*'([^'?]+)(?:\?v=([^']*))?'/g)) {
                edges += 1;
                assert.equal(m[2], WEB_BUILD, `${f}: ${m[1]}`);
                assert.match(m[1], /^(\.\/|\.\.\/\.\.\/rsvp\/js\/)[a-z]+\.js$/, `${f}: ${m[1]}`);
            }
        }
        assert.ok(edges >= 20, `only ${edges} import edges found`);
        const stamper = readFileSync(join(ROOT, 'scripts', 'set-web-build.mjs'), 'utf8');
        assert.ok(stamper.includes("walk('proveedor')") && stamper.includes("'proveedor/index.html'"));
    });

    test('the service grid is equal columns across the card, and an odd last chip fills its row', () => {
        assert.match(CSS, /\.prov-chips \{[^}]*display: grid;[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);[^}]*gap: 8px/);
        assert.match(CSS, /\.prov-chip:last-child:nth-child\(odd\) \{ grid-column: 1 \/ -1; \}/);
        assert.match(CSS, /\.prov-stores--two \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); \}/);
    });

    test('the new blocks keep the rules: equal columns, tokens only, motion only for those who allow it', () => {
        assert.match(CSS, /\.prov-assure \{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
        assert.match(CSS, /@media \(max-width: 359px\) \{\s*\.prov-perks \{ grid-template-columns: minmax\(0, 1fr\);/);
        const motion = CSS.slice(CSS.indexOf('@media (prefers-reduced-motion: no-preference)'));
        assert.ok(motion.length > 0 && !/animation|transition/.test(CSS.slice(0, CSS.length - motion.length)), 'an animation lives outside the reduced-motion gate');
        assert.equal(/position:\s*(fixed|sticky)/.test(CSS), false, 'nothing is glued to an edge of the screen');
        assert.equal(/https?:|url\(/.test(CSS), false, 'no external request');
    });

    test('focus follows the person to another panel: the key changes with phase, view or result only', () => {
        const base = { phase: 'ready', view: 'idle', result: null, claim: null };
        assert.equal(ui.panelKey(base), ui.panelKey({ ...base, claim: { code: 'K7M2QX9P' }, payload: {} }));
        for (const change of [{ view: 'form' }, { view: 'decline' }, { result: 'accepted' }, { phase: 'claimed' }]) {
            assert.notEqual(ui.panelKey(base), ui.panelKey({ ...base, ...change }), JSON.stringify(change));
        }
        assert.equal(ui.panelKey(null), '||');
        const main = stripComments(readFileSync(join(PAGE, 'js', 'main.js'), 'utf8'));
        assert.match(main, /drawnPanel !== null && panel !== drawnPanel/);
        assert.match(main, /if \(claim\) \{\s*claim\.focus\(\);\s*\} else if \(drawnPanel/, 'a claim that is not on screen must not swallow the panel focus');
        assert.match(main, /target\.focus\(\{ preventScroll: true \}\)/);
        assert.match(CSS, /\.prov-answer:focus:not\(:focus-visible\), \.prov-app:focus:not\(:focus-visible\) \{ outline: none; \}/);
    });

    test('the claim panel: spacing from its containers, the code never cut, focus and motion by the rules', () => {
        assert.match(CSS, /\.prov-claim \{[^}]*gap: 14px;[^}]*border: 1px solid var\(--orb-brand-line\)/);
        assert.match(CSS, /\.prov-claim \.rsvp-btn \{ margin: 0; \}/);
        for (const group of ['prov-code', 'prov-steps', 'prov-step', 'prov-claim__qr']) {
            assert.match(CSS, new RegExp(`\\.${group} \\{[^}]*display: grid;[^}]*gap: \\d+px`), group);
        }
        assert.match(CSS, /\.prov-code__value \{[^}]*overflow-wrap: anywhere;[^}]*user-select: all;/);
        assert.match(CSS, /\.prov-claim:focus:not\(:focus-visible\) \{ outline: none; \}/);
        assert.equal(/\.prov-claim[^{]*:focus-visible\s*\{[^}]*outline:\s*(none|0)/.test(CSS), false, 'the keyboard focus ring is removed');
        assert.equal(/var\(--(orb-)?(error|warn)[^)]*\)/.test(CSS.slice(CSS.indexOf('.prov-claim {'))), false, 'red or amber in the claim panel');
    });

    test('groups own the space between their items, and no button label can be cut', () => {
        assert.match(CSS, /\.prov-app > \*, \.prov-app \.prov-stack > \* \{ margin: 0; \}/);
        for (const group of ['prov-app', 'prov-stack']) assert.match(CSS, new RegExp(`\\.${group} \\{[^}]*gap: \\d+px`));
        assert.equal(/white-space:\s*nowrap|text-overflow/.test(CSS), false);
    });
});
