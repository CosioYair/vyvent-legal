/* MOTION — an opt-in layer a template asks for in its descriptor.
 *
 *   motion:  true          sections appear once as the reader reaches them
 *   opening: 'envelope'    something closed the guest taps to open: an envelope, a
 *                          gift box, a curtain. The five parts are the same; the
 *                          stylesheet decides what they are. `openingHint` is the
 *                          line under it
 *   fitNames: true         each partner's name grows to fill the column
 *   fonts:   ['…']         faces to have ready before the first paint
 *
 * THE RULE THAT MATTERS: nothing here may ever cost a guest the invitation.
 * Content is visible by default and is only hidden by a class THIS module adds
 * after proving it can also remove it. No IntersectionObserver, "reduce
 * motion", a thrown error, a print-out — every one of them ends in the plain,
 * complete page. A template that asks for nothing is untouched, which is why
 * the five earlier designs render exactly as they did.
 *
 * Every movement happens ONCE. There are no loops.
 */
import { el } from './dom.js?v=20270101a';

const REVEAL = [
    '.inv-heading', '.inv-rule', '.inv-interlude', '.inv-gallery__item',
    '.inv-section__inner > p:not(.inv-sr-only)', '.inv-section__inner > div',
    '.inv-section__inner > ol', '.inv-dress__guideline', '.inv-gifts__item',
].join(',');

/** How long the envelope takes, matching template.css. The timer, not an
 *  `animationend`, removes it: an event that never fires must not lock a page. */
export const ENVELOPE_MS = 2900;

export function prefersStill(win) {
    try {
        return !win || !win.matchMedia
            || win.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {
        return true;
    }
}

/** First letter of a name, for the wax seal. Code-point safe. */
export function initial(name) {
    const match = /\p{L}/u.exec(typeof name === 'string' ? name : '');
    return match ? match[0].toLocaleUpperCase('es-MX') : '';
}

/** Have the template's own faces ready, but never wait long for them. */
export function readyFonts(template, doc, win) {
    const faces = template && template.fonts;
    if (!faces || !doc.fonts || !doc.fonts.load) return Promise.resolve();
    return Promise.race([
        Promise.all(faces.map((face) => doc.fonts.load(face))).catch(() => null),
        new Promise((resolve) => { win.setTimeout(resolve, 1500); }),
    ]);
}

/** The sealed envelope. One real button: the whole envelope is the target. */
export function buildEnvelope(config, d, hint) {
    const hero = config.sections.hero;
    const people = hero.honoree ? [hero.honoree] : [hero.partnerA, hero.partnerB];
    const part = (name, children) => el('span', {
        class: 'inv-envelope__' + name, attrs: { 'aria-hidden': 'true' }, children, document: d,
    });
    const seal = part('seal', people.map(initial).map((letter) => el('span', {
        class: 'inv-envelope__initial', text: letter, document: d,
    })));
    const button = el('button', {
        class: 'inv-envelope__button',
        attrs: { type: 'button', 'aria-label': 'Abrir la invitación' + (hero.honoree ? ': ' : ' de ') + people.join(' y ') },
        children: [part('back'), part('letter'), part('pocket'), part('flap'), seal],
        document: d,
    });
    const node = el('div', {
        class: 'inv-envelope',
        children: [
            el('p', { class: 'inv-envelope__names', text: people.join(' & '), attrs: { 'aria-hidden': 'true' }, document: d }),
            button,
            el('p', { class: 'inv-envelope__hint', text: hint || 'Toca el sello para abrir', attrs: { 'aria-hidden': 'true' }, document: d }),
        ],
        document: d,
    });
    return { node, button };
}

/* A guest who returns after confirming attendance has already opened this
 * envelope. Per tab, per link; storage being unavailable only means it is shown
 * again. A demonstration always shows it. */
const openedKey = (win) => 'orb.envelope:' + win.location.search;
function alreadyOpened(win, isDemo) {
    if (isDemo) return false;
    try { return win.sessionStorage.getItem(openedKey(win)) === '1'; } catch (_) { return false; }
}

/** Everything on the page that is not the envelope — the footer included. */
function everythingElse(article, node, d) {
    const out = Array.from(article.children).filter((child) => child !== node);
    for (let at = article; at && at !== d.body; at = at.parentNode) {
        out.push(...Array.from(at.parentNode.children).filter((child) => child !== at));
    }
    return out;
}

function mountEnvelope(o, onOpen) {
    const { article, config, document: d, window: win } = o;
    const root = d.documentElement;
    const { node, button } = buildEnvelope(config, d, o.template.openingHint);
    article.insertBefore(node, article.firstChild);
    const behind = everythingElse(article, node, d);
    behind.forEach((child) => { child.inert = true; });
    root.classList.add('inv-sealed');
    win.scrollTo(0, 0);

    button.addEventListener('click', () => {
        node.classList.add('is-opening');
        try { win.sessionStorage.setItem(openedKey(win), '1'); } catch (_) { /* shown again next time */ }
        win.setTimeout(onOpen, ENVELOPE_MS - 900);
        win.setTimeout(() => {
            behind.forEach((child) => { child.inert = false; });
            root.classList.remove('inv-sealed');
            node.remove();
            win.scrollTo(0, 0);
            const title = article.querySelector('.inv-hero__names');
            if (title) { title.setAttribute('tabindex', '-1'); title.focus({ preventScroll: true }); }
        }, ENVELOPE_MS);
    }, { once: true });
}

function mountReveal(article, win) {
    const targets = Array.from(article.querySelectorAll(REVEAL));
    const seen = new Map();
    for (const node of targets) {
        const host = node.closest('.inv-section') || node;
        const order = seen.get(host) || 0;
        seen.set(host, order + 1);
        node.style.setProperty('--inv-i', String(Math.min(order, 5)));
        node.classList.add('inv-reveal');
    }
    let answered = false;
    const observer = new win.IntersectionObserver((entries) => {
        answered = true;
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
        }
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach((node) => observer.observe(node));
    // A working observer always answers once per target, visible or not. One
    // that stays silent is broken, and the page is shown whole.
    win.setTimeout(() => {
        if (!answered) targets.forEach((node) => node.classList.add('is-in'));
    }, 3000);
}

/** The size at which a name's longest word exactly fills the column. */
export function fittedSize(current, column, longestWord, min, max) {
    if (!(current > 0) || !(column > 0) || !(longestWord > 0)) return null;
    return Math.max(min, Math.min(max, (current * column) / longestWord));
}

/** The ceiling that keeps the photograph visible: half the column, and less
 *  screen height the more lines the two names need. */
export function fitCeiling(column, viewportHeight, words) {
    return Math.min(column * 0.5, (viewportHeight * 0.55) / Math.max(words, 2.6));
}

function mountFit(article, win) {
    const names = Array.from(article.querySelectorAll('.inv-hero__name'));
    const words = names.reduce((sum, name) => sum + name.textContent.trim().split(/\s+/).length, 0);
    let fittedAt = 0;
    const fit = () => {
        // Width only: a phone's address bar changes the height while scrolling,
        // and the names must not resize under the reader.
        if (win.innerWidth === fittedAt) return;
        fittedAt = win.innerWidth;
        for (const name of names) {
            name.style.fontSize = '';
            const column = name.parentNode.clientWidth;
            const current = parseFloat(win.getComputedStyle(name).fontSize);
            name.style.width = 'min-content';
            const longest = name.getBoundingClientRect().width;
            name.style.width = '';
            const size = fittedSize(current, column, longest, 40, fitCeiling(column, win.innerHeight, words));
            // Floored: a rounding error upwards would break the word it fits.
            if (size) name.style.fontSize = Math.floor(size * 0.99) + 'px';
        }
    };
    fit();
    return fit;
}

/** A name is never cut in two. Whatever the design, its letters and the phone,
 *  a word that broke onto another line or outgrew its column makes the whole
 *  name step down until every word is in one piece. It only ever shrinks. */
const NAME_FLOOR = 16;
function hasCutWord(node, d) {
    const limit = node.parentNode.getBoundingClientRect().width * 1.03;
    const walker = d.createTreeWalker(node, 4 /* text */);
    for (let text = walker.nextNode(); text; text = walker.nextNode()) {
        for (const word of text.data.matchAll(/\S+/g)) {
            const range = d.createRange();
            range.setStart(text, word.index);
            range.setEnd(text, word.index + word[0].length);
            const rects = Array.from(range.getClientRects()).filter((rect) => rect.width > 0.5);
            if (rects.some((rect) => Math.abs(rect.top - rects[0].top) > rect.height * 0.5)) return true;
            if (rects.some((rect) => rect.width > limit)) return true;
        }
    }
    return false;
}

function keepNamesWhole(article, win, d) {
    for (const name of article.querySelectorAll('.inv-hero__name')) {
        let size = parseFloat(win.getComputedStyle(name).fontSize);
        for (let step = 0; step < 50 && size > NAME_FLOOR && hasCutWord(name, d); step += 1) {
            size = Math.max(NAME_FLOOR, size * 0.96);
            name.style.setProperty('font-size', size.toFixed(1) + 'px', 'important');
        }
    }
}

function mountNames(article, win, d, fitNames) {
    let refit = null;
    if (fitNames) { try { refit = mountFit(article, win); } catch (_) { /* CSS size stands */ } }
    const whole = () => { try { keepNamesWhole(article, win, d); } catch (_) { /* CSS size stands */ } };
    whole();
    let width = win.innerWidth;
    win.addEventListener('resize', () => {
        if (win.innerWidth === width) return;
        width = win.innerWidth;
        if (refit) refit();
        else article.querySelectorAll('.inv-hero__name').forEach((name) => name.style.removeProperty('font-size'));
        whole();
    });
    // The real letters may be wider than the ones the page was measured with.
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(whole, () => {});
}

/**
 * Called once, right after the invitation enters the page and before the
 * browser paints it.
 */
export function mountMotion(o) {
    const { article, template, window: win, document: d } = o;
    const root = d.documentElement;
    try { mountNames(article, win, d, template.fitNames); } catch (_) { /* CSS size stands */ }
    // Without its stylesheet an envelope is a stray button: show the page.
    if (o.styled === false) return;
    if (!template.motion || prefersStill(win) || typeof win.IntersectionObserver !== 'function') return;
    try {
        root.classList.add('inv-motion');
        // On paper there is no "later": print the finished page.
        win.addEventListener('beforeprint', () => root.classList.remove('inv-motion'));
        mountReveal(article, win);
        const start = () => root.classList.add('inv-started');
        if (template.opening === 'envelope' && !alreadyOpened(win, o.isDemo)) mountEnvelope(o, start);
        else win.requestAnimationFrame(() => win.requestAnimationFrame(start));
    } catch (_) {
        root.classList.remove('inv-motion', 'inv-sealed');
        const envelope = article.querySelector('.inv-envelope');
        if (envelope) envelope.remove();
        try { everythingElse(article, null, d).forEach((child) => { child.inert = false; }); } catch (e) { /* nothing was sealed */ }
    }
}
