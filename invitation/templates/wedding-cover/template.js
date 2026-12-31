/* TEMPLATE DESCRIPTOR — wedding_cover, version 1.
 *
 * The couple's photograph as a poster: full-bleed, with each name set as wide
 * as the page. White, butter yellow and ink.
 *
 * A descriptor is DATA. Geometry, section order and shared copy come from the
 * CATEGORY (../placements.js), so switching to this design never re-crops or
 * moves a photograph. Artwork is written by
 * scripts/make-wedding-collection-2-art.mjs. Movement is the opt-in layer in
 * js/motion.js. A visual change that would alter a published invitation ships
 * as version 2 with its own directory.
 */
import { WEDDING_PLACEMENTS, WEDDING_SECTIONS, WEDDING_LABELS } from '../placements.js?v=20261229b';

export default {
    id: 'wedding_cover_v1',
    categoryKey: 'wedding',
    templateKey: 'wedding_cover',
    templateVersion: 1,
    contractVersion: 1,

    label: 'Portada',
    description: 'Su foto a pantalla completa y sus nombres enormes, como la portada de una revista.',

    stylesheet: 'wedding-cover/template.css',
    imagePlacements: WEDDING_PLACEMENTS,
    assets: { 'hero-default': 'wedding-cover/hero-default.jpg' },
    themeClass: 'tpl-wedding-cover',
    labels: WEDDING_LABELS,
    sections: WEDDING_SECTIONS,

    motion: true,
    fitNames: true,
    fonts: ['400 80px "League Gothic"', 'italic 400 24px "Instrument Serif"'],
};
