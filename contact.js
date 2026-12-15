/* Demo-only contact form. Native HTML validity checks run first.
   A valid submission is intercepted: NO network request or email is sent. */
const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');

if (form && feedback) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Browsers already block invalid submit events; this is extra protection.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    feedback.hidden = false;
    feedback.focus();
  });

  // A success message should not linger if visitors edit their answers.
  form.addEventListener('input', () => { feedback.hidden = true; });
  form.addEventListener('change', () => { feedback.hidden = true; });
}
