$(function () {
  const $form = $('#contact-form');
  const $alert = $('#form-alert');

  if (!$form.length) return;

  const nameRegex = /^[A-Za-zÀ-ž]+([ '-][A-Za-zÀ-ž]+)*$/;
  const urlRegex = /(https?:\/\/|www\.)/i;
  const onlyPunctuationRegex = /^[\p{P}\s]+$/u;

  $form.on('submit', function (e) {
    e.preventDefault();

    const name = $.trim($('#name').val());
    const email = $.trim($('#email').val());
    const message = $.trim($('#message').val());

    if (!name || !email || !message) return showAlert('Please fill in all fields', 'error');

    if (!nameRegex.test(name)) {
        return showAlert('Name must contain letters only. Spaces, hyphens, and apostrophes are allowed.','error');
    }

    const messageNonSpaceLength = message.replace(/\s/g, '').length;
    if (messageNonSpaceLength < 10) {
      return showAlert('Message is too short — please provide more details (at least 10 characters).', 'error');
    }
    if (onlyPunctuationRegex.test(message)) {
      return showAlert('Please write a readable message (not only punctuation).', 'error');
    }
    if (urlRegex.test(message)) {
      return showAlert('Please do not include links in the message. Provide details instead.', 'error');
    }
    if (message.length > 2000) {
      return showAlert('Message is too long. Please limit it to 2000 characters.', 'error');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return showAlert('Please enter a valid email address', 'error');
    }

    showAlert('Sending your message...');
    setTimeout(function () {
      showAlert(`Thank you, ${name}! Your message has been sent.`, 'success');
      $form[0].reset();
    }, 1000);
  });

  function showAlert(text, type = 'success') {
    $alert
      .text(text)
      .removeClass('error success')
      .addClass(type + ' show');

    setTimeout(function () {
      $alert.removeClass('show');
    }, 4000);
  }
});
