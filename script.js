document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent form from refreshing the page

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const response = document.getElementById("form-response");

  if (name && email && message) {
    response.style.color = "green";
    response.textContent = `Thanks, ${name}! Your message has been sent.`;

    // Clear the form
    this.reset();

    // Optional: clear response message after a few seconds
    setTimeout(() => {
      response.textContent = "";
    }, 5000);
  } else {
    response.style.color = "red";
    response.textContent = "Please fill out all fields.";
  }
});
