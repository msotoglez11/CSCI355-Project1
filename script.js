
/*script.js is needed for the contact form validation. It handles the validation and
the 'fake' submission for the contact form*/

/*get the form element*/
const form = document.getElementById('contact-form-card');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    /*stops the browser from reloading on submit*/

    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const message = document.getElementById('message');
    const success = document.getElementById('form-success');
    /*Get all the input fields*/

    // Clear previous errors
    clearError(name,    'name-error');
    clearError(email,   'email-error');
    clearError(message, 'message-error');
    success.style.display = 'none';

    let valid = true;
    /*name, email or message cannot be empty*/
    if (!name.value.trim()) {
      showError(name, 'name-error');
      valid = false;
    }

    if (!email.value.trim() || !isValidEmail(email.value)) {
      showError(email, 'email-error');
      valid = false;
    }

    if (!message.value.trim()) {
      showError(message, 'message-error');
      valid = false;
    }

    if (!valid) return;
    //if not valid then stop here

    // fake send
    const btn = form.querySelector('.contact-btn');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(function () {
      form.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
      success.style.display = 'block';//show the success message
    }, 800);
  });
}
//adds red border to show error
function showError(input, errorId) {
  input.classList.add('input-error');
  const msg = document.getElementById(errorId);
  if (msg) msg.classList.add('show');
}
//removes red border
function clearError(input, errorId) {
  input.classList.remove('input-error');
  const msg = document.getElementById(errorId);
  if (msg) msg.classList.remove('show');
}

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}