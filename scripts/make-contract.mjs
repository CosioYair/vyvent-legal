/**
 * Rewrites the list inside `invitation/templates/CONTRACT.json` from the web
 * registry (the first of the three axes), and the digest this repository pins.
 * Then, in the app: `node apps/mobile/scripts/sync-invitation-templates.mjs`.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, listTemplates } from '../invitation/js/registry.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = join(ROOT, 'invitation', 'templates', 'CONTRACT.json');
const SUITE = join(ROOT, 'scripts', '__tests__', 'invitation.test.mjs');
const before = JSON.parse(readFileSync(FILE, 'utf8'));
const lost = before.templates.filter((t) => !listTemplates().some((n) => n.id === t.id));
if (lost.length) throw new Error('a contracted design disappeared: ' + lost.map((t) => t.id).join(', '));

const json = JSON.stringify({
  ...before,
  categories: Object.keys(CATEGORIES),
  templates: listTemplates().map((t) => ({
    id: t.id, categoryKey: t.categoryKey, templateKey: t.templateKey, templateVersion: t.templateVersion,
    contractVersion: t.contractVersion, label: t.label, assetDir: t.stylesheet.split('/')[0],
  })),
}, null, 2) + '\n';
writeFileSync(FILE, json);
const sha = createHash('sha256').update(json, 'utf8').digest('hex');
writeFileSync(SUITE, readFileSync(SUITE, 'utf8').replace(/(CONTRACT_SHA256 =\s*')[0-9a-f]{64}/, `$1${sha}`));
console.log(`${listTemplates().length} designs; contract ${sha.slice(0, 12)}`);
