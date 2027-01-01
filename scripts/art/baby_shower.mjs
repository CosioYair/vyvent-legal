/* AUTHORING SCRIPT — artwork for the eight baby shower designs.
 *
 *   node scripts/art/baby_shower.mjs            (all)
 *   node scripts/art/baby_shower.mjs moon popup (some)
 *
 * Writes self-contained SVG into each design's own directory. The output is
 * committed; nothing at runtime runs this. `hero-default.svg` is the authoring
 * source of `hero-default.jpg`, which is what the page and the app use. */
import * as sky from './baby_shower-sky.mjs';
import * as land from './baby_shower-land.mjs';

const all = { ...sky, ...land };
const asked = process.argv.slice(2);
for (const name of Object.keys(all).filter((k) => k.endsWith('Art'))) if (!asked.length || asked.includes(name.slice(0, -3))) all[name]();
