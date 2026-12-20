// Portafolio · Martín Torres

// Menú en móvil
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});

links.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  }
});

// Filtro de proyectos (usa el atributo data-tags de cada tarjeta)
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
  });
});

// Año del pie de página
document.getElementById('year').textContent = new Date().getFullYear();
