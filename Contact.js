const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');

form.addEventListener('submit', function(event) {
  event.preventDefault();
  feedback.hidden = false;
  feedback.focus();
});
