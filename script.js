document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let messageError = document.getElementById("messageError");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  let valid = true;

  if (name === "") {
    nameError.textContent = "Name is required";
    valid = false;
  }
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    emailError.textContent = "Invalid email format";
    valid = false;
  }
  if (message.length < 10) {
    messageError.textContent = "Message must be at least 10 characters";
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
  }
});
