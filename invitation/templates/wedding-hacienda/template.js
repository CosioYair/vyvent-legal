/* TEMPLATE DESCRIPTOR — wedding_hacienda, version 1.
 *
 * A Mexican celebration: papel picado, hand-painted tile, bougainvillea and
 * poster lettering on limewash.
 *
 * A descriptor is DATA. Geometry, section order and shared copy come from the
 * CATEGORY (../placements.js), so switching to this design never re-crops or
 * moves a photograph. Artwork is written by
 * scripts/make-wedding-collection-2-art.mjs. Movement is the opt-in layer in
 * js/motion.js. A visual change that would alter a published invitation ships
 * as version 2 with its own directory.
 */
import { WEDDING_PLACEMENTS, WEDDING_SECTIONS, WEDDING_LABELS } from '../placements.js?v=20270101d';

export default {
    id: 'wedding_hacienda_v1',
    categoryKey: 'wedding',
    templateKey: 'wedding_hacienda',
    templateVersion: 1,
    contractVersion: 1,

    label: 'Hacienda',
    description: 'Papel picado, azulejo y bugambilias en una hacienda llena de color.',

    stylesheet: 'wedding-hacienda/template.css',
    imagePlacements: WEDDING_PLACEMENTS,
    assets: { 'hero-default': 'wedding-hacienda/hero-default.jpg' },
    themeClass: 'tpl-wedding-hacienda',
    labels: WEDDING_LABELS,
    sections: WEDDING_SECTIONS,

    motion: true,
    fonts: ['400 40px "Abril Fatface"', '400 16px "Alegreya Sans"', '700 16px "Alegreya Sans"'],
};
