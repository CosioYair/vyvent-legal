/* TEMPLATE DESCRIPTOR — wedding_envelope, version 1.
 *
 * A formal wedding: a wax-sealed envelope the guest opens, engraved peonies,
 * a copperplate hand for the names and wine ink on cream paper.
 *
 * A descriptor is DATA. Geometry, section order and shared copy come from the
 * CATEGORY (../placements.js), so switching to this design never re-crops or
 * moves a photograph. Artwork is written by
 * scripts/make-wedding-collection-2-art.mjs. Movement is the opt-in layer in
 * js/motion.js. A visual change that would alter a published invitation ships
 * as version 2 with its own directory.
 */
import { WEDDING_PLACEMENTS, WEDDING_SECTIONS, WEDDING_LABELS } from '../placements.js?v=20270101g';

export default {
    id: 'wedding_envelope_v1',
    categoryKey: 'wedding',
    templateKey: 'wedding_envelope',
    templateVersion: 1,
    contractVersion: 1,

    label: 'Sobre lacrado',
    description: 'Un sobre con sello de cera que se abre al tocarlo, peonías grabadas y letra caligráfica.',

    stylesheet: 'wedding-envelope/template.css',
    imagePlacements: WEDDING_PLACEMENTS,
    assets: { 'hero-default': 'wedding-envelope/hero-default.jpg' },
    themeClass: 'tpl-wedding-envelope',
    labels: WEDDING_LABELS,
    sections: WEDDING_SECTIONS,

    motion: true,
    opening: 'envelope',
    fonts: ['400 40px "Pinyon Script"', '500 20px "Cormorant Garamond"'],
};
