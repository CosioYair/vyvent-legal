/* INVITACIÓN DE PROVEEDOR — wiring only.
 *
 *   session.js  the link code (this tab) and the card key (this browser)
 *   backend.js  three RPCs and one upload, closed allowlist
 *   photo.js    the picked photo → a small square JPEG
 *   card.js     the card's rules
 *   ui.js       the model → the page
 *   app.js      what each tap does
 */
import { createApp } from './app.js?v=20261228a';
import { renderApp } from './ui.js?v=20261228a';
import { resolveLink, requestTicket, uploadPhoto, respond, imageUrlResolver } from './backend.js?v=20261228a';
import { preparePhoto } from './photo.js?v=20261228a';
import { backendConfig } from '../../rsvp/js/backend.js?v=20261228a';
import { clear } from '../../rsvp/js/dom.js?v=20261228a';
import { itineraryList, syncItineraryStatus } from '../../rsvp/js/itinerary.js?v=20261228a';

var ENV = window.__ORB_ENV__ || {};
var LINKS = window.__ORB_APP_LINKS__ || null;
var root = document.getElementById('prov-root');
var config = backendConfig();
var imageUrl = config ? imageUrlResolver(config.url) : null;

/** This phone's store; both of them on a computer. */
function stores() {
    if (!LINKS) return [];
    var platform = LINKS.detectPlatform(navigator.userAgent || '', 'ontouchend' in document);
    if (LINKS.isMobilePlatform(platform)) return [{ label: 'Descargar Orbiventt', url: LINKS.storeUrlFor(platform) }];
    return [
        { label: 'App Store', url: LINKS.STORE.APP_STORE_URL },
        { label: 'Google Play', url: LINKS.STORE.PLAY_STORE_URL },
    ];
}

/** The phase last drawn: a screen arrives softly, a refresh in place does not. */
var drawnPhase = null;

function draw(model, handlers, scroll) {
    var page = renderApp(model, handlers, { document: document, imageUrl: imageUrl, stores: stores(), now: Date.now() });
    if (scroll || model.phase !== drawnPhase) page.classList.add('prov-enter');
    drawnPhase = model.phase;
    clear(root);
    root.appendChild(page);
    document.getElementById('prov-loading').setAttribute('hidden', '');
    root.removeAttribute('hidden');
    var answer = scroll ? root.querySelector('.prov-answer') : null;
    if (answer) answer.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

var app = createApp({
    win: window,
    api: { resolveLink: resolveLink, requestTicket: requestTicket, uploadPhoto: uploadPhoto, respond: respond },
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

void app.start();
