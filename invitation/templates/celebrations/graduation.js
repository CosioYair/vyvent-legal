/* Graduación. Best first: the order of this list is the order of the app's picker. */
import { celebration } from './kinds.js?v=20270101f';

export default [
    {
        key: 'graduation_varsity', label: 'Generación',
        description: 'La chamarra de la generación: lana guinda, puños tejidos y letras de fieltro; se desabrocha al tocar el parche.',
        fonts: ['400 80px "Graduate"', '400 20px "Molle"'],
        opening: 'envelope', openingHint: 'Toca el parche para abrir', fitNames: true,
    },
    {
        key: 'graduation_diploma', label: 'Diploma',
        description: 'Un pergamino atado con listón rojo que se desenrolla: grecas de seguridad, letra gótica y retrato en óvalo.',
        fonts: ['600 80px "Grenze Gotisch"', '400 20px "Old Standard TT"'],
        opening: 'envelope', openingHint: 'Toca el listón para desenrollar',
    },
    {
        key: 'graduation_laurel', label: 'Laurel',
        description: 'Sello académico grabado en oro sobre verde profundo, con una corona de laurel que crece alrededor de la foto.',
        fonts: ['400 80px "Castoro Titling"', '400 20px "Castoro"'],
    },
    {
        key: 'graduation_caps', label: 'Birretes',
        description: 'Birretes al aire sobre bloques de color y un nombre enorme, como cartel.',
        fonts: ['800 80px "Bricolage Grotesque"', '500 20px "Bricolage Grotesque"'],
        fitNames: true,
    },
    {
        key: 'graduation_boarding', label: 'Pase de abordar',
        description: 'Próximo destino: un boleto que sale de su funda, amanecer sobre las nubes y tablero de salidas.',
        fonts: ['400 80px "Krona One"', '400 20px "B612"'],
        opening: 'envelope', openingHint: 'Toca el sello para abordar',
    },
    {
        key: 'graduation_newspaper', label: 'Primera plana',
        description: 'La noticia del día: el nombre es el titular de un periódico que llega girando, con foto de imprenta y cupón.',
        fonts: ['700 80px "Libre Caslon Condensed"', '400 20px "Libre Caslon Text"'],
        fitNames: true,
    },
    {
        key: 'graduation_blueprint', label: 'Plano',
        description: 'Un plano azul que se traza línea por línea: birrete en despiece, cotas y cuadro de datos.',
        fonts: ['300 80px "Saira Extra Condensed"', '400 20px "Share Tech Mono"'],
    },
    {
        key: 'graduation_chalk', label: 'Pizarrón',
        description: 'El último día de clases: el nombre se escribe con gis entre fórmulas, estrellas y garabatos.',
        fonts: ['700 80px "Cabin Sketch"', '400 20px "Patrick Hand"'],
    },
].map((design) => celebration('graduation', design));
