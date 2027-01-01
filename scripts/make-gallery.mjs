/**
 * Writes `plantillas/index.html`, the public gallery of invitation designs.
 *
 *   node scripts/make-gallery.mjs           # write it
 *   node scripts/make-gallery.mjs --check   # exit 1 if it is out of date
 *
 * The list is the web registry itself (`invitation/js/registry.js`), in its
 * order, so a new design appears here with its registration and its cover
 * (`invitation/assets/covers/{id}.jpg`, 480 × 720). A design without a cover is
 * not finished, and is not shown. The page is static HTML: it reads, links and
 * can be indexed without any script; `plantillas.js` only adds the preview.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, listTemplates } from '../invitation/js/registry.js';
import { SLUGS } from './site-data.mjs';
import { esc, footer, head, navigation, stores } from './shell.mjs';
import { WEB_BUILD } from './web-env.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'plantillas', 'index.html');
const cover = (t) => `invitation/assets/covers/${t.id}.jpg`;

/** The design's own ground: the first colour its stylesheet declares. */
function ground(t) {
  const css = readFileSync(join(ROOT, 'invitation', 'templates', t.stylesheet), 'utf8');
  return /--inv-bg:\s*(#[0-9a-fA-F]{6})/.exec(css)?.[1] ?? '#F6F4FB';
}

const kinds = Object.values(CATEGORIES)
  .map((c) => ({ ...c, slug: SLUGS[c.key], designs: listTemplates().filter((t) => t.categoryKey === c.key && existsSync(join(ROOT, cover(t)))) }))
  .filter((c) => c.designs.length > 0);

// One cover per kind while there are kinds to show, then the next best ones.
const deepest = Math.max(...kinds.map((k) => k.designs.length));
const hero = Array.from({ length: deepest }, (_, i) => kinds.map((k) => k.designs[i])).flat().filter(Boolean).slice(0, 3);

const card = (t) => `
                    <li>
                        <a class="design" href="invitation/?demo=${t.id}" data-id="${t.id}" data-name="${esc(t.label)}" data-ground="${ground(t)}">
                            <span class="design__cover"><img src="${cover(t)}" width="480" height="720" alt="" loading="lazy" decoding="async"></span>
                            <span class="design__name">${esc(t.label)}</span>
                            <span class="design__text">${esc(t.description)}</span>
                        </a>
                    </li>`;

const TITLE = 'Plantillas de invitaciones digitales | Orbiventt';
const DESCRIPTION = `Mira y abre invitaciones digitales para ${kinds.map((k) => k.label.replace(/^(?!XV)./, (c) => c.toLowerCase())).join(', ')}. Elige la tuya y créala en Orbiventt.`;

const html = `<!DOCTYPE html>
<html lang="es-MX">
${head({ title: TITLE, description: DESCRIPTION, path: 'plantillas/', css: ['plantillas/plantillas.css'], generator: 'make-gallery.mjs' })}
<body class="has-shell page-gallery">
    ${navigation('plantillas')}
    <main>
        <header class="gallery-hero">
            <a class="brand" href="index.html"><img class="logo" src="assets/orbiventt-logo.png" alt="Orbiventt" width="1398" height="493"></a>
            <div class="gallery-hero__words">
                <h1>Elige la invitación que van a querer guardar</h1>
                <p>Toca un diseño y ábrelo tal como lo verían tus invitados.</p>
            </div>
            <div class="fan" aria-hidden="true">${hero.map((t) => `
                <img src="${cover(t)}" width="480" height="720" alt="">`).join('')}
            </div>
        </header>
${kinds.length > 1 ? `
        <nav class="kinds" aria-label="Tipo de evento">
            <ul>${kinds.map((k) => `
                <li><a href="plantillas/#${k.slug}">${esc(k.label)}</a></li>`).join('')}
            </ul>
        </nav>
` : ''}${kinds.map((k) => `
        <section class="kind" id="${k.slug}" aria-labelledby="${k.slug}-titulo">
            <h2 id="${k.slug}-titulo">${esc(k.label)}</h2>
            <ul class="designs">${k.designs.map(card).join('')}
            </ul>
        </section>`).join('\n')}

        <section class="make" id="crear">
            <h2>Hazla tuya en Orbiventt</h2>
            <p>Pon sus nombres, tus fotos y tus lugares, y compártela con un enlace.</p>
            ${stores}
        </section>
        ${footer}
    </main>

    <dialog class="viewer" id="viewer" aria-labelledby="viewer-name">
        <div class="viewer__bar">
            <button type="button" class="round" id="viewer-close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span class="sr-only">Cerrar</span></button>
            <h2 id="viewer-name"></h2>
            <button type="button" class="round" id="viewer-prev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span class="sr-only">Diseño anterior</span></button>
            <button type="button" class="round" id="viewer-next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg><span class="sr-only">Diseño siguiente</span></button>
        </div>
        <div class="viewer__page" id="viewer-page"></div>
        <div class="viewer__foot"><button type="button" class="btn" id="viewer-make">Crear la mía</button></div>
    </dialog>
    <script type="module" src="plantillas/plantillas.js?v=${WEB_BUILD}"></script>
</body>
</html>
`;

if (process.argv.includes('--check')) {
  const now = existsSync(OUT) ? readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
  if (now !== html) { console.error('plantillas/index.html is out of date: node scripts/make-gallery.mjs'); process.exit(1); }
  console.log('gallery: up to date');
} else {
  writeFileSync(OUT, html);
  console.log(`gallery: ${kinds.map((k) => `${k.label} ${k.designs.length}`).join(', ')}`);
}
