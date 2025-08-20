document.getElementById('messageForm').addEventListener('submit', function (event) {
  event.preventDefault(); // Stop page reload

  const name = event.target.name.value;
  const email = event.target.email.value;
  const subject = event.target.subject.value;
  const message = event.target.message.value;

  alert(`📩 Thank you, ${name}! Your message has been sent.\n\nSubject: ${subject}\nMessage: ${message}`);

  // Reset form
  event.target.reset();
});
