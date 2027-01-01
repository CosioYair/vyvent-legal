/* What the site says about the product, in one place. The packages are the
 * app's (`apps/mobile/src/lib/eventPackages.ts`) and the prices the server's
 * catalog: when one changes there, it changes here. */
export const PACKAGES = [
  { slug: 'luna', name: 'Luna', guests: 30, price: 99, video: '30 segundos', space: 3, renewal: 49, sky: 'sky-luna', body: 'moon',
    includes: ['Invitación digital y acceso con QR', 'Fotos en alta calidad y clips de 30 segundos', 'Proveedores, y videos guardados por 3 años'] },
  { slug: 'planeta', name: 'Planeta', guests: 150, price: 249, video: '2 minutos', space: 10, renewal: 199, sky: 'sky-planeta', body: 'planet',
    includes: ['Todo lo de Luna', 'Videos de hasta 2 minutos', 'Más espacio para fotos y videos'] },
  { slug: 'galaxia', name: 'Galaxia', guests: 500, price: 499, video: '5 minutos', space: 20, renewal: 399, sky: 'sky-galaxia', body: 'galaxy',
    includes: ['Todo lo de Planeta', 'Videos de hasta 5 minutos', 'El mayor espacio para tu evento'] },
];

export const STORES = {
  android: 'https://play.google.com/store/apps/details?id=com.vyvent.mobile',
  ios: 'https://apps.apple.com/mx/app/orbiventt/id6788249586',
};

/** The anchors people see and share (gallery and "pruébala"). */
export const SLUGS = {
  wedding: 'boda', quince: 'xv-anos', birthday: 'cumpleanos', carne_asada: 'carne-asada', baptism: 'bautizo',
  communion: 'primera-comunion', graduation: 'graduacion', baby_shower: 'baby-shower',
};
