/* Demonstrations of Baby shower. Fictional people, dates and places. */
import { celebrationDemos } from './build.js?v=20270101i';

const photo = (name) => ({ source: 'demo', path: 'baby-shower-photos/' + name + '.jpg' });
const DRAWN = { source: 'template', assetKey: 'hero-default' };
const TILES = {
    sneakers: 'Unas manos sostienen unos tenis de bebé frente al campo',
    teddy: 'Un oso de peluche junto a una canasta con una cobija tejida',
    'sheep-mobile': 'Un móvil de cuna con borregos de fieltro',
    'feet-blanket': 'Los pies de un recién nacido entre una toalla blanca',
    'socks-line': 'Calcetines de bebé tendidos en el jardín',
    crib: 'Un cuarto de bebé con cuna y caballito de tela',
    booties: 'Unos zapatitos tejidos junto a un peluche',
    lemonade: 'Vasos de limonada con rodajas de limón y flores amarillas',
};
const gallery = (...names) => ({ enabled: true, items: names.map((name) => ({ image: photo(name), alt: TILES[name] })) });
const BANDS = {
    'sunset-hands-wide': 'Dos personas entrelazan las manos sobre un vientre, a contraluz',
    'nursery-wide': 'Un cuarto con cuna de madera y ventanas al jardín',
    'crochet-wide': 'Unos zapatitos tejidos color coral sobre una banca',
    'basket-wide': 'Una canasta con cobija tejida y un oso de peluche',
};
const band = (name) => ({ image: photo(name), alt: BANDS[name] });
const place = (date, time, venueName, address, note) => ({ startsAt: date + 'T' + time + ':00-06:00', venueName, address, note });

export default celebrationDemos('baby_shower', {
    timeZone: 'America/Mexico_City',
    sections: {
        hero: { image: DRAWN },
        message: { heading: 'Ya casi llega' },
        countdown: { enabled: true, completedLabel: '¡Hoy es el baby shower!' },
        reception: { enabled: true },
        dressCode: { enabled: true },
        gallery: gallery('sneakers', 'booties', 'crib', 'teddy'),
        gifts: {
            enabled: true,
            intro: 'Tu compañía es lo que más nos importa. Si quieres traer algo, esto es lo que nos falta.',
            links: [
                { label: 'Mesa de regalos · Liverpool', url: 'https://mesaderegalos.liverpool.com.mx/' },
                { label: 'Lista de bebé · Amazon', url: 'https://www.amazon.com.mx/baby-reg/homepage', note: 'Los pañales de etapa 2 siempre hacen falta.' },
            ],
        },
        closing: { enabled: true, heading: 'Te esperamos' },
    },
    interludeImages: { afterMessage: band('basket-wide'), afterReception: band('sunset-hands-wide') },
}, {
    baby_shower_balloon: {
        sections: {
            hero: { eyebrow: '¡Vamos a ser tres!', honoree: 'Mariana y Diego', date: '2027-05-15T16:00:00-06:00', location: 'Valle de Bravo, Estado de México', image: photo('field-couple-hero'), imageAlt: 'Una pareja abrazada en un campo de flores al atardecer' },
            message: { heading: 'La aventura más grande', body: 'Hemos viajado mucho juntos, pero nunca a un lugar tan nuevo como este.\n\nAntes de que llegue quien nos va a cambiar el mapa, queremos pasar una tarde con las personas que siempre nos han dado cuerda.', hosts: 'Invitan las futuras abuelas, Lupita y Carmen' },
            ceremony: place('2027-05-15', '16:00', 'Jardín Los Encinos', 'Camino al Cerro Gordo 210, Avándaro, Valle de Bravo, Méx.', 'Hay lugar para estacionarse dentro del jardín.'),
            reception: place('2027-05-15', '18:30', 'Fogata y chocolate', 'En la terraza del mismo jardín', 'Nos quedamos hasta que haga frío.'),
            dressCode: { title: 'Ropa cómoda y un suéter', description: 'La tarde es al aire libre, sobre pasto, y refresca en cuanto baja el sol.', guidelines: ['Zapato bajo: el jardín tiene pendiente.', 'Trae escrito un consejo para los primeros meses.', 'Los niños son bienvenidos.'] },
            closing: { heading: 'Nos vemos arriba', body: 'Guarda la fecha y ven con ganas de reírte. Lo demás ya lo tenemos.', signature: 'Mariana y Diego' },
        },
    },
    baby_shower_stork: {
        sections: {
            hero: { eyebrow: 'Entrega especial para', honoree: 'Emilia', detail: 'Llega en agosto', date: '2027-07-10T17:00:00-06:00', location: 'Coyoacán, Ciudad de México' },
            message: { heading: 'Noticia de última hora', body: 'La cigüeña ya salió y trae buen viento.\n\nMientras llega, queremos juntarnos contigo a merendar, a adivinar a quién se va a parecer y a dejar listo su cuarto.', hosts: 'Sus papás, Regina y Tomás' },
            ceremony: place('2027-07-10', '17:00', 'Casa de la tía Chelo', 'Francisco Sosa 88, Santa Catarina, Coyoacán, CDMX', 'Toca fuerte: el timbre es de los de antes.'),
            reception: place('2027-07-10', '19:00', 'Tamales y atole', 'En el patio de la casa', 'Hay de rajas, de mole y de dulce.'),
            dressCode: { title: 'Trae una postal', description: 'Escríbele a Emilia una carta para que la lea cuando cumpla quince años.', guidelines: ['Puede ser una postal, una foto o una hoja de cuaderno.', 'Las guardaremos en una caja hasta 2042.', 'No hace falta venir de gala.'] },
            gallery: gallery('booties', 'feet-blanket', 'teddy', 'sneakers'),
            closing: { heading: 'Acuse de recibo', body: 'Confirma cuántos vienen para apartar tamales. Te mandamos un abrazo por correo aéreo.', signature: 'Regina y Tomás' },
        },
        interludeImages: { afterMessage: band('crochet-wide'), afterReception: band('basket-wide') },
    },
    baby_shower_moon: {
        sections: {
            hero: { eyebrow: 'Dulces sueños para', honoree: 'Noah', date: '2027-10-16T18:30:00-06:00', location: 'San Miguel de Allende, Guanajuato' },
            message: { heading: 'Antes de las desveladas', body: 'Dicen que en la luna vive un conejo que cuida a los que todavía no nacen.\n\nNosotros le hemos pedido mucho este año. Ven a darle las gracias con nosotros, en una noche tranquila, con velas y pan dulce.', hosts: 'Con amor, Abril y Santiago' },
            ceremony: place('2027-10-16', '18:30', 'Terraza Casa Nogal', 'Recreo 41, Zona Centro, San Miguel de Allende, Gto.', 'Llega antes de las siete para ver salir la luna.'),
            reception: place('2027-10-16', '20:00', 'Cena bajo las estrellas', 'En la misma terraza', 'Termina temprano; mamá necesita dormir.'),
            dressCode: { title: 'Abrigado y sin prisa', description: 'Vamos a estar al aire libre y sentados en cojines.', guidelines: ['Trae una manta ligera si eres friolento.', 'Si tocas algún instrumento, tráelo.', 'Deja el celular en silencio un ratito.'] },
            gallery: gallery('sheep-mobile', 'feet-blanket', 'booties', 'crib'),
            closing: { heading: 'Que descanses', body: 'Gracias por acompañarnos en esta espera. Esa noche brindamos con leche tibia.', signature: 'Abril y Santiago' },
        },
        interludeImages: { afterMessage: band('sunset-hands-wide'), afterReception: band('nursery-wide') },
    },
    baby_shower_forest: {
        sections: {
            hero: { eyebrow: 'Hay un nuevo habitante', honoree: 'Julián', date: '2027-04-24T12:00:00-06:00', location: 'Mazamitla, Jalisco' },
            message: { heading: 'Se oyen pasitos', body: 'El zorro barrió la entrada, el venado puso flores y el erizo prometió no abrazar a nadie.\n\nTodo está listo para recibir a Julián, y falta lo más importante: que vengas tú.', hosts: 'Sus papás, Fernanda y Ernesto' },
            ceremony: place('2027-04-24', '12:00', 'Cabaña El Oyamel', 'Camino a la Sierra del Tigre km 3, Mazamitla, Jal.', 'El último tramo es de terracería, pero pasa cualquier coche.'),
            reception: place('2027-04-24', '14:00', 'Comida en el claro', 'Mesas largas junto al arroyo', 'Sopa de hongos, trucha y pastel de zarzamora.'),
            dressCode: { title: 'Listo para el campo', description: 'Botas o tenis, y algo que se pueda ensuciar.', guidelines: ['Trae repelente y sombrero.', 'Cada quien va a pintar una piedra para el jardín de Julián.', 'Los perros educados también están invitados.'] },
            closing: { heading: 'Sigue el sendero', body: 'Ven con calma y con hambre. Aquí te esperamos todos, con y sin cola.', signature: 'Fernanda, Ernesto y Julián' },
        },
        interludeImages: { afterMessage: band('nursery-wide'), afterReception: band('basket-wide') },
    },
    baby_shower_popup: {
        sections: {
            hero: { eyebrow: 'Había una vez…', honoree: 'Lucía', date: '2027-09-04T16:30:00-06:00', location: 'Puebla, Puebla' },
            message: { heading: 'Capítulo uno', body: 'En una casa llena de libros, dos personas esperaban a alguien que todavía no sabía leer.\n\nLe apartaron un estante, le escogieron un nombre y mandaron llamar a sus amigos para empezar el cuento como se debe: con todos presentes.', hosts: 'Escriben esta historia Daniela y Marco' },
            ceremony: place('2027-09-04', '16:30', 'Librería La Escalera', 'Callejón de los Sapos 12, Centro Histórico, Puebla, Pue.', 'La fiesta es en el segundo piso; hay elevador.'),
            reception: place('2027-09-04', '18:00', 'Chocolate y cuentos', 'En la sala infantil', 'La abuela Tere va a leer en voz alta.'),
            dressCode: { title: 'Trae tu cuento favorito', description: 'En lugar de tarjeta, regálale a Lucía el libro que más te leyeron de niño.', guidelines: ['Escríbele una dedicatoria en la primera página.', 'No importa si está usado; mejor.', 'Ven disfrazado de personaje solo si te da la gana.'] },
            gallery: gallery('crib', 'teddy', 'booties', 'sheep-mobile'),
            closing: { heading: 'Y fueron muy felices', body: 'El final todavía no lo sabemos. El principio lo queremos escribir contigo.', signature: 'Daniela, Marco y Lucía' },
        },
        interludeImages: { afterMessage: band('nursery-wide'), afterReception: band('sunset-hands-wide') },
    },
    baby_shower_clothesline: {
        sections: {
            hero: { eyebrow: 'Ya lavamos su ropita', honoree: 'Paula y Andrés', date: '2027-03-13T13:00:00-06:00', location: 'Tlaquepaque, Jalisco', image: photo('hands-dots-hero'), imageAlt: 'Cuatro manos descansan sobre un vestido blanco de puntos' },
            message: { heading: 'Todo huele a jabón', body: 'Llevamos una semana doblando calcetines del tamaño de un dedo y no se nos quita la risa.\n\nVen a comer con nosotros al patio, a colgar la última cobija y a decirnos si vamos bien.', hosts: 'Paula, Andrés y la abuela Toña' },
            ceremony: place('2027-03-13', '13:00', 'Patio de la abuela Toña', 'Priv. Contreras Medellín 34, Centro, San Pedro Tlaquepaque, Jal.', 'Es la casa de la puerta verde.'),
            reception: place('2027-03-13', '15:30', 'Café de olla y juegos', 'Bajo el limonero', 'Hay premio para quien cambie un pañal más rápido.'),
            dressCode: { title: 'De domingo', description: 'Fresco y cómodo; a esa hora pega el sol en el patio.', guidelines: ['Trae una prenda chiquita para colgarla en el tendedero.', 'De 6 a 12 meses, que crecen rápido.', 'Sombrero o gorra, sin pena.'] },
            gallery: gallery('socks-line', 'booties', 'teddy', 'sneakers'),
            closing: { heading: 'Que no llueva', body: 'Y si llueve, metemos la ropa y seguimos adentro. Te esperamos.', signature: 'Paula y Andrés' },
        },
    },
    baby_shower_citrus: {
        sections: {
            hero: { eyebrow: 'Una fiesta dulce y fresca para', honoree: 'Renata', date: '2027-06-19T11:00:00-06:00', location: 'Mérida, Yucatán' },
            message: { heading: 'La vida nos dio limones', body: 'Y con este calor, ocho meses de panza y muchas ganas de verte, hicimos litros y litros de limonada.\n\nVen a desayunar tarde, a refrescarte y a celebrar que Renata ya casi llega.', hosts: 'Tus amigos, Ximena y Rodrigo' },
            ceremony: place('2027-06-19', '11:00', 'Quinta Los Azahares', 'Calle 21 núm. 108, Itzimná, Mérida, Yuc.', 'Hay alberca: trae traje de baño si se te antoja.'),
            reception: place('2027-06-19', '13:30', 'Panuchos y nieves', 'En el corredor de la quinta', 'La nieve de limón es de la receta de mi mamá.'),
            dressCode: { title: 'Colores de fruta', description: 'Amarillo, naranja, verde o lo más fresco que tengas.', guidelines: ['Bloqueador y abanico, por favor.', 'Evita el tacón: todo es jardín.', 'Las mejores fotos van a salir junto al puesto.'] },
            gallery: gallery('lemonade', 'socks-line', 'teddy', 'sneakers'),
            closing: { heading: 'Guárdate sed', body: 'Pasa por tu vaso en cuanto llegues. El brindis es a mediodía.', signature: 'Ximena, Rodrigo y Renata' },
        },
    },
    baby_shower_mobile: {
        sections: {
            hero: { eyebrow: 'Estamos esperando a', honoree: 'Leo', date: '2027-11-06T11:30:00-06:00', location: 'Monterrey, Nuevo León' },
            message: { heading: 'Todo en equilibrio', body: 'La cuna está armada (a la tercera), el móvil cuelga derecho y nosotros, más o menos.\n\nAcompáñanos a un almuerzo sencillo, con música bajita y la gente que queremos cerca de Leo.', hosts: 'Sofía y Julia' },
            ceremony: place('2027-11-06', '11:30', 'Estudio Barro', 'Padre Mier 1420, Obispado, Monterrey, N. L.', 'Entrada por la calle de atrás.'),
            reception: place('2027-11-06', '13:00', 'Taller de fieltro', 'En la mesa grande del estudio', 'Entre todos vamos a hacer la última pieza del móvil.'),
            dressCode: { title: 'Como te sientas bien', description: 'Vamos a cortar, coser y comer, no siempre en ese orden.', guidelines: ['Mangas que se puedan arremangar.', 'No necesitas saber coser.', 'Hay delantales para todos.'] },
            gallery: gallery('sheep-mobile', 'crib', 'feet-blanket', 'booties'),
            closing: { heading: 'Nos vemos pronto', body: 'Con que vengas, todo queda en su lugar.', signature: 'Sofía, Julia y Leo' },
        },
        interludeImages: { afterMessage: band('nursery-wide'), afterReception: band('basket-wide') },
    },
});
