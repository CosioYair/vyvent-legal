/* Demonstrations of Cumpleaños. Fictional people, dates and places. */
import { celebrationDemos } from './build.js?v=20270101b';

const photo = (name, alt) => ({ image: { source: 'demo', path: 'birthday-photos/' + name + '.jpg' }, alt });
const cover = { source: 'template', assetKey: 'hero-default' };
const CONFETTI = photo('confetti-wide', 'Confeti de colores cayendo');
const PATIO = photo('patio-wide', 'Amigos reunidos en un patio con luces');
const RECORDS = photo('records-wide', 'Discos de vinilo y unos audífonos');
const CAKE = photo('cake-hero', 'Pastel rosa con un cono encima');
const BALLOONS = photo('balloons-hero', 'Globos de colores');
const FRIENDS = photo('friends', 'Tres amigas de espaldas con los brazos en alto');
const SPRINKLES = photo('sprinkles', 'Pastel cubierto de chispas de colores');
const TOAST = photo('toast', 'Manos brindando con copas');
const MOJITO = photo('mojito', 'Vaso con limón y hierbabuena');
const TABLE = photo('party-table', 'Mesa de fiesta con gorritos y platos de colores');
const POPCORN = photo('popcorn', 'Palomitas de maíz');
const RIBBON = photo('ribbon', 'Regalo con listón dorado');
const KIDS = { items: [TABLE, BALLOONS, SPRINKLES, RIBBON] };

export default celebrationDemos('birthday', {
    timeZone: 'America/Mexico_City',
    sections: {
        countdown: { enabled: true, completedLabel: '¡Hoy es la fiesta!' },
        reception: { enabled: true },
        dressCode: { enabled: true },
        gallery: { enabled: true, items: [SPRINKLES, FRIENDS, TOAST, RIBBON] },
        gifts: {
            enabled: true,
            intro: 'Que vengas ya es el regalo. Si quieres traer algo, aquí hay ideas.',
            links: [
                { label: 'Lista en Amazon', url: 'https://www.amazon.com.mx/' },
                { label: 'Mesa en Liverpool', url: 'https://mesaderegalos.liverpool.com.mx/' },
            ],
        },
        closing: { enabled: true },
    },
    interludeImages: { afterCountdown: CONFETTI },
}, {
    birthday_gift: {
        sections: {
            hero: { eyebrow: 'Este regalo es para ti', honoree: 'Valentina', detail: '30', date: '2027-04-10T17:00:00-06:00', location: 'Querétaro, Querétaro', image: { source: 'demo', path: 'birthday-photos/cake-hero.jpg' }, imageAlt: 'Pastel rosa con chispas de colores' },
            message: { heading: 'Ábrelo con cuidado', body: 'Adentro hay una tarde larga, pastel de tres pisos y toda la gente que quiero en el mismo jardín.\n\nSolo falta que vengas tú.', hosts: 'Valentina Arriaga' },
            ceremony: { startsAt: '2027-04-10T17:00:00-06:00', venueName: 'Jardín Los Membrillos', address: 'Camino a San Isidro 214, Querétaro, Querétaro.', note: 'Hay estacionamiento adentro.' },
            reception: { startsAt: '2027-04-10T20:00:00-06:00', venueName: 'La terraza', address: 'En el mismo jardín, subiendo la escalera.', note: 'Partimos el pastel y prendemos la bocina.' },
            dressCode: { title: 'Cómodo y con color', description: 'Es en pasto, así que mejor zapato bajo.', guidelines: ['Trae un suéter para la noche.', 'Los niños son bienvenidos.', 'Hay menú vegetariano, solo avísanos.'] },
            closing: { heading: 'Nos vemos en el jardín', body: 'Gracias por ser de esas personas que hacen que cumplir años dé gusto.', signature: 'Valentina' },
        },
    },
    birthday_number: {
        sections: {
            hero: { eyebrow: 'Cumple', honoree: 'Mateo', detail: '30', date: '2027-05-15T20:00:00-06:00', location: 'Ciudad de México', image: cover },
            message: { heading: 'Treinta, así de grande', body: 'Dicen que a los treinta uno ya se duerme temprano. Ese día no.\n\nVen a celebrar conmigo que llegué hasta aquí, y con quién.' },
            ceremony: { startsAt: '2027-05-15T20:00:00-06:00', venueName: 'Taller 27', address: 'Calle Doctor Lucio 27, Doctores, Ciudad de México.', note: 'La entrada es por el portón amarillo.' },
            reception: { startsAt: '2027-05-15T23:30:00-06:00', venueName: 'Tacos de madrugada', address: 'En el patio del taller.', note: 'Pastor hasta que se acabe el trompo.' },
            dressCode: { title: 'Un color, de pies a cabeza', description: 'Elige uno y ve por todo.', guidelines: ['Entre más encendido, mejor.', 'Zapatos para bailar.'] },
            gallery: { items: [FRIENDS, BALLOONS, TOAST, SPRINKLES] },
            closing: { heading: 'Treinta gracias', body: 'Una por cada año, y casi todas son para ustedes.', signature: 'Mateo' },
        },
        interludeImages: { afterCountdown: PATIO },
    },
    birthday_pinata: {
        sections: {
            hero: { eyebrow: '¡No quiero oro ni quiero plata!', honoree: 'Santi', detail: '7 años', date: '2027-02-13T13:00:00-06:00', location: 'Mérida, Yucatán', image: cover },
            message: { heading: 'Hay fiesta y hay piñata', body: 'Santi cumple siete y ya escogió la piñata más grande del mercado.\n\nTrae puntería y una bolsita, porque va a llover dulce.', hosts: 'Te invitan Lorena Canché y Julio Peraza' },
            ceremony: { startsAt: '2027-02-13T13:00:00-06:00', venueName: 'Casa de la abuela Chela', address: 'Calle 59 número 410, Centro, Mérida, Yucatán.', note: 'Hay sombra, aguas frescas y brincolín.' },
            reception: { startsAt: '2027-02-13T16:00:00-06:00', venueName: 'La hora de la piñata', address: 'En el patio, debajo del mango.', note: 'Primero los más chiquitos.' },
            dressCode: { title: 'Ropa para correr', description: 'Va a haber lodo, pastel y pintura.', guidelines: ['Zapatos cerrados.', 'Traje de baño para los chapoteaderos.', 'Gorra o sombrero.'] },
            gallery: KIDS,
            gifts: { intro: 'Lo más importante es que vengan. A Santi le gusta armar cosas y los libros de animales.' },
            closing: { heading: '¡Dale, dale, dale!', body: 'No pierdas el tino. Aquí te esperamos.', signature: 'Santi' },
        },
    },
    birthday_cinema: {
        sections: {
            hero: { eyebrow: 'Función especial', honoree: 'Fernanda', detail: '40', date: '2027-10-09T19:30:00-06:00', location: 'Guadalajara, Jalisco', image: { source: 'demo', path: 'birthday-photos/smile-hero.jpg' }, imageAlt: 'La festejada sonríe' },
            message: { heading: 'Basada en hechos reales', body: 'Cuarenta años de rodaje, un elenco enorme y ninguna escena cortada.\n\nEste sábado se estrena la segunda parte, y tú sales.', hosts: 'Producida por su familia y sus amigas de toda la vida' },
            ceremony: { startsAt: '2027-10-09T19:30:00-06:00', venueName: 'Cineclub La Moderna', address: 'Avenida Vallarta 1180, Americana, Guadalajara, Jalisco.', note: 'La función empieza puntual, con cortos caseros.' },
            reception: { startsAt: '2027-10-09T21:00:00-06:00', venueName: 'El vestíbulo', address: 'Planta baja del mismo cine.', note: 'Cena, brindis y pista.' },
            dressCode: { title: 'De alfombra roja', description: 'Como si te fueran a tomar la foto del año.', guidelines: ['Brillos, lentejuela o corbata de moño.', 'También se vale venir de tu película favorita.'] },
            gallery: { items: [POPCORN, TOAST, FRIENDS, SPRINKLES] },
            closing: { heading: 'Continuará', body: 'Gracias por no salirse antes de los créditos.', signature: 'Fernanda' },
        },
        interludeImages: { afterCeremony: PATIO },
    },
    birthday_dino: {
        sections: {
            hero: { eyebrow: '¡Una fiesta enorme!', honoree: 'Emilia', detail: '5 años', date: '2027-03-13T12:00:00-06:00', location: 'Xalapa, Veracruz', image: cover },
            message: { heading: 'Exploradores, atención', body: 'Se encontraron huellas gigantes en el jardín y todas llevan al pastel.\n\nEmilia cumple cinco y necesita un equipo valiente para seguirlas.', hosts: 'Sus papás, Daniela y Tomás' },
            ceremony: { startsAt: '2027-03-13T12:00:00-06:00', venueName: 'Jardín El Helechal', address: 'Camino a Coatepec kilómetro 4, Xalapa, Veracruz.', note: 'La expedición sale a las 12:30 en punto.' },
            reception: { startsAt: '2027-03-13T15:00:00-06:00', venueName: 'Pastel y nido de dulces', address: 'Bajo la carpa grande.', note: 'Cada explorador se lleva su huevo.' },
            dressCode: { title: 'De explorador', description: 'Botas, chaleco y ganas de ensuciarse.', guidelines: ['Trae sombrero o gorra.', 'Repelente, que hay selva de verdad.', 'Se aceptan colas de dinosaurio.'] },
            gallery: KIDS,
            gifts: { intro: 'Emilia colecciona libros y todo lo que ruja.' },
            closing: { heading: '¡Nos vemos en la selva!', body: 'Sigue las huellas y no despiertes al grande.', signature: 'Emilia' },
        },
    },
    birthday_rocket: {
        sections: {
            hero: { eyebrow: 'Misión cumpleaños', honoree: 'Leo', detail: '6 años', date: '2027-08-14T11:00:00-06:00', location: 'Puebla, Puebla', image: cover },
            message: { heading: 'Se busca tripulación', body: 'El comandante Leo cumple seis vueltas al Sol y prepara su siguiente despegue.\n\nNecesita astronautas con buen apetito y cero miedo a la gravedad.', hosts: 'Control de misión: Paola y Andrés' },
            ceremony: { startsAt: '2027-08-14T11:00:00-06:00', venueName: 'Salón Base Lunar', address: 'Calle 31 Poniente 1504, Puebla, Puebla.', note: 'Abordaje 15 minutos antes.' },
            reception: { startsAt: '2027-08-14T14:00:00-06:00', venueName: 'Aterrizaje y pastel', address: 'En el comedor del salón.', note: 'Con lluvia de estrellas de chocolate.' },
            dressCode: { title: 'Traje espacial o tenis', description: 'Lo que te deje brincar.', guidelines: ['Calcetines para la zona de gravedad cero.', 'Los cascos de cartón son bienvenidos.'] },
            gallery: KIDS,
            gifts: { intro: 'A Leo le encanta armar cosas y mirar el cielo.' },
            closing: { heading: 'Cambio y fuera', body: 'Gracias por viajar con nosotros. Vuelve pronto a la Tierra.', signature: 'Comandante Leo' },
        },
    },
    birthday_neon: {
        sections: {
            hero: { eyebrow: 'Esta noche no se duerme', honoree: 'Rodrigo', detail: '35', date: '2027-09-18T21:00:00-06:00', location: 'Monterrey, Nuevo León', image: cover },
            message: { heading: 'La casa invita', body: 'Cerramos el bar para nosotros: buena música, tragos fríos y los de siempre.\n\nLlega con sed y quédate hasta que apaguen el letrero.' },
            ceremony: { startsAt: '2027-09-18T21:00:00-06:00', venueName: 'Bar La Clandestina', address: 'Calle Morelos 820, Barrio Antiguo, Monterrey, Nuevo León.', note: 'Toca el timbre, la puerta no tiene letrero.' },
            reception: { startsAt: '2027-09-19T01:00:00-06:00', venueName: 'Hot dogs del Güero', address: 'En la esquina, a media cuadra.', note: 'La tradición es la tradición.' },
            dressCode: { title: 'De noche', description: 'Negro, cuero, brillo o lo que te haga sentir invencible.', guidelines: ['Mayores de edad, trae tu identificación.', 'Deja el coche en casa.'] },
            gallery: { items: [MOJITO, TOAST, FRIENDS, SPRINKLES] },
            gifts: { intro: 'Nada de regalos. Si insistes, invita una ronda.', links: [{ label: 'Invitar una ronda', url: 'https://www.mercadopago.com.mx/' }] },
            closing: { heading: 'Última llamada', body: 'Gracias por tantas noches buenas. Vamos por otra.', signature: 'Rodrigo' },
        },
        interludeImages: { afterCountdown: PATIO },
    },
    birthday_vinyl: {
        sections: {
            hero: { eyebrow: 'Edición de aniversario', honoree: 'Carolina', detail: '45 años de éxitos', date: '2027-06-19T18:00:00-06:00', location: 'León, Guanajuato', image: { source: 'demo', path: 'birthday-photos/denim-hero.jpg' }, imageAlt: 'La festejada con chamarra de mezclilla' },
            message: { heading: 'Lado A', body: 'Suena la primera canción y ya están todos en la sala, como cuando poníamos los discos de mi papá.\n\nEsa es la fiesta que quiero: la misma música, la misma gente y mucho espacio para bailar.', hosts: 'Carolina Ibarra' },
            ceremony: { startsAt: '2027-06-19T18:00:00-06:00', venueName: 'Casa Tornamesa', address: 'Calle Pedro Moreno 316, Centro, León, Guanajuato.', note: 'Trae un disco que te guste y lo ponemos.' },
            reception: { startsAt: '2027-06-19T21:00:00-06:00', venueName: 'Lado B: la pista', address: 'En el patio de atrás.', note: 'De las 9 en adelante, solo para bailar.' },
            dressCode: { title: 'Acampanado', description: 'Terciopelo, estampados y cuellos grandes.', guidelines: ['Entre más setentero, mejor.', 'Plataformas bajo tu propio riesgo.'] },
            gallery: { items: [FRIENDS, TOAST, SPRINKLES, MOJITO] },
            closing: { heading: 'Otra, otra', body: 'Gracias por ser la mejor canción de cada año.', signature: 'Carolina' },
        },
        interludeImages: { afterCountdown: RECORDS },
    },
});
