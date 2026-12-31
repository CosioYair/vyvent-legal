/* One shared example per kind of celebration, plus what each design changes.
 *
 * `overrides[templateKey]` is merged over `base` section by section, so a
 * design states only its own guest of honour, date, voice and photographs.
 * Loaded by demo-data.js alone: no real invitation ever fetches this. */
export function celebrationDemos(categoryKey, base, overrides) {
    const out = {};
    for (const templateKey of Object.keys(overrides)) {
        const o = overrides[templateKey];
        const sections = {};
        for (const name of new Set([...Object.keys(base.sections), ...Object.keys(o.sections || {})])) {
            sections[name] = { ...(base.sections[name] || {}), ...((o.sections || {})[name] || {}) };
        }
        out[templateKey + '_v1'] = {
            contractVersion: 1,
            categoryKey,
            templateKey,
            templateVersion: 1,
            locale: 'es-MX',
            timeZone: o.timeZone || base.timeZone,
            sections,
            interludeImages: o.interludeImages || base.interludeImages,
            actions: { calendar: true, share: true, map: true },
        };
    }
    return out;
}
