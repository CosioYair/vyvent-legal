/* Demonstrations of XV años. Fictional people, dates and places. */
import { celebrationDemos } from './build.js?v=20270101i';

const photo = (name, alt) => ({ image: { source: 'demo', path: 'quince-photos/' + name + '.jpg' }, alt });
const art = { source: 'template', assetKey: 'hero-default' };
const SHOTS = {
    gown: photo('gown', 'La quinceañera de espaldas, extendiendo la falda de su vestido azul'),
    tiara: photo('tiara', 'Una tiara de cristales sobre tela blanca'),
    cake: photo('cake', 'Pastel de cuatro pisos con rosas de jardín'),
    friends: photo('friends-sunset', 'Tres amigas de espaldas mirando el atardecer'),
    ball: photo('mirror-ball', 'Esferas de espejos'),
    rose: photo('rose', 'Una rosa de tallo largo en un florero de cristal'),
    bouquet: photo('bouquet', 'Ramo de peonías y eucalipto'),
};
const BANDS = {
    gown: photo('gown-wide', 'El vestido azul de la quinceañera, visto de espaldas'),
    table: photo('table-wide', 'Una mesa larga con flores para la cena'),
    dance: photo('dance-floor-wide', 'La pista de baile con luces rosas'),
};
const gallery = (...names) => ({ items: names.map((name) => SHOTS[name]) });

export default celebrationDemos('quince', {
    timeZone: 'America/Mexico_City',
    sections: {
        hero: { eyebrow: 'Mis XV años', image: art },
        countdown: { enabled: true, completedLabel: '¡Llegó el día!' },
        reception: { enabled: true },
        dressCode: { enabled: true },
        gallery: { enabled: true, ...gallery('gown', 'cake', 'tiara', 'friends') },
        gifts: {
            enabled: true,
            intro: 'Que me acompañes ya es un regalo. Si quieres tener un detalle, aquí hay algunas ideas, y también habrá un buzón para sobres en la entrada.',
            links: [
                { label: 'Mesa de regalos · Liverpool', url: 'https://mesaderegalos.liverpool.com.mx/' },
                { label: 'Lista de deseos · Amazon', url: 'https://www.amazon.com.mx/' },
            ],
        },
        closing: { enabled: true },
    },
    interludeImages: { afterMessage: BANDS.gown, afterReception: BANDS.table },
}, {
    quince_gala: { sections: {
        hero: { honoree: 'Isabella', date: '2027-10-16T18:00:00-06:00', location: 'Guadalajara, Jalisco', image: { source: 'demo', path: 'quince-photos/night-gown-hero.jpg' }, imageAlt: 'La quinceañera de espaldas, con vestido de gala, frente a un templo iluminado' },
        message: { heading: 'Primera llamada', body: 'Hay noches que se ensayan toda la vida.\n\nLa mía empieza cuando se abra el telón, y quiero verte en primera fila.', hosts: 'Con mis papás, Lorena Villaseñor y Arturo Quintana, y mis padrinos, Mónica y Raúl Santibáñez' },
        ceremony: { startsAt: '2027-10-16T18:00:00-06:00', venueName: 'Templo de San Gabriel', address: 'Av. de las Rosas 480, Col. Chapalita, Guadalajara, Jal.', note: 'Entramos en punto; llega quince minutos antes.' },
        reception: { startsAt: '2027-10-16T20:30:00-06:00', venueName: 'Salón Teatro Esmeralda', address: 'Calzada Independencia 1210, Guadalajara, Jal.', note: 'Vals a las nueve y media. Después, la pista es de todos.' },
        dressCode: { title: 'Gala', description: 'Vestido largo y traje oscuro. Es la noche para sacar lo que nunca te pones.', guidelines: ['El verde esmeralda lo dejamos para mí.', 'Hay guardarropa en la entrada.'] },
        closing: { heading: 'Se abre el telón', body: 'Gracias por estar en cada escena que me trajo hasta aquí.', signature: 'Isabella' },
    } },
    quince_monarch: { sections: {
        hero: { eyebrow: 'Quince años de', honoree: 'Itzel Amaya', date: '2027-11-20T13:00:00-06:00', location: 'Angangueo, Michoacán' },
        message: { heading: 'Vuelven cada año', body: 'Mi abuelo dice que las monarcas encuentran el camino a casa sin haberlo visto nunca.\n\nYo ya sé cuál es el mío, y pasa por ustedes. Vengan a celebrar mis quince cuando el bosque esté lleno de alas.', hosts: 'Me acompañan mis papás, Citlali Amaya y Joel Berrueta, y mi abuelo Chava' },
        ceremony: { startsAt: '2027-11-20T13:00:00-06:00', venueName: 'Parroquia de la Inmaculada', address: 'Calle Nacional 32, Centro, Angangueo, Mich.', note: 'La misa es corta y el atrio tiene sombra.' },
        reception: { startsAt: '2027-11-20T15:00:00-06:00', venueName: 'Rancho El Oyamel', address: 'Camino a Sierra Chincua km 3, Angangueo, Mich.', note: 'Comida, son michoacano y fogata al caer la tarde.' },
        dressCode: { title: 'Cómodo y abrigado', description: 'La fiesta es en el campo y a tres mil metros de altura.', guidelines: ['Zapatos para caminar sobre pasto.', 'En la tarde baja el frío: trae suéter o rebozo.', 'En el bosque se habla bajito.'] },
        gallery: gallery('friends', 'rose', 'bouquet', 'gown'),
        closing: { heading: 'Nos vemos en el bosque', body: 'Si una se te para en el hombro, pide un deseo. Aquí se cumplen.', signature: 'Itzel' },
    } },
    quince_musicbox: { sections: {
        hero: { honoree: 'Luciana', date: '2027-05-22T17:00:00-06:00', location: 'León, Guanajuato' },
        message: { heading: 'Había una cajita', body: 'De chiquita le daba cuerda todas las noches para ver bailar a la muñeca.\n\nEste año la que baila soy yo. Ven a escuchar mi canción favorita y quédate hasta que se acabe la cuerda.', hosts: 'Te invitan mis papás, Paola Rentería y Hugo Murillo' },
        ceremony: { startsAt: '2027-05-22T17:00:00-06:00', venueName: 'Capilla de Santa Clara', address: 'Blvd. Campestre 915, Jardines del Moral, León, Gto.' },
        reception: { startsAt: '2027-05-22T19:00:00-06:00', venueName: 'Jardín La Tornasol', address: 'Paseo de los Insurgentes 2040, León, Gto.', note: 'Merienda, vals y mesa de postres.' },
        dressCode: { title: 'Colores de nieve', description: 'Menta, durazno, crema, rosa pálido: todo lo que se antoje.', guidelines: ['Zapatos con los que puedas bailar.', 'El jardín está techado, aunque llueva.'] },
        gallery: gallery('cake', 'gown', 'bouquet', 'tiara'),
        closing: { heading: 'Que no pare la música', body: 'Guarda la fecha y guarda energía para la última canción.', signature: 'Luciana' },
    } },
    quince_roses: { sections: {
        hero: { honoree: 'Ana Lucía', date: '2027-02-27T17:30:00-06:00', location: 'Querétaro, Querétaro', image: { source: 'demo', path: 'quince-photos/rose-walk-hero.jpg' }, imageAlt: 'La quinceañera de espaldas, con un ramo de rosas rojas al hombro' },
        message: { heading: 'Quince rosas', body: 'Mi bisabuela sembró un rosal el día que nací. Este febrero florece por decimoquinta vez.\n\nQuiero que vengas a verlo, a oler el jardín y a bailar conmigo entre las flores que ella dejó.', hosts: 'Con todo cariño, mis papás, Rocío Landeros y Emilio Zárate' },
        ceremony: { startsAt: '2027-02-27T17:30:00-06:00', venueName: 'Templo del Carmen Alto', address: 'Calle Morelos 77, Centro Histórico, Querétaro, Qro.' },
        reception: { startsAt: '2027-02-27T19:30:00-06:00', venueName: 'Casona de los Rosales', address: 'Av. del Río 214, Barrio de la Cruz, Querétaro, Qro.', note: 'Cena en el patio y mariachi a las diez.' },
        dressCode: { title: 'Formal de jardín', description: 'Telas ligeras y colores con vida.', guidelines: ['El patio es de cantera: tacón ancho.', 'El coral es el color de mi vestido.'] },
        gallery: gallery('rose', 'bouquet', 'cake', 'gown'),
        closing: { heading: 'Te guardo una rosa', body: 'Al salir, llévate una del patio. Es tuya.', signature: 'Ana Lucía' },
    }, interludeImages: { afterReception: BANDS.table } },
    quince_talavera: { sections: {
        hero: { honoree: 'María José', date: '2027-07-03T14:00:00-06:00', location: 'Puebla de los Ángeles' },
        message: { heading: 'Pintado a mano', body: 'En mi casa las cosas importantes se sirven en el plato azul, el que solo sale en las fiestas.\n\nEse día va a salir completo: mole de mi tía Chelo, quince velas y un lugar con tu nombre.', hosts: 'Te esperan mis papás, Esther Tlapa y Martín Osorio' },
        ceremony: { startsAt: '2027-07-03T14:00:00-06:00', venueName: 'Templo de la Santísima', address: 'Calle 5 de Mayo 604, Centro, Puebla, Pue.', note: 'Hay estacionamiento a la vuelta, sobre la 6 Poniente.' },
        reception: { startsAt: '2027-07-03T16:00:00-06:00', venueName: 'Patio de los Azulejos', address: 'Callejón de los Sapos 18, Puebla, Pue.', note: 'Comida poblana, y marimba hasta la noche.' },
        dressCode: { title: 'De fiesta', description: 'Vestido o guayabera, como a la comida de la abuela.', guidelines: ['El azul cobalto se ve bien en todos: úsalo.', 'El patio es abierto; trae sombrero.'] },
        gallery: gallery('bouquet', 'cake', 'gown', 'rose'),
        closing: { heading: 'Tu plato ya está puesto', body: 'Confirma pronto para que alcance el mole.', signature: 'Majo' },
    }, interludeImages: { afterReception: BANDS.table } },
    quince_disco: { timeZone: 'America/Monterrey', sections: {
        hero: { eyebrow: 'XV años', honoree: 'Regina', detail: 'La pista abre a las nueve', date: '2027-08-14T21:00:00-06:00', location: 'Monterrey, Nuevo León' },
        message: { heading: 'Una sola regla', body: 'Aquí nadie se queda sentado.\n\nHice una lista con las canciones que me sé completas, y otra con las que se sabe mi papá. Trae la tuya.', hosts: 'Invitan mis papás, Karla Treviño y Beto Cantú' },
        ceremony: { startsAt: '2027-08-14T19:00:00-06:00', venueName: 'Parroquia de Fátima', address: 'Av. San Pedro 390, Del Valle, San Pedro Garza García, N.L.' },
        reception: { startsAt: '2027-08-14T21:00:00-06:00', venueName: 'Foro Espejo', address: 'Calle Allende 811, Barrio Antiguo, Monterrey, N.L.', note: 'Vals corto, pista larga. Cenamos tacos a medianoche.' },
        dressCode: { title: 'Que brille', description: 'Lentejuela, plata, metálicos, tenis blancos.', guidelines: ['Si refleja la luz, está bien.', 'Deja el saco en el coche: allá adentro hace calor.'] },
        gallery: gallery('ball', 'friends', 'cake', 'gown'),
        closing: { heading: 'Última canción', body: 'Esa la escoges tú. Mándamela por mensaje antes del viernes.', signature: 'Regina' },
    }, interludeImages: { afterMessage: BANDS.dance } },
    quince_collage: { sections: {
        hero: { eyebrow: '¡Cumplo quince!', honoree: 'Camila', date: '2027-04-24T17:00:00-06:00', location: 'Coyoacán, Ciudad de México', image: { source: 'demo', path: 'quince-photos/friends-hero.jpg' }, imageAlt: 'Tres amigas abrazadas, de espaldas' },
        message: { heading: 'Querido diario', body: 'Hoy pegué en esta página a todas las personas que quiero ver en mi fiesta.\n\nSi estás leyendo esto, saliste en la foto. Faltas tú en vivo.', hosts: 'Con permiso (por fin) de mis papás, Diana Rosales y Memo Cordero' },
        ceremony: { startsAt: '2027-04-24T17:00:00-06:00', venueName: 'Capilla de la Conchita', address: 'Calle Fernández Leal 74, Coyoacán, CDMX', note: 'Prometo que es rápida.' },
        reception: { startsAt: '2027-04-24T18:30:00-06:00', venueName: 'Casa Jacaranda', address: 'Calle Malintzin 156, Del Carmen, Coyoacán, CDMX', note: 'Cabina de fotos, esquites y karaoke.' },
        dressCode: { title: 'Como tú eres', description: 'Mezcla estampados, repite tenis, píntate el pelo.', guidelines: ['Un color fuerte, mínimo.', 'Trae una foto impresa de nosotros para la pared.'] },
        gallery: gallery('friends', 'cake', 'ball', 'rose'),
        closing: { heading: 'Última página', body: 'La dejé en blanco para que la firmen todos esa noche. Trae plumón.', signature: 'Cami' },
    }, interludeImages: { afterReception: BANDS.dance } },
    quince_tiara: { timeZone: 'America/Merida', sections: {
        hero: { honoree: 'Victoria', date: '2027-12-11T19:00:00-06:00', location: 'Mérida, Yucatán' },
        message: { heading: 'Con pocas palabras', body: 'Cumplo quince años y quiero celebrarlos con quienes me han visto crecer.\n\nMe hará muy feliz que estés ahí.', hosts: 'Mis padres, Amalia Peón y Rodrigo Cervera, te invitan conmigo' },
        ceremony: { startsAt: '2027-12-11T19:00:00-06:00', venueName: 'Iglesia de Santa Lucía', address: 'Calle 60 núm. 471, Centro, Mérida, Yuc.' },
        reception: { startsAt: '2027-12-11T20:30:00-06:00', venueName: 'Quinta Marfil', address: 'Paseo de Montejo 512, Mérida, Yuc.', note: 'Cena a las nueve.' },
        dressCode: { title: 'Formal', description: 'Vestido de noche; guayabera o traje.', guidelines: ['Reservamos el marfil y el dorado.', 'Hay valet en la entrada.'] },
        gallery: gallery('tiara', 'gown', 'bouquet', 'cake'),
        closing: { heading: 'Te espero', body: 'Gracias por acompañarme en este día.', signature: 'Victoria' },
    } },
});
