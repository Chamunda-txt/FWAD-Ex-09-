const form = document.getElementById("registrationForm");
const errorBox = document.getElementById("errorBox");
const successBox = document.getElementById("successBox");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  errorBox.hidden = true;
  successBox.hidden = true;

  const name = document.getElementById("attendeeName").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const selectedEvent = document.getElementById("eventSelect").value;
  const department = document.getElementById("department").value.trim();

  if (!name || !email || !contact || !selectedEvent || !department) {
    errorBox.textContent = "Please fill in all required fields before submitting.";
    errorBox.hidden = false;
    return;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    errorBox.textContent = "Please enter a valid email address.";
    errorBox.hidden = false;
    return;
  }

  if (contact.replace(/\D/g, "").length < 10) {
    errorBox.textContent = "Please enter a valid 10-digit contact number.";
    errorBox.hidden = false;
    return;
  }

  successBox.innerHTML =
    "<strong>Registration Confirmed!</strong><br>" +
    "Thank you, " + name + " (" + department + "). You are registered for <strong>" +
    selectedEvent + "</strong>. (Client-side demo confirmation)";
  successBox.hidden = false;
  form.reset();
});
