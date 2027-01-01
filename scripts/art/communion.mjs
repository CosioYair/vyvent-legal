/* AUTHORING SCRIPT — artwork for the eight first communion invitations.
 *
 *   node scripts/art/communion.mjs [design ...]
 *
 * Writes self-contained SVG into each design's own directory. The output is
 * committed; nothing at runtime runs this. `hero-default.svg` is the source of
 * `hero-default.jpg`, which is what the page and the app use. */
const ALL = ['missal', 'altarpiece', 'candle', 'radiance', 'lilies', 'arch', 'rosary', 'crayon'];
for (const design of process.argv.length > 2 ? process.argv.slice(2) : ALL) await import(`./communion-${design}.mjs`);
