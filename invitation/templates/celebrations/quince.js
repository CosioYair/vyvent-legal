/* XV años. Best first: the order of this list is the order of the app's picker. */
import { celebration } from './kinds.js?v=20261231e';

export default [
    { key: 'quince_gala', label: 'Gran gala', description: 'Un telón de terciopelo esmeralda con flecos de oro que se abre al tocarlo.', fonts: ['400 80px "Bodoni Moda"', '400 20px "Marcellus"'], opening: 'envelope', openingHint: 'Toca el telón para abrirlo', fitNames: true },
    { key: 'quince_monarch', label: 'Monarca', description: 'Un frasco de cristal que se destapa y suelta un vuelo de mariposas monarca.', fonts: ['italic 400 80px "IM Fell DW Pica"', '400 20px "IM Fell DW Pica"'], opening: 'envelope', openingHint: 'Toca el frasco para soltarlas' },
    { key: 'quince_musicbox', label: 'Cajita musical', description: 'Una cajita de cuerda: se levanta la tapa y aparece la bailarina.', fonts: ['400 80px "Niconne"', '500 20px "Quicksand"'], opening: 'envelope', openingHint: 'Toca la cajita para darle cuerda' },
    { key: 'quince_roses', label: 'Rosal', description: 'Rosas enormes, grabadas a dos tintas, que florecen alrededor de tu foto.', fonts: ['italic 400 80px "Rosarivo"', '400 20px "Rosarivo"'] },
    { key: 'quince_talavera', label: 'Talavera', description: 'Loza poblana en azul cobalto: tu foto al centro de un plato pintado.', fonts: ['900 80px "Elsie Swash Caps"', '400 20px "Nunito Sans"'] },
    { key: 'quince_disco', label: 'Pista', description: 'Baja la esfera de espejos y sus luces cruzan la pista; negro, plata y rosa.', fonts: ['800 80px "Unbounded"', '400 20px "Outfit"'], fitNames: true },
    { key: 'quince_collage', label: 'Collage', description: 'Papel rasgado, cinta y calcomanías, como la portada de tu libreta.', fonts: ['400 80px "Bagel Fat One"', '400 20px "Shantell Sans"'], fitNames: true },
    { key: 'quince_tiara', label: 'Tiara', description: 'Una corona y un vestido dibujados con una sola línea de oro sobre marfil.', fonts: ['400 80px "Italiana"', '400 20px "Jost"'] },
].map((design) => celebration('quince', design));
