/* THE PAGE'S BEHAVIOUR — what each tap does, with every outside thing (the
 * window, the server, the photo preparation, the drawing) handed in, so the
 * tests run this exact file.
 *
 * WHICH CARD AN ANSWER TOUCHES is decided here, and it is the page's one
 * delicate rule. The card key says "edit my card", so it is sent ONLY when the
 * provider is confirming or editing the card this browser owns. "No soy yo"
 * and "Soy yo, actualizar mis datos" on somebody else's browser answer
 * WITHOUT it: the server then creates a new card, and its key replaces the
 * stored one. A provider the organizer registered ("Sí, soy yo") is the same
 * case: nobody holds that card's key.
 *
 * TAKING THE EVENTS TO THE APP. The same key asks the server for a short claim
 * code (`onAppCode`). The key goes in that request's body and nowhere else;
 * what the page shows and puts in the app's deep link is the code.
 */
import { captureCode, rememberCode, clearCode, readCardKey, storeCardKey, validCardKey } from './session.js?v=20270101i';
import { normalizeCode } from '../../rsvp/js/session.js?v=20270101i';
import { COPY, ownCard } from './ui.js?v=20270101i';
import { answerFromCard } from './card.js?v=20270101i';
import { validClaimCode } from './claim.js?v=20270101i';

/** An uploaded photo is reused on a retry while its ticket (10 min) lives. */
var UPLOAD_REUSE_MS = 8 * 60000;
/** A claim code lives 15 minutes on the server; the page retires it a little earlier. */
var CLAIM_LIFE_MS = 14 * 60000;

/**
 * @param {object} deps {win, api, preparePhoto(file), draw(model, handlers, scroll), now()}
 *   api: {resolveLink, requestTicket, uploadPhoto, respond, createClaimCode} (backend.js)
 */
export function createApp(deps) {
    var win = deps.win;
    var api = deps.api;
    var now = deps.now || Date.now;

    var model = {
        phase: 'loading', code: null, payload: null,
        view: 'idle', form: null, result: null, entryError: null, retryable: false,
        remembers: false, canClaim: false, claim: null,
    };
    /** This browser's card key; in memory too, for browsers that block storage. */
    var cardKey = readCardKey(win);
    /** An answer is travelling: nothing may redraw the screen under it. */
    var sending = false;
    /** A claim code is being asked for: a second tap asks for nothing. */
    var claiming = false;
    var loadTicket = 0;

    /** The page may say "saved in this browser" only when storage really holds the key. */
    function draw(scroll) {
        model.remembers = !!cardKey && readCardKey(win) === cardKey;
        model.canClaim = !!cardKey;
        deps.draw(model, handlers, scroll === true);
    }

    function show(view, form) {
        model.view = view;
        model.form = form || null;
        model.result = null;
        draw(true);
    }

    function dead() {
        clearCode(win);
        model.code = null;
        model.phase = 'unavailable';
        model.retryable = false;
        draw();
    }

    /** The link's event already lives in an Orbiventt profile: a final, friendly screen. */
    function taken(code) {
        model.code = code;
        model.payload = null;
        model.phase = 'claimed';
        model.view = 'idle';
        model.form = null;
        model.result = null;
        model.claim = null;
        model.entryError = null;
        draw();
    }

    /** Nothing is being typed or sent: the screen may be redrawn in place. */
    function calm() { return model.phase === 'ready' && !sending && model.view === 'idle'; }

    /**
     * A code past its time leaves the screen: the app would refuse it, and the
     * page says so instead of offering a dead button.
     */
    function expireClaim() {
        var claim = model.claim;
        if (!claim || !claim.code || claim.busy || !(now() >= claim.until)) return false;
        model.claim = { code: null, busy: false, notice: COPY.claimExpired, until: 0 };
        if (calm()) draw();
        return true;
    }

    /** A refused answer may mean the event moved to a profile meanwhile: ask before calling it dead. */
    async function gone() {
        var code = model.code;
        var res = null;
        try { res = await api.resolveLink(code, cardKey); } catch (_) { res = null; }
        if (res && res.status === 'claimed') taken(code); else dead();
    }

    async function load(code, fromEntry) {
        loadTicket += 1;
        var ticket = loadTicket;
        model.phase = 'loading';
        draw();
        var res = await api.resolveLink(code, cardKey);
        if (ticket !== loadTicket) return;
        var status = res && res.status;

        if (status === 'ok') {
            model.code = code;
            model.payload = res;
            model.phase = 'ready';
            model.view = 'idle';
            model.form = null;
            model.result = null;
            model.entryError = null;
            rememberCode(win, code);
            draw();
        } else if (status === 'claimed') {
            taken(code);
        } else if (fromEntry) {
            model.phase = 'enter-code';
            model.entryError = status === 'not_found' ? COPY.codeNotFound
                : (status === 'rate_limited' ? COPY.rateLimited : COPY.codeOffline);
            draw();
        } else if (status === 'not_found') {
            dead();
        } else {
            model.code = code;
            model.phase = 'unavailable';
            model.retryable = true;
            draw();
        }
    }

    /** Re-read the invitation when the tab comes back, unless something is being typed or sent. */
    async function refresh() {
        expireClaim();
        var quiet = function () { return model.phase === 'ready' && !sending && (model.view === 'idle' || model.view === 'choose'); };
        if (!quiet()) return;
        var ticket = loadTicket;
        var res = await api.resolveLink(model.code, cardKey);
        if (!quiet() || ticket !== loadTicket) return;
        if (res && res.status === 'ok') { model.payload = res; draw(); }
        else if (res && res.status === 'claimed') taken(model.code);
        else if (res && res.status === 'not_found') dead();
    }

    /** Turn a server answer that is not `ok` into what the form shows. */
    async function refused(res) {
        if (res && res.status === 'not_found') { await gone(); return { ok: true }; }
        if (res && res.status === 'error') return { ok: false, message: res.message };
        return { ok: false, message: res && res.status === 'rate_limited' ? COPY.rateLimited : COPY.offline };
    }

    async function answer(body, key, result) {
        var res = await api.respond(model.code, key, body);
        if (!res || res.status !== 'ok') return refused(res);

        var created = validCardKey(res.card_key);
        if (created) {
            cardKey = created;
            storeCardKey(win, created);
            // A code belongs to the card that asked for it.
            model.claim = null;
        }
        // The screen shows the server's state, not a local guess; if that
        // second read fails, the answer itself already said enough.
        var fresh = await api.resolveLink(model.code, cardKey);
        if (fresh && fresh.status === 'ok') {
            model.payload = fresh;
        } else {
            model.payload.invitation.response_status = res.response_status;
            model.payload.invitation.decline_note = body.note || null;
            if (res.card) {
                model.payload.card = res.card;
                model.payload.card_is_yours = true;
                model.payload.remembered_card = null;
            }
        }
        model.view = 'idle';
        model.form = null;
        model.result = result;
        draw(true);
        return { ok: true };
    }

    /** One answer at a time, whatever the page does meanwhile. */
    async function exclusively(action) {
        if (sending) return { ok: false, message: COPY.offline };
        sending = true;
        try { return await action(); } finally { sending = false; }
    }

    function acceptedResult() {
        return model.payload.invitation.response_status === 'accepted' ? 'updated' : 'accepted';
    }

    /** Ticket, then upload. @returns {{path} | {refused}} */
    async function sendPhoto(photo) {
        if (photo.path && now() - photo.uploadedAt < UPLOAD_REUSE_MS) return { path: photo.path };
        var ticket = await api.requestTicket(model.code);
        if (ticket && (ticket.status === 'not_found' || ticket.status === 'error')) return { refused: await refused(ticket) };
        if (ticket && ticket.status === 'ok' && await api.uploadPhoto(ticket.path, photo.blob)) {
            photo.path = ticket.path;
            photo.uploadedAt = now();
            return { path: photo.path };
        }
        return { refused: { ok: false, photoFailed: true, message: COPY.photoFailed } };
    }

    var CLAIM_NOTICE = {
        nothing_to_claim: COPY.claimNothing, not_found: COPY.claimNotFound, rate_limited: COPY.claimRateLimited,
    };

    var handlers = {
        onCode: function (raw) {
            var code = normalizeCode(raw);
            if (code) return load(code, true);
            model.phase = 'enter-code';
            model.entryError = COPY.codeShape;
            draw();
        },
        onRetry: function () { if (model.code) return load(model.code, false); },
        onCancel: function () { show('idle'); },
        onChange: function () { show('choose'); },
        onDecline: function () { show('decline'); },
        onAccept: function () { show('form', { mode: 'new', card: null }); },
        onNotMe: function () { show('form', { mode: 'new', card: null }); },
        onEdit: function () { show('form', { mode: 'mine', card: ownCard(model.payload) }); },
        /** The link's card is the organizer's or another browser's: same data, but a NEW card. */
        onClaim: function () { show('form', { mode: 'claim', card: model.payload.card }); },
        onPhoto: function (file) { return deps.preparePhoto(file); },

        /**
         * "Llevar mis eventos a la app" and "Generar otro código". A code that
         * is already on screen stays there while a new one is asked for, and
         * when the new one does not arrive.
         */
        onAppCode: async function () {
            if (claiming || !cardKey) return;
            claiming = true;
            var key = cardKey;
            expireClaim();
            var shown = model.claim && model.claim.code ? model.claim.code : null;
            var until = shown ? model.claim.until : 0;
            model.claim = { code: shown, busy: true, notice: null, until: until };
            if (calm()) draw();
            var res = null;
            try { res = await api.createClaimCode(key); } catch (_) { res = null; }
            claiming = false;
            if (key !== cardKey) return;
            var code = res && res.status === 'ok' ? validClaimCode(res.code) : null;
            model.claim = code
                ? { code: code, busy: false, notice: null, until: now() + CLAIM_LIFE_MS }
                : { code: shown, busy: false, notice: (res && CLAIM_NOTICE[res.status]) || COPY.claimOffline, until: until };
            // Never under a form or a travelling answer: the next draw shows it.
            if (calm()) draw();
        },

        /** Copy the code on screen. False when this browser has no clipboard to give. */
        onCopyCode: function () {
            var code = model.claim && model.claim.code;
            var clipboard = win.navigator && win.navigator.clipboard;
            if (!code || !clipboard || typeof clipboard.writeText !== 'function') return Promise.resolve(false);
            try {
                return Promise.resolve(clipboard.writeText(code)).then(function () { return true; }, function () { return false; });
            } catch (_) {
                return Promise.resolve(false);
            }
        },

        /** "Sí, confirmar": this browser's card, exactly as it is stored. */
        onQuickConfirm: function () {
            return exclusively(function () {
                var body = answerFromCard(ownCard(model.payload));
                body.status = 'accepted';
                body.avatarPath = null;
                return answer(body, cardKey, acceptedResult());
            });
        },

        onSubmitCard: function (card) {
            return exclusively(async function () {
                var photo = card.photo || { action: 'keep' };
                var mode = model.form && model.form.mode;
                // A new card inherits the photo of the one it replaces. Someone
                // who said "no soy yo" must not end up with that person's face.
                var stranger = mode === 'new' && !!(model.payload.card && model.payload.card.avatar_path);
                var avatarPath = photo.action === 'remove' || stranger ? '' : null;
                if (photo.action === 'set') {
                    var sent = await sendPhoto(photo);
                    if (sent.refused) return sent.refused;
                    avatarPath = sent.path;
                }
                var res = await answer({
                    status: 'accepted', name: card.name, categoryId: card.categoryId,
                    customLabel: card.customLabel, contact: card.contact, avatarPath: avatarPath,
                }, mode === 'mine' ? cardKey : null, acceptedResult());
                // A refused answer may have been about the uploaded photo: send it again next time.
                if (!res.ok) photo.path = null;
                return res;
            });
        },

        onSubmitDecline: function (note) {
            return exclusively(function () {
                return answer({ status: 'declined', note: note }, cardKey, 'declined');
            });
        },
    };

    /** Read the link; also runs when another link is opened in this same tab. */
    function start() {
        var code = captureCode(win);
        if (code) return load(code, false);
        model.phase = 'enter-code';
        draw();
        return Promise.resolve();
    }

    return { start: start, refresh: refresh, expireClaim: expireClaim, model: model, handlers: handlers };
}
