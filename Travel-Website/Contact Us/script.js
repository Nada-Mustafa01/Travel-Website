const form = document.getElementById('contactForm');
const success = document.getElementById('success');

// Rules: each returns an error message, or an empty string if the value is fine
const rules = {
  name: (v) => (v.trim().length < 3 ? 'Please enter your name (3 letters or more).' : ''),
  email: (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Please enter a valid email address.' : ''),
  message: (v) => (v.trim().length < 10 ? 'Your message should be at least 10 characters.' : '')
};

function validateField(id) {
  const input = document.getElementById(id);
  const error = rules[id](input.value);
  document.getElementById(id + 'Err').textContent = error;
  input.classList.toggle('invalid', error !== '');
  return error === '';
}

// Check each field when the user leaves it
Object.keys(rules).forEach((id) => {
  document.getElementById(id).addEventListener('blur', () => validateField(id));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const allValid = Object.keys(rules).map(validateField).every(Boolean);

  if (!allValid) {
    success.style.display = 'none';
    return;
  }

  const firstName = document.getElementById('name').value.trim().split(' ')[0];
  success.textContent = 'Thank you, ' + firstName + '! Your message was sent.';
  success.style.display = 'block';
  form.reset();
});