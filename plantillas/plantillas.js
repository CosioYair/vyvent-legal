/* The gallery's only behaviour: open a design ALIVE over the page.
 *
 * Every card is already a real link to its demonstration, so without this file
 * the page still works. With it, the invitation opens in a dialog, the arrows
 * go through the whole gallery, the phone's back button closes it, and the
 * address can be shared (`#wedding_envelope_v1` opens that design). */
const viewer = document.getElementById('viewer');
const holder = document.getElementById('viewer-page');
const name = document.getElementById('viewer-name');
const cards = [...document.querySelectorAll('.design')];
const here = location.pathname + location.search;
let current = -1;

function show(index) {
    current = (index + cards.length) % cards.length;
    const card = cards[current];
    name.textContent = card.dataset.name;
    viewer.style.setProperty('--ground', card.dataset.ground);
    // The cover stays underneath until the page has painted: never a blank frame.
    const cover = card.querySelector('img').cloneNode();
    cover.loading = 'eager';
    const frame = document.createElement('iframe');
    frame.title = 'Ejemplo de invitación: ' + card.dataset.name;
    frame.addEventListener('load', () => frame.classList.add('is-ready'), { once: true });
    frame.src = card.href;
    holder.replaceChildren(cover, frame);
    if (!viewer.open) viewer.showModal();
}

function hide() {
    if (viewer.open) viewer.close();
    holder.replaceChildren();
    if (current >= 0) cards[current].scrollIntoView({ block: 'nearest' });
    current = -1;
}

const wanted = () => cards.findIndex((card) => '#' + card.dataset.id === location.hash);

function follow() {
    const index = wanted();
    if (index >= 0) { if (index !== current) show(index); } else if (viewer.open) hide();
}

function step(by) {
    show(current + by);
    history.replaceState(history.state, '', here + '#' + cards[current].dataset.id);
}

/** Leave through history, so the back button and the cross do the same thing. */
function leave() {
    if (history.state && history.state.viewer) history.back();
    else { history.replaceState(null, '', here); hide(); }
}

cards.forEach((card, index) => card.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
    event.preventDefault();
    history.pushState({ viewer: true }, '', here + '#' + card.dataset.id);
    show(index);
}));
document.getElementById('viewer-close').addEventListener('click', leave);
document.getElementById('viewer-prev').addEventListener('click', () => step(-1));
document.getElementById('viewer-next').addEventListener('click', () => step(1));
document.getElementById('viewer-make').addEventListener('click', () => {
    history.replaceState(null, '', here + '#crear');
    hide();
    document.getElementById('crear').scrollIntoView();
});
viewer.addEventListener('cancel', (event) => { event.preventDefault(); leave(); });
viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
});
window.addEventListener('popstate', follow);
follow();
