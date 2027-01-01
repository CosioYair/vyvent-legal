/* Demonstrations of Bautizo. Fictional people, dates and places. */
import { celebrationDemos } from './build.js?v=20270101c';

const photo = (name, alt) => ({ image: { source: 'demo', path: 'baptism-photos/' + name + '.jpg' }, alt });
const P = {
    held: photo('hand-held', 'Una manita aferrada a los dedos de su papá'),
    feet: photo('feet-white', 'Piecitos de bebé sobre una manta blanca'),
    vase: photo('olive-vase', 'Una rama de olivo en una botella con agua'),
    hydrangea: photo('hydrangea', 'Hortensias blancas en un frasco'),
    shoes: photo('shoes', 'Zapatitos tejidos junto a un oso de peluche'),
    candles: photo('candles', 'Velas encendidas en la iglesia'),
    font: photo('font-stone', 'Pila bautismal de piedra'),
    dove: photo('dove-wide', 'Una paloma blanca en vuelo'),
    olive: photo('olive-wide', 'Ramas de olivo sobre un muro blanco'),
    lights: photo('candles-wide', 'Decenas de velas encendidas'),
    chapel: photo('chapel-wide', 'Fachada amarilla de una capilla'),
};
const art = { source: 'template', assetKey: 'hero-default' };

export default celebrationDemos('baptism', {
    timeZone: 'America/Mexico_City',
    sections: {
        hero: { eyebrow: 'Te invitamos al bautizo de', image: art },
        countdown: { enabled: true, completedLabel: '¡Hoy es su bautizo!' },
        reception: { enabled: true },
        dressCode: { enabled: true },
        gallery: { enabled: true, items: [P.feet, P.font, P.held, P.hydrangea] },
        gifts: {
            enabled: true,
            intro: 'Tu compañía es el mejor regalo. Si quieres darle algo más, aquí te dejamos unas ideas.',
            links: [
                { label: 'Mesa de regalos · Liverpool', url: 'https://mesaderegalos.liverpool.com.mx/' },
                { label: 'Lista de deseos · Amazon', url: 'https://www.amazon.com.mx/baby-reg/' },
            ],
        },
        closing: { enabled: true },
    },
    interludeImages: { afterMessage: P.dove, beforeClosing: P.lights },
}, {
    baptism_stained: {
        sections: {
            hero: { eyebrow: 'Recibe la luz del bautismo', honoree: 'Leonardo', date: '2027-05-15T12:00:00-06:00', location: 'Puebla, Puebla', imageAlt: 'Vitral de una paloma que desciende entre rayos dorados' },
            message: { heading: 'Una luz para su camino', body: 'Leonardo llegó en pleno invierno y desde entonces la casa está encendida.\n\nQueremos pedir por él rodeados de la gente que lo quiere. Acompáñanos.', hosts: 'Sus papás, Renata Olvera y Marcos Tejeda. Sus padrinos, Paulina Olvera y Andrés Lozada' },
            ceremony: { startsAt: '2027-05-15T12:00:00-06:00', venueName: 'Capilla de Santa Clara', address: 'Calle 6 Norte 218, Centro, Puebla, Puebla.', note: 'Llega quince minutos antes: encenderemos juntos su vela.' },
            reception: { startsAt: '2027-05-15T14:00:00-06:00', venueName: 'Casa de los Vitrales', address: 'Avenida 4 Oriente 407, Centro, Puebla, Puebla.', note: 'Habrá mole de la abuela Queta y café de olla.' },
            dressCode: { title: 'Formal de día', description: 'La capilla es fresca aunque afuera haga sol.', guidelines: ['Trae un suéter ligero.', 'El piso es de piedra: mejor tacón ancho.'] },
            gallery: { items: [P.candles, P.feet, P.font, P.held] },
            closing: { heading: 'Que nunca le falte luz', body: 'Gracias por ser parte de su primera gran celebración.', signature: 'Renata, Marcos y Leonardo' },
        },
        interludeImages: { afterMessage: P.lights, beforeClosing: P.dove },
    },
    baptism_shell: {
        timeZone: 'America/Mazatlan',
        sections: {
            hero: { eyebrow: 'Acompáñanos al bautizo de', honoree: 'Marina', date: '2027-06-19T17:00:00-07:00', location: 'Mazatlán, Sinaloa', imageAlt: 'Una perla dentro de una concha de nácar' },
            message: { heading: 'Agua que da vida', body: 'Le pusimos Marina porque la esperamos frente al mar. Ahora la llevamos a la pila bautismal con una concha que fue de su bisabuela.\n\nNos hará muy felices verte ahí.', hosts: 'Con amor, Sofía Aispuro y Daniel Zazueta. Padrinos: Camila Aispuro y Rodrigo Beltrán' },
            ceremony: { startsAt: '2027-06-19T17:00:00-07:00', venueName: 'Parroquia Estrella del Mar', address: 'Calle Constitución 45, Centro Histórico, Mazatlán, Sinaloa.', note: 'Después de la ceremonia saldremos a la foto en la plazuela.' },
            reception: { startsAt: '2027-06-19T18:30:00-07:00', venueName: 'Terraza Las Conchas', address: 'Paseo Olas Altas 88, Mazatlán, Sinaloa.', note: 'Cenaremos viendo la puesta de sol.' },
            dressCode: { title: 'Fresco, en tonos claros', description: 'Lino, algodón y sandalias bonitas.', guidelines: ['En la terraza sopla la brisa: trae algo para los hombros.', 'Deja los tacones delgados en casa.'] },
            gallery: { items: [P.held, P.hydrangea, P.shoes, P.feet] },
            closing: { heading: 'Te esperamos con el mar de fondo', body: 'Gracias por querer a Marina desde antes de conocerla.', signature: 'Sofía y Daniel' },
        },
        interludeImages: { afterMessage: P.dove, beforeClosing: P.olive },
    },
    baptism_embroidery: {
        sections: {
            hero: { eyebrow: 'Bautizamos a', honoree: 'Lucía', date: '2027-08-21T11:00:00-06:00', location: 'Oaxaca de Juárez, Oaxaca', imageAlt: 'Una paloma bordada con hilo blanco entre flores' },
            message: { heading: 'Puntada a puntada', body: 'Su abuela Chayo bordó el ropón durante nueve meses, y en cada flor puso una oración.\n\nVen a verla estrenarlo y a celebrar con nosotros.', hosts: 'Papás: Itzel Santiago y Hugo Ramírez. Padrinos: Nayeli Santiago y Ernesto Luis' },
            ceremony: { startsAt: '2027-08-21T11:00:00-06:00', venueName: 'Templo de la Soledad del Barrio', address: 'Calle de los Hilos 12, Barrio de Xochimilco, Oaxaca de Juárez, Oaxaca.', note: 'Saldremos del templo con música de banda.' },
            reception: { startsAt: '2027-08-21T13:00:00-06:00', venueName: 'Patio de la abuela Chayo', address: 'Calle de los Hilos 30, Barrio de Xochimilco, Oaxaca de Juárez, Oaxaca.', note: 'Habrá tlayudas, nieve de leche quemada y calenda.' },
            dressCode: { title: 'Ven con tu blusa bordada', description: 'Guayabera, huipil o lo más alegre que tengas en el ropero.', guidelines: ['Mucho color: es fiesta.', 'Zapato cómodo, que hay calenda.', 'Sombrero para el sol del patio.'] },
            gallery: { items: [P.shoes, P.held, P.feet, P.candles] },
            closing: { heading: 'Aquí hay lugar para ti', body: 'Trae a los niños, trae apetito y quédate hasta la última canción.', signature: 'Itzel, Hugo y Lucía' },
        },
        interludeImages: { afterMessage: P.chapel, beforeClosing: P.lights },
    },
    baptism_dove: {
        sections: {
            hero: { eyebrow: 'Celebramos el bautizo de', honoree: 'Emilia', date: '2027-03-14T12:30:00-06:00', location: 'Querétaro, Querétaro', imageAlt: 'Un sol de papel recortado entre nubes' },
            message: { heading: 'Con alas propias', body: 'Emilia ya sostiene la cabeza, ya se ríe a carcajadas y ya tiene fecha para su bautizo.\n\nSería una alegría que estés cerca ese día.', hosts: 'Tus anfitriones, Laura Medellín y Óscar Pineda. La llevan de la mano sus padrinos, Jimena Pineda y Raúl Cordero' },
            ceremony: { startsAt: '2027-03-14T12:30:00-06:00', venueName: 'Parroquia del Espíritu Santo', address: 'Calle Hidalgo 160, Centro, Querétaro, Querétaro.', note: 'Hay estacionamiento a media cuadra.' },
            reception: { startsAt: '2027-03-14T14:30:00-06:00', venueName: 'Jardín Palomar', address: 'Camino a los Olvera 25, Corregidora, Querétaro.', note: 'Comida, postres y un rincón de juegos para los niños.' },
            dressCode: { title: 'Casual elegante', description: 'Tonos claros, como el papel.', guidelines: ['Es en jardín, con pasto.', 'Por la tarde refresca un poco.'] },
            gallery: { items: [P.feet, P.hydrangea, P.shoes, P.held] },
            closing: { heading: 'Nos vemos pronto', body: 'Guarda la fecha y guárdale un abrazo.', signature: 'Laura, Óscar y Emilia' },
        },
        interludeImages: { afterMessage: P.dove, beforeClosing: P.olive },
    },
    baptism_filigree: {
        sections: {
            hero: { eyebrow: 'Recibe su medalla de bautizo', honoree: 'Inés', date: '2027-02-13T13:00:00-06:00', location: 'Taxco, Guerrero', image: { source: 'demo', path: 'baptism-photos/feet-towel-hero.jpg' }, imageAlt: 'Piecitos de bebé envueltos en una toalla blanca' },
            message: { heading: 'Una medalla para toda la vida', body: 'La plata la eligió su abuelo, que es platero. La bendición la ponemos entre todos.\n\nAcompáñanos el día en que Inés estrene la suya.', hosts: 'Invitan sus papás, Mercedes Figueroa y Julio Arce, y sus padrinos, Elena Figueroa y Tomás Rueda' },
            ceremony: { startsAt: '2027-02-13T13:00:00-06:00', venueName: 'Templo de San Miguel Platero', address: 'Callejón de las Delicias 9, Centro, Taxco de Alarcón, Guerrero.', note: 'Las calles son empinadas: sal con tiempo.' },
            reception: { startsAt: '2027-02-13T15:00:00-06:00', venueName: 'Mirador de la Platería', address: 'Calle del Arco 41, Taxco de Alarcón, Guerrero.', note: 'Comida en la terraza con vista a la ciudad.' },
            dressCode: { title: 'Formal', description: 'Tarde de invierno en la montaña: hay sol y de pronto refresca.', guidelines: ['Calles empedradas, zapato firme.', 'Un abrigo ligero para el atardecer.'] },
            gallery: { items: [P.feet, P.candles, P.font, P.held] },
            closing: { heading: 'Gracias por acompañarla', body: 'Tu cariño también se guarda, como la plata buena.', signature: 'Mercedes y Julio' },
        },
        interludeImages: { afterMessage: P.lights, beforeClosing: P.olive },
    },
    baptism_olive: {
        timeZone: 'America/Tijuana',
        sections: {
            hero: { eyebrow: 'Celebramos el bautizo de', honoree: 'Julián', date: '2027-04-25T11:30:00-07:00', location: 'Valle de Guadalupe, Baja California', image: { source: 'demo', path: 'baptism-photos/hand-held-hero.jpg' }, imageAlt: 'Una manita aferrada a los dedos de su papá' },
            message: { heading: 'Entre olivos', body: 'El día que nació plantamos un olivo. Los dos crecen despacio, fuertes y muy consentidos.\n\nVen a brindar por Julián a la sombra de los árboles.', hosts: 'Sus papás, Ana Paula Ledezma y Bruno Salcido · Sus padrinos, Regina Salcido e Iván Montaño' },
            ceremony: { startsAt: '2027-04-25T11:30:00-07:00', venueName: 'Capilla del Olivar', address: 'Carretera Ensenada a Tecate kilómetro 86, Valle de Guadalupe, Baja California.', note: 'La capilla es al aire libre.' },
            reception: { startsAt: '2027-04-25T13:00:00-07:00', venueName: 'Huerto Los Abuelos', address: 'A cinco minutos caminando de la capilla, por el sendero de los olivos.', note: 'Mesa larga, pan recién hecho y aceite de la casa.' },
            dressCode: { title: 'Campestre', description: 'Colores de la tierra, telas ligeras y sombrero.', guidelines: ['El camino es de tierra: zapato plano.', 'Trae protector solar para los niños.'] },
            gallery: { items: [P.vase, P.feet, P.shoes, P.hydrangea] },
            closing: { heading: 'Te guardamos sombra', body: 'Gracias por venir desde donde vengas. El valle queda un poco lejos y lo vale.', signature: 'Ana Paula y Bruno' },
        },
        interludeImages: { afterMessage: P.olive, beforeClosing: P.dove },
    },
    baptism_cloud: {
        sections: {
            hero: { eyebrow: 'Te esperamos en el bautizo de', honoree: 'Gael', date: '2027-07-10T10:00:00-06:00', location: 'San Cristóbal de las Casas, Chiapas', imageAlt: 'El sol sale sobre un mar de nubes' },
            message: { heading: 'Amaneció distinto', body: 'Desde que llegó Gael nos levantamos más temprano que nunca, y no nos quejamos (casi).\n\nQueremos dar gracias por él y nos gustaría hacerlo contigo.', hosts: 'Tus amigos Valeria Gordillo y Pablo Utrilla, junto con los padrinos, Marisol Gordillo y Saúl Penagos' },
            ceremony: { startsAt: '2027-07-10T10:00:00-06:00', venueName: 'Iglesia del Cerrito Azul', address: 'Calle Real de Guadalupe 130, San Cristóbal de las Casas, Chiapas.', note: 'Son cuarenta escalones: tómalos con calma.' },
            reception: { startsAt: '2027-07-10T12:00:00-06:00', venueName: 'Casa Entre Nubes', address: 'Calzada Tlaxcala 14, San Cristóbal de las Casas, Chiapas.', note: 'Desayuno largo con tamales, pan de yema y chocolate.' },
            dressCode: { title: 'Cómodo y abrigado', description: 'La mañana es fría y al mediodía sale el sol.', guidelines: ['Vístete por capas.', 'Un paraguas chico nunca sobra en julio.'] },
            gallery: { items: [P.shoes, P.feet, P.hydrangea, P.held] },
            closing: { heading: 'Que salga el sol', body: 'Y si llueve, también: hay techo, café y muchas ganas de verte.', signature: 'Vale, Pablo y Gael' },
        },
        interludeImages: { afterMessage: P.dove, beforeClosing: P.olive },
    },
    baptism_linen: {
        sections: {
            hero: { eyebrow: 'Bautizo de', honoree: 'Tomás', date: '2027-10-30T18:00:00-06:00', location: 'Mérida, Yucatán', image: { source: 'demo', path: 'baptism-photos/hand-linen-hero.jpg' }, imageAlt: 'La mano de un bebé sobre una sábana de lino' },
            message: { heading: 'Algo sencillo', body: 'Una misa corta, una mesa larga y las personas que más queremos.\n\nEso es todo lo que imaginamos para Tomás. Falta que digas que sí.', hosts: 'Isabel Cámara y Mateo Peniche, sus papás. Lorena Cámara y Felipe Ancona, sus padrinos' },
            ceremony: { startsAt: '2027-10-30T18:00:00-06:00', venueName: 'Capilla de la Hacienda San Julián', address: 'Kilómetro 12 de la carretera a Motul, Conkal, Yucatán.', note: 'La capilla es pequeña: te pedimos puntualidad.' },
            reception: { startsAt: '2027-10-30T19:15:00-06:00', venueName: 'Corredor de la hacienda', address: 'En el mismo lugar, al salir de la capilla.', note: 'Cena servida a las ocho.' },
            dressCode: { title: 'Lino y algodón', description: 'Colores naturales, para una noche cálida.', guidelines: ['Guayabera o vestido fresco.', 'Habrá repelente en las mesas.'] },
            gallery: { items: [P.hydrangea, P.held, P.vase, P.feet] },
            closing: { heading: 'Gracias por estar', body: 'Con tu presencia, Tomás ya tiene todo.', signature: 'Isabel y Mateo' },
        },
        interludeImages: { afterMessage: P.olive, beforeClosing: P.lights },
    },
});
