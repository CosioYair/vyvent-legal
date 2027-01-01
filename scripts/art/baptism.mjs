/* AUTHORING SCRIPT — artwork for the eight baptism designs.
 *
 *   node scripts/art/baptism.mjs
 *
 * Writes self-contained SVG into each design's own directory. The output is
 * committed; nothing at runtime runs this. Every scatter is seeded, so a re-run
 * reproduces the files. `hero-default.svg` is the source of `hero-default.jpg`. */
import './baptism-dove.mjs';
import './baptism-olive.mjs';
import './baptism-stained.mjs';
import './baptism-shell.mjs';
import './baptism-filigree.mjs';
import './baptism-cloud.mjs';
import './baptism-embroidery.mjs';
import './baptism-linen.mjs';
