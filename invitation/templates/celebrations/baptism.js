/* Bautizo. Best first: the order of this list is the order of the app's picker. */
import { celebration } from './kinds.js?v=20261231b';

export default [
    { key: 'baptism_stained', label: 'Vitral', description: 'Una ventana de capilla a oscuras: sus vidrios se encienden uno a uno y dejan ver la paloma.', fonts: ['400 80px "Grenze Gotisch"', '400 20px "Spectral"'] },
    { key: 'baptism_shell', label: 'Concha', description: 'La concha bautismal se abre al tocarla y adentro espera una perla.', fonts: ['italic 350 80px "Fraunces"', '400 20px "Figtree"'], opening: 'envelope', openingHint: 'Toca la concha para abrirla' },
    { key: 'baptism_embroidery', label: 'Bordado', description: 'El nombre bordado en hilo rojo dentro de un aro, entre flores que se cosen puntada a puntada.', fonts: ['400 80px "Courgette"', '400 20px "Cabin"'], fitNames: true },
    { key: 'baptism_dove', label: 'Paloma', description: 'Papel recortado en capas, con una paloma que llega volando y se posa sobre la ventana.', fonts: ['400 80px "Gloock"', '400 20px "Mulish"'], fitNames: true },
    { key: 'baptism_filigree', label: 'Filigrana', description: 'Un estuche de terciopelo guarda una medalla de plata tejida a mano, con su foto al centro.', fonts: ['500 80px "Cinzel"', '400 20px "Quattrocento Sans"'], fitNames: true, opening: 'envelope', openingHint: 'Toca el estuche para abrirlo' },
    { key: 'baptism_olive', label: 'Olivo', description: 'Una corona de olivo en acuarela que crece alrededor del nombre.', fonts: ['400 80px "Alex Brush"', '400 20px "Crimson Text"'], fitNames: true },
    { key: 'baptism_cloud', label: 'Nubes', description: 'El cielo del amanecer se despeja y la foto sale entre las nubes como el sol.', fonts: ['400 80px "Poiret One"', '400 20px "Nunito"'], fitNames: true },
    { key: 'baptism_linen', label: 'Lino', description: 'Tela de lino con deshilado, una cruz en relieve y mucho aire.', fonts: ['400 80px "Tenor Sans"', '400 20px "Libre Caslon Text"'], fitNames: true },
].map((design) => celebration('baptism', design));
