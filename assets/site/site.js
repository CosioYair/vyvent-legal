/* Small courtesies every presentation page shares. Without this file the page
 * reads, links and downloads just the same. */

// A phone is offered its own store only.
const agent = navigator.userAgent;
const own = /android/i.test(agent) ? 'android' : /iphone|ipad|ipod/i.test(agent) || (/macintosh/i.test(agent) && navigator.maxTouchPoints > 1) ? 'ios' : '';
if (own) document.querySelectorAll('[data-store]').forEach((link) => { link.hidden = link.dataset.store !== own; });

// Each package makes its gesture when it arrives, and again when it is touched.
const packs = [...document.querySelectorAll('[data-gesture]')];
const gesture = (pack) => {
    if (pack.classList.contains('is-moving')) return;
    pack.classList.add('is-moving');
    setTimeout(() => pack.classList.remove('is-moving'), 2600);
};
packs.forEach((pack) => {
    pack.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') gesture(pack); });
    pack.addEventListener('click', () => gesture(pack));
});
if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
        for (const entry of entries) if (entry.isIntersecting) { gesture(entry.target); seen.unobserve(entry.target); }
    }, { threshold: 0.45 });
    packs.forEach((pack) => seen.observe(pack));
}
