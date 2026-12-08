const form = document.querySelector('#lead-form');
const phone = form.elements.phone;
const submit = form.querySelector('button');
const result = document.querySelector('#form-result');

form.elements.name.placeholder = 'Например, Анна';
phone.placeholder = '+79990000000';
submit.disabled = false;

function normalizePhone(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.startsWith('9')) return '+7' + digits;
  if (value.startsWith('+') && digits.startsWith('7')) return '+' + digits;
  return digits;
}

phone.addEventListener('input', () => {
  const value = phone.value;
  const normalized = normalizePhone(value);
  if (normalized === value) return;

  const caret = normalizePhone(value.slice(0, phone.selectionStart)).length;
  phone.value = normalized;
  phone.setSelectionRange(caret, caret);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const valid = /^(?:\+?7|8)\d{10}$/.test(normalizePhone(phone.value));
  result.toggleAttribute('data-error', !valid);
  if (!valid) {
    result.textContent = 'Введите российский номер из 11 цифр, начиная с +7 или 8.';
    phone.focus();
    return;
  }
  form.reset();
  result.textContent = 'Тестовая заявка принята. Администратор её не получит.';
});
