/* THE PROVIDER CARD — its rules, without any drawing.
 *
 * The checks mirror the server's (migrations 20261228120000 and
 * 20261228150000), with the server's own sentences, so the provider learns
 * about a typo without a round trip. The SERVER stays the authority: whatever
 * it answers is shown as it comes.
 */
import { text } from '../../rsvp/js/ui.js?v=20270101i';

export var LIMITS = { NAME: 80, CUSTOM_MIN: 3, CUSTOM_MAX: 40, NOTE: 500, LINK: 300 };
export var OTHER = 'otro';

export var MESSAGES = {
    name: 'Escribe tu nombre o el de tu negocio (máximo 80 caracteres).',
    category: 'Elige tu servicio.',
    custom: 'Escribe tu servicio (de 3 a 40 caracteres).',
    whatsapp: 'Escribe tu WhatsApp con lada, solo números (de 8 a 15 dígitos).',
    instagram: 'Escribe tu usuario de Instagram sin espacios (letras, números, punto o guion bajo).',
    link: 'Escribe un enlace válido, por ejemplo https://airbnb.mx/h/tu-lugar.',
};

var LINK_SHAPE = /^https:\/\/[a-z0-9]([a-z0-9.-]*[a-z0-9])?\.[a-z]{2,}(:[0-9]{1,5})?([/?#][^\s\x00-\x1f\x7f<>"]*)?$/i;

/** What to call the link, for the service that was chosen. */
export function linkCopy(categoryId) {
    if (categoryId === 'hospedaje') return { label: 'Enlace de tu anuncio', placeholder: 'airbnb.mx/h/tu-lugar' };
    if (categoryId === 'venue') return { label: 'Enlace de tu lugar', placeholder: 'tusalon.com' };
    return { label: 'Tu página o enlace', placeholder: 'tunegocio.com' };
}

export function cleanLink(raw) {
    var value = String(raw || '').trim();
    if (value && !/^[a-z][a-z0-9+.-]*:/i.test(value)) value = 'https://' + value;
    return value;
}

/** A stored link this page may turn into an href: https only. */
export function safeLink(value) {
    return typeof value === 'string' && value.length <= LIMITS.LINK && LINK_SHAPE.test(value) ? value : null;
}

/**
 * Check the form's raw values.
 * @returns {{field: string, message: string} | {card: object}} the first
 *   problem, or the values as the server expects them.
 */
export function checkCard(raw, categories) {
    var fail = function (field) { return { field: field, message: MESSAGES[field] }; };

    var name = String(raw.name || '').trim();
    if (!name || name.length > LIMITS.NAME) return fail('name');

    if (!categoryById(categories, raw.categoryId)) return fail('category');
    var custom = raw.categoryId === OTHER ? String(raw.custom || '').trim() : '';
    if (raw.categoryId === OTHER && (custom.length < LIMITS.CUSTOM_MIN || custom.length > LIMITS.CUSTOM_MAX)) return fail('custom');

    var contact = {};
    var whatsapp = String(raw.whatsapp || '').replace(/[^0-9]/g, '');
    if (whatsapp) {
        if (whatsapp.length < 8 || whatsapp.length > 15) return fail('whatsapp');
        contact.whatsapp = whatsapp;
    }
    var instagram = String(raw.instagram || '').trim().replace(/^@+/, '');
    if (instagram) {
        if (!/^[A-Za-z0-9._]{1,30}$/.test(instagram)) return fail('instagram');
        contact.instagram = instagram;
    }
    var link = cleanLink(raw.link);
    if (link) {
        if (!safeLink(link)) return fail('link');
        contact.link = link;
    }
    return { card: { name: name, categoryId: raw.categoryId, customLabel: custom || null, contact: contact } };
}

/** The stored card as the answer that confirms it untouched (one tap). */
export function answerFromCard(card) {
    return {
        name: card.display_name,
        categoryId: card.category_id,
        customLabel: card.custom_category_label || null,
        contact: card.contact && typeof card.contact === 'object' ? card.contact : {},
    };
}

export function categoryList(payload) {
    var raw = payload && Array.isArray(payload.categories) ? payload.categories : [];
    return raw.filter(function (c) { return c && typeof c.id === 'string' && text(c.label, 60); });
}

export function categoryById(categories, id) {
    for (var i = 0; i < categories.length; i += 1) if (categories[i].id === id) return categories[i];
    return null;
}

/** "DJ", or the provider's own words when the service is `otro`. */
export function serviceLabel(card, categories) {
    var custom = card.category_id === OTHER ? text(card.custom_category_label, LIMITS.CUSTOM_MAX) : '';
    var category = categoryById(categories, card.category_id);
    return custom || (category ? text(category.label, 60) : '');
}

/** "DJ Memo Luna" → "DM"; "Tacos" → "T". */
export function initials(name) {
    var words = text(name, LIMITS.NAME).split(/\s+/).filter(function (w) { return /[\p{L}\p{N}]/u.test(w); });
    return words.slice(0, 2).map(function (w) {
        return Array.from(w.replace(/^[^\p{L}\p{N}]+/u, ''))[0].toUpperCase();
    }).join('');
}

/* ── initials on the category colour ──────────────────────────────────────── */

function luminance(hex) {
    var n = parseInt(hex.slice(1), 16);
    var lin = function (c) { var v = c / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

/** The site's ink (--orb-text) as a number, to choose who reads on a colour. */
var INK_LUMINANCE = luminance('#17122B');

/**
 * The category colour as a ground for initials: `{fill, ink}` with the ink
 * (dark or light) that reads at 4.5:1 or better; null when the value is not a
 * plain hex colour or neither ink reads on it (the neutral ground is used).
 */
export function initialsGround(color) {
    if (typeof color !== 'string' || !/^#[0-9a-f]{6}$/i.test(color)) return null;
    var l = luminance(color) + 0.05;
    if (l / (INK_LUMINANCE + 0.05) >= 4.5) return { fill: color, ink: 'dark' };
    if (1.05 / l >= 4.5) return { fill: color, ink: 'light' };
    return null;
}
