/* Carne asada. Best first: the order of this list is the order of the app's picker. */
import { celebration } from './kinds.js?v=20270101i';

export default [
    { key: 'carne_asada_loteria', label: 'Lotería', description: 'La portada es una carta de lotería con el nombre de tu reunión; el carbón, la salsa y la hielera también juegan.', fonts: ['400 80px "Rozha One"', '400 24px "Neuton"'] },
    { key: 'carne_asada_grill', label: 'La parrilla', description: 'Levanta la tapa del asador: humo, brasas y tu nombre al rojo vivo.', fonts: ['400 80px "Alfa Slab One"', '400 24px "Barlow"'], opening: 'envelope', openingHint: 'Toca la tapa para destapar el asador' },
    { key: 'carne_asada_rotulo', label: 'Rótulo', description: 'Barda de taquería pintada a mano, con letras de brocha y Don Bistec de anfitrión.', fonts: ['700 80px "Oleo Script"', '400 24px "Cabin"'] },
    { key: 'carne_asada_cooler', label: 'Hielera', description: 'Destapa la botella: salta la corcholata y tu nombre aparece en la etiqueta, entre hielo y limones.', fonts: ['400 80px "Shrikhand"', '400 24px "Figtree"'], opening: 'envelope', openingHint: 'Toca la corcholata para destapar' },
    { key: 'carne_asada_norte', label: 'Norteña', description: 'Cartel de baile en tinta rosa y naranja, con tu foto dentro del sol del desierto.', fonts: ['400 80px "Holtwood One SC"', '400 24px "Archivo Narrow"'], fitNames: true },
    { key: 'carne_asada_gingham', label: 'Mantel de cuadros', description: 'La mesa puesta vista desde arriba: tu foto servida en el plato, molcajete, tortillas y limones.', fonts: ['400 80px "Caprasimo"', '400 24px "Karla"'] },
    { key: 'carne_asada_butcher', label: 'Papel de carnicero', description: 'Papel estraza, los cortes de la res, letra de plumón y el sello de carne de primera.', fonts: ['400 80px "Caveat Brush"', '400 24px "Courier Prime"'] },
    { key: 'carne_asada_match', label: 'Día de partido', description: 'Marcador, cancha y pizarrón: la asada antes del silbatazo.', fonts: ['900 80px "Saira Extra Condensed"', '400 24px "Saira Semi Condensed"'] },
].map((design) => celebration('carne_asada', design));
