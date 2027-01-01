/* THE CELEBRATIONS — every kind of invitation with ONE guest of honour.
 *
 * XV años, birthdays, a carne asada, baptisms, first communions, graduations
 * and baby showers share the wedding's skeleton (same sections, same photograph
 * geometry) and differ in three things only: who it is about (`honoree`, not a
 * couple), what a section is CALLED, and what the calendar entry says. The
 * names live here once, so the eight designs of a kind can never disagree.
 *
 * `celebration()` turns a design's own few facts into a full descriptor. The
 * descriptors are DATA IN ONE MODULE PER KIND rather than one file per design:
 * a guest opening an invitation downloads eight small modules, not sixty.
 */
import { WEDDING_PLACEMENTS, WEDDING_SECTIONS, WEDDING_LABELS } from '../placements.js?v=20270101f';

const kind = (labels) => Object.freeze({ ...WEDDING_LABELS, ...labels });

export const KIND_LABELS = Object.freeze({
    quince: kind({
        ceremonyHeading: 'Misa de acción de gracias', galleryHeading: 'Mis momentos',
        calendarPrefix: 'XV años de ',
    }),
    birthday: kind({
        ceremonyHeading: 'La fiesta', receptionHeading: 'Y después', dressCodeHeading: 'Cómo venir',
        galleryHeading: 'Fotos', giftsHeading: 'Regalos', calendarPrefix: 'Cumpleaños de ',
    }),
    carne_asada: kind({
        ceremonyHeading: 'Dónde y a qué hora', receptionHeading: 'Y después', dressCodeHeading: 'Qué llevar',
        galleryHeading: 'Así se pone', giftsHeading: 'Para cooperar', calendarPrefix: '',
    }),
    baptism: kind({ galleryHeading: 'Fotos', calendarPrefix: 'Bautizo de ' }),
    communion: kind({ ceremonyHeading: 'Misa', galleryHeading: 'Fotos', calendarPrefix: 'Primera comunión de ' }),
    graduation: kind({
        receptionHeading: 'El festejo', galleryHeading: 'El camino', giftsHeading: 'Regalos',
        calendarPrefix: 'Graduación de ',
    }),
    baby_shower: kind({
        ceremonyHeading: 'Dónde y a qué hora', receptionHeading: 'Y después', dressCodeHeading: 'Para tomar en cuenta',
        galleryHeading: 'La dulce espera', calendarPrefix: 'Baby shower de ',
    }),
});

/** @param {object} d {key, label, description, fonts, opening?, openingHint?, fitNames?} */
export function celebration(categoryKey, d) {
    const dir = d.key.replace(/_/g, '-');
    return {
        id: d.key + '_v1',
        categoryKey,
        templateKey: d.key,
        templateVersion: 1,
        contractVersion: 1,
        label: d.label,
        description: d.description,
        stylesheet: dir + '/template.css',
        imagePlacements: WEDDING_PLACEMENTS,
        assets: { 'hero-default': dir + '/hero-default.jpg' },
        themeClass: 'tpl-' + dir,
        labels: KIND_LABELS[categoryKey],
        sections: WEDDING_SECTIONS,
        kit: true,
        motion: true,
        fonts: d.fonts,
        ...(d.fitNames ? { fitNames: true } : {}),
        ...(d.opening ? { opening: d.opening, openingHint: d.openingHint } : {}),
    };
}
