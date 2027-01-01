/* Baby shower. Best first: the order of this list is the order of the app's picker. */
import { celebration } from './kinds.js?v=20261231d';

export default [
    {
        key: 'baby_shower_balloon', label: 'Globo',
        description: 'Tu foto viaja en un globo de papel, con un conejo y un zorro a bordo.',
        fonts: ['600 60px "Fraunces"', '500 16px "Nunito"'],
        fitNames: true,
    },
    {
        key: 'baby_shower_popup', label: 'Cuento',
        description: 'Un libro de tapa dorada se abre y levanta un castillo de papel.',
        fonts: ['900 60px "Elsie Swash Caps"', '500 16px "Crimson Pro"'],
        fitNames: true,
        opening: 'envelope', openingHint: 'Toca el libro para abrirlo',
    },
    {
        key: 'baby_shower_stork', label: 'Cigüeña',
        description: 'Se desata el nudo del atado y la cigüeña entrega una carta con timbre postal.',
        fonts: ['400 60px "Berkshire Swash"', '500 16px "Lora"'],
        fitNames: true,
        opening: 'envelope', openingHint: 'Toca el atado para abrirlo',
    },
    {
        key: 'baby_shower_moon', label: 'Luna',
        description: 'Un conejo duerme en la luna mientras se encienden las estrellas.',
        fonts: ['400 70px "Style Script"', '400 16px "Mulish"'],
        fitNames: true,
    },
    {
        key: 'baby_shower_citrus', label: 'Limonada',
        description: 'Un puesto de limonada con toldo a rayas, limones y naranjas.',
        fonts: ['400 60px "Shrikhand"', '400 16px "Outfit"'],
        fitNames: true,
    },
    {
        key: 'baby_shower_clothesline', label: 'Tendedero',
        description: 'Ropita y tu foto colgadas al sol, movidas por una brisa sobre el pasto.',
        fonts: ['800 60px "Life Savers"', '400 16px "ABeeZee"'],
        fitNames: true,
    },
    {
        key: 'baby_shower_forest', label: 'Bosque',
        description: 'Zorro, venado, conejo y erizo esperan entre helechos, bajo la rama del búho.',
        fonts: ['italic 400 60px "IM Fell DW Pica"', '500 16px "Alegreya"'],
        fitNames: true,
    },
    {
        key: 'baby_shower_mobile', label: 'Móvil',
        description: 'Un móvil de fieltro cuelga sobre la cuna y se mece una sola vez.',
        fonts: ['300 60px "Josefin Sans"', '400 16px "Josefin Sans"'],
        fitNames: true,
    },
].map((design) => celebration('baby_shower', design));
