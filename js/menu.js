// ===== Мобильное меню (бургер) =====
const header = document.querySelector('.header');
const burger = document.querySelector('.burger');
const siteNav = document.getElementById('site-nav');

// Открыть (true) или закрыть (false) меню
function setMenu(open) {
  header.classList.toggle('header--open', open);
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

// Клик по бургеру: переключить
burger.addEventListener('click', () => {
  setMenu(!header.classList.contains('header--open'));
});

// Клик по любой ссылке в меню: закрыть
siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Клавиша Esc: закрыть
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// Если окно стало широким (повернули телефон, растянули окно): закрыть
window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});