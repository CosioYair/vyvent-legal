/* "Pruébala con tu nombre": a demonstration wearing the visitor's own name and
 * date, inside the landing page.
 *
 * The values travel in this tab's sessionStorage, never in an address: nothing
 * reaches a server, nothing is kept when the tab closes, and nobody can send a
 * link to an Orbiventt page carrying words of their choosing. Only a page of
 * this very site that frames the demonstration can set them. They go through
 * `normalizeConfig` like any other text. */
export const TRY_KEY = 'orb.try';
const NAME_MAX = 40;
const DAY = 86400000;

const clean = (value) => (typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, NAME_MAX) : '');

/** What the landing page left for this tab, or null. */
export function readTry(win) {
    try {
        if (win.parent === win || win.parent.location.origin !== win.location.origin) return null;
        const raw = JSON.parse(win.sessionStorage.getItem(TRY_KEY) || 'null');
        if (!raw || typeof raw !== 'object') return null;
        const date = typeof raw.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.date) && Date.parse(raw.date) < Date.now() + 3660 * DAY ? raw.date : '';
        const out = { name: clean(raw.name), partner: clean(raw.partner), date };
        return out.name || out.partner || out.date ? out : null;
    } catch (_) { return null; }
}

const ISO = /^(\d{4}-\d{2}-\d{2})(T\d{2}:\d{2}.*)$/;
const escaped = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** The name as a whole word ("Ana" never touches "Mañana"), and the short form
 *  the example's own sentences use for it: "Paula, Andrés y la abuela" for
 *  "Paula y Andrés", "Los Cantú" for "Los Cantú Bojórquez", and "Paulina" or
 *  "Paulina Sofía" for "Paulina Arriaga". A name is never left half changed. */
function swap(from, to) {
    if (!from || !to || from === to) return (s) => s;
    const word = (pattern) => new RegExp('(?<![\\p{L}])' + pattern + '(?![\\p{L}])', 'gu');
    const words = from.split(' ');
    const pair = from.split(' y ');
    const short = pair.length === 2 ? pair.map(escaped).join('(?:, | y )')
        : /^(?:Los|Las|La|El)$/.test(words[0]) ? (words.length > 2 && /^\p{Lu}/u.test(words[1]) ? escaped(words.slice(0, 2).join(' ')) : '')
            : words[0].length > 2 ? escaped(words[0]) + '(?: \\p{Lu}\\p{L}+)*' : '';
    return (s) => {
        const whole = s.replace(word(escaped(from)), () => to);
        return whole !== s || !short ? whole : s.replace(word(short), () => to);
    };
}

/** A copy of the demonstration with the visitor's name and day. Times of day,
 *  places and every other word stay as they were. */
export function applyTry(config, wanted) {
    if (!config || !wanted) return config;
    const hero = config.sections.hero;
    const swaps = 'honoree' in hero
        ? [swap(hero.honoree, wanted.name)]
        : [swap(hero.partnerA, wanted.name), swap(hero.partnerB, wanted.partner)];
    const day = ISO.exec(hero.date || '');
    const shift = wanted.date && day ? Math.round((Date.parse(wanted.date) - Date.parse(day[1])) / DAY) : 0;
    const skip = new Set(['path', 'url', 'assetKey', 'source']);
    const walk = (value, key) => {
        if (typeof value === 'string') {
            if (skip.has(key)) return value;
            const at = ISO.exec(value);
            if (at) return shift ? new Date(Date.parse(at[1]) + shift * DAY).toISOString().slice(0, 10) + at[2] : value;
            return swaps.reduce((s, fn) => fn(s), value);
        }
        if (Array.isArray(value)) return value.map((v) => walk(v, key));
        if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v, k)]));
        return value;
    };
    const out = { ...config, sections: walk(config.sections, '') };
    // Who celebrates signs the page; parents sign for a child, and stay.
    if (wanted.name && 'honoree' in hero && ['quince', 'birthday', 'graduation'].includes(config.categoryKey) && out.sections.closing) {
        out.sections.closing.signature = wanted.name;
    }
    return out;
}
