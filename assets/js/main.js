/* CIC Cicles — interacció */

/*
 * ENLLAÇ DE MATRÍCULA
 * Quan tingueu la pàgina o el formulari de matrícula, poseu-ne l'adreça aquí
 * i tots els botons "Matricula't" de la web hi portaran.
 * Mentre estigui buit, els botons porten a la secció final de contacte.
 */
const MATRICULA_URL = '';

document.documentElement.classList.add('js');

if (MATRICULA_URL) {
  document.querySelectorAll('.js-matricula').forEach((a) => { a.href = MATRICULA_URL; });
}

/* ---- Menú mòbil ---- */
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.menu-toggle-label').textContent = open ? 'Tanca' : 'Menú';
  document.body.classList.toggle('menu-open', open);
  document.querySelectorAll('main, footer, .sticky-cta, .brand').forEach((el) => { el.inert = open; });
  if (open) menu.querySelector('a').focus();
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
});
matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

/* ---- Previsualització d'imatge a l'índex de cicles (escriptori) ---- */
const preview = document.querySelector('.hover-preview');
const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)');
if (preview) {
  const img = preview.querySelector('img');
  let x = 0, y = 0, raf = 0;
  const move = () => { preview.style.left = `${x + 180}px`; preview.style.top = `${y}px`; raf = 0; };
  document.querySelectorAll('.index-item').forEach((item) => {
    const summary = item.querySelector('summary');
    summary.addEventListener('mouseenter', () => {
      if (!finePointer.matches || item.querySelector('details').open) return;
      img.src = item.dataset.img;
      preview.classList.add('is-visible');
    });
    summary.addEventListener('mouseleave', () => preview.classList.remove('is-visible'));
    summary.addEventListener('click', () => preview.classList.remove('is-visible'));
  });
  document.addEventListener('mousemove', (e) => {
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(move);
  }, { passive: true });
}

/* ---- Barra fixa de matrícula (mòbil): apareix després del hero, s'amaga a la secció de matrícula ---- */
const sticky = document.querySelector('.sticky-cta');
const hero = document.querySelector('.hero');
const matricula = document.getElementById('matricula');
if (sticky && 'IntersectionObserver' in window) {
  let pastHero = false, atEnd = false;
  const update = () => sticky.classList.toggle('is-visible', pastHero && !atEnd);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; update(); }).observe(hero);
  new IntersectionObserver(([e]) => { atEnd = e.isIntersecting || e.boundingClientRect.top < 0; update(); }).observe(matricula);
}

/* ---- Aparició suau en fer scroll ---- */
if ('IntersectionObserver' in window) {
  const targets = document.querySelectorAll('.section-head, .stats li, .valors-list li, .work, .story, .quote, .convenis-list li, .matricula-grid > *');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  targets.forEach((t) => { t.classList.add('reveal'); io.observe(t); });
}
