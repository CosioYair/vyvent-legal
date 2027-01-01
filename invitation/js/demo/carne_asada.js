/* Demonstrations of Carne asada. Fictional people, dates and places. */
import { celebrationDemos } from './build.js?v=20270101f';

const photo = (name) => ({ source: 'demo', path: 'carne-asada-photos/' + name + '.jpg' });
const ART = { source: 'template', assetKey: 'hero-default' };
const TILE = {
    steaks: { image: photo('steaks'), alt: 'Cortes marinados sobre la parrilla' },
    flames: { image: photo('flames'), alt: 'Unas pinzas voltean la carne sobre las llamas' },
    friends: { image: photo('friends'), alt: 'Amigos comiendo en el jardín' },
    lime: { image: photo('lime'), alt: 'Una mano exprime limón sobre los tacos' },
    sliced: { image: photo('sliced'), alt: 'Carne recién rebanada en la tabla' },
    plate: { image: photo('plate'), alt: 'Plato de carne asada con salsas y tortillas' },
};
const tiles = (...names) => ({ items: names.map((name) => TILE[name]) });
const BAND = {
    fire: { image: photo('fire-wide'), alt: 'La carne en el asador entre las llamas' },
    table: { image: photo('table-wide'), alt: 'Una mesa larga de madera llena de comida' },
    toast: { image: photo('toast-wide'), alt: 'Dos botellas brindan frente al atardecer' },
    tacos: { image: photo('tacos-wide'), alt: 'Tacos con cebolla y cilantro' },
};

export default celebrationDemos('carne_asada', {
    timeZone: 'America/Mexico_City',
    sections: {
        hero: {
            eyebrow: '¡Ya está el carbón!',
            honoree: 'La asada de Beto',
            date: '2027-05-15T14:00:00-06:00',
            location: 'Colonia Las Fuentes, Zapopan',
            image: ART,
        },
        message: {
            heading: 'Cáele a la casa',
            body: 'Hace mucho que no nos juntamos y ya no hay pretexto.\n\nNosotros ponemos la carne, el carbón y la música. Tú trae hambre.',
            hosts: 'Te esperan Beto, Lupita y los niños',
        },
        countdown: { enabled: true, completedLabel: '¡Hoy se prende el asador!' },
        ceremony: {
            startsAt: '2027-05-15T14:00:00-06:00',
            venueName: 'Casa de Beto y Lupita',
            address: 'Calle Mezquite 214, colonia Las Fuentes, Zapopan, Jalisco.',
            note: 'Es el portón verde. Si no contestamos, es que estamos en el asador: pásale.',
        },
        reception: {
            enabled: true,
            startsAt: '2027-05-15T19:00:00-06:00',
            venueName: 'La sobremesa',
            address: 'En el mismo patio, ya con chamarra.',
            note: 'Café de olla, dominó y las historias de siempre.',
        },
        dressCode: {
            enabled: true,
            title: 'Con esto quedamos completos',
            description: 'Que cada quien traiga algo y así nadie se la pasa cocinando.',
            guidelines: ['Tu silla plegable, por si no alcanzan.', 'Hielo, nunca sobra.', 'Suéter: en la noche refresca.'],
        },
        gallery: { enabled: true, ...tiles('steaks', 'friends', 'lime', 'sliced') },
        gifts: {
            enabled: true,
            intro: 'Vamos a cooperar para la carne. Avísale a Lupita cuánto pones y qué traes.',
            links: [{ label: 'Lista de quién trae qué', url: 'https://docs.google.com/spreadsheets/' }],
        },
        closing: {
            enabled: true,
            heading: 'Aquí nos vemos',
            body: 'Llega temprano: los primeros tacos son los mejores.',
            signature: 'La familia de Beto',
        },
    },
    interludeImages: {},
}, {
    carne_asada_loteria: {
        sections: {
            hero: { eyebrow: '¡Corre y se va con…', honoree: 'Los Rivera', date: '2027-05-15T14:00:00-06:00', location: 'Zapopan, Jalisco', imageAlt: 'Carta de lotería: un compadre de sombrero junto al asador' },
            message: { heading: '¡Se armó la buena!', body: 'Ya salió el carbón, ya salió la salsa y ya salió la hielera. En la tabla solo faltas tú.\n\nVente a comer con nosotros y a jugar unas cuantas, que esta vez sí hay premio.', hosts: 'Tere y Chuy Rivera, con toda la palomilla' },
            ceremony: { venueName: 'Casa de los Rivera', address: 'Calle Mezquite 214, colonia Las Fuentes, Zapopan, Jalisco.', note: 'Es el portón verde. Pásale hasta el patio.' },
            reception: { venueName: 'La lotería', note: 'Se juega con frijolitos y a peso la tabla. El que haga trampa lava los platos.' },
            dressCode: { title: 'La hielera se llena entre todos', guidelines: ['Hielo, dos bolsas por familia.', 'Refrescos o lo que tomes.', 'Cambio en monedas para la lotería.'] },
            gallery: tiles('steaks', 'lime', 'friends', 'sliced'),
            gifts: { intro: 'De a 150 pesos por adulto; los niños no pagan. Apúntate en la lista con Tere.' },
            closing: { heading: '¡Buenas!', body: 'El primero que llegue escoge tabla.', signature: 'Los Rivera' },
        },
        interludeImages: { afterCeremony: BAND.fire },
    },
    carne_asada_grill: {
        sections: {
            hero: { eyebrow: 'Ya prendí el carbón', honoree: 'La asada de Beto', date: '2027-03-20T19:30:00-06:00', location: 'San Nicolás, Nuevo León', imageAlt: 'La parrilla vista desde arriba: un T-bone, arrachera, elote y cebollitas sobre las brasas' },
            message: { heading: 'La carne no espera', body: 'Llevo dos días marinando la arrachera y contándole a todos que esta vez sí me va a quedar.\n\nVen a comprobarlo. Hay corte grueso, cebollitas, queso fundido y lugar junto al fuego.', hosts: 'Invita Beto Garza. Supervisa su suegro.' },
            countdown: { completedLabel: '¡Hoy se destapa el asador!' },
            ceremony: { startsAt: '2027-03-20T19:30:00-06:00', venueName: 'La terraza de Beto', address: 'Privada Los Encinos 58, San Nicolás de los Garza, Nuevo León.', note: 'La carne sale a las ocho y media en punto. Bueno, casi.' },
            reception: { startsAt: '2027-03-20T22:30:00-06:00', venueName: 'Las últimas brasas', address: 'Ahí mismo, alrededor del fuego.', note: 'Con lo que quede de carbón hacemos quesadillas.' },
            dressCode: { title: 'Yo pongo el fuego', description: 'Lo demás lo armamos entre todos.', guidelines: ['Tu corte favorito, si te gusta en especial.', 'Una botana para mientras.', 'Ropa que pueda oler a humo.'] },
            gallery: tiles('flames', 'steaks', 'sliced', 'plate'),
            gifts: { intro: 'Si prefieres cooperar en lugar de cargar bolsas, mándale a Beto y él compra.' },
            closing: { heading: 'Término medio', body: 'Si la quieres bien cocida también te queremos, pero avísame antes.', signature: 'Beto, el del asador' },
        },
        interludeImages: { afterMessage: BAND.fire },
    },
    carne_asada_cooler: {
        sections: {
            hero: { eyebrow: 'Bien fría y bien acompañada', honoree: 'La Hielera de Toño', date: '2027-07-10T13:00:00-06:00', location: 'Boca del Río, Veracruz', imageAlt: 'Botellas entre hielo y rebanadas de limón' },
            message: { heading: 'Hace un calor…', body: 'De esos que solo se quitan con los pies en el agua y algo helado en la mano.\n\nEl asador va a estar prendido desde la una y la hielera, llena desde la víspera.', hosts: 'Invitan Toño y Maricarmen' },
            countdown: { completedLabel: '¡Hoy se destapa!' },
            ceremony: { startsAt: '2027-07-10T13:00:00-06:00', venueName: 'La alberca de Toño', address: 'Calle Pargo 37, fraccionamiento Costa de Oro, Boca del Río, Veracruz.', note: 'Hay sombra, regadera y estacionamiento en la calle.' },
            reception: { startsAt: '2027-07-10T18:00:00-06:00', venueName: 'Se baja el sol', address: 'Del lado del jardín.', note: 'Nieves de limón y son jarocho hasta que aguante la bocina.' },
            dressCode: { title: 'Traje de baño y chanclas', description: 'Para la hielera, lo que gustes tomar.', guidelines: ['Una bolsa de hielo.', 'Limones, siempre faltan.', 'Toalla y bloqueador.'] },
            gallery: tiles('friends', 'lime', 'plate', 'steaks'),
            gifts: { intro: 'Hacemos coperacha para la carne y el hielo. Entre más seamos, menos toca.' },
            closing: { heading: '¡Salud!', body: 'Si tomas no manejes: en la casa hay hamacas para todos.', signature: 'Toño y Maricarmen' },
        },
        interludeImages: { afterCeremony: BAND.toast },
    },
    carne_asada_rotulo: {
        sections: {
            hero: { eyebrow: '¡Pásele, pásele!', honoree: 'Taquiza en casa de Nacho', date: '2027-04-24T15:00:00-06:00', location: 'Iztapalapa, Ciudad de México', imageAlt: 'Rótulo de un bistec con sombrero y bigote entre llamas' },
            message: { heading: 'Hay de todo', body: 'De bistec, de arrachera, de longaniza y campechanos. Con copia, con verdura y con harta salsa.\n\nNo se cobra, no se fía y no se acepta un no.', hosts: 'Atiende Nacho en persona. Cobra Chela, pero en abrazos.' },
            countdown: { completedLabel: '¡Hoy sí hay tacos!' },
            ceremony: { startsAt: '2027-04-24T15:00:00-06:00', venueName: 'El patio de Nacho', address: 'Calle Jacarandas 88, colonia San Miguel, Iztapalapa, Ciudad de México.', note: 'Donde veas la lona amarilla y a la gente formada.' },
            reception: { startsAt: '2027-04-24T18:30:00-06:00', venueName: 'El postre', address: 'En la mesa del fondo.', note: 'Gelatina de mosaico, café y cumbias.' },
            dressCode: { title: 'Hambre, sobre todo', description: 'Y si quieres quedar bien, algo de esto:', guidelines: ['Tortillas recién hechas.', 'Tu salsa, la que pica de verdad.', 'Refresco grande para compartir.'] },
            gallery: tiles('lime', 'sliced', 'plate', 'steaks'),
            gifts: { intro: 'La vaquita ya empezó. Con lo que gustes cooperar está bien.' },
            closing: { heading: '¡Provecho!', body: 'Si te vas sin comer, aquí no fue.', signature: 'Nacho y Chela' },
        },
        interludeImages: { afterMessage: BAND.tacos },
    },
    carne_asada_norte: {
        timeZone: 'America/Hermosillo',
        sections: {
            hero: { eyebrow: 'Gran carne asada', honoree: 'Los Cantú Bojórquez', date: '2027-10-16T16:00:00-07:00', location: 'Rancho El Palo Verde, Hermosillo', image: photo('toast-hero'), imageAlt: 'Dos botellas brindan frente al sol del atardecer' },
            message: { heading: 'Puro norte', body: 'Carne de Sonora, tortillas sobaqueras y un acordeón que no se cansa.\n\nQueremos ver a toda la plebe junta otra vez, como cuando vivía el abuelo.', hosts: 'Invitan los hermanos Cantú Bojórquez' },
            countdown: { completedLabel: '¡Hoy es el baile!' },
            ceremony: { startsAt: '2027-10-16T16:00:00-07:00', venueName: 'Rancho El Palo Verde', address: 'Carretera a Bahía de Kino kilómetro 22, Hermosillo, Sonora.', note: 'Al pasar el puente, a mano derecha. Son dos kilómetros de terracería.' },
            reception: { startsAt: '2027-10-16T20:00:00-07:00', venueName: 'El baile', address: 'En el corral grande, bajo los focos.', note: 'Toca el grupo de los primos hasta que salga el sol.' },
            dressCode: { title: 'Botas y sombrero', description: 'El que no traiga, baila igual.', guidelines: ['Silla o hielera donde sentarte.', 'Leña de mezquite, si tienes.', 'Chamarra para la madrugada.'] },
            gallery: tiles('flames', 'sliced', 'steaks', 'friends'),
            gifts: { intro: 'Cada familia pone un kilo de carne o su parte para la música.' },
            closing: { heading: 'Allá los vemos', body: 'Traigan ganas de bailar y no hagan planes para el domingo.', signature: 'Los Cantú' },
        },
        interludeImages: { afterReception: BAND.toast },
    },
    carne_asada_gingham: {
        sections: {
            hero: { eyebrow: 'La mesa ya está puesta', honoree: 'Domingo con los abuelos', date: '2027-02-21T14:00:00-06:00', location: 'Atlixco, Puebla', image: photo('plate-hero'), imageAlt: 'Un plato de carne asada con salsas y tortillas' },
            message: { heading: 'Hijos, nietos y colados', body: 'Su abuela ya sacó el mantel bueno y yo ya limpié el asador.\n\nVengan todos a comer, sin prisa y sin teléfonos en la mesa. Hacen falta las risas en esta casa.', hosts: 'Con cariño, los abuelos Conchita y Rubén' },
            countdown: { completedLabel: '¡Hoy comemos juntos!' },
            ceremony: { startsAt: '2027-02-21T14:00:00-06:00', venueName: 'La casa de los abuelos', address: 'Calle 5 Norte 12, Centro, Atlixco, Puebla.', note: 'Se come a las dos y media. La sopa no espera a nadie.' },
            reception: { startsAt: '2027-02-21T17:00:00-06:00', venueName: 'Café y pan dulce', address: 'En el corredor, junto a las macetas.', note: 'Traigan fotos viejas: vamos a armar el álbum.' },
            dressCode: { title: 'Solo si quieren', description: 'La abuela dice que con venir basta, pero siempre se acepta:', guidelines: ['El postre que mejor les sale.', 'Trastes para llevarse el itacate.', 'Una foto antigua de la familia.'] },
            gallery: tiles('plate', 'friends', 'lime', 'steaks'),
            gifts: { intro: 'No se coopera, que para eso son los abuelos. Si insisten, traigan flores para la mesa.' },
            closing: { heading: 'Siempre hay lugar', body: 'Donde comen diez comen veinte. Solo avisen para poner más frijoles.', signature: 'Los abuelos' },
        },
        interludeImages: { afterMessage: BAND.table },
    },
    carne_asada_butcher: {
        sections: {
            hero: { eyebrow: 'Pedido especial para ti', honoree: 'Parrillada en lo de Memo', date: '2027-06-05T15:00:00-06:00', location: 'Colonia Obrera, León', imageAlt: 'Lámina con los cortes de la res para asar' },
            message: { heading: 'Va por kilo', body: 'Tres kilos de rib eye, dos de arrachera, uno de chorizo y los amigos que quepan.\n\nTodo fresco, todo de confianza y todo para este sábado.', hosts: 'Despacha: Memo Aldana' },
            countdown: { completedLabel: '¡Hoy se despacha!' },
            ceremony: { startsAt: '2027-06-05T15:00:00-06:00', venueName: 'La azotea de Memo', address: 'Calle Tenería 140, colonia Obrera, León, Guanajuato.', note: 'Cuarto piso sin elevador. Vale la pena.' },
            reception: { startsAt: '2027-06-05T19:30:00-06:00', venueName: 'Segundo corte', address: 'Misma azotea, ya con foquitos.', note: 'Mezcal, guitarra y lo que haya quedado en la tabla.' },
            dressCode: { title: 'Lista del mandado', description: 'Tacha lo que vas a traer y avisa.', guidelines: ['Aguacates maduros, cinco.', 'Carbón de mezquite, una bolsa.', 'Pan para el que no come tortilla.'] },
            gallery: tiles('sliced', 'steaks', 'flames', 'lime'),
            gifts: { intro: 'Sale en 220 por persona con todo y salsas. Se paga antes para comprar buena carne.' },
            closing: { heading: 'Gracias por su preferencia', body: 'No se aceptan devoluciones, pero sí repeticiones.', signature: 'Memo' },
        },
        interludeImages: { afterCeremony: BAND.fire },
    },
    carne_asada_match: {
        sections: {
            hero: { eyebrow: 'Primero la carne, luego el partido', honoree: 'Asada y Clásico', date: '2027-08-28T17:00:00-06:00', location: 'Colonia Narvarte, Ciudad de México', imageAlt: 'Un asador encendido en el punto penal de un estadio de noche' },
            message: { heading: 'Alineación confirmada', body: 'Paco en el asador, Lalo en las salsas y tú en el sillón de enfrente.\n\nHay pantalla grande, botana de sobra y una sola regla: el que pierda recoge.', hosts: 'Convoca el director técnico, Paco Luna' },
            countdown: { completedLabel: '¡Hoy se juega!' },
            ceremony: { startsAt: '2027-08-28T17:00:00-06:00', venueName: 'Estadio Casa de Paco', address: 'Calle Uxmal 301, colonia Narvarte, Ciudad de México.', note: 'La carne sale a las seis; el silbatazo es a las siete.' },
            reception: { startsAt: '2027-08-28T21:15:00-06:00', venueName: 'Tiempo extra', address: 'En el mismo patio.', note: 'Repetición de los goles y penales con portería de cubetas.' },
            dressCode: { title: 'Ponte la camiseta', description: 'La tuya, la que sea. Aquí se respeta.', guidelines: ['Botana para el medio tiempo.', 'Tu bebida para la hielera.', 'Buen perder.'] },
            gallery: tiles('steaks', 'friends', 'flames', 'plate'),
            gifts: { intro: 'La entrada son cien pesos para la carne. Se paga en taquilla, o sea, con Paco.' },
            closing: { heading: 'Silbatazo inicial', body: 'Llega antes de que se llenen las gradas.', signature: 'Paco y la banca' },
        },
        interludeImages: { afterReception: BAND.toast },
    },
});
