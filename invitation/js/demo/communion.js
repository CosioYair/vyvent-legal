/* Demonstrations of Primera comunión. Fictional people, dates and places. */
import { celebrationDemos } from './build.js?v=20261231g';

const photo = (name, alt) => ({ image: { source: 'demo', path: 'communion-photos/' + name + '.jpg' }, alt });
const cover = { source: 'template', assetKey: 'hero-default' };
const map = (place) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place);

const GRAPES = photo('grapes', 'Racimo de uvas blancas en la vid');
const WHEAT = photo('wheat-ear', 'Espiga de trigo dorada por el sol');
const TAPERS = photo('tapers', 'Tres velas encendidas frente a un vitral');
const BREAD = photo('bread', 'Pan recién horneado sobre un mantel de lino');
const LILY = photo('lily', 'Azucena blanca recién abierta');
const CAKE = photo('cake', 'Pastel blanco con fresas sobre la mesa');
const CHALICE = photo('chalice', 'Cáliz de plata junto a un pan');
const FIELD = photo('wheat-field-wide', 'Espigas en un campo de trigo');
const CANDLES = photo('candles-wide', 'Hileras de veladoras encendidas');
const VINE = photo('grapes-wide', 'Uvas doradas entre hojas de parra');
const PEARLS = photo('pearls-wide', 'Rosario de perlas y cristal sobre una tela clara');

export default celebrationDemos('communion', {
    timeZone: 'America/Mexico_City',
    sections: {
        countdown: { enabled: true, completedLabel: '¡Hoy es mi primera comunión!' },
        reception: { enabled: true },
        dressCode: { enabled: true },
        gallery: { enabled: true, items: [CHALICE, WHEAT, GRAPES, LILY] },
        gifts: { enabled: true },
        closing: { enabled: true },
    },
    interludeImages: { afterMessage: FIELD, beforeClosing: VINE },
}, {
    communion_missal: {
        sections: {
            hero: {
                eyebrow: 'Mi primera comunión', honoree: 'Jimena', detail: 'Parroquia de San Miguel Arcángel',
                date: '2027-05-15T11:00:00-06:00', location: 'Coyoacán, Ciudad de México', image: cover,
                imageAlt: 'Miniatura de un cáliz con la hostia, entre trigo y uvas',
            },
            message: {
                heading: 'Con mucha ilusión',
                body: 'Llevo dos años preparándome para este día y ya casi llega: voy a recibir a Jesús por primera vez.\n\n'
                    + 'Quiero que estés conmigo, en la misa y en la comida.',
                hosts: 'Mis papás, Laura Treviño y Óscar Medina · Mis padrinos, Paty Medina y Raúl Soto',
            },
            ceremony: { startsAt: '2027-05-15T11:00:00-06:00', venueName: 'Parroquia de San Miguel Arcángel', address: 'Calle de la Higuera 41, La Conchita, Coyoacán', note: 'Llega 15 minutos antes para alcanzar lugar.', mapUrl: map('Calle de la Higuera, Coyoacán') },
            reception: { startsAt: '2027-05-15T13:30:00-06:00', venueName: 'Casa de los abuelos Treviño', address: 'Callejón del Aguacate 12, Santa Catarina, Coyoacán', note: 'Habrá mole, agua de jamaica y pastel.', mapUrl: map('Santa Catarina, Coyoacán') },
            dressCode: { title: 'Formal de día', description: 'Colores claros y zapato cómodo: la calle es de piedra.', guidelines: ['El blanco lo llevo yo.', 'Trae sombrero, la comida es en el patio.'] },
            gifts: { intro: 'Tu compañía es mi mejor regalo. Si además quieres darme algo, me encantan los libros.', links: [{ label: 'Mi lista de libros', url: 'https://example.com/lista-jimena', note: 'Libros de aventuras y de animales.' }] },
            closing: { heading: 'Te espero', body: 'Gracias por acompañarme en un día que voy a recordar siempre.', signature: 'Jimena' },
        },
    },
    communion_altarpiece: {
        sections: {
            hero: {
                eyebrow: 'Primera comunión de', honoree: 'Leonardo', detail: 'Con la bendición de sus padres y padrinos',
                date: '2027-06-05T12:00:00-06:00', location: 'San Luis Potosí, S.L.P.',
                image: { source: 'demo', path: 'communion-photos/lilies-sky-hero.jpg' }, imageAlt: 'Azucenas blancas contra un cielo azul',
            },
            message: {
                heading: 'Familia y amigos',
                body: 'Damos gracias a Dios por la vida de nuestro hijo Leonardo, que este verano recibirá por primera vez el Cuerpo de Cristo.\n\n'
                    + 'Será un gusto que nos acompañen a celebrarlo como se debe: con misa, música y una mesa larga.',
                hosts: 'Rebeca Alonso y Martín Zavala · Padrinos: Inés Zavala y Tomás Rangel',
            },
            ceremony: { startsAt: '2027-06-05T12:00:00-06:00', venueName: 'Templo del Santo Niño', address: 'Jardín de los Naranjos 7, Centro, San Luis Potosí', note: 'La misa empieza en punto.', mapUrl: map('Centro, San Luis Potosí') },
            reception: { startsAt: '2027-06-05T14:00:00-06:00', venueName: 'Salón Los Naranjos', address: 'Av. del Agave 230, Lomas, San Luis Potosí', note: 'Comida, mariachi y mesa de dulces.', mapUrl: map('Lomas, San Luis Potosí') },
            dressCode: { title: 'Formal', description: 'Vestido o traje de día. El salón tiene jardín y sombra.', guidelines: ['Evita el tacón delgado: hay pasto.', 'Los niños pueden traer ropa para jugar.'] },
            gallery: { items: [LILY, CHALICE, BREAD, TAPERS] },
            gifts: { intro: 'Leonardo está juntando para su bicicleta. Si quieres ayudarle, aquí puedes hacerlo.', links: [{ label: 'La bicicleta de Leo', url: 'https://example.com/bici-leo', note: 'También habrá una alcancía en el salón.' }] },
            closing: { heading: 'Los esperamos', body: 'Que la fe y la alegría llenen esta casa y la de ustedes.', signature: 'Familia Zavala Alonso' },
        },
        interludeImages: { afterMessage: CANDLES, beforeClosing: VINE },
    },
    communion_candle: {
        sections: {
            hero: {
                eyebrow: 'Mi primera comunión', honoree: 'Mateo', detail: 'Una luz que empieza',
                date: '2027-04-24T18:00:00-06:00', location: 'Pátzcuaro, Michoacán', image: cover,
                imageAlt: 'Bodegón a la luz de una vela: cáliz, pan, uvas y trigo',
            },
            message: {
                heading: 'Una luz para compartir',
                body: 'El día de mi bautizo encendieron una vela por mí. Esta vez la enciendo yo.\n\n'
                    + 'Acompáñame a recibir mi primera comunión al caer la tarde.',
                hosts: 'Mateo, con sus papás Carolina Huerta y Joel Magaña',
            },
            ceremony: { startsAt: '2027-04-24T18:00:00-06:00', venueName: 'Capilla del Sagrario', address: 'Portal de la Luz 18, Centro, Pátzcuaro', note: 'Te daremos una vela al entrar.', mapUrl: map('Centro, Pátzcuaro') },
            reception: { startsAt: '2027-04-24T19:30:00-06:00', venueName: 'Patio de la Casa Magaña', address: 'Calle de los Fresnos 55, Pátzcuaro', note: 'Cena con corundas, atole y buñuelos.', mapUrl: map('Pátzcuaro, Michoacán') },
            dressCode: { title: 'Semiformal y abrigado', description: 'Por la noche baja la temperatura junto al lago.', guidelines: ['Trae un rebozo o un suéter.', 'Zapato cómodo para el empedrado.'] },
            gallery: { items: [TAPERS, CHALICE, GRAPES, BREAD] },
            gifts: { intro: 'No hace falta que traigas nada. Si quieres, dona una despensa para el comedor de la parroquia.', links: [{ label: 'Donar una despensa', url: 'https://example.com/despensa', note: 'Se entregan el domingo siguiente.' }] },
            closing: { heading: 'Gracias por tu luz', body: 'Guardaré esta vela, y con ella el recuerdo de que estuviste ahí.', signature: 'Mateo' },
        },
        interludeImages: { afterMessage: CANDLES, afterDressCode: FIELD },
    },
    communion_radiance: {
        sections: {
            hero: {
                eyebrow: 'Primera comunión', honoree: 'Ana Lucía', detail: 'Hija de Mónica y Esteban',
                date: '2027-05-29T10:30:00-06:00', location: 'Puebla de Zaragoza', image: cover,
                imageAlt: 'Una hostia luminosa sobre un cáliz de oro',
            },
            message: {
                heading: 'Un día de fiesta',
                body: 'Con el corazón lleno de alegría, Ana Lucía recibirá por primera vez la Sagrada Eucaristía.\n\n'
                    + 'Queremos compartir con ustedes esta bendición.',
                hosts: 'Mónica Ibarra y Esteban Cuéllar, junto a los abuelos',
            },
            ceremony: { startsAt: '2027-05-29T10:30:00-06:00', venueName: 'Capilla de Nuestra Señora de la Luz', address: 'Calle de los Azulejos 603, Centro, Puebla', note: 'Las fotos con flash, solo al terminar.', mapUrl: map('Centro, Puebla') },
            reception: { startsAt: '2027-05-29T13:00:00-06:00', venueName: 'Quinta Santa Inés', address: 'Camino a Cholula km 3, Puebla', note: 'Comida a la una y media.', mapUrl: map('Cholula, Puebla') },
            dressCode: { title: 'Formal', description: 'Traje claro o vestido de cóctel de día.', guidelines: ['El blanco queda para las niñas que comulgan.', 'Hay estacionamiento dentro de la quinta.'] },
            gallery: { items: [CHALICE, TAPERS, WHEAT, GRAPES] },
            gifts: { intro: 'Su cariño basta. Para quien pregunte, dejamos una mesa pequeña.', links: [{ label: 'Mesa de Ana Lucía', url: 'https://example.com/ana-lucia', note: 'Entrega directa en casa.' }] },
            closing: { heading: 'Gracias', body: 'Que la luz de este día los acompañe siempre.', signature: 'Familia Cuéllar Ibarra' },
        },
        interludeImages: { afterMessage: CANDLES, beforeClosing: FIELD },
    },
    communion_lilies: {
        sections: {
            hero: {
                eyebrow: 'Primera comunión de', honoree: 'Renata', detail: 'Nueve años',
                date: '2027-05-08T12:30:00-06:00', location: 'Cuernavaca, Morelos', image: cover,
                imageAlt: 'Lámina antigua con un cáliz, la hostia, espigas de trigo y uvas',
            },
            message: {
                heading: 'Como las azucenas',
                body: 'En casa de la abuela las azucenas abren en mayo. Este año van a florecer junto con Renata.\n\n'
                    + 'Ven a celebrar con nosotros su primera comunión, en el jardín donde aprendió a caminar.',
                hosts: 'Sus papás, Daniela Orozco y Iván Peralta, y su hermano Nico',
            },
            ceremony: { startsAt: '2027-05-08T12:30:00-06:00', venueName: 'Capilla de la Asunción', address: 'Privada de las Flores 9, Acapantzingo, Cuernavaca', note: 'La capilla es pequeña: llega temprano.', mapUrl: map('Acapantzingo, Cuernavaca') },
            reception: { startsAt: '2027-05-08T14:00:00-06:00', venueName: 'Jardín de la abuela Tere', address: 'Privada de las Flores 15, a media cuadra', note: 'Comida en mesas bajo los árboles.', mapUrl: map('Acapantzingo, Cuernavaca') },
            dressCode: { title: 'De jardín', description: 'Telas ligeras y colores suaves.', guidelines: ['Trae sombrero y repelente.', 'Hay alberca: si traes niños, que sepan nadar o vengan contigo.'] },
            gallery: { items: [LILY, BREAD, GRAPES, CAKE] },
            gifts: { intro: 'Renata quiere sembrar su propio jardín. Una planta o unas semillas la harán feliz.', links: [{ label: 'Ideas para su jardín', url: 'https://example.com/jardin-renata', note: 'Plantas pequeñas y de sol.' }] },
            closing: { heading: 'Nos vemos en el jardín', body: 'Gracias por ser parte de su historia desde la raíz.', signature: 'Renata y su familia' },
        },
        interludeImages: { afterMessage: VINE, beforeClosing: PEARLS },
    },
    communion_arch: {
        sections: {
            hero: {
                eyebrow: 'Primera comunión', honoree: 'Emilio', detail: 'Sábado por la mañana, con poca gente y mucho cariño',
                date: '2027-03-13T10:00:00-06:00', location: 'Tapalpa, Jalisco',
                image: { source: 'demo', path: 'communion-photos/wheat-hand-hero.jpg' }, imageAlt: 'Una mano roza las espigas de un campo de trigo',
            },
            message: {
                heading: 'Algo sencillo',
                body: 'Queremos una mañana tranquila: la misa, el campo y una mesa con pan recién hecho.\n\n'
                    + 'Emilio nos pidió que estuvieras. Nosotros también.',
                hosts: 'Paulina Robles y Andrés Lomelí',
            },
            ceremony: { startsAt: '2027-03-13T10:00:00-06:00', venueName: 'Capilla de la Loma', address: 'Camino a Los Encinos s/n, Tapalpa', note: 'El último tramo es de terracería.', mapUrl: map('Tapalpa, Jalisco') },
            reception: { startsAt: '2027-03-13T11:30:00-06:00', venueName: 'Casa de campo Los Encinos', address: 'Camino a Los Encinos km 2, Tapalpa', note: 'Desayuno largo, sin prisa.', mapUrl: map('Tapalpa, Jalisco') },
            dressCode: { title: 'Lino y tonos claros', description: 'Ropa cómoda para estar al aire libre.', guidelines: ['Zapato plano.', 'La mañana es fría: trae una capa.'] },
            gallery: { items: [WHEAT, BREAD, LILY, CHALICE] },
            gifts: { intro: 'Sin regalos, por favor. Si quieres, trae una planta para el camino de la capilla.', links: [{ label: 'Qué plantas resisten aquí', url: 'https://example.com/plantas-tapalpa', note: 'Lavanda, romero, encino.' }] },
            closing: { heading: 'Hasta entonces', body: 'Hay lugar para ti en la mesa.', signature: 'Emilio, Paulina y Andrés' },
        },
        interludeImages: { afterMessage: FIELD, beforeClosing: PEARLS },
    },
    communion_rosary: {
        sections: {
            hero: {
                eyebrow: 'Mi primera comunión', honoree: 'Regina', detail: 'Con el rosario de mi bisabuela',
                date: '2027-05-22T13:00:00-06:00', location: 'Mérida, Yucatán',
                image: { source: 'demo', path: 'communion-photos/lace-rosary-hero.jpg' }, imageAlt: 'Rosario de cristal sobre encaje blanco',
            },
            message: {
                heading: 'Cuenta conmigo',
                body: 'Este rosario lo llevó mi bisabuela Consuelito, luego mi abuela y después mi mamá. Ahora me toca a mí.\n\n'
                    + 'Me haría muy feliz verte ese día.',
                hosts: 'Regina, con sus papás Sofía Cámara y Luis Ancona',
            },
            ceremony: { startsAt: '2027-05-22T13:00:00-06:00', venueName: 'Capilla del Niño Jesús', address: 'Calle 41 núm. 212, Centro, Mérida', note: 'Hay ventiladores, pero trae abanico.', mapUrl: map('Centro, Mérida, Yucatán') },
            reception: { startsAt: '2027-05-22T14:30:00-06:00', venueName: 'Casona Ancona', address: 'Calle 47 núm. 488, Santa Ana, Mérida', note: 'Comida yucateca y nieves de coco.', mapUrl: map('Santa Ana, Mérida') },
            dressCode: { title: 'Guayabera y vestido fresco', description: 'Hará calor, así que nada de saco.', guidelines: ['Colores claros, menos blanco total.', 'La casona tiene piso de pasta: zapato bajo.'] },
            gallery: { items: [LILY, GRAPES, CAKE, TAPERS] },
            gifts: { intro: 'Con que vengas me basta. Si traes algo, que sea para leer o para bordar.', links: [{ label: 'Ideas de regalo', url: 'https://example.com/regina', note: 'Hilos, bastidores y cuentos.' }] },
            closing: { heading: 'Gracias por venir', body: 'Voy a rezar una cuenta por ti.', signature: 'Regina' },
        },
        interludeImages: { afterMessage: PEARLS, beforeClosing: FIELD },
    },
    communion_crayon: {
        sections: {
            hero: {
                eyebrow: '¡Voy a hacer mi primera comunión!', honoree: 'Nicolás', detail: 'Tengo 9 años y este dibujo lo hice yo',
                date: '2027-06-12T11:30:00-06:00', location: 'Saltillo, Coahuila', image: cover,
                imageAlt: 'Dibujo a crayón de un cáliz, trigo y uvas bajo un sol',
            },
            message: {
                heading: 'Hola:',
                body: 'Te invito a mi primera comunión. Ya me aprendí todas las oraciones y no me voy a equivocar.\n\n'
                    + 'Después hay comida, futbolito y pastel de chocolate.',
                hosts: 'Me ayudaron a escribir mis papás, Brenda y Gerardo',
            },
            countdown: { completedLabel: '¡Es hoy, es hoy!' },
            ceremony: { startsAt: '2027-06-12T11:30:00-06:00', venueName: 'Parroquia de San Francisco', address: 'Calle de los Nogales 88, Las Lomas, Saltillo', note: 'Yo voy a estar en la primera banca.', mapUrl: map('Saltillo, Coahuila') },
            reception: { startsAt: '2027-06-12T13:00:00-06:00', venueName: 'Mi casa', address: 'Calle de los Nogales 104, Las Lomas, Saltillo', note: 'Es la de la puerta azul.', mapUrl: map('Saltillo, Coahuila') },
            dressCode: { title: 'Como quieras, pero limpio', description: 'Mi mamá dice que en la misa vayas arreglado.', guidelines: ['Trae tenis para el futbolito.', 'Y una gorra, porque hace mucho sol.'] },
            gallery: { items: [CAKE, WHEAT, BREAD, GRAPES] },
            gifts: { intro: 'No tienes que traer regalo. Pero si quieres, me gustan los dinosaurios y los colores.', links: [{ label: 'Cosas que me gustan', url: 'https://example.com/nicolas', note: 'Mi mamá hizo la lista.' }] },
            closing: { heading: '¡No faltes!', body: 'Te voy a guardar una rebanada de pastel.', signature: 'Nico' },
        },
    },
});
