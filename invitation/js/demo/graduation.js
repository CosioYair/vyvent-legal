/* Demonstrations of Graduación. Fictional people, dates and places. */
import { celebrationDemos } from './build.js?v=20270101a';

const photo = (name, alt) => ({ image: { source: 'demo', path: 'graduation-photos/' + name + '.jpg' }, alt });
const TASSEL = photo('tassel', 'Graduada de espaldas con su birrete');
const FRIENDS = photo('friends-sunset', 'Un grupo de amigos lanza sus birretes al atardecer');
const RED = photo('red-gown', 'Toga roja y diploma en la mano');
const LIBRARY = photo('library', 'Libreros iluminados con focos');
const BOOK = photo('open-book', 'Un libro y una libreta abiertos');
const ARCH = photo('academics', 'Tres graduadas de espaldas levantan sus birretes');
const FRIENDS_WIDE = photo('friends-sunset-wide', 'Siete amigos lanzan sus birretes al atardecer');
const CROWD_WIDE = photo('caps-crowd-wide', 'Una generación completa con birretes, vista desde arriba');
const LIBRARY_WIDE = photo('library-wide', 'Pasillo de una biblioteca');
const CAMPUS_WIDE = photo('campus-wide', 'Edificio principal de la universidad');
const BOOK_WIDE = photo('open-book-wide', 'Libros abiertos sobre un escritorio');
const DRAWING = { source: 'template', assetKey: 'hero-default' };

export default celebrationDemos('graduation', {
    timeZone: 'America/Mexico_City',
    sections: {
        hero: { eyebrow: '¡Me gradúo!', image: DRAWING, imageAlt: '' },
        message: { heading: 'Lo logramos' },
        countdown: { enabled: true, completedLabel: '¡Hoy me gradúo!' },
        ceremony: {},
        reception: { enabled: true },
        dressCode: { enabled: true },
        gallery: { enabled: true, items: [TASSEL, FRIENDS, LIBRARY, RED, ARCH, BOOK] },
        gifts: {
            enabled: true,
            intro: 'Que me acompañes ya es el regalo. Si quieres darme un empujón para lo que sigue, aquí hay dos ideas.',
            links: [
                { label: 'Mesa de regalos · Liverpool', url: 'https://mesaderegalos.liverpool.com.mx/' },
                { label: 'Lista de deseos · Amazon', url: 'https://www.amazon.com.mx/' },
            ],
        },
        closing: { enabled: true, heading: 'Gracias' },
    },
    interludeImages: { afterMessage: FRIENDS_WIDE, afterReception: CROWD_WIDE },
}, {
    graduation_diploma: {
        sections: {
            hero: {
                eyebrow: 'Con orgullo te invitamos a la graduación de', honoree: 'Ana Sofía Cárdenas', detail: 'Licenciatura en Derecho',
                date: '2027-06-19T17:00:00-06:00', location: 'Guanajuato, Guanajuato',
                image: { source: 'demo', path: 'graduation-photos/tassel.jpg' }, imageAlt: 'Graduada de espaldas con su birrete y la borla al aire',
            },
            message: { heading: 'Hágase constar', body: 'Que después de cinco años, incontables desvelos y más café del que conviene confesar, Ana Sofía terminó la carrera.\n\nNada de esto lo hizo sola. Por eso queremos que estés ahí cuando reciba su título.', hosts: 'Sus papás, Beatriz Montes y Rodolfo Cárdenas' },
            ceremony: { startsAt: '2027-06-19T17:00:00-06:00', venueName: 'Auditorio de la Escuela de Derecho', address: 'Lascuráin de Retana 40, Centro, Guanajuato, Guanajuato.', note: 'Las puertas cierran a las cinco en punto.' },
            reception: { startsAt: '2027-06-19T20:00:00-06:00', venueName: 'Casona de la Presa', address: 'Paseo de la Presa 118, Guanajuato, Guanajuato.', note: 'Cena, brindis y estudiantina.' },
            dressCode: { title: 'Formal', description: 'Traje oscuro y vestido largo o de cóctel.', guidelines: ['El callejón de llegada es empedrado: trae zapato cómodo.', 'Por la noche baja la temperatura, un abrigo no sobra.'] },
            closing: { heading: 'Doy fe', body: 'De que esta tarde no sería la misma sin ti. Gracias por acompañarme hasta aquí.', signature: 'Ana Sofía' },
        },
        interludeImages: { afterMessage: LIBRARY_WIDE, afterReception: CAMPUS_WIDE },
    },
    graduation_varsity: {
        sections: {
            hero: {
                eyebrow: 'Última salida al patio', honoree: 'Regina', detail: 'Generación 2027',
                date: '2027-07-02T18:00:00-06:00', location: 'Monterrey, Nuevo León',
                image: { source: 'demo', path: 'graduation-photos/academics-hero.jpg' }, imageAlt: 'Tres amigas de espaldas levantan sus birretes bajo un arco',
            },
            message: { heading: 'Se acabó la prepa', body: 'Tres años de tareas en el camión, de recreos larguísimos y de amigas que ya son familia.\n\nAntes de que cada quien agarre su camino, quiero una última noche con mi equipo completo. Y tú eres parte de él.', hosts: 'Con cariño: Regina y sus papás, Adriana y Gerardo' },
            ceremony: { startsAt: '2027-07-02T18:00:00-06:00', venueName: 'Gimnasio del Colegio Sierra Madre', address: 'Avenida Las Cumbres 2200, Cumbres, Monterrey, Nuevo León.', note: 'Nos sentamos en la grada izquierda.' },
            reception: { startsAt: '2027-07-02T20:30:00-06:00', venueName: 'Terraza La Huasteca', address: 'Calle Morones Prieto 415, Santa Catarina, Nuevo León.', note: 'Hamburguesas, música y pista hasta la una.' },
            dressCode: { title: 'Con tu chamarra puesta', description: 'Mezclilla, tenis limpios y los colores de la generación.', guidelines: ['Guinda, crema o mostaza.', 'Trae plumón: vamos a firmar todo.'] },
            closing: { heading: 'Nos vemos en la cancha', body: 'Gracias por echarme porras desde el primer día.', signature: 'Regina' },
        },
        interludeImages: { afterMessage: FRIENDS_WIDE, afterReception: CROWD_WIDE },
    },
    graduation_laurel: {
        sections: {
            hero: {
                eyebrow: 'Ceremonia de grado', honoree: 'Dra. Valentina Robles', detail: 'Doctorado en Biología',
                date: '2027-09-24T12:00:00-06:00', location: 'Ciudad de México',
                imageAlt: 'Un búho grabado en oro, de pie sobre un libro abierto',
            },
            message: { heading: 'Nueve años después', body: 'Empezó con una pregunta sobre los ajolotes y terminó en una tesis de trescientas páginas.\n\nEntre una cosa y otra estuvieron ustedes: los que preguntaron cómo iba, y los que aprendieron a no preguntar. Quiero celebrarlo con todos.', hosts: 'Valentina Robles Inclán' },
            ceremony: { startsAt: '2027-09-24T12:00:00-06:00', venueName: 'Aula Magna del Instituto de Biología', address: 'Circuito Exterior s/n, Coyoacán, Ciudad de México.', note: 'El examen es público y dura una hora.' },
            reception: { startsAt: '2027-09-24T15:00:00-06:00', venueName: 'Jardín Tlalpan', address: 'Calle Moneda 64, Centro de Tlalpan, Ciudad de México.', note: 'Comida larga y mezcal corto.' },
            dressCode: { title: 'Formal de día', description: 'Lino, traje claro o vestido midi.', guidelines: ['La comida es al aire libre y a la sombra.', 'Si te gana la emoción, trae pañuelo.'] },
            closing: { heading: 'A quienes sostienen', body: 'Detrás de cada grado hay una mesa puesta, una llamada a tiempo y alguien que creyó primero. Gracias.', signature: 'Valentina' },
        },
        interludeImages: { afterMessage: LIBRARY_WIDE, afterReception: BOOK_WIDE },
    },
    graduation_newspaper: {
        sections: {
            hero: {
                eyebrow: 'Última hora', honoree: 'Paulina Arriaga', detail: 'Es licenciada en Comunicación y ya hay fiesta',
                date: '2027-05-28T18:00:00-06:00', location: 'Puebla, Puebla',
                image: { source: 'demo', path: 'graduation-photos/cap-hand-hero.jpg' }, imageAlt: 'Una mano levanta un birrete frente a un edificio antiguo',
            },
            message: { heading: 'Lo dijo y lo cumplió', body: 'Fuentes cercanas a la familia confirman que Paulina entregó la tesis, imprimió los empastados y durmió ocho horas seguidas por primera vez en cuatro años.\n\nLa protagonista declaró que no piensa festejar sin ti y pidió a este medio que te lo hiciéramos saber.', hosts: 'Redacción: mamá Lourdes, papá Javier y Tomás, el hermano' },
            ceremony: { startsAt: '2027-05-28T18:00:00-06:00', venueName: 'Teatro del Complejo Universitario', address: 'Vía Atlixcáyotl 2299, San Andrés Cholula, Puebla.', note: 'Acceso desde las cinco y media.' },
            reception: { startsAt: '2027-05-28T20:30:00-06:00', venueName: 'Patio de los Azulejos', address: 'Calle 6 Sur 304, Centro Histórico, Puebla, Puebla.', note: 'Cemitas, mole y baile de cierre.' },
            dressCode: { title: 'Cóctel', description: 'Arreglados, pero capaces de bailar.', guidelines: ['El patio es de piedra: mejor tacón ancho.', 'Habrá fotógrafo de prensa. Prepara tu pose.'] },
            closing: { heading: 'Fe de erratas', body: 'Donde decía «no voy a terminar nunca», debe decir «gracias por no dejarme renunciar».', signature: 'Paulina' },
        },
        interludeImages: { afterMessage: CROWD_WIDE, afterReception: FRIENDS_WIDE },
    },
    graduation_boarding: {
        sections: {
            hero: {
                eyebrow: 'Pasajero con destino al futuro', honoree: 'Diego Armenta', detail: 'Ingeniería Aeronáutica',
                date: '2027-08-14T17:30:00-06:00', location: 'Querétaro, Querétaro',
                imageAlt: 'Un avión despega sobre las montañas al amanecer',
            },
            message: { heading: 'Señores pasajeros', body: 'Después de nueve semestres de turbulencia, este vuelo inicia su ascenso.\n\nAntes de cambiar de altitud quiero reunir a la tripulación que me trajo hasta aquí. Tu asiento ya está apartado.', hosts: 'Tu capitán, Diego, y toda la familia Armenta Solís' },
            countdown: { completedLabel: '¡Abordando!' },
            ceremony: { startsAt: '2027-08-14T17:30:00-06:00', venueName: 'Hangar Escuela de Aeronáutica', address: 'Carretera Estatal 200 kilómetro 22, Colón, Querétaro.', note: 'Llega media hora antes: el acceso es con registro.' },
            reception: { startsAt: '2027-08-14T20:00:00-06:00', venueName: 'Hacienda El Mirador', address: 'Camino a Bernal 78, Ezequiel Montes, Querétaro.', note: 'Cena, brindis y despegue de la pista de baile.' },
            dressCode: { title: 'Semiformal', description: 'Cómodo para un viaje largo.', guidelines: ['Equipaje de mano: ganas de bailar.', 'Hay estacionamiento, pero compartir coche es mejor plan.'] },
            closing: { heading: 'Gracias por volar conmigo', body: 'Sin ustedes en la torre de control no habría despegado.', signature: 'Diego' },
        },
        interludeImages: { afterMessage: CAMPUS_WIDE, afterReception: FRIENDS_WIDE },
    },
    graduation_caps: {
        sections: {
            hero: {
                eyebrow: '¡Por fin se gradúa!', honoree: 'Emilio', detail: 'Prepa 2024–2027',
                date: '2027-06-25T19:00:00-06:00', location: 'Guadalajara, Jalisco',
                imageAlt: 'Birretes de colores volando sobre bloques rojos, rosas, verdes y amarillos',
            },
            message: { heading: 'Contra todo pronóstico', body: 'Pasó mate. Pasó química. Pasó hasta educación física.\n\nAhora toca aventar el birrete tan alto como se pueda, y necesitamos testigos.', hosts: 'Invitan: Claudia, Óscar y la abuela Conchita' },
            ceremony: { startsAt: '2027-06-25T19:00:00-06:00', venueName: 'Explanada de la Preparatoria Colomos', address: 'Calle Alberta 1540, Colomos, Guadalajara, Jalisco.', note: 'Es al aire libre, trae gorra.' },
            reception: { startsAt: '2027-06-25T21:00:00-06:00', venueName: 'Casa de los Robledo', address: 'Calle Nebulosa 2817, Jardines del Bosque, Guadalajara, Jalisco.', note: 'Tacos, tornamesa y pastel a las once.' },
            dressCode: { title: 'Ven de color', description: 'Un solo color de pies a cabeza. Tú escoges cuál.', guidelines: ['El negro es del birrete.', 'Zapatos para brincar.'] },
            closing: { heading: '¡Al aire!', body: 'Gracias por cada aventón, cada torta y cada «tú puedes».', signature: 'Emilio' },
        },
        interludeImages: { afterMessage: FRIENDS_WIDE, afterReception: CROWD_WIDE },
    },
    graduation_blueprint: {
        sections: {
            hero: {
                eyebrow: 'Proyecto terminado', honoree: 'Julián Tovar', detail: 'Arquitectura',
                date: '2027-10-16T18:00:00-06:00', location: 'Mérida, Yucatán',
                imageAlt: 'Plano técnico de un birrete en despiece, con sus cotas',
            },
            message: { heading: 'Memoria descriptiva', body: 'Obra iniciada en agosto de 2022 y entregada, como toda obra, un poco después de lo prometido.\n\nMateriales: cartón batería, cúter, desvelo. Cimientos: ustedes. Falta solo la entrega oficial, y no se firma sin tu presencia.', hosts: 'Proyectó: Julián Tovar. Supervisaron: Leticia y Arturo' },
            ceremony: { startsAt: '2027-10-16T18:00:00-06:00', venueName: 'Patio Central de la Facultad de Arquitectura', address: 'Calle 50 por 57 s/n, Centro, Mérida, Yucatán.', note: 'Hay ventiladores, pero trae abanico.' },
            reception: { startsAt: '2027-10-16T20:30:00-06:00', venueName: 'Quinta Chuburná', address: 'Calle 21 número 104, Chuburná, Mérida, Yucatán.', note: 'Cena yucateca y trova.' },
            dressCode: { title: 'Guayabera y lino', description: 'Fresco, claro y sin corbata.', guidelines: ['Acabados naturales: algodón, lino, palma.', 'La pista es de pasta: suela lisa.'] },
            closing: { heading: 'Obra concluida', body: 'Gracias por sostener la estructura cuando yo no podía.', signature: 'Julián' },
        },
        interludeImages: { afterMessage: CAMPUS_WIDE, afterReception: BOOK_WIDE },
    },
    graduation_chalk: {
        sections: {
            hero: {
                eyebrow: 'Hoy no hay tarea, hay fiesta', honoree: 'Maestra Lupita', detail: 'Licenciatura en Educación Primaria',
                date: '2027-07-10T11:00:00-06:00', location: 'Oaxaca de Juárez, Oaxaca',
                imageAlt: 'Birrete, libro, foco y átomo dibujados con gis',
            },
            message: { heading: 'Pongan atención', body: 'De niña sentaba a sus muñecas en fila y les pasaba lista. Hoy Lupita es maestra de verdad.\n\nVen a celebrarla con nosotros. Sí cuenta para la calificación.', hosts: 'Con amor: su mamá Rosario, su tía Chela y sus sobrinos' },
            ceremony: { startsAt: '2027-07-10T11:00:00-06:00', venueName: 'Escuela Normal del Valle', address: 'Calzada Madero 812, Oaxaca de Juárez, Oaxaca.', note: 'Se pasa lista a las 10:45.' },
            reception: { startsAt: '2027-07-10T14:00:00-06:00', venueName: 'Salón Los Laureles', address: 'Calle Naranjos 205, Colonia Reforma, Oaxaca de Juárez, Oaxaca.', note: 'Mole negro, nieves y recreo largo.' },
            dressCode: { title: 'Uniforme libre', description: 'Ropa bonita y fresca, como de festival de primavera.', guidelines: ['Los niños son bienvenidos y hay mesa de dibujo.', 'Se permiten zapatos de baile.'] },
            closing: { heading: '¡A recreo!', body: 'Gracias por enseñarme antes de que yo enseñara a nadie.', signature: 'Lupita' },
        },
        interludeImages: { afterMessage: BOOK_WIDE, afterReception: LIBRARY_WIDE },
    },
});
