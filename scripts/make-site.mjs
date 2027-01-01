/**
 * Writes the pages that present Orbiventt: `index.html` and `paquetes/index.html`,
 * and the shared navigation inside the written pages (help and legal), whose
 * text is never touched: only what is between the SHELL marks.
 *
 *   node scripts/make-site.mjs           # write them
 *   node scripts/make-site.mjs --check   # exit 1 if any is out of date
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { demoConfig } from '../invitation/js/demo-data.js';
import { CATEGORIES, listTemplates } from '../invitation/js/registry.js';
import { KEEPING, PACKAGES, SLUGS, STORES } from './site-data.mjs';
import { ICON, QR_FILE, esc, footer, head, navigation, qr, qrFile, stores, v } from './shell.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const cover = (id) => `invitation/assets/covers/${id}.jpg`;
const pesos = (n) => '$' + n.toLocaleString('es-MX');

const ground = (t) => /--inv-bg:\s*(#[0-9a-fA-F]{6})/.exec(readFileSync(join(ROOT, 'invitation', 'templates', t.stylesheet), 'utf8'))?.[1] ?? '#F6F4FB';
const kinds = Object.values(CATEGORIES)
  .map((c) => ({ ...c, slug: SLUGS[c.key], designs: listTemplates().filter((t) => t.categoryKey === c.key && existsSync(join(ROOT, cover(t.id)))) }))
  .filter((c) => c.designs.length > 0);
/** Who each example is about: what the field suggests, and what it asks for. */
const people = Object.fromEntries(await Promise.all(kinds.flatMap((k) => k.designs).map(async (t) => {
  const { hero } = demoConfig(t.id).sections;
  return [t.id, 'honoree' in hero ? { name: hero.honoree } : { name: hero.partnerA, partner: hero.partnerB }];
})));
const total = kinds.reduce((n, k) => n + k.designs.length, 0);

const packageCard = (p) => `
                <li class="pack pack--${p.slug}" data-gesture>
                    <div class="pack__sky">
                        <img class="pack__stars" src="assets/site/${p.sky}.webp" width="1200" height="480" alt="" loading="lazy" decoding="async">
                        <div class="pack__body" aria-hidden="true"><img src="assets/site/${p.body}.webp" width="480" height="480" alt="" loading="lazy" decoding="async">${p.slug === 'planeta' ? '<span class="pack__orbit"><img src="assets/site/moonlet.webp" width="72" height="72" alt=""></span>' : ''}</div>
                        <h3>${p.name}</h3>
                        <p>hasta ${p.guests} invitados</p>
                    </div>
                    <div class="pack__facts">
                        <p class="pack__price">${pesos(p.price)} <small>MXN por evento</small></p>
                        <p class="pack__tag">${p.tagline}</p>
                        <ul>${p.includes.map((x) => `<li>${ICON.check}<span><strong>${x.title}</strong>${x.detail}</span></li>`).join('')}</ul>
                    </div>
                </li>`;
const packages = `<ul class="packs">${PACKAGES.map(packageCard).join('')}
            </ul>`;
const SOON = 'El pago llegará pronto a la app. Mientras tanto, empieza con tu evento gratis.';
const FREE = 'Tu primer evento es gratis, con todo lo de Planeta y hasta 30 invitados.';

// ── Inicio ───────────────────────────────────────────────────────────────────
const TOUR = [
  ['detalle', 'El evento', ICON.calendar, 'Todo lo que preguntan, ya contestado', 'Fecha, lugar, mapa y quién viene, siempre al día para todos.', 'Pantalla del evento «XV años de Regina» con fecha, lugar y 31 de 150 personas'],
  ['plantillas', 'Invitación', ICON.envelope, 'Una invitación que da gusto abrir', `${total} diseños que se abren con un toque. Le pones sus nombres, tus fotos y tus lugares.`, 'Pantalla para elegir el diseño de la invitación, con «Gran gala» elegido'],
  ['lugares', 'Mesas', ICON.seat, 'Cada quien sabe dónde sentarse', 'La mesa va en el pase de cada invitado, junto a su código QR.', 'Lista de invitados con su mesa asignada'],
  ['itinerario', 'Itinerario', ICON.list, 'Nadie pregunta a qué hora es el vals', 'La misa, la cena y la pista, con horario y el mapa a un toque.', 'Itinerario del evento: misa, recepción, vals, cena y pista abierta'],
  ['galeria', 'Fotos', ICON.photo, 'Las fotos de todos, en un mismo álbum', 'Cada invitado sube las suyas, y se guardan en buena calidad.', 'Galería del evento con las fotos de la fiesta'],
];
/** What is asked in every group, and where it is already answered. */
const GROUP = [
  ['Hago otro grupo para la fiesta. ¿A quién me falta agregar?', 'Ni un grupo más', 'Tu evento trae su propio chat con la gente que va. No agregas a nadie ni silencias nada.'],
  ['¿A qué hora era? Ya no encuentro el mensaje', 'Lo dices una sola vez', 'Fecha, lugar e itinerario están en tu evento. Si algo cambia, lo cambias ahí y todos lo ven.'],
  ['Pásame otra vez la ubicación, porfa', 'Todos llegan fácil', 'Un toque y el lugar se abre en Google Maps, sin copiar direcciones ni pedir referencias.'],
  ['¿Quién tiene las fotos? Las del chat se ven borrosas', 'Fotos y videos en buena calidad', 'Todos suben los suyos al mismo álbum. Ahí están cuando los busques, sin pedírselos a nadie.'],
];
/** The door. Every line is something the app does today (`features/eventAccess`, `check-in/`). */
const DOOR = [
  ['Pon a quien quieras en la puerta', 'Le mandas un enlace y su teléfono se vuelve el escáner. No instala nada ni hace cuenta.'],
  ['Un pase, una entrada', 'Si alguien presenta un código ya usado o de otro evento, el escáner avisa al momento.'],
  ['Sabes quién llegó y a qué hora', 'Cada ingreso queda registrado, también el de cada acompañante. Y cierras la puerta de un escáner cuando quieras.'],
];
const HOME_TITLE = 'Orbiventt | Invitaciones digitales y todo tu evento en un solo lugar';
const HOME_TEXT = 'Invitaciones digitales que se abren con un toque, confirmaciones, pases con QR, itinerario y las fotos de todos. Para tu boda, XV años, cumpleaños o carne asada. Descárgala gratis para iPhone y Android.';
const first = kinds.find((k) => k.key === 'quince') ?? kinds[0];

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': 'https://orbiventt.com/#organization', name: 'Orbiventt', url: 'https://orbiventt.com/', email: 'contact@orbiventt.com',
      logo: { '@type': 'ImageObject', '@id': 'https://orbiventt.com/#logo', url: 'https://orbiventt.com/assets/orbiventt-logo.png' } },
    { '@type': 'WebSite', '@id': 'https://orbiventt.com/#website', url: 'https://orbiventt.com/', name: 'Orbiventt', inLanguage: 'es-MX', publisher: { '@id': 'https://orbiventt.com/#organization' } },
    { '@type': ['SoftwareApplication', 'MobileApplication'], '@id': 'https://orbiventt.com/#app', name: 'Orbiventt', url: 'https://orbiventt.com/', description: HOME_TEXT,
      applicationCategory: 'LifestyleApplication', operatingSystem: 'Android, iOS', inLanguage: 'es-MX',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'MXN' }, image: 'https://orbiventt.com/assets/favicon.png',
      installUrl: [STORES.android, STORES.ios], publisher: { '@id': 'https://orbiventt.com/#organization' } },
  ],
};
const data = (id, value) => `<script type="application/json" id="${id}">${JSON.stringify(value).replace(/</g, '\\u003c')}</script>`;

const home = `<!DOCTYPE html>
<html lang="es-MX">
${head({ title: HOME_TITLE, description: HOME_TEXT, path: '', css: ['assets/css/home.css'], generator: 'make-site.mjs', extra: `
    <link rel="preload" as="image" href="assets/site/app-detalle.webp" type="image/webp">
    <script type="application/ld+json">${JSON.stringify(graph)}</script>` })}
<body class="has-shell page-home">
    ${navigation('inicio')}
    <main>
        <section class="hero">
            <a class="brand" href="index.html"><img class="logo" src="assets/site/logo.webp" alt="Orbiventt" width="560" height="197"></a>
            <div class="hero__words">
                <h1>Todo tu evento, sin crear otro grupo</h1>
                <p>Manda una invitación que da gusto abrir, sabe quién viene, controla la entrada con QR y junta las fotos de todos. Para tu boda, tus XV o la carne asada del sábado.</p>
                <div class="hero__actions">
                    <a class="btn" href="index.html#descargar">Descarga gratis</a>
                    <a class="btn secondary" href="index.html#pruebala">Pruébala con tu nombre</a>
                </div>
                <p class="hero__note">Para iPhone y Android. Tus invitados confirman sin instalar nada.</p>
            </div>
            <div class="tour" id="tour">
                <div class="orbit" aria-hidden="true"><img src="assets/site/moon.webp" width="480" height="480" alt=""></div>
                <div class="phone">
                    <div class="phone__screen">${TOUR.map(([id, , , , , alt], i) => `
                        <img ${i ? 'data-src' : 'src'}="assets/site/app-${id}.webp" width="640" height="1428" alt="${esc(alt)}"${i ? '' : ' class="is-on" fetchpriority="high"'} data-screen="${id}">`).join('')}
                    </div>
                </div>
                <div class="tour__side">
                    <div class="tour__tabs" role="group" aria-label="Pantallas de la app">${TOUR.map(([id, label, icon, title, text], i) => `
                        <button type="button" data-show="${id}" aria-pressed="${i ? 'false' : 'true'}" data-title="${esc(title)}" data-text="${esc(text)}">${icon}<span>${label}</span></button>`).join('')}
                    </div>
                    <div class="tour__words" id="tour-words" aria-live="polite"><h2>${TOUR[0][3]}</h2><p>${TOUR[0][4]}</p></div>
                </div>
            </div>
        </section>

        <section class="group">
            <h2>Lo que siempre se pregunta en el grupo ya está contestado</h2>
            <ul>${GROUP.map(([ask, title, text]) => `
                <li data-reveal><p class="group__ask">${ask}</p><h3>${title}</h3><p>${text}</p></li>`).join('')}
            </ul>
        </section>

        <section class="door">
            <div class="door__words">
                <h2>Tu propio control de acceso</h2>
                <p>El que usan los eventos grandes, en el tuyo y sin rentar equipo.</p>
                <ul>${DOOR.map(([title, text]) => `
                    <li>${ICON.check}<div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}
                </ul>
            </div>
            <div class="door__scans" role="img" aria-label="Ejemplo del escáner: el pase de Mariana López queda registrado a las 7:42; el segundo intento avisa que ya se usó">
                <div class="scan scan--ok" data-reveal><strong>Acceso registrado</strong><span>Mariana López</span><small>Mesa 4, pase 1 de 3</small></div>
                <div class="scan scan--used" data-reveal><strong>Pase ya utilizado</strong><span>Mariana López</span><small>Registrado a las 7:42 p.m.</small></div>
            </div>
        </section>

        <section class="try" id="pruebala" data-ground="${ground(first.designs[0])}">
            <div class="try__words">
                <h2>Pruébala con tu nombre</h2>
                <p>Escríbelo y mira tu invitación como la recibirían tus invitados. Sin cuenta; lo que escribes se queda en tu pantalla.</p>
                <form class="try__form" id="try-form">
                    <label for="try-kind">¿Qué celebras?</label>
                    <select id="try-kind">${kinds.map((k) => `<option value="${k.slug}"${k === first ? ' selected' : ''}>${esc(k.label)}</option>`).join('')}</select>
                    <div class="try__names">
                        <div><label for="try-name" id="try-name-label">Nombre</label><input id="try-name" type="text" maxlength="40" autocomplete="off" autocapitalize="words" placeholder="Regina"></div>
                        <div id="try-partner-box" hidden><label for="try-partner">Y su pareja</label><input id="try-partner" type="text" maxlength="40" autocomplete="off" autocapitalize="words" placeholder="Mateo"></div>
                    </div>
                    <label for="try-date">Fecha</label>
                    <input id="try-date" type="date">
                    <button type="submit" class="btn">Ver mi invitación</button>
                    <p class="try__note">Las demás palabras son de ejemplo: en la app las cambias todas.</p>
                </form>
                <noscript><p><a class="btn" href="plantillas/">Ver las plantillas</a></p></noscript>
            </div>
            <div class="phone try__phone"><div class="phone__screen" id="try-screen"><img src="${cover(first.designs[0].id)}" width="480" height="720" alt="Ejemplo de invitación: ${esc(first.designs[0].label)}" loading="lazy"></div></div>
            <div class="try__more">
                <ul class="try__designs" id="try-designs" aria-label="Diseños">${first.designs.map((t, i) => `
                    <li><a href="plantillas/#${t.id}" data-id="${t.id}"${i ? '' : ' aria-current="true"'}><img src="${cover(t.id)}" width="480" height="720" alt="" loading="lazy" decoding="async"><span>${esc(t.label)}</span></a></li>`).join('')}
                </ul>
                <a class="btn secondary" href="plantillas/">Ver las ${total} plantillas</a>
            </div>
        </section>

        <section class="night">
            <h2>Desde el primer invitado hasta la última foto</h2>
            <ol>
                <li data-reveal>
                    <div class="night__shot night__shot--lugares"><img src="assets/site/app-lugares.webp" width="640" height="1428" alt="" loading="lazy" decoding="async"></div>
                    <h3>Antes</h3>
                    <p>Mandas un enlace y confirman desde su teléfono, con o sin la app. Tú ves quién viene, asignas mesas y repartes lo que falta por llevar.</p>
                </li>
                <li data-reveal>
                    <div class="night__shot night__shot--itinerario"><img src="assets/site/app-itinerario.webp" width="640" height="1428" alt="" loading="lazy" decoding="async"></div>
                    <h3>Ese día</h3>
                    <p>El itinerario y el chat del evento mantienen a todos al tanto mientras tú disfrutas.</p>
                </li>
                <li data-reveal>
                    <div class="night__shot night__shot--galeria"><img src="assets/site/app-galeria.webp" width="640" height="1428" alt="" loading="lazy" decoding="async"></div>
                    <h3>Después</h3>
                    <p>Las fotos y los videos de todos quedan en el álbum del evento, sin perseguir a nadie para que te los pase.</p>
                </li>
            </ol>
        </section>

        <section class="prices" id="paquetes">
            <h2>Un pago por evento, del tamaño de tu fiesta</h2>
            <p>${FREE} Tus invitados nunca pagan.</p>
            ${packages}
            <p class="prices__keep">${KEEPING}</p>
            <p class="prices__soon">${SOON}</p>
            <a class="more" href="paquetes/">Comparar los paquetes ${ICON.arrow}</a>
        </section>

        <section class="also">
            <article data-reveal><h2>¿Buscas plan?</h2><p>Descubre eventos públicos cerca de ti, en lista o en el mapa, y entérate de quién va.</p></article>
            <article data-reveal><h2>¿Trabajas en eventos?</h2><p>Música, foto, banquete o salón: arma tu perfil de proveedor y enseña tu portafolio a quien está organizando.</p></article>
            <article data-reveal><h2>Gana seguidores</h2><p>Con tus eventos o con tus servicios, la gente te sigue. Publicas un evento nuevo y les llega el aviso, sin avisar uno por uno.</p></article>
        </section>

        <section class="get" id="descargar">
            <div><h2>Tu próximo evento empieza aquí</h2>
            <p>Descargarla es gratis, y prepararlo también.</p>
            ${stores}</div>
            <div class="get__qr">${qr}<p>Escanéalo con tu teléfono</p></div>
        </section>
        ${footer}
    </main>
    ${data('designs', kinds.map((k) => ({ slug: k.slug, key: k.key, designs: k.designs.map((t) => ({ id: t.id, label: t.label, ground: ground(t), ...people[t.id] })) })))}
    <script type="module" src="${v('assets/site/site.js')}"></script>
    <script type="module" src="${v('assets/site/home.js')}"></script>
</body>
</html>
`;

// ── Paquetes ─────────────────────────────────────────────────────────────────
const row = (label, cells) => `
                    <tr><th scope="row">${label}</th>${cells.map((c, i) => `<td data-label="${PACKAGES[i].name}">${c}</td>`).join('')}</tr>`;
const yes = `${ICON.check}<span class="sr-only">Sí</span>`;
const QUESTIONS = [
  ['¿Cuándo pago?', 'Al activar tu evento. Crearlo, editarlo y preparar la invitación no cuesta; lo activas cuando quieras empezar a invitar. Es un solo pago por evento, no una suscripción.'],
  ['¿Mis invitados pagan algo?', 'No. Recibir la invitación, confirmar, entrar con su QR y ver las fotos no les cuesta.'],
  ['¿Qué incluye mi primer evento gratis?', 'Las funciones de Planeta para hasta 30 invitados. Es una vez por cuenta.'],
  ['¿Cuánto tiempo se guardan las fotos y los videos?', `Las fotos, para siempre: no tienen fecha de vencimiento mientras conserves el evento. Los videos, 3 años desde que lo activas; te avisamos antes de que venzan y puedes extenderlos 3 años más con un solo pago (${PACKAGES.map((p) => `${pesos(p.renewal)} en ${p.name}`).join(', ')}). Todo esto aplica mientras Orbiventt siga en operación, así que guarda también tu propia copia.`],
  ['¿Cómo se paga?', 'Todavía no se cobra: el pago llegará pronto. Será dentro de la app, con tu cuenta de App Store o Google Play.'],
];
const PACK_TITLE = 'Paquetes y precios | Orbiventt';
const PACK_TEXT = `Luna, Planeta y Galaxia: un solo pago por evento, desde ${pesos(PACKAGES[0].price)}. Tu primer evento es gratis y tus invitados nunca pagan.`;
const paquetes = `<!DOCTYPE html>
<html lang="es-MX">
${head({ title: PACK_TITLE, description: PACK_TEXT, path: 'paquetes/', css: ['assets/css/home.css'], generator: 'make-site.mjs' })}
<body class="has-shell page-packages">
    ${navigation('paquetes')}
    <main>
        <section class="prices prices--page">
            <a class="brand" href="index.html"><img class="logo" src="assets/site/logo.webp" alt="Orbiventt" width="560" height="197"></a>
            <h1>Un pago por evento, del tamaño de tu fiesta</h1>
            <p>${FREE} Tus invitados nunca pagan.</p>
            ${packages}
            <p class="prices__keep">${KEEPING}</p>
            <p class="prices__soon">${SOON}</p>
        </section>
        <section class="compare">
            <h2>Lo que cambia entre uno y otro</h2>
            <table>
                <thead><tr><td></td>${PACKAGES.map((p) => `<th scope="col">${p.name}</th>`).join('')}</tr></thead>
                <tbody>${row('Invitados', PACKAGES.map((p) => `hasta ${p.guests}`))}${row('Duración de cada video', PACKAGES.map((p) => p.video))}${row('Espacio para fotos y videos', PACKAGES.map((p) => `${p.space} GB`))}${row('Fotos guardadas', PACKAGES.map(() => 'para siempre'))}${row('Videos guardados', PACKAGES.map(() => '3 años'))}${row('Extender tus videos 3 años más', PACKAGES.map((p) => pesos(p.renewal)))}${row('Invitación digital', [yes, yes, yes])}${row('Pases y acceso con QR', [yes, yes, yes])}${row('Itinerario, mesas y chat', [yes, yes, yes])}${row('Proveedores en tu evento', [yes, yes, yes])}
                </tbody>
            </table>
        </section>
        <section class="questions">
            <h2>Antes de elegir</h2>${QUESTIONS.map(([q, a]) => `
            <details><summary>${q}</summary><p>${a}</p></details>`).join('')}
        </section>
        <section class="get" id="descargar">
            <div><h2>Empieza con el gratis</h2><p>Descarga Orbiventt y prepara tu evento hoy.</p>
            ${stores}</div>
            <div class="get__qr">${qr}<p>Escanéalo con tu teléfono</p></div>
        </section>
        ${footer}
    </main>
    <script type="module" src="${v('assets/site/site.js')}"></script>
</body>
</html>
`;

// ── The written pages: only what is between the marks ────────────────────────
const MARK = /<!-- SHELL -->[\s\S]*?<!-- \/SHELL -->/;
const written = ['support.html', 'delete-account.html', 'privacy-policy.html', 'terms-of-service.html'].map((file) => {
  const now = readFileSync(join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
  if (!MARK.test(now)) throw new Error(`${file} has no SHELL marks`);
  return [file, now.replace(MARK, () => `<!-- SHELL -->\n    ${navigation('ayuda')}\n    <!-- /SHELL -->`)];
});

const pages = [['index.html', home], ['paquetes/index.html', paquetes], [QR_FILE, qrFile], ...written];
const read = (file) => (existsSync(join(ROOT, file)) ? readFileSync(join(ROOT, file), 'utf8').replace(/\r\n/g, '\n') : '');
if (process.argv.includes('--check')) {
  const old = pages.filter(([file, html]) => read(file) !== html).map(([file]) => file);
  if (old.length) { console.error(`out of date: ${old.join(', ')} → node scripts/make-site.mjs`); process.exit(1); }
  console.log('site: up to date');
} else {
  for (const [file, html] of pages) if (read(file) !== html) writeFileSync(join(ROOT, file), html);
  console.log(`site: ${pages.length} pages, ${total} designs`);
}
