/* THE TWO SECRETS OF A PROVIDER LINK, and where each one is allowed to live.
 *
 *   LINK CODE   12 characters, in the URL FRAGMENT (`proveedor/#c=XXXX-XXXX-XXXX`).
 *               The reply page's rule, unchanged: captured into sessionStorage
 *               only, stripped from the address bar, never logged. It answers
 *               THIS link and nothing else.
 *   CARD KEY    64 hex characters the server returns ONCE, when it creates a
 *               provider card. It lives in localStorage so the provider does
 *               not retype their details on the next event that invites them.
 *               It never travels in a URL and is written only from a server
 *               response. It is not an invitation code: it opens no event.
 *
 * The code uses its OWN storage key, not the guest reply page's: the two code
 * spaces are different, and a provider's code left where `rsvp/` looks for one
 * would open that page on "invitation not available".
 */
import { normalizeCode, parseFragment, stripAddressBar } from '../../rsvp/js/session.js?v=20261231f';

export var CODE_KEY = 'orb.provider.code';
export var CARD_KEY = 'orb.providerCard.v1';

/** The shape the database mints: two undashed UUIDs. */
var CARD_KEY_SHAPE = /^[0-9a-f]{64}$/;

/* ── the link code (this tab) ─────────────────────────────────────────────── */

export function rememberCode(win, code) {
    var normalized = normalizeCode(code);
    if (!normalized) return;
    try { win.sessionStorage.setItem(CODE_KEY, normalized); } catch (_) { /* held in memory by the caller */ }
}

export function clearCode(win) {
    try { win.sessionStorage.removeItem(CODE_KEY); } catch (_) { /* nothing to do */ }
}

/**
 * Capture the code for this tab: read the fragment, persist, THEN strip. After
 * a reload the bar is bare and the tab's storage answers. Null when neither
 * holds one — the page then offers manual entry.
 */
export function captureCode(win) {
    var found = parseFragment((win.location || {}).hash);
    if (found) {
        rememberCode(win, found);
        stripAddressBar(win);
        return found;
    }
    try { return normalizeCode(win.sessionStorage.getItem(CODE_KEY)); } catch (_) { return null; }
}

/* ── the card key (this browser) ──────────────────────────────────────────── */

export function validCardKey(raw) {
    return typeof raw === 'string' && CARD_KEY_SHAPE.test(raw) ? raw : null;
}

/** This browser's card key, or null (none, corrupted, storage blocked). */
export function readCardKey(win) {
    try {
        var stored = JSON.parse(win.localStorage.getItem(CARD_KEY));
        return validCardKey(stored && stored.key);
    } catch (_) {
        return null;
    }
}

/** Keep a key the server just returned. Private mode: memory only. */
export function storeCardKey(win, key) {
    if (!validCardKey(key)) return;
    try { win.localStorage.setItem(CARD_KEY, JSON.stringify({ key: key })); } catch (_) { /* memory only */ }
}
