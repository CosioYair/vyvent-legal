/* The start page: the phone that can be touched and the invitation that wears
 * the visitor's name. What they write stays in this tab (see
 * `invitation/js/try.js`): it never travels in an address or to a server. */
const TRY_KEY = 'orb.try';
const $ = (id) => document.getElementById(id);

// ── The tour ────────────────────────────────────────────────────────────────
const tour = $('tour');
const buttons = [...tour.querySelectorAll('[data-show]')];
const screens = [...tour.querySelectorAll('[data-screen]')];
const moon = tour.querySelector('.orbit img');
const words = $('tour-words');
// Where the moon stops: always beside the phone, never hidden behind it.
const STOPS = ['0%', '7%', '47%', '53%', '60%'];
let at = 0;
function show(index) {
    if (index === at || index < 0 || index >= buttons.length) return;
    at = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    screens.forEach((screen, i) => {
        screen.loading = 'eager';
        screen.classList.toggle('is-on', i === index);
        screen.classList.toggle('is-past', i < index);
    });
    moon.style.setProperty('--at', STOPS[index]);
    words.firstElementChild.textContent = buttons[index].dataset.title;
    words.lastElementChild.textContent = buttons[index].dataset.text;
    words.classList.remove('is-new');
    void words.offsetWidth;
    words.classList.add('is-new');
}
buttons.forEach((button, index) => button.addEventListener('click', () => show(index)));
// The phone is swiped like a phone, and touched like one.
const phone = tour.querySelector('.phone');
let from = null;
phone.addEventListener('touchstart', (event) => { from = event.changedTouches[0]; }, { passive: true });
phone.addEventListener('touchend', (event) => {
    if (!from) return;
    const dx = event.changedTouches[0].clientX - from.clientX;
    const dy = event.changedTouches[0].clientY - from.clientY;
    from = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.4) show(at + (dx < 0 ? 1 : -1));
}, { passive: true });
phone.addEventListener('click', () => show((at + 1) % buttons.length));

// ── With your name ──────────────────────────────────────────────────────────
const kinds = JSON.parse($('designs').textContent);
const ASK = {
    wedding: ['Tu nombre', 'Regina'], quince: ['¿Quién cumple XV?', 'Regina'], birthday: ['¿Quién cumple años?', 'Leonardo'],
    carne_asada: ['¿Cómo se llama la reunión?', 'La asada de Beto'], baptism: ['¿A quién bautizan?', 'Emilia'],
    communion: ['¿Quién la recibe?', 'Mateo'], graduation: ['¿Quién se gradúa?', 'Paulina'], baby_shower: ['¿Cómo se llama el bebé?', 'Leo'],
};
const form = $('try-form');
const holder = $('try-screen');
const list = $('try-designs');
const field = { kind: $('try-kind'), name: $('try-name'), partner: $('try-partner'), date: $('try-date') };
const kind = () => kinds.find((k) => k.slug === field.kind.value) || kinds[0];
let design = kind().designs[0];
let live = false; // the example wakes up when the reader gets near it

const today = new Date();
field.date.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const coverOf = (d) => 'invitation/assets/covers/' + d.id + '.jpg';
function scale() { holder.style.setProperty('--k', String(holder.clientWidth / 390)); }
scale();
if ('ResizeObserver' in window) new ResizeObserver(scale).observe(holder);

function remember() {
    try {
        sessionStorage.setItem(TRY_KEY, JSON.stringify({ name: field.name.value, partner: kind().key === 'wedding' ? field.partner.value : '', date: field.date.value }));
    } catch (_) { /* a browser that keeps nothing shows the example as it is */ }
}
function cover() {
    const img = document.createElement('img');
    img.src = coverOf(design); img.alt = 'Ejemplo de invitación: ' + design.label; img.width = 480; img.height = 720;
    return img;
}
/** Live, over its cover: never a blank frame. */
function open() {
    live = true;
    remember();
    holder.style.setProperty('--ground', design.ground);
    const frame = document.createElement('iframe');
    frame.title = 'Tu invitación: ' + design.label;
    frame.addEventListener('load', () => frame.classList.add('is-ready'), { once: true });
    frame.src = 'invitation/?demo=' + design.id;
    holder.replaceChildren(cover(), frame);
}
function mark() {
    list.querySelectorAll('a').forEach((link) => {
        if (link.dataset.id === design.id) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    });
}
function ask() {
    const [label, example] = ASK[kind().key] || ASK.quince;
    $('try-name-label').textContent = label;
    field.name.placeholder = example;
    $('try-partner-box').hidden = kind().key !== 'wedding';
}
function choose() {
    design = kind().designs[0];
    ask();
    list.replaceChildren(...kind().designs.map((d) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        const img = document.createElement('img');
        link.href = 'plantillas/#' + d.id; link.dataset.id = d.id;
        img.src = coverOf(d); img.alt = ''; img.width = 480; img.height = 720; img.loading = 'lazy'; img.decoding = 'async';
        const name = document.createElement('span'); name.textContent = d.label;
        link.append(img, name); item.append(link);
        return item;
    }));
    list.scrollLeft = 0;
    mark();
    if (live) open(); else { holder.style.setProperty('--ground', design.ground); holder.replaceChildren(cover()); }
}
field.kind.addEventListener('change', choose);
list.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    design = kind().designs.find((d) => d.id === link.dataset.id) || design;
    mark();
    open();
    bring();
});
/** On a phone the result is below the form: take the reader to it. */
function bring() {
    const box = holder.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight + 80) {
        holder.parentElement.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
}
form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    open();
    bring();
});
// A browser that restores the form on "back" brings its kind with it.
if (kind() !== kinds.find((k) => k.designs.includes(design))) choose(); else ask();
holder.style.setProperty('--ground', design.ground);
if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        if (!live) open();
    }, { rootMargin: '300px 0px' });
    near.observe(holder);
}
