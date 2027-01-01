/* INVITACIÓN DE PROVEEDOR — wiring only.
 *
 *   session.js  the link code (this tab) and the card key (this browser)
 *   backend.js  four RPCs and one upload, closed allowlist
 *   photo.js    the picked photo → a small square JPEG
 *   card.js     the card's rules
 *   claim.js    the claim code: its shape, the app's deep link, its QR
 *   ui.js       the model → the page
 *   app.js      what each tap does
 */
import { createApp } from './app.js?v=20270101a';
import { renderApp, panelKey } from './ui.js?v=20270101a';
import { resolveLink, requestTicket, uploadPhoto, respond, createClaimCode, imageUrlResolver } from './backend.js?v=20270101a';
import { preparePhoto } from './photo.js?v=20270101a';
import { backendConfig } from '../../rsvp/js/backend.js?v=20270101a';
import { clear } from '../../rsvp/js/dom.js?v=20270101a';
import { itineraryList, syncItineraryStatus } from '../../rsvp/js/itinerary.js?v=20270101a';

var ENV = window.__ORB_ENV__ || {};
var LINKS = window.__ORB_APP_LINKS__ || null;
var root = document.getElementById('prov-root');
var config = backendConfig();
var imageUrl = config ? imageUrlResolver(config.url) : null;

/** A phone or a tablet: the app can live on this same device. */
function onMobile() {
    return !!LINKS && LINKS.isMobilePlatform(LINKS.detectPlatform(navigator.userAgent || '', 'ontouchend' in document));
}

/* The vendored QR encoder (classic script, `window.qrcode`). Only a computer
 * draws the claim code as a QR: the app is on another device there. */
var QRCODE = typeof window.qrcode === 'function' && !onMobile() ? window.qrcode : null;

/** This phone's store; both of them on a computer. */
function stores() {
    if (!LINKS) return [];
    var platform = LINKS.detectPlatform(navigator.userAgent || '', 'ontouchend' in document);
    if (onMobile()) return [{ label: 'Descargar Orbiventt', url: LINKS.storeUrlFor(platform) }];
    return [
        { label: 'App Store', url: LINKS.STORE.APP_STORE_URL },
        { label: 'Google Play', url: LINKS.STORE.PLAY_STORE_URL },
    ];
}

/** The phase last drawn: a screen arrives softly, a refresh in place does not. */
var drawnPhase = null;
/** The claim step last drawn: when it changes, focus follows it. */
var drawnClaim = null;
/** The panel last drawn (phase, view, result): when it changes, focus follows it. */
var drawnPanel = null;

function draw(model, handlers, scroll) {
    var page = renderApp(model, handlers, { document: document, imageUrl: imageUrl, stores: stores(), qrcode: QRCODE, now: Date.now() });
    if (scroll || model.phase !== drawnPhase) page.classList.add('prov-enter');
    drawnPhase = model.phase;
    clear(root);
    root.appendChild(page);
    document.getElementById('prov-loading').setAttribute('hidden', '');
    root.removeAttribute('hidden');
    var answer = scroll ? root.querySelector('.prov-answer') : null;
    if (answer) answer.scrollIntoView({ block: 'start', behavior: 'smooth' });
    // The tapped button was redrawn: keep the keyboard and the reader on the block.
    var panel = panelKey(model);
    var claim = model.claim && model.claim !== drawnClaim ? root.querySelector('.prov-claim') : null;
    if (claim) {
        claim.focus();
    } else if (drawnPanel !== null && panel !== drawnPanel) {
        // Another panel replaced the one the person was on (the form, the
        // result...): the keyboard and the reader start from its top, not
        // from a button that no longer exists.
        var target = root.querySelector('.prov-answer') || page;
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
    }
    drawnPanel = panel;
    drawnClaim = model.claim;
}

var app = createApp({
    win: window,
    api: { resolveLink: resolveLink, requestTicket: requestTicket, uploadPhoto: uploadPhoto, respond: respond, createClaimCode: createClaimCode },
    preparePhoto: function (file) { return preparePhoto(file, document); },
    draw: draw,
});

if (ENV.devBadge) document.getElementById('envBadge').removeAttribute('hidden');

document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') void app.refresh();
});
/* Opening a second link in a tab already on this page only changes the
 * fragment, so the browser does not reload it. */
window.addEventListener('hashchange', function () {
    if (window.location.hash) void app.start();
});
/* The itinerary's chips follow the clock, in place (no redraw). */
setInterval(function () {
    if (app.model.phase === 'ready') syncItineraryStatus(root, itineraryList(app.model.payload), Date.now());
}, 30000);
/* A claim code leaves the screen when its time is up. */
setInterval(function () { app.expireClaim(); }, 15000);

void app.start();
