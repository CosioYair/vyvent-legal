/* The frame every page of the site shares: the head, the navigation (a tab bar
 * on a phone, a rail from tablet up, as in an app), the store buttons and the
 * footer. Pages are plain HTML: they work, and navigate, without any script. */
import { createRequire } from 'node:module';
import { WEB_BUILD } from './web-env.mjs';
import { STORES } from './site-data.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const v = (path) => `${path}?v=${WEB_BUILD}`;

const line = (d, size = 24) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  home: line('<path d="M3.5 10.8 12 3.8l8.5 7"/><path d="M5.5 9.3V19a1.2 1.2 0 0 0 1.2 1.2h10.6a1.2 1.2 0 0 0 1.2-1.2V9.3"/><path d="M9.8 20v-5.2h4.4V20"/>'),
  envelope: line('<path d="M3.5 9.6 12 3.8l8.5 5.8V19a1.2 1.2 0 0 1-1.2 1.2H4.7A1.2 1.2 0 0 1 3.5 19Z"/><path d="m3.9 10 8.1 5.4L20.1 10"/>'),
  planet: line('<circle cx="12" cy="12" r="5.2"/><path d="M7.3 14.3c-3 1.7-5 3.3-4.5 4.1.7 1.2 5.7-.6 11.2-3.9s9.4-7 8.7-8.2c-.4-.8-2.8-.3-5.9 1"/>'),
  help: line('<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.5a2.4 2.4 0 1 1 3.5 2.2c-.8.4-1.2.9-1.2 1.8"/><path d="M12 16.6v.01"/>'),
  get: line('<path d="M12 4v10.5"/><path d="m7.5 10.3 4.5 4.5 4.5-4.5"/><path d="M5 19.5h14"/>'),
  calendar: line('<rect x="3.8" y="5" width="16.4" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.8 10h16.4"/>'),
  list: line('<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.8" cy="6.5" r="1"/><circle cx="4.8" cy="12" r="1"/><circle cx="4.8" cy="17.5" r="1"/>'),
  seat: line('<circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4"/>'),
  photo: line('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 4.8-4.2 3.4 2.8 3-2.6 4.8 4"/>'),
  bell: line('<path d="M6 10.2a6 6 0 0 1 12 0c0 5 2 6.3 2 6.3H4s2-1.3 2-6.3Z"/><path d="M10 19.6a2.2 2.2 0 0 0 4 0"/>'),
  check: line('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 18),
  arrow: line('<path d="M5 12h14M13 6l6 6-6 6"/>', 18),
};

const PLAY = '<svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" focusable="false"><path d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm278.3 234.3L104.6 13l280.8 161.2-60.1 60.1zm146.9-8.7-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/></svg>';
const APPLE = '<svg viewBox="0 0 384 512" fill="currentColor" aria-hidden="true" focusable="false"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>';
/** ONE action offered per platform; `site.js` leaves only the visitor's own. */
export const stores = `<nav class="stores" aria-label="Descargar la aplicación">
                <a href="${STORES.android}" rel="noopener" data-store="android">${PLAY}Descargar en Google Play</a>
                <a href="${STORES.ios}" rel="noopener" data-store="ios">${APPLE}Descargar en App Store</a>
            </nav>`;

/** A QR drawn here, not by a service: the computer's visitor finishes on the phone. */
export const QR_FILE = 'assets/site/qr.svg';
export const qrFile = (() => {
  const make = createRequire(import.meta.url)('../rsvp/vendor/qrcode-generator.js');
  const code = make(0, 'M'); code.addData('https://orbiventt.com/'); code.make();
  const n = code.getModuleCount(); let d = '';
  for (let y = 0; y < n; y += 1) for (let x = 0; x < n; x += 1) {
    if (!code.isDark(y, x)) continue;
    let w = 1; while (x + w < n && code.isDark(y, x + w)) w += 1;
    d += `M${x} ${y}h${w}v1h-${w}z`; x += w;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><path fill="#fff" d="M-2-2h${n + 4}v${n + 4}H-2z"/><path fill="#17122B" d="${d}"/></svg>\n`;
})();
export const qr = `<img class="qr" src="${QR_FILE}" width="132" height="132" alt="Código QR que abre orbiventt.com">`;

const TABS = [
  ['inicio', 'index.html', 'Inicio', ICON.home],
  ['plantillas', 'plantillas/', 'Plantillas', ICON.envelope],
  ['descargar', 'index.html#descargar', 'Descargar', ICON.get],
  ['paquetes', 'paquetes/', 'Paquetes', ICON.planet],
  ['ayuda', 'support.html', 'Ayuda', ICON.help],
];
export const navigation = (active) => `<nav class="tabs" aria-label="Principal">
        <a class="tabs__brand" href="index.html"><img class="logo" src="assets/site/logo.webp" alt="Orbiventt, inicio" width="560" height="197"><img class="tabs__mark" src="apple-touch-icon.png" alt="" width="180" height="180"></a>
        <ul>${TABS.map(([id, href, label, icon]) => `
            <li class="tabs__${id}"><a href="${href}"${id === active ? ' aria-current="page"' : ''}>${icon}<span>${label}</span></a></li>`).join('')}
        </ul>
        <div class="tabs__get">${qr}<p>Escanéalo con tu teléfono y descárgala gratis.</p></div>
    </nav>`;

export const footer = `<footer class="foot">
            <nav aria-label="Información">
                <a href="support.html">Soporte y ayuda</a>
                <a href="privacy-policy.html">Privacidad</a>
                <a href="terms-of-service.html">Términos</a>
                <a href="delete-account.html">Eliminar cuenta</a>
                <a href="https://orbiventt.com/prensa/">Sala de prensa</a>
                <a href="mailto:contact@orbiventt.com">contact@orbiventt.com</a>
            </nav>
            <p>&copy; 2026 Orbiventt. Todos los derechos reservados.</p>
        </footer>`;

export function head({ title, description, path, css = [], image = 'invitation/assets/og-invitation.jpg', extra = '', generator }) {
  const url = `https://orbiventt.com/${path}`;
  return `<head>
    <!-- GENERATED by scripts/${generator}. Change the generator, never this file. -->
    <meta charset="UTF-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'">
    <meta name="referrer" content="strict-origin-when-cross-origin">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="color-scheme" content="light">
    <meta name="theme-color" content="#F6F4FB">
    <!-- ENV-SPECIFIC: deployment base path. Rewritten to "/" on promotion. -->
    <base href="/vyvent-legal/">
    <!-- ENV-SPECIFIC: DEV mirror only. Removed on promotion to production. -->
    <meta name="robots" content="noindex">
    <link rel="icon" type="image/png" sizes="96x96" href="favicon-96x96.png">
    <link rel="shortcut icon" href="favicon.ico">
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="es_MX">
    <meta property="og:site_name" content="Orbiventt">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:image" content="https://orbiventt.com/${image}">
    <meta name="twitter:card" content="summary_large_image">${extra}
    <link rel="stylesheet" href="${v('assets/css/tokens.css')}">
    <link rel="stylesheet" href="${v('assets/css/site.css')}">
    <link rel="stylesheet" href="${v('assets/css/shell.css')}">${css.map((c) => `
    <link rel="stylesheet" href="${v(c)}">`).join('')}
</head>`;
}
