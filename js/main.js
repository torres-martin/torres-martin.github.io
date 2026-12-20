// Portafolio · Martín Torres

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// ---------- Menú en móvil ----------
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
const navWrap = document.querySelector('.nav-wrap');

function closeMenu() {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menú');
}

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  navWrap.classList.remove('nav-hidden');
});

// Al navegar con teclado la barra vuelve a mostrarse
navWrap.addEventListener('focusin', () => navWrap.classList.remove('nav-hidden'));

links.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') closeMenu();
});

// ---------- Filtro de proyectos (usa data-tags de cada tarjeta) ----------
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('#project-grid .card');
const emptyMsg = document.getElementById('empty-msg');

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

    let visible = 0;
    cards.forEach((card) => {
      const tags = card.dataset.tags.split(' ');
      const show = value === 'todos' || tags.includes(value);
      card.hidden = !show;
      if (show) visible++;
    });
    emptyMsg.hidden = visible > 0;
    staggerCards();
  });
});

// ---------- Animaciones al hacer scroll ----------
const revealTargets = document.querySelectorAll(
  '.section-head, .filters, #project-grid .card, .skill, .contact-card'
);
let observer = null;

// Retraso escalonado: las tarjetas de una misma fila aparecen una tras otra
function staggerCards() {
  let i = 0;
  cards.forEach((card) => {
    if (card.hidden) return;
    card.style.setProperty('--delay', `${(i % 3) * 110}ms`);
    i++;
  });
  document.querySelectorAll('.skill').forEach((el, n) => {
    el.style.setProperty('--delay', `${n * 90}ms`);
  });
}

function enableAnimations() {
  root.classList.add('anim');
  staggerCards();
  revealTargets.forEach((el) => el.classList.add('reveal'));

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
        } else {
          // Salió por arriba (bajando) o por abajo (subiendo): se oculta y
          // vuelve a entrar desde ese mismo lado
          el.classList.remove('is-visible');
          el.classList.toggle('from-top', entry.boundingClientRect.top < 0);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealTargets.forEach((el) => observer.observe(el));
}

function disableAnimations() {
  root.classList.remove('anim');
  if (observer) observer.disconnect();
  revealTargets.forEach((el) => el.classList.remove('reveal', 'is-visible', 'from-top'));
  navWrap.classList.remove('nav-hidden');
}

if (!reduceMotion.matches) enableAnimations();
reduceMotion.addEventListener('change', (e) => (e.matches ? disableAnimations() : enableAnimations()));

// Barra de progreso, parallax del fondo y navegación que se esconde al bajar
let lastY = window.scrollY;
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;

  root.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : 0);
  root.style.setProperty('--scroll', Math.round(y));

  navWrap.classList.toggle('scrolled', y > 20);
  if (!reduceMotion.matches && !links.classList.contains('open')) {
    const goingDown = y > lastY;
    navWrap.classList.toggle('nav-hidden', goingDown && y > 240);
  }

  lastY = y;
  ticking = false;
}

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  },
  { passive: true }
);
onScroll();

// ---------- Año del pie de página ----------
document.getElementById('year').textContent = new Date().getFullYear();
