// ===== Форма заявки =====
const form = document.getElementById('lead-form');
const contactField = document.getElementById('field-contact');
const contactInput = document.getElementById('contact');
const successModal = document.getElementById('success-modal');

// Показать или убрать ошибку у поля «Контакт»
function setContactError(isError) {
  contactField.classList.toggle('field--error', isError);
  contactInput.setAttribute('aria-invalid', isError ? 'true' : 'false');
}

// Отправка формы
form.addEventListener('submit', (event) => {
  event.preventDefault();                       // не перезагружать страницу

  if (contactInput.value.trim() === '') {       // поле пустое
    setContactError(true);
    contactInput.focus();
    return;
  }

  setContactError(false);
  successModal.showModal();                     // открыть окно «Заявка отправлена»
  form.reset();                                 // очистить форму
});

// Убираем ошибку, как только пользователь начал печатать
contactInput.addEventListener('input', () => {
  if (contactInput.value.trim() !== '') setContactError(false);
});

// ===== Модальные окна (общая логика) =====

// Открытие: любой элемент с data-open-modal="id-окна"
document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();                     // не прыгать вверх страницы по href="#"
    document.getElementById(trigger.dataset.openModal).showModal();
  });
});

// Закрытие кнопкой: любая кнопка с data-close-modal закрывает своё окно
document.querySelectorAll('[data-close-modal]').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

// Закрытие кликом по затемнённому фону
document.querySelectorAll('.modal').forEach((modal) => {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });
});