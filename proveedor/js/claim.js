/* TAKING THE EVENTS TO AN ORBIVENTT PROFILE — the claim code's rules. Pure.
 *
 * The page asks the server for a short code with the card key (a POST body,
 * backend.js) and from then on only the CODE exists here: on screen, and
 * inside the app's deep link `vyvent://provider-claim?c=CODE`. The card key
 * never reaches this module, so it cannot reach a URL.
 *
 * The code is 8 characters of the link alphabet. It is shown `XXXX-XXXX` and
 * travels undashed.
 */
import { svgEl } from '../../rsvp/js/dom.js?v=20261229b';
import { matrixPath, QUIET_ZONE_MODULES } from '../../rsvp/js/qr.js?v=20261229b';

export var CLAIM_CODE_LENGTH = 8;

var CODE_SHAPE = /^[0-9A-Z]{8}$/;

/** The app's custom scheme and the one route that reads a claim code. */
var DEEP_LINK = 'vyvent://provider-claim?c=';

/** The server's code, exactly as issued, or null for anything else. */
export function validClaimCode(raw) {
    return typeof raw === 'string' && CODE_SHAPE.test(raw) ? raw : null;
}

/** The code as a person reads and types it: XXXX-XXXX. */
export function displayClaimCode(code) {
    var valid = validClaimCode(code);
    return valid ? valid.slice(0, 4) + '-' + valid.slice(4) : '';
}

/** `vyvent://provider-claim?c=CODE`, or null without a well-formed code. */
export function claimDeepLink(code) {
    var valid = validClaimCode(code);
    return valid ? DEEP_LINK + valid : null;
}

/**
 * The deep link as a QR, for "this page is on my computer, the app is on my
 * phone". Drawn with the reply page's vendored encoder and path builder: a
 * white square and ONE path of integers. Null when the encoder is absent or
 * the code is not a code — the typed code covers that case.
 *
 * @param {function} factory the vendored `qrcode(typeNumber, ecc)` factory
 */
export function claimQrNode(code, factory, d) {
    var link = claimDeepLink(code);
    if (!link || typeof factory !== 'function') return null;
    var matrix;
    try {
        var qr = factory(0, 'M');
        qr.addData(link, 'Byte');
        qr.make();
        var size = qr.getModuleCount();
        if (!Number.isInteger(size) || size < 21) return null;
        var modules = [];
        for (var row = 0; row < size; row += 1) {
            var line = [];
            for (var col = 0; col < size; col += 1) line.push(qr.isDark(row, col) === true);
            modules.push(line);
        }
        matrix = { size: size, modules: modules };
    } catch (_) {
        return null;
    }
    var total = matrix.size + QUIET_ZONE_MODULES * 2;
    return svgEl('svg', {
        class: 'prov-qr',
        attrs: {
            viewBox: '0 0 ' + total + ' ' + total,
            role: 'img',
            'aria-label': 'Código QR para abrir Orbiventt con tu código',
            'shape-rendering': 'crispEdges',
        },
        children: [
            svgEl('rect', { attrs: { x: 0, y: 0, width: total, height: total, fill: '#FFFFFF' }, document: d }),
            svgEl('path', { attrs: { d: matrixPath(matrix, QUIET_ZONE_MODULES), fill: '#000000' }, document: d }),
        ],
        document: d,
    });
}
