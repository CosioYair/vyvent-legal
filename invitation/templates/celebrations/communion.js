/* Primera comunión. Best first: the order of this list is the order of the app's picker. */
import { celebration } from './kinds.js?v=20270101f';

export default [
    {
        key: 'communion_missal', label: 'Misal',
        description: 'Un misal de nácar y oro que se abre; adentro, uvas, trigo y letra capitular.',
        fonts: ['400 80px "IM Fell Double Pica"', 'italic 400 24px "IM Fell Double Pica"'],
        opening: 'envelope', openingHint: 'Toca el misal para abrirlo',
    },
    {
        key: 'communion_altarpiece', label: 'Retablo',
        description: 'Un retablo barroco abre sus puertas pintadas: columnas doradas, rojo y azul.',
        fonts: ['600 80px "Grenze Gotisch"', '400 20px "Alegreya"'],
        opening: 'envelope', openingHint: 'Toca las puertas para abrirlas',
    },
    {
        key: 'communion_candle', label: 'Cirio',
        description: 'La vela se enciende al tocarla y su luz descubre la invitación en la penumbra.',
        fonts: ['400 80px "Italiana"', '400 20px "Karla"'],
        opening: 'envelope', openingHint: 'Toca el cirio para encenderlo',
    },
    {
        key: 'communion_radiance', label: 'Resplandor',
        description: 'Rayos barrocos de oro que se abren alrededor de la foto, sobre azul noche.',
        fonts: ['700 80px "Cinzel Decorative"', '400 20px "EB Garamond"'],
    },
    {
        key: 'communion_crayon', label: 'Crayón',
        description: 'Un dibujo de cuaderno con cáliz, iglesia y sol, coloreado a mano.',
        fonts: ['700 80px "Mali"', '400 20px "Mali"'],
    },
    {
        key: 'communion_lilies', label: 'Azucenas',
        description: 'Lámina botánica antigua: dos varas de azucena crecen a los lados de la foto.',
        fonts: ['italic 400 80px "Libre Caslon Text"', '400 20px "Libre Caslon Text"'],
    },
    {
        key: 'communion_arch', label: 'Capilla blanca',
        description: 'Muros de cal, una ventana en arco y la luz del día que cruza hasta el nombre.',
        fonts: ['300 80px "Jost"', '400 20px "Jost"'],
    },
    {
        key: 'communion_rosary', label: 'Rosario',
        description: 'Las cuentas de perla se enhebran una a una y dibujan el marco de la foto.',
        fonts: ['400 80px "Alex Brush"', '400 20px "Crimson Pro"'],
    },
].map((design) => celebration('communion', design));
