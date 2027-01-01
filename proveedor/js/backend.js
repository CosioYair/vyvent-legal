/* THE ONLY PLACE THIS PAGE TALKS TO A SERVER.
 *
 * Four RPCs and one upload, a closed allowlist — the reply page's shape:
 *
 *   provider_link_resolve(code, key)      the event, the invitation, the card
 *   provider_link_upload_ticket(code)     permission for ONE photo upload
 *   provider_link_respond(...)            accept / edit / decline
 *   provider_claim_code_create(key)       a short code that takes this card's
 *                                         events to an Orbiventt profile
 *   POST storage/provider-cards/{path}    the photo, at a ticket's exact path
 *
 * The card key only ever travels in a POST body, never in a URL.
 *
 * `env.js` carries a PUBLISHABLE anon JWT that authorizes nothing by itself:
 * the link code (and, for editing a card, the card key) is verified inside the
 * database on every call. No configuration, no request: it fails closed.
 *
 * ERRORS. Validation and lifecycle errors arrive as HTTP 400 with a Spanish
 * `message` written for the provider; they become `{status:'error', message}`
 * and the page shows them verbatim. Every other failure is null.
 */
import { backendConfig, storageUrlResolver } from '../../rsvp/js/backend.js?v=20270101b';

var RPCS = {
    provider_link_resolve: true,
    provider_link_upload_ticket: true,
    provider_link_respond: true,
    provider_claim_code_create: true,
};

export var PHOTO_BUCKET = 'provider-cards';

/** `{link uuid}/{file uuid}.jpg` — the only path shape the server issues. */
var PHOTO_PATH = /^[0-9a-f-]{36}\/[0-9a-f-]{36}\.jpg$/;

function transport(opts) {
    var options = opts || {};
    var config = backendConfig(options.env);
    var doFetch = options.fetch || (typeof fetch === 'function' ? fetch : null);
    if (!config || !doFetch) return null;
    // Called bare: a browser refuses `fetch` as a method of another object.
    return { config: config, fetch: function (url, init) { return doFetch(url, init); } };
}

async function jsonObject(response) {
    try {
        var parsed = await response.json();
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
    } catch (_) {
        return null;
    }
}

/** @returns {Promise<?object>} the payload, `{status:'error', message}`, or null. */
export async function callRpc(name, body, opts) {
    if (!Object.prototype.hasOwnProperty.call(RPCS, name)) return null;
    var t = transport(opts);
    if (!t) return null;

    var response;
    try {
        response = await t.fetch(t.config.url + '/rest/v1/rpc/' + name, {
            method: 'POST',
            headers: {
                apikey: t.config.anon,
                Authorization: 'Bearer ' + t.config.anon,
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify(body || {}),
        });
    } catch (_) {
        return null;
    }
    if (!response) return null;
    if (response.ok) return jsonObject(response);
    if (response.status === 400) {
        var failure = await jsonObject(response);
        if (failure && typeof failure.message === 'string' && failure.message) {
            return { status: 'error', message: failure.message };
        }
    }
    return null;
}

export function resolveLink(code, cardKey, opts) {
    return callRpc('provider_link_resolve', { p_code: code, p_card_key: cardKey || null }, opts);
}

export function requestTicket(code, opts) {
    return callRpc('provider_link_upload_ticket', { p_code: code }, opts);
}

/**
 * Accept (or edit an accepted card), or decline.
 *
 * @param {object} answer  accepted: {status, name, categoryId, customLabel,
 *   contact, avatarPath}; declined: {status, note}.
 *   avatarPath: null keeps the photo, '' removes it, a ticket path sets it.
 */
export function respond(code, cardKey, answer, opts) {
    var a = answer || {};
    var accepted = a.status === 'accepted';
    return callRpc('provider_link_respond', {
        p_code: code,
        p_card_key: cardKey || null,
        p_status: a.status,
        p_display_name: accepted ? a.name : null,
        p_category_id: accepted ? a.categoryId : null,
        p_custom_label: accepted && a.customLabel ? a.customLabel : null,
        p_contact: accepted ? (a.contact || {}) : null,
        p_avatar_path: accepted && typeof a.avatarPath === 'string' ? a.avatarPath : null,
        p_note: !accepted && a.note ? a.note : null,
    }, opts);
}

/**
 * A claim code for the card this browser owns: `{status:'ok', code, expires_at}`,
 * `nothing_to_claim`, `not_found` or `rate_limited`. Without a key nothing is sent.
 */
export function createClaimCode(cardKey, opts) {
    if (!cardKey) return Promise.resolve(null);
    return callRpc('provider_claim_code_create', { p_card_key: cardKey }, opts);
}

/** Upload the prepared JPEG at a ticket's path. @returns {Promise<boolean>} */
export async function uploadPhoto(path, blob, opts) {
    if (typeof path !== 'string' || !PHOTO_PATH.test(path) || !blob) return false;
    var t = transport(opts);
    if (!t) return false;
    try {
        var response = await t.fetch(t.config.url + '/storage/v1/object/' + PHOTO_BUCKET + '/' + path, {
            method: 'POST',
            headers: {
                apikey: t.config.anon,
                Authorization: 'Bearer ' + t.config.anon,
                'Content-Type': 'image/jpeg',
            },
            body: blob,
        });
        return !!(response && response.ok);
    } catch (_) {
        return false;
    }
}

/**
 * Public image URLs for this page: the reply page's resolver for the event
 * cover and the organizer's avatar, plus the provider photos, whose path must
 * have the exact shape above. Null for anything else.
 */
export function imageUrlResolver(supaUrl) {
    var shared = storageUrlResolver(supaUrl);
    if (!shared) return null;
    var origin = new URL(supaUrl).origin;
    return function imageUrl(bucket, path) {
        if (bucket === PHOTO_BUCKET) {
            return typeof path === 'string' && PHOTO_PATH.test(path)
                ? origin + '/storage/v1/object/public/' + PHOTO_BUCKET + '/' + path
                : null;
        }
        return bucket === 'event-photos' || bucket === 'avatars' ? shared(bucket, path) : null;
    };
}
