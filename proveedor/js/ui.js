/* WHAT THE PROVIDER SEES — every node of the page, built from a plain model.
 *
 * PURE, like the guest reply page's ui.js: the document is a seam, nothing
 * here reads `window`, fetches or persists, and every remote string becomes a
 * TEXT NODE through the shared `dom.js` (no innerHTML exists in either tree).
 *
 * ONE PRIMARY PER SCREEN. An unanswered link asks one question: do you take
 * part? A browser that already holds a card gets "¿Eres …?" and answers with
 * one tap; anyone else fills the card once.
 *
 * The visual system is the reply page's (rsvp/css/rsvp.css: cards, buttons,
 * fields, banners, itinerary); proveedor.css adds only what is new here.
 */
import { el, svgEl, setText, clear, paragraphs } from '../../rsvp/js/dom.js?v=20261231d';
import { text, whenLines, mapUrl } from '../../rsvp/js/ui.js?v=20261231d';
import { itineraryList, itineraryNode } from '../../rsvp/js/itinerary.js?v=20261231d';
import {
    LIMITS, OTHER, linkCopy, checkCard, categoryList, categoryById, serviceLabel, initials, initialsGround, safeLink,
} from './card.js?v=20261231d';
import { serviceIcon } from './icons.js?v=20261231d';
import { displayClaimCode, claimDeepLink, claimQrNode } from './claim.js?v=20261231d';

export var COPY = {
    offline: 'No pudimos enviar tu respuesta. Revisa tu conexión e inténtalo de nuevo.',
    rateLimited: 'Demasiados intentos. Espera un momento e inténtalo de nuevo.',
    codeShape: 'Revisa el código: debe tener 12 letras o números.',
    codeNotFound: 'No encontramos una invitación con ese código.',
    codeOffline: 'No pudimos verificar el código. Revisa tu conexión e inténtalo de nuevo.',
    photoUnreadable: 'No pudimos abrir esa imagen. Prueba con otra foto.',
    photoFailed: 'No pudimos guardar tu foto. Inténtalo de nuevo o continúa sin ella; podrás agregarla después.',
    contactNotice: 'Las personas del evento podrán ver estos datos para contactarte.',
    warningTitle: 'Este enlace es tu llave',
    warningText: 'Con este enlace puedes cambiar tu respuesta y tus datos. No lo compartas.',
    promoTitle: 'Crea tu perfil de proveedor en Orbiventt',
    promoText: 'Con una cuenta en la app, tu negocio tiene su propio espacio.',
    savedTitle: 'Tus datos quedan guardados en este navegador',
    savedText: 'Cuando abras otro enlace de Orbiventt en este mismo navegador, te reconoceremos y podrás confirmar con un toque.',
    claimTitle: 'Lleva tus eventos a tu perfil',
    claimText: 'Genera un código y úsalo en la app: los eventos que confirmaste desde este navegador se suman a tu perfil de proveedor.',
    claimAction: 'Llevar mis eventos a la app',
    claimBusy: 'Generando tu código…',
    claimCodeTitle: 'Tu código para la app',
    claimCopy: 'Copiar código',
    claimCopied: 'Código copiado.',
    claimCopyFailed: 'No pudimos copiarlo. Escríbelo en la app tal como aparece.',
    claimOpen: 'Abrir Orbiventt',
    claimQr: '¿La app está en tu teléfono? Escanea este código con la cámara.',
    claimValidity: 'Este código sirve durante 15 minutos y una sola vez. Puedes generar otro cuando quieras.',
    claimAgain: 'Generar otro código',
    claimExpired: 'Ese código ya venció. Genera otro para continuar.',
    claimExpired: 'Ese código ya venció. Genera otro para continuar.',
    claimNothing: 'Por ahora no hay eventos por llevar a tu perfil. Si ya los sumaste, ábrelos en la app.',
    claimNotFound: 'No encontramos tus datos guardados en este navegador. Desde la app puedes pedirle al organizador que vincule este evento.',
    claimRateLimited: 'Pediste varios códigos seguidos. Espera unos minutos e inténtalo de nuevo.',
    claimOffline: 'No pudimos generar tu código. Revisa tu conexión e inténtalo de nuevo.',
    claimAskOrganizer: 'Para llevar este evento a tu perfil, usa este mismo enlace en la app: ahí puedes pedirle al organizador que lo vincule.',
    claimedTitle: 'Este evento ya está en un perfil de Orbiventt',
    claimedText: 'Ábrelo en la app para verlo.',
};

/** The way from a claim code to the profile, in the app's own words. */
export var CLAIM_STEPS = [
    'Descarga Orbiventt y crea tu cuenta',
    'Crea tu perfil de proveedor',
    'Toca «Abrir Orbiventt» o escribe este código en Perfil → Sumar eventos',
];

/**
 * What an account in the app gives a provider TODAY. Each line names something
 * the app already does (apps/mobile/src/features/providers): the provider
 * profile, the portfolio, invitations from organizers, and "Participaciones".
 * Nothing here speaks about this link or this event: taking them to an account
 * is the claim block's job (`claimBlock`), for the browser that holds the key.
 */
export var APP_BENEFITS = [
    { icon: 'person', title: 'Tu perfil', detail: 'Con tu foto, tu servicio y una descripción de lo que haces.' },
    { icon: 'images', title: 'Tu portafolio', detail: 'Muestra fotos de tu trabajo en cada evento.' },
    { icon: 'mail', title: 'Invitaciones', detail: 'Los organizadores te encuentran y te invitan a sus eventos.' },
    { icon: 'calendar', title: 'Tus eventos', detail: 'Los eventos que aceptes en la app se reúnen en tu perfil.' },
];

/* ── small builders ───────────────────────────────────────────────────────── */

function button(label, variant, onClick, d) {
    var node = el('button', { class: 'rsvp-btn rsvp-btn--' + variant, attrs: { type: 'button' }, text: label, document: d });
    if (typeof onClick === 'function') node.addEventListener('click', onClick);
    return node;
}

function externalLink(href, label, d, className) {
    return el('a', { class: className || null, attrs: { href: href, target: '_blank', rel: 'noopener noreferrer' }, text: label, document: d });
}

function errorLine(d) {
    return el('p', { class: 'rsvp-error', attrs: { role: 'alert' }, document: d });
}

/** A vertical group whose spacing belongs to the group, never to its items. */
function stack(children, d, className, attrs) {
    return el('div', { class: 'prov-stack' + (className ? ' ' + className : ''), attrs: attrs, children: children, document: d });
}

function card(children, d, className, attrs) {
    return el('section', { class: 'rsvp-card prov-stack' + (className ? ' ' + className : ''), attrs: attrs, children: children, document: d });
}

/** Two equal reassurances under a question: answering here costs nothing. */
function assureNode(d) {
    var item = function (label) {
        return el('li', { children: [serviceIcon('check', d), el('span', { text: label, document: d })], document: d });
    };
    return el('ul', { class: 'prov-assure', children: [item('Sin instalar nada'), item('Sin crear cuenta')], document: d });
}

/** An icon and a line of text, top-aligned. */
function factRow(icon, children, d) {
    return el('p', {
        class: 'prov-facts__row',
        children: [serviceIcon(icon, d), el('span', { class: 'prov-wrap', children: children, document: d })],
        document: d,
    });
}

function valueOf(input) {
    return input && typeof input.value === 'string' ? input.value : '';
}

function organizerName(payload) {
    var organizer = (payload.event && payload.event.organizer) || {};
    return text(organizer.display_name, 80);
}

/**
 * Lock the screen's buttons while a request travels; show what came back.
 * The first button is the screen's primary: it says the answer is on its way.
 */
function send(buttons, error, action) {
    var label = buttons[0].textContent;
    setText(error, '');
    setText(buttons[0], 'Enviando…');
    buttons.forEach(function (b) { b.disabled = true; });
    return Promise.resolve().then(action).catch(function () { return null; }).then(function (r) {
        if (r && r.ok) return r;
        buttons.forEach(function (b) { b.disabled = false; });
        setText(buttons[0], label);
        setText(error, (r && r.message) || COPY.offline);
        return r;
    });
}

/* ── controlled states ────────────────────────────────────────────────────── */

function loadingNode(d) {
    return el('div', {
        class: 'rsvp-loading',
        attrs: { role: 'status' },
        children: [
            el('span', { class: 'rsvp-loading__mark', attrs: { 'aria-hidden': 'true' }, document: d }),
            el('p', { class: 'rsvp-loading__text', text: 'Buscando tu invitación…', document: d }),
        ],
        document: d,
    });
}

/** One answer for not_found, rate_limited and every network failure. */
function unavailableNode(model, handlers, o) {
    var d = o.document;
    var store = Array.isArray(o.stores) && o.stores[0];
    return el('section', {
        class: 'rsvp-state',
        attrs: { role: 'status' },
        children: [
            el('p', { class: 'rsvp-brand', text: 'Orbiventt', document: d }),
            el('h1', { text: 'Esta invitación no está disponible.', document: d }),
            el('p', { text: 'Revisa que el enlace esté completo o pídeselo de nuevo a quien te invitó.', document: d }),
            model.retryable ? button('Reintentar', 'ghost', handlers.onRetry, d) : null,
            store ? el('p', { class: 'rsvp-muted', children: [externalLink(store.url, 'Conoce Orbiventt', d)], document: d }) : null,
        ],
        document: d,
    });
}

function codeEntryNode(model, handlers, d) {
    var input = el('input', {
        attrs: {
            id: 'prov-code', type: 'text', autocomplete: 'off', autocapitalize: 'characters',
            placeholder: 'XXXX-XXXX-XXXX', maxlength: '20', enterkeyhint: 'go', 'aria-describedby': 'prov-code-hint',
        },
        document: d,
    });
    var error = errorLine(d);
    setText(error, model.entryError || '');
    var submit = function () { handlers.onCode(valueOf(input)); };
    input.addEventListener('keydown', function (event) {
        if (event && event.key === 'Enter') {
            if (typeof event.preventDefault === 'function') event.preventDefault();
            submit();
        }
    });
    return card([
        el('p', { class: 'rsvp-brand', text: 'Orbiventt', document: d }),
        el('h1', { text: '¿Tienes un código de proveedor?', document: d }),
        el('p', { class: 'rsvp-muted', text: 'Escríbelo tal como aparece en tu invitación para responder.', document: d }),
        el('div', {
            class: 'rsvp-field rsvp-code-input',
            children: [
                el('label', { attrs: { for: 'prov-code' }, text: 'Código de invitación', document: d }),
                input,
                el('p', { class: 'rsvp-hint', attrs: { id: 'prov-code-hint' }, text: '12 letras o números, por ejemplo ABCD-EFGH-JKLM.', document: d }),
            ],
            document: d,
        }),
        error,
        button('Continuar', 'primary', submit, d),
    ], d);
}

/* ── what can still be answered ───────────────────────────────────────────── */

/**
 * "No participo" has its own gate. The server says so with `can_decline`
 * (true even after the event ended or was cancelled); a server that does not
 * send it yet keeps the old rule: declining closes with accepting.
 */
export function canDecline(invitation) {
    var i = invitation || {};
    return typeof i.can_decline === 'boolean' ? i.can_decline : i.accepting_responses === true;
}

/** The event is over (and was not cancelled): the answer speaks in the past. */
function isOver(payload) {
    var event = payload.event || {};
    return event.is_finished === true && event.is_cancelled !== true;
}

/** The decline of an event that no longer takes confirmations. */
function closedDeclineLabel(payload) {
    return isOver(payload) ? 'No participé en este evento' : 'No participo en este evento';
}

/* ── the event ────────────────────────────────────────────────────────────── */

function eventCard(payload, o) {
    var d = o.document;
    var event = payload.event || {};
    var invitation = payload.invitation || {};
    var organizer = organizerName(payload);
    var cover = o.imageUrl('event-photos', event.cover_path);
    var avatar = o.imageUrl('avatars', event.organizer && event.organizer.avatar_path);
    var when = whenLines(event, o.now);
    var address = text(event.address, 300);
    var map = mapUrl(event);
    var message = text(invitation.message, LIMITS.NOTE);
    var role = text(invitation.role_label, 80);
    var itinerary = itineraryNode(itineraryList(payload), {
        document: d, now: o.now, eventStartsAt: event.starts_at, eventAddress: address, eventMapUrl: map, mapUrl: mapUrl,
    });

    return el('article', {
        class: 'rsvp-card rsvp-event',
        children: [
            cover ? el('img', { class: 'rsvp-event__cover', attrs: { src: cover, alt: '', decoding: 'async' }, document: d }) : null,
            stack([
                organizer ? el('p', {
                    class: 'rsvp-event__host',
                    children: [
                        avatar ? el('img', { class: 'rsvp-event__avatar', attrs: { src: avatar, alt: '' }, document: d }) : null,
                        el('span', { class: 'prov-wrap', text: (isListed(payload) ? 'Organiza ' : 'Te invita ') + organizer, document: d }),
                    ],
                    document: d,
                }) : null,
                el('h1', { class: 'prov-wrap', text: text(event.title, 200) || 'Evento', document: d }),
                when.full ? el('p', {
                    class: 'rsvp-event__when',
                    children: [
                        when.lead ? el('strong', { class: 'rsvp-event__when-lead', text: when.lead, document: d }) : null,
                        el('time', {
                            class: when.lead ? 'rsvp-event__when-full' : null,
                            attrs: { datetime: String(event.starts_at || '') }, text: when.full, document: d,
                        }),
                    ],
                    document: d,
                }) : null,
                address ? el('p', { class: 'rsvp-event__address prov-wrap', text: address, document: d }) : null,
                map ? externalLink(map, 'Abrir en Maps', d, 'rsvp-btn rsvp-btn--ghost') : null,
                role ? el('p', {
                    class: 'prov-role',
                    children: [
                        el('span', { text: 'Tu servicio en el evento', document: d }),
                        el('strong', { text: role, document: d }),
                    ],
                    document: d,
                }) : null,
                message ? el('div', {
                    class: 'prov-message',
                    children: [
                        el('p', { class: 'prov-message__lead', text: 'Mensaje para ti', document: d }),
                        el('p', { class: 'prov-message__text', text: message, document: d }),
                    ],
                    document: d,
                }) : null,
            ].concat(paragraphs(text(event.description, 4000), 'rsvp-event__desc', d), [itinerary]), d, 'rsvp-event__body'),
        ],
        document: d,
    });
}

function bannerNode(payload, d) {
    var event = payload.event || {};
    var kind = event.is_cancelled === true ? 'cancelled' : (event.is_finished === true ? 'finished' : null);
    if (!kind) return null;
    return el('p', {
        class: 'rsvp-banner rsvp-banner--' + kind,
        attrs: { role: 'status' },
        text: kind === 'cancelled' ? 'Este evento fue cancelado.' : 'Este evento ya terminó.',
        document: d,
    });
}

/* ── the provider card, as the event shows it ─────────────────────────────── */

/** The round photo, or initials on the category's colour. */
function avatarNode(name, category, url, d) {
    if (url) return el('img', { class: 'prov-avatar', attrs: { src: url, alt: '', decoding: 'async' }, document: d });
    var ground = initialsGround(category && category.color);
    return el('span', {
        class: 'prov-avatar prov-avatar--' + (ground ? ground.ink : 'neutral'),
        attrs: { 'aria-hidden': 'true' },
        children: [
            // The CSP allows no inline style, so the colour is an SVG fill —
            // and only ever a checked #RRGGBB value.
            ground ? svgEl('svg', {
                class: 'prov-avatar__ground',
                attrs: { viewBox: '0 0 1 1', 'aria-hidden': 'true' },
                children: [svgEl('rect', { attrs: { width: 1, height: 1, fill: ground.fill }, document: d })],
                document: d,
            }) : null,
            el('span', { class: 'prov-avatar__text', text: initials(name), document: d }),
        ],
        document: d,
    });
}

function contactRow(icon, content, d) {
    return el('li', { children: [serviceIcon(icon, d), content], document: d });
}

function cardNode(provider, payload, o) {
    var d = o.document;
    var categories = categoryList(payload);
    var name = text(provider.display_name, LIMITS.NAME);
    var contact = provider.contact && typeof provider.contact === 'object' ? provider.contact : {};
    var link = safeLink(contact.link);
    var whatsapp = text(contact.whatsapp, 15);
    var instagram = text(contact.instagram, 30);
    var rows = [
        whatsapp ? contactRow('chat', el('span', { text: 'WhatsApp ' + whatsapp, document: d }), d) : null,
        instagram ? contactRow('at', el('span', { text: 'Instagram @' + instagram, document: d }), d) : null,
        link ? contactRow('link', externalLink(link, link.replace(/^https:\/\/(www\.)?/i, ''), d), d) : null,
    ].filter(Boolean);
    return el('div', {
        class: 'prov-card',
        children: [
            el('div', {
                class: 'prov-card__head',
                children: [
                    avatarNode(name, categoryById(categories, provider.category_id), o.imageUrl('provider-cards', provider.avatar_path), d),
                    el('div', {
                        class: 'prov-card__who',
                        children: [
                            el('p', { class: 'prov-card__name', text: name, document: d }),
                            el('p', { class: 'prov-card__service', text: serviceLabel(provider, categories), document: d }),
                        ],
                        document: d,
                    }),
                ],
                document: d,
            }),
            rows.length ? el('ul', { class: 'prov-card__contact', children: rows, document: d }) : null,
        ],
        document: d,
    });
}

/* ── the question ─────────────────────────────────────────────────────────── */

/** Registered by the organizer: already shown on the event, before any answer. */
export function isListed(payload) {
    return !!payload.invitation && payload.invitation.source === 'listed';
}

function hasContact(provider) {
    var contact = provider && provider.contact && typeof provider.contact === 'object' ? provider.contact : {};
    return !!(text(contact.whatsapp, 15) || text(contact.instagram, 30) || safeLink(contact.link));
}

/** This browser's own card: the link's when it owns it, else the remembered one. */
export function ownCard(payload) {
    return (payload.card_is_yours === true && payload.card) || payload.remembered_card || null;
}

function promptCard(payload, handlers, o) {
    var d = o.document;
    var mine = ownCard(payload);
    var decline = canDecline(payload.invitation) ? button('No puedo', 'ghost', handlers.onDecline, d) : null;
    if (!mine) {
        return card([
            el('h2', { text: 'Te invitaron como proveedor', document: d }),
            el('p', { class: 'rsvp-muted', text: 'Confirma si vas a participar. Te toma un minuto.', document: d }),
            assureNode(d),
            button('Confirmar participación', 'primary', handlers.onAccept, d),
            decline,
        ], d, null, { 'data-view': 'prompt' });
    }
    var error = errorLine(d);
    var confirm = button('Sí, confirmar', 'primary', null, d);
    var edit = button('Editar mis datos', 'ghost', handlers.onEdit, d);
    var notMe = button('No soy yo', 'quiet', handlers.onNotMe, d);
    confirm.addEventListener('click', function () {
        void send([confirm, edit, decline, notMe].filter(Boolean), error, handlers.onQuickConfirm);
    });
    return card([
        el('h2', { class: 'prov-wrap', text: '¿Eres ' + text(mine.display_name, LIMITS.NAME) + '?', document: d }),
        el('p', { class: 'rsvp-muted', text: 'Te invitaron como proveedor. Puedes confirmar con los datos que ya guardaste.', document: d }),
        cardNode(mine, payload, o),
        error, confirm, edit, decline, notMe,
    ], d, null, { 'data-view': 'remembered' });
}

/**
 * The first thing a provider the organizer registered reads: they are part of
 * an event in Orbiventt, who put them there, which event, when and where, and
 * how the event shows them. The event's cover is this card's cover.
 */
function heroIntro(payload, o) {
    var d = o.document;
    var event = payload.event || {};
    var invitation = payload.invitation;
    var organizer = organizerName(payload) || 'El organizador';
    var avatar = o.imageUrl('avatars', event.organizer && event.organizer.avatar_path);
    var role = text(invitation.role_label, 80);
    var when = whenLines(event, o.now);
    var address = text(event.address, 300);
    var shown = payload.card && payload.card_is_yours !== true ? payload.card : null;
    return [
        el('p', { class: 'rsvp-eyebrow prov-hero__eyebrow', text: 'Evento en Orbiventt', document: d }),
        el('h1', { text: 'Ya formas parte de este evento', document: d }),
        el('p', {
            class: 'rsvp-event__host',
            children: [
                avatar ? el('img', { class: 'rsvp-event__avatar', attrs: { src: avatar, alt: '' }, document: d }) : null,
                el('span', { class: 'prov-wrap', text: organizer + ' te registró como proveedor' + (role ? ' de ' + role : '') + '.', document: d }),
            ],
            document: d,
        }),
        el('div', {
            class: 'prov-facts',
            children: [
                el('p', { class: 'prov-facts__title prov-wrap', text: text(event.title, 200) || 'Evento', document: d }),
                when.full ? factRow('calendar', [
                    when.lead ? el('strong', { text: when.lead, document: d }) : null,
                    el('time', { attrs: { datetime: String(event.starts_at || '') }, text: when.full, document: d }),
                ], d) : null,
                address ? factRow('pin', [el('span', { text: address, document: d })], d) : null,
            ],
            document: d,
        }),
        shown ? el('p', { class: 'prov-label', text: 'Así te ven los invitados', document: d }) : null,
        shown ? cardNode(shown, payload, o) : null,
    ];
}

/** The rest of the event, under the hero: only what somebody wrote. */
function detailsCard(payload, o) {
    var d = o.document;
    var event = payload.event || {};
    var address = text(event.address, 300);
    var map = mapUrl(event);
    var message = text(payload.invitation.message, LIMITS.NOTE);
    var description = paragraphs(text(event.description, 4000), 'rsvp-event__desc', d);
    var itinerary = itineraryNode(itineraryList(payload), {
        document: d, now: o.now, eventStartsAt: event.starts_at, eventAddress: address, eventMapUrl: map, mapUrl: mapUrl,
    });
    if (!message && !description.length && !itinerary && !map) return null;
    return card([
        el('h2', { text: 'Detalles del evento', document: d }),
        message ? el('div', {
            class: 'prov-message',
            children: [
                el('p', { class: 'prov-message__lead', text: 'Mensaje para ti', document: d }),
                el('p', { class: 'prov-message__text', text: message, document: d }),
            ],
            document: d,
        }) : null,
    ].concat(description, [
        itinerary,
        map ? externalLink(map, 'Abrir en Maps', d, 'rsvp-btn rsvp-btn--ghost') : null,
    ]), d, 'prov-details');
}

/**
 * The question for a provider the organizer registered. While it is pending
 * they are on the event; after a decline they are not, and this asks again.
 * A browser that remembers its owner's card asks about THAT card, apart.
 *
 * `hero` is the first visit (pending, nothing opened yet): the same question,
 * on the event's own card.
 */
function listedNodes(payload, handlers, o, hero) {
    var d = o.document;
    var invitation = payload.invitation;
    var again = invitation.response_status === 'declined';
    var organizer = organizerName(payload) || 'El organizador';
    var role = text(invitation.role_label, 80);
    var title = text(payload.event && payload.event.title, 200);
    var mine = ownCard(payload);
    var shown = payload.card && payload.card_is_yours !== true ? payload.card : null;
    var view = { 'data-view': again ? 'listed-again' : 'listed' };
    var decline = again
        ? button('Cancelar', 'quiet', handlers.onCancel, d)
        : (canDecline(invitation) ? button('No participo en este evento', 'ghost', handlers.onDecline, d) : null);

    var intro;
    if (hero) {
        intro = heroIntro(payload, o);
    } else {
        intro = [
            el('h2', { text: again ? '¿Quieres volver a aparecer?' : 'Ya formas parte de este evento', document: d }),
            el('p', {
                class: 'prov-wrap',
                text: again ? 'Confirma que participas y tus datos volverán a mostrarse en el evento.'
                    : organizer + ' te registró como proveedor' + (role ? ' de ' + role : '') + ' en su evento' + (title ? ' “' + title + '”' : '') + '.',
                document: d,
            }),
        ];
        if (shown) {
            intro.push(
                el('p', { class: 'rsvp-muted', text: again ? 'Así aparecías:' : 'Así te ven los invitados:', document: d }),
                cardNode(shown, payload, o)
            );
        }
    }
    /** The hero is the event's card: its cover on top, the question under it. */
    var first = function (children) {
        if (!hero) return card(children, d, null, view);
        var cover = o.imageUrl('event-photos', payload.event && payload.event.cover_path);
        return el('article', {
            class: 'rsvp-card rsvp-event prov-hero',
            attrs: view,
            children: [
                cover ? el('img', { class: 'rsvp-event__cover', attrs: { src: cover, alt: '', decoding: 'async' }, document: d }) : null,
                stack(children, d, 'rsvp-event__body'),
            ],
            document: d,
        });
    };

    if (!mine) {
        var lead = again ? null : el('p', {
            class: 'rsvp-muted',
            text: hasContact(shown)
                ? 'Confirma que eres tú y revisa que tus datos estén bien. Te toma un minuto.'
                : 'Confirma que eres tú y agrega tu WhatsApp o tu Instagram para que puedan escribirte.',
            document: d,
        });
        return [first(intro.concat([
            lead,
            again ? null : assureNode(d),
            button('Sí, soy yo', 'primary', handlers.onClaim, d),
            decline,
        ]))];
    }
    var error = errorLine(d);
    var confirm = button('Sí, confirmar', 'primary', null, d);
    var edit = button('Editar mis datos', 'ghost', handlers.onEdit, d);
    var notMe = button('No soy yo', 'quiet', shown ? handlers.onClaim : handlers.onNotMe, d);
    confirm.addEventListener('click', function () {
        void send([confirm, edit, notMe, decline].filter(Boolean), error, handlers.onQuickConfirm);
    });
    return [
        first(intro),
        card([
            el('h2', { class: 'prov-wrap', text: '¿Eres ' + text(mine.display_name, LIMITS.NAME) + '?', document: d }),
            el('p', { class: 'rsvp-muted', text: 'Puedes confirmar con los datos que ya guardaste en este navegador. Son los que se verán en el evento.', document: d }),
            cardNode(mine, payload, o),
            again ? null : assureNode(d),
            error, confirm, edit,
        ].concat(again ? [notMe, decline] : [decline, notMe]), d),
    ];
}

/* ── the card form ────────────────────────────────────────────────────────── */

function field(id, label, input, d, hint) {
    var error = errorLine(d);
    var labelNode = el('label', { attrs: { for: id }, text: label, document: d });
    if (hint) input.setAttribute('aria-describedby', id + '-hint');
    return {
        label: labelNode,
        error: error,
        focus: input,
        node: el('div', {
            class: 'rsvp-field',
            children: [
                labelNode,
                input.parentNode || input,
                hint ? el('p', { class: 'rsvp-hint', attrs: { id: id + '-hint' }, text: hint, document: d }) : null,
                error,
            ],
            document: d,
        }),
    };
}

function textInput(id, value, attrs, d) {
    var all = { id: id, type: 'text' };
    Object.keys(attrs).forEach(function (k) { all[k] = attrs[k]; });
    var input = el('input', { attrs: all, document: d });
    input.value = value || '';
    return input;
}

/** What the form starts from: a stored card, or the organizer's invitation. */
function startingValues(form, payload) {
    var c = form.card;
    if (c) {
        var contact = c.contact && typeof c.contact === 'object' ? c.contact : {};
        return {
            name: text(c.display_name, LIMITS.NAME), categoryId: c.category_id,
            custom: text(c.custom_category_label, LIMITS.CUSTOM_MAX),
            whatsapp: text(contact.whatsapp, 15), instagram: text(contact.instagram, 30), link: text(contact.link, LIMITS.LINK),
        };
    }
    var invitation = payload.invitation || {};
    return {
        name: text(invitation.provider_name, LIMITS.NAME), categoryId: invitation.role_category_id,
        custom: invitation.role_category_id === OTHER ? text(invitation.role_label_override, LIMITS.CUSTOM_MAX) : '',
        whatsapp: '', instagram: '', link: '',
    };
}

function cardForm(model, handlers, o) {
    var d = o.document;
    var payload = model.payload;
    var form = model.form;
    var categories = categoryList(payload);
    var start = startingValues(form, payload);
    var categoryId = categoryById(categories, start.categoryId) ? start.categoryId : null;
    var accepted = payload.invitation && payload.invitation.response_status === 'accepted';

    // The photo: 'keep' what is stored, 'set' a new one, 'remove' it. A claimed
    // card keeps its photo too: the server carries it over to the new card.
    var storedUrl = form.card ? o.imageUrl('provider-cards', form.card.avatar_path) : null;
    var photo = { action: 'keep' };
    var photoUrl = function () { return photo.action === 'set' ? photo.url : (photo.action === 'keep' ? storedUrl : null); };

    var name = textInput('prov-name', start.name, { maxlength: LIMITS.NAME, autocomplete: 'organization', autocapitalize: 'words' }, d);
    var custom = textInput('prov-custom', start.custom, { maxlength: LIMITS.CUSTOM_MAX, autocomplete: 'off', placeholder: 'Por ejemplo, mariachi' }, d);
    var whatsapp = textInput('prov-whatsapp', start.whatsapp, { type: 'tel', inputmode: 'tel', autocomplete: 'tel', maxlength: 24 }, d);
    var instagram = textInput('prov-instagram', start.instagram, { maxlength: 31, autocomplete: 'off', autocapitalize: 'none', placeholder: 'tunegocio' }, d);
    var link = textInput('prov-link', start.link, { type: 'url', inputmode: 'url', maxlength: LIMITS.LINK, autocomplete: 'off', autocapitalize: 'none' }, d);
    // Wrapping it here is enough: `field()` places an input's wrapper when it has one.
    el('div', {
        class: 'prov-prefix',
        children: [el('span', { attrs: { 'aria-hidden': 'true' }, text: '@', document: d }), instagram],
        document: d,
    });

    var fields = {
        name: field('prov-name', 'Tu nombre o el de tu negocio', name, d),
        custom: field('prov-custom', '¿Qué servicio ofreces?', custom, d),
        whatsapp: field('prov-whatsapp', 'WhatsApp (opcional)', whatsapp, d, 'Con lada, solo números.'),
        instagram: field('prov-instagram', 'Instagram (opcional)', instagram, d),
        link: field('prov-link', '', link, d),
    };

    // An error leaves as soon as its field is being corrected.
    Object.keys(fields).forEach(function (k) {
        fields[k].focus.addEventListener('input', function () { setText(fields[k].error, ''); });
    });
    // The @ is already drawn: people paste it anyway.
    instagram.addEventListener('input', function () {
        if (/^\s*@/.test(valueOf(instagram))) instagram.value = valueOf(instagram).replace(/^[\s@]+/, '');
    });

    /* the photo row */
    var avatar = el('div', { class: 'prov-photo__preview', document: d });
    var file = el('input', { attrs: { id: 'prov-photo', type: 'file', hidden: true, 'aria-label': 'Foto o logo' }, document: d });
    file.setAttribute('accept', 'image/*');
    var pick = button('Elegir foto', 'ghost', function () { if (typeof file.click === 'function') file.click(); }, d);
    var remove = button('Quitar', 'ghost', function () {
        photo = { action: storedUrl ? 'remove' : 'keep' };
        drawPhoto();
    }, d);
    var photoError = errorLine(d);
    function drawPhoto() {
        clear(avatar);
        avatar.appendChild(avatarNode(valueOf(name), categoryById(categories, categoryId), photoUrl(), d));
        if (photoUrl()) remove.removeAttribute('hidden'); else remove.setAttribute('hidden', '');
        setText(pick, photoUrl() ? 'Cambiar foto' : 'Elegir foto');
    }
    file.addEventListener('change', function () {
        var chosen = file.files && file.files[0];
        if (!chosen) return;
        setText(photoError, '');
        pick.disabled = true;
        submit.disabled = true;
        Promise.resolve(handlers.onPhoto(chosen)).catch(function () { return null; }).then(function (ready) {
            pick.disabled = false;
            submit.disabled = false;
            file.value = '';
            if (ready) photo = { action: 'set', blob: ready.blob, url: ready.url };
            else setText(photoError, COPY.photoUnreadable);
            drawPhoto();
        });
    });
    name.addEventListener('input', function () { if (!photoUrl()) drawPhoto(); });

    /* the services: equal columns, one radio each */
    var categoryError = errorLine(d);
    var radios = [];
    var chips = categories.map(function (c) {
        var radio = el('input', { attrs: { id: 'prov-cat-' + c.id, type: 'radio', name: 'prov-category' }, document: d });
        radio.value = c.id;
        radio.checked = c.id === categoryId;
        radio.addEventListener('change', function () { choose(c.id); });
        radios.push(radio);
        return el('label', {
            class: 'prov-chip',
            attrs: { for: 'prov-cat-' + c.id },
            children: [
                radio,
                el('span', {
                    class: 'prov-chip__face',
                    children: [serviceIcon(c.icon, d), el('span', { class: 'prov-chip__label', text: text(c.label, 60), document: d })],
                    document: d,
                }),
            ],
            document: d,
        });
    });
    function choose(id) {
        categoryId = id;
        setText(categoryError, '');
        syncCategory();
        if (!photoUrl()) drawPhoto();
    }
    function syncCategory() {
        var copy = linkCopy(categoryId);
        setText(fields.link.label, copy.label + ' (opcional)');
        link.setAttribute('placeholder', copy.placeholder);
        if (categoryId === OTHER) fields.custom.node.removeAttribute('hidden');
        else fields.custom.node.setAttribute('hidden', '');
    }

    /* sending */
    var error = errorLine(d);
    var submit = button(accepted ? 'Guardar mis datos' : 'Confirmar participación', 'primary', null, d);
    var withoutPhoto = button(accepted ? 'Guardar sin foto' : 'Confirmar sin foto', 'ghost', null, d);
    withoutPhoto.setAttribute('hidden', '');
    var cancel = button('Cancelar', 'quiet', handlers.onCancel, d);

    function go(skipPhoto) {
        Object.keys(fields).forEach(function (k) { setText(fields[k].error, ''); });
        setText(categoryError, '');
        var checked = checkCard({
            name: valueOf(name), categoryId: categoryId, custom: valueOf(custom),
            whatsapp: valueOf(whatsapp), instagram: valueOf(instagram), link: valueOf(link),
        }, categories);
        if (checked.field) {
            var where = checked.field === 'category' ? { error: categoryError, focus: radios[0] } : fields[checked.field];
            setText(where.error, checked.message);
            if (where.focus && typeof where.focus.focus === 'function') where.focus.focus();
            return;
        }
        var answer = checked.card;
        answer.photo = skipPhoto ? { action: 'keep' } : photo;
        void send([submit, withoutPhoto, cancel, pick, remove], error, function () { return handlers.onSubmitCard(answer); })
            .then(function (r) {
                if (r && r.photoFailed) withoutPhoto.removeAttribute('hidden');
                else withoutPhoto.setAttribute('hidden', '');
            });
    }
    submit.addEventListener('click', function () { go(false); });
    withoutPhoto.addEventListener('click', function () { go(true); });

    syncCategory();
    drawPhoto();

    return card([
        stack([
            el('h2', { text: accepted ? 'Edita tus datos' : 'Tus datos de proveedor', document: d }),
            form.mode === 'claim' && !accepted
                ? el('p', { class: 'prov-wrap', text: 'Revisa los datos que puso ' + (organizerName(payload) || 'el organizador') + ' y corrige lo que haga falta.', document: d })
                : null,
            el('p', { class: 'rsvp-muted', text: 'Así te van a reconocer en el evento. Los guardamos para tu próxima invitación en este navegador.', document: d }),
        ], d),
        fields.name.node,
        el('div', {
            class: 'rsvp-field',
            attrs: { role: 'radiogroup', 'aria-label': 'Tu servicio' },
            children: [
                el('p', { class: 'prov-field-title', text: 'Tu servicio', document: d }),
                el('div', { class: 'prov-chips', children: chips, document: d }),
                categoryError,
            ],
            document: d,
        }),
        fields.custom.node,
        el('div', {
            class: 'rsvp-field',
            children: [
                el('p', { class: 'prov-field-title', text: 'Foto o logo (opcional)', document: d }),
                el('div', {
                    class: 'prov-photo',
                    children: [avatar, el('div', { class: 'prov-photo__actions', children: [pick, remove], document: d }), file],
                    document: d,
                }),
                photoError,
            ],
            document: d,
        }),
        el('p', { class: 'prov-notice', text: COPY.contactNotice, document: d }),
        fields.whatsapp.node,
        fields.instagram.node,
        fields.link.node,
        error, submit, withoutPhoto, cancel,
    ], d, 'prov-form', { 'data-view': 'form' });
}

/* ── declining ────────────────────────────────────────────────────────────── */

function declineForm(model, handlers, d) {
    var invitation = model.payload.invitation || {};
    var note = el('textarea', { attrs: { id: 'prov-note', maxlength: LIMITS.NOTE, rows: '4', placeholder: 'Opcional' }, document: d });
    note.value = text(invitation.decline_note, LIMITS.NOTE);
    var error = errorLine(d);
    var listed = isListed(model.payload);
    // After the event closed nobody can confirm any more: this answer is final.
    var closed = invitation.accepting_responses !== true;
    var submit = button(listed ? 'Quitarme del evento' : 'Enviar respuesta', 'primary', null, d);
    var cancel = button('Cancelar', 'quiet', handlers.onCancel, d);
    submit.addEventListener('click', function () {
        var message = valueOf(note).trim().slice(0, LIMITS.NOTE);
        void send([submit, cancel], error, function () { return handlers.onSubmitDecline(message || null); });
    });
    return card([
        el('h2', {
            text: closed ? closedDeclineLabel(model.payload)
                : (invitation.response_status === 'accepted' ? 'Ya no puedo participar'
                    : (listed ? 'No participo en este evento' : 'No puedo participar')),
            document: d,
        }),
        listed ? el('p', { text: 'Tu nombre y tus datos dejarán de mostrarse en el evento.', document: d }) : null,
        closed ? el('p', {
            class: 'rsvp-muted',
            text: (isOver(model.payload) ? 'El evento ya terminó' : 'El evento fue cancelado') + ', así que esta respuesta no se podrá cambiar después.',
            document: d,
        }) : null,
        el('div', {
            class: 'rsvp-field',
            children: [
                el('label', { attrs: { for: 'prov-note' }, text: '¿Quieres dejarle un mensaje al organizador?', document: d }),
                note,
            ],
            document: d,
        }),
        error, submit, cancel,
    ], d, null, { 'data-view': 'decline' });
}

/* ── the answer ───────────────────────────────────────────────────────────── */

/** The round check that opens a confirmed answer. */
function doneBadge(d) {
    return el('span', { class: 'prov-badge', attrs: { 'aria-hidden': 'true' }, children: [serviceIcon('check', d)], document: d });
}

/** Said only when it is true: this browser really kept the card's key. */
function savedNote(d) {
    return el('div', {
        class: 'prov-saved',
        children: [
            serviceIcon('phone', d),
            el('div', {
                children: [
                    el('p', { class: 'prov-saved__title', text: COPY.savedTitle, document: d }),
                    el('p', { class: 'prov-saved__text', text: COPY.savedText, document: d }),
                ],
                document: d,
            }),
        ],
        document: d,
    });
}

/**
 * An event that ended or was cancelled, never answered: it says why nothing
 * can be confirmed, and still lets them say they did not take part.
 */
function closedCard(payload, handlers, o) {
    var d = o.document;
    var organizer = organizerName(payload) || 'El organizador';
    var role = text(payload.invitation.role_label, 80);
    var listed = isListed(payload);
    var didNot = isOver(payload) ? 'Si no participaste' : 'Si no ibas a participar';
    return card([
        el('h2', { text: 'Ya no se puede confirmar', document: d }),
        el('p', {
            class: 'prov-wrap',
            text: organizer + (listed ? ' te registró' : ' te invitó') + ' como proveedor' + (role ? ' de ' + role : '') + '. '
                + didNot + (listed ? ', avísalo aquí y tu nombre dejará de mostrarse en el evento.' : ', puedes avisarle aquí.'),
            document: d,
        }),
        listed && payload.card ? el('p', { class: 'prov-label', text: 'Así apareces en el evento', document: d }) : null,
        listed && payload.card ? cardNode(payload.card, payload, o) : null,
        button(closedDeclineLabel(payload), 'ghost', handlers.onDecline, d),
    ], d, null, { 'data-view': 'closed' });
}

function acceptedCard(model, handlers, o, accepting, declinable) {
    var d = o.document;
    var payload = model.payload;
    var organizer = organizerName(payload) || 'El organizador';
    var fresh = model.result === 'accepted' || model.result === 'updated';
    var yours = payload.card_is_yours === true;
    var provider = payload.card || {};
    var leave = declinable
        ? button(accepting ? 'Ya no puedo participar' : closedDeclineLabel(payload), 'ghost', handlers.onDecline, d)
        : null;

    if (!yours) {
        return card([
            el('h2', { class: 'prov-wrap', text: 'Confirmado como ' + text(provider.display_name, LIMITS.NAME), document: d }),
            cardNode(provider, payload, o),
            accepting ? button('Soy yo, actualizar mis datos', 'ghost', handlers.onClaim, d) : null,
            leave,
        ], d, null, { 'data-view': 'accepted-other' });
    }
    return card([
        doneBadge(d),
        el('h2', {
            class: 'prov-wrap',
            text: model.result === 'accepted' ? '¡Listo! ' + organizer + ' ya sabe que participas'
                : (model.result === 'updated' ? 'Tus datos quedaron guardados'
                    : (isListed(payload) ? 'Confirmaste tu participación' : 'Tu respuesta: participas')),
            document: d,
        }),
        el('p', { class: 'prov-label', text: 'Así apareces en el evento', document: d }),
        cardNode(provider, payload, o),
        model.remembers === true ? savedNote(d) : null,
        accepting ? button('Editar mis datos', 'ghost', handlers.onEdit, d) : null,
        leave,
    ], d, fresh ? 'prov-done' : null, { 'data-view': 'accepted', role: fresh ? 'status' : null });
}

function declinedCard(model, handlers, d, accepting) {
    var organizer = organizerName(model.payload) || 'El organizador';
    var knows = isOver(model.payload) ? ' ya sabe que no participaste.' : ' ya sabe que no participas.';
    var note = text(model.payload.invitation.decline_note, LIMITS.NOTE);
    var fresh = model.result === 'declined';
    var listed = isListed(model.payload);
    return card([
        el('h2', { text: listed ? 'Ya no apareces en este evento' : (fresh ? 'Gracias por avisar' : 'Tu respuesta: no participas'), document: d }),
        fresh ? el('p', { class: 'prov-wrap', text: (listed ? 'Gracias por avisar. ' : '') + organizer + knows, document: d }) : null,
        listed && accepting ? el('p', { class: 'rsvp-muted', text: 'Si fue un error, puedes confirmar y volverás a aparecer.', document: d }) : null,
        note ? el('p', { class: 'rsvp-muted prov-wrap', text: '“' + note + '”', document: d }) : null,
        accepting ? button(listed ? 'Sí participo' : 'Cambiar mi respuesta', 'ghost', handlers.onChange, d) : null,
    ], d, null, { 'data-view': 'declined', role: fresh ? 'status' : null });
}

function warningNode(d) {
    return el('aside', {
        class: 'rsvp-warning',
        attrs: { role: 'note' },
        children: [
            el('span', { class: 'rsvp-warning__icon', attrs: { 'aria-hidden': 'true' }, text: '!', document: d }),
            el('div', {
                class: 'rsvp-warning__body',
                children: [
                    el('p', { class: 'rsvp-warning__title', text: COPY.warningTitle, document: d }),
                    el('p', { class: 'rsvp-warning__text', text: COPY.warningText, document: d }),
                ],
                document: d,
            }),
        ],
        document: d,
    });
}

/** The store links: one on a phone, two EQUAL ones on a computer. */
function storesNode(o) {
    var d = o.document;
    var stores = Array.isArray(o.stores) ? o.stores : [];
    return stores.length ? el('div', {
        class: 'prov-stores' + (stores.length > 1 ? ' prov-stores--two' : ''),
        children: stores.map(function (s) { return externalLink(s.url, s.label, d, 'rsvp-btn rsvp-btn--ghost'); }),
        document: d,
    }) : null;
}

/** A calm line about a claim code that did not arrive. Never an error wall. */
function claimNotice(claim, d) {
    return claim && claim.notice
        ? el('p', { class: 'prov-notice prov-wrap', attrs: { role: 'status' }, text: claim.notice, document: d })
        : null;
}

/** The code as a reader should say it: one character at a time. */
export function spokenClaimCode(code) {
    return displayClaimCode(code).replace(/-/g, '').split('').join(' ');
}

/**
 * What is on screen, as one key: when it changes between two drawings the
 * person moved to another panel, and focus has to follow them there.
 */
export function panelKey(model) {
    var m = model || {};
    return [m.phase || '', m.view || '', m.result || ''].join('|');
}

/** The code, large and grouped, with its copy button. */
function claimCodeBox(code, handlers, d) {
    var status = el('p', { class: 'prov-code__status', attrs: { 'aria-live': 'polite' }, document: d });
    var copy = button(COPY.claimCopy, 'ghost', null, d);
    copy.addEventListener('click', function () {
        if (copy.disabled) return;
        copy.disabled = true;
        Promise.resolve().then(handlers.onCopyCode).catch(function () { return false; }).then(function (done) {
            copy.disabled = false;
            setText(status, done === true ? COPY.claimCopied : COPY.claimCopyFailed);
        });
    });
    // A reader hears "Tu codigo para la app" and then the code letter by
    // letter, not as one made-up word.
    return el('div', {
        class: 'prov-code',
        attrs: { role: 'group', 'aria-label': COPY.claimCodeTitle },
        children: [
            el('p', { class: 'prov-code__value', attrs: { 'aria-hidden': 'true' }, text: displayClaimCode(code), document: d }),
            el('span', { class: 'rsvp-sr-only prov-code__spoken', text: spokenClaimCode(code), document: d }),
            copy,
            status,
        ],
        document: d,
    });
}

function claimSteps(o) {
    var d = o.document;
    return el('ol', {
        class: 'prov-steps',
        attrs: { role: 'list' },
        children: CLAIM_STEPS.map(function (label, index) {
            return el('li', {
                class: 'prov-step',
                children: [
                    el('span', { class: 'prov-step__n', attrs: { 'aria-hidden': 'true' }, text: String(index + 1), document: d }),
                    el('p', { class: 'prov-step__text', text: label, document: d }),
                    // Under the line, across the whole step: a store label is never squeezed.
                    index === 0 ? storesNode(o) : null,
                ],
                document: d,
            });
        }),
        document: d,
    });
}

/**
 * "Take my events to my Orbiventt profile", for the browser that holds the
 * card's key. First one action; then the code it brought: large, copyable,
 * inside the app's deep link, and as a QR on a computer. The link may open
 * nothing (an in-app browser, a computer), so the code always stays readable.
 */
function claimBlock(model, handlers, o) {
    var d = o.document;
    var claim = model.claim || {};
    var busy = claim.busy === true;
    var link = claimDeepLink(claim.code);
    var ask = function (label, variant) {
        var node = button(busy ? COPY.claimBusy : label, variant, null, d);
        node.disabled = busy;
        node.addEventListener('click', function () {
            // Locked on the first tap; the app redraws this block right after.
            if (node.disabled) return;
            node.disabled = true;
            setText(node, COPY.claimBusy);
            void handlers.onAppCode();
        });
        return node;
    };
    var block = function (state, children) {
        return stack(children, d, 'prov-claim', { tabindex: '-1', 'data-state': state });
    };

    if (!link) {
        return block(busy ? 'claim-busy' : 'claim-idle', [
            stack([
                el('h3', { text: COPY.claimTitle, document: d }),
                el('p', { class: 'rsvp-muted', text: COPY.claimText, document: d }),
            ], d, 'prov-claim__head'),
            claimNotice(claim, d),
            ask(COPY.claimAction, 'primary'),
        ]);
    }
    var qr = claimQrNode(claim.code, o.qrcode, d);
    return block('claim-code', [
        el('h3', { text: COPY.claimCodeTitle, document: d }),
        claimCodeBox(claim.code, handlers, d),
        el('a', { class: 'rsvp-btn rsvp-btn--primary', attrs: { href: link }, text: COPY.claimOpen, document: d }),
        claimSteps(o),
        qr ? el('div', {
            class: 'prov-claim__qr',
            children: [qr, el('p', { class: 'rsvp-muted', text: COPY.claimQr, document: d })],
            document: d,
        }) : null,
        claimNotice(claim, d),
        el('p', { class: 'rsvp-muted', text: COPY.claimValidity, document: d }),
        ask(COPY.claimAgain, 'quiet'),
    ]);
}

/**
 * What an account in the app adds, and the way to the store.
 *
 * @param {?object} extra  {claim: the claim block, for the browser that holds
 *   the card's key} | {note: one line for a browser that does not}. Without
 *   it the card is informative only: nothing says this event moves anywhere.
 */
function promoCard(o, extra) {
    var d = o.document;
    var more = extra || {};
    // Once a code is on screen the store links live in its first step.
    var coded = !!more.claim && more.claim.getAttribute('data-state') === 'claim-code';
    return card([
        stack([
            el('p', { class: 'rsvp-eyebrow', text: 'En la app', document: d }),
            el('h2', { text: COPY.promoTitle, document: d }),
            el('p', { class: 'rsvp-muted', text: COPY.promoText, document: d }),
        ], d, 'prov-promo__head'),
        el('ul', {
            class: 'prov-perks',
            children: APP_BENEFITS.map(function (b) {
                return el('li', {
                    class: 'prov-perk',
                    children: [
                        el('span', { class: 'prov-perk__icon', attrs: { 'aria-hidden': 'true' }, children: [serviceIcon(b.icon, d)], document: d }),
                        el('div', {
                            class: 'prov-perk__text',
                            children: [
                                el('p', { class: 'prov-perk__title', text: b.title, document: d }),
                                el('p', { class: 'prov-perk__detail', text: b.detail, document: d }),
                            ],
                            document: d,
                        }),
                    ],
                    document: d,
                });
            }),
            document: d,
        }),
        more.claim || null,
        more.note ? el('p', { class: 'prov-notice', text: more.note, document: d }) : null,
        coded ? null : storesNode(o),
    ], d, 'prov-promo');
}

/** The link's event already lives in an Orbiventt profile. Not an error. */
function claimedNode(o) {
    var d = o.document;
    return card([
        doneBadge(d),
        stack([
            el('h1', { text: COPY.claimedTitle, document: d }),
            el('p', { class: 'rsvp-muted', text: COPY.claimedText, document: d }),
        ], d, 'prov-claimed__text'),
        storesNode(o),
    ], d, 'prov-claimed', { 'data-view': 'claimed', role: 'status' });
}

function answerNodes(model, handlers, o) {
    var d = o.document;
    var payload = model.payload;
    var invitation = payload.invitation || {};
    var accepting = invitation.accepting_responses === true;
    var declinable = canDecline(invitation);
    var status = invitation.response_status;
    // A closed event opens one screen only: the decline, while it is allowed.
    var view = accepting ? model.view : (model.view === 'decline' ? 'decline' : 'idle');
    var answerable = accepting || declinable;

    if (view === 'form' && model.form) return [cardForm(model, handlers, o), warningNode(d)];
    if (view === 'decline' && declinable) return [declineForm(model, handlers, d), warningNode(d)];
    if (view === 'choose') return (isListed(payload) ? listedNodes(payload, handlers, o) : [promptCard(payload, handlers, o)]).concat(warningNode(d));
    if (status === 'accepted' && payload.card) {
        return [
            acceptedCard(model, handlers, o, accepting, declinable),
            answerable ? warningNode(d) : null,
            // A cancelled event is nothing to show in a portfolio.
            payload.event && payload.event.is_cancelled ? null : promoCard(o, payload.card_is_yours === true && model.canClaim === true
                ? { claim: claimBlock(model, handlers, o) }
                : { note: COPY.claimAskOrganizer }),
        ];
    }
    if (status === 'declined') return [declinedCard(model, handlers, d, accepting), accepting ? warningNode(d) : null];
    if (accepting) return [promptCard(payload, handlers, o), warningNode(d)];
    return declinable ? [closedCard(payload, handlers, o), warningNode(d)] : [];
}

/* ── entry point ──────────────────────────────────────────────────────────── */

/**
 * @param {object} model    {phase, payload, view, form, result, entryError, retryable, remembers, canClaim, claim}
 *   remembers: this browser really stored the card key (false in private mode)
 *   canClaim:  this browser holds a card key (it can ask for a claim code)
 *   claim:  null | {code, busy, notice} — the claim code and what is known of it
 *   phase:  'loading' | 'unavailable' | 'enter-code' | 'ready' | 'claimed'
 *   view:   'idle' | 'choose' | 'form' | 'decline'
 *   form:   null | {mode: 'new' | 'mine' | 'claim', card}
 *   result: null | 'accepted' | 'updated' | 'declined'
 * @param {object} handlers from app.js
 * @param {object} opts     {document, imageUrl, stores, qrcode, now}
 */
export function renderApp(model, handlers, opts) {
    var o = {
        document: opts.document,
        now: opts.now,
        stores: opts.stores,
        qrcode: opts.qrcode,
        imageUrl: typeof opts.imageUrl === 'function' ? opts.imageUrl : function () { return null; },
    };
    var d = o.document;
    var children;
    if (model.phase === 'ready' && model.payload && model.payload.status === 'ok') {
        var invitation = model.payload.invitation || {};
        var greeting = isListed(model.payload) && model.view === 'idle'
            && invitation.response_status === 'pending' && invitation.accepting_responses === true;
        // Somebody already on the event reads that first, on the event's own
        // card; then what the organizer wrote, and what the app would add.
        // A closed event says so before anything else.
        children = greeting ? [
            el('div', { class: 'prov-app prov-answer', children: listedNodes(model.payload, handlers, o, true), document: d }),
            detailsCard(model.payload, o),
            promoCard(o),
            warningNode(d),
        ] : [
            bannerNode(model.payload, d),
            eventCard(model.payload, o),
            el('div', { class: 'prov-app prov-answer', children: answerNodes(model, handlers, o), document: d }),
        ];
    } else if (model.phase === 'claimed') {
        children = [claimedNode(o)];
    } else if (model.phase === 'enter-code') {
        children = [codeEntryNode(model, handlers, d)];
    } else if (model.phase === 'loading') {
        children = [loadingNode(d)];
    } else {
        children = [unavailableNode(model, handlers, o)];
    }
    return el('div', { class: 'prov-app', attrs: { 'data-state': model.phase }, children: children, document: d });
}
