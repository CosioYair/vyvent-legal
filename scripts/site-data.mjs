/* What the site says about the product, in one place. The packages are the
 * app's (`apps/mobile/src/lib/eventPackages.ts`) and the prices the server's
 * catalog: when one changes there, it changes here. */
export const PACKAGES = [
  { slug: 'luna', name: 'Luna', guests: 30, price: 99, video: '30 segundos', space: 3, renewal: 49, sky: 'sky-luna', body: 'moon',
    tagline: 'Para celebrar con los tuyos, sin que falte nada.',
    includes: [
      { title: 'Invitación digital', detail: 'Más de 60 diseños para elegir' },
      { title: 'Control de acceso', detail: 'Pases con QR y escáner' },
      { title: 'Fotos para siempre', detail: 'El álbum de todos, completo' },
      { title: 'Videos de 30 segundos', detail: 'Por 3 años, y puedes extenderlos' },
      { title: 'Tus proveedores', detail: 'Música, foto y banquete' },
    ] },
  { slug: 'planeta', name: 'Planeta', guests: 150, price: 249, video: '2 minutos', space: 10, renewal: 199, sky: 'sky-planeta', body: 'planet',
    tagline: 'Para la fiesta que llevas meses planeando.',
    includes: [
      { title: 'Todo lo de Luna', detail: 'Invitación, acceso y proveedores' },
      { title: 'Fotos para siempre', detail: 'El álbum de todos, completo' },
      { title: 'Videos de hasta 2 minutos', detail: 'El brindis completo' },
      { title: 'Videos por 3 años', detail: 'Y puedes extenderlos' },
      { title: '10 GB para recuerdos', detail: 'Más del triple que Luna' },
    ] },
  { slug: 'galaxia', name: 'Galaxia', guests: 500, price: 499, video: '5 minutos', space: 20, renewal: 399, sky: 'sky-galaxia', body: 'galaxy',
    tagline: 'Para cuando vienen todos y nadie se quiere ir.',
    includes: [
      { title: 'Todo lo de Planeta', detail: 'Invitación, acceso y proveedores' },
      { title: 'Fotos para siempre', detail: 'El álbum de todos, completo' },
      { title: 'Videos de hasta 5 minutos', detail: 'El vals de principio a fin' },
      { title: 'Videos por 3 años', detail: 'Y puedes extenderlos' },
      { title: '20 GB para recuerdos', detail: 'El doble que Planeta' },
    ] },
];

/** What an active event can still get, each with its price: the app's "Paquete y
 *  espacio", charged by the server's catalog. */
export const GROWTH = {
  moves: [
    { from: 'Luna', to: 'Planeta', price: 149 },
    { from: 'Planeta', to: 'Galaxia', price: 249 },
    { from: 'Luna', to: 'Galaxia', price: 399 },
  ],
  space: { gb: 10, price: 299, max: 2 },
  bigRenewals: [{ gb: 30, price: 699 }, { gb: 40, price: 999 }],
};

/** What "para siempre" means: beside the packages, wherever they are shown. */
export const KEEPING = 'Tus fotos se guardan para siempre: mientras conserves el evento y Orbiventt siga en operación. Los videos, 3 años, y puedes extenderlos.';

export const STORES = {
  android: 'https://play.google.com/store/apps/details?id=com.vyvent.mobile',
  ios: 'https://apps.apple.com/mx/app/orbiventt/id6788249586',
};

/** The anchors people see and share (gallery and "pruébala"). */
export const SLUGS = {
  wedding: 'boda', quince: 'xv-anos', birthday: 'cumpleanos', carne_asada: 'carne-asada', baptism: 'bautizo',
  communion: 'primera-comunion', graduation: 'graduacion', baby_shower: 'baby-shower',
};
