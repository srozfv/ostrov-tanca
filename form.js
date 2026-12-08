const form = document.querySelector('#lead-form');
const phone = form.elements.phone;
const submit = form.querySelector('button');
const result = document.querySelector('#form-result');

form.elements.name.placeholder = 'Например, Анна';
phone.placeholder = '+7 (999) 000-00-00';
submit.disabled = false;

phone.addEventListener('input', () => {
  if (phone.value.startsWith('9')) {
    phone.setRangeText('+7', 0, 0, 'preserve');
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = phone.value.trim();
  const digits = value.replace(/\D/g, '');
  const valid = /^\+?[\d ().-]+$/.test(value) && /^[78]\d{10}$/.test(digits);
  result.toggleAttribute('data-error', !valid);
  if (!valid) {
    result.textContent = 'Введите российский номер из 11 цифр, начиная с +7 или 8.';
    phone.focus();
    return;
  }
  form.reset();
  result.textContent = 'Тестовая заявка принята. Администратор её не получит.';
});
