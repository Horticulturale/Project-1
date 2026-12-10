const form = document.getElementById("submission");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Handles form validations
form.onsubmit = function (event) {
    event.preventDefault();

    // Trims all inputs codewise
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    const nameErr = document.getElementById("nameError");
    const emailErr = document.getElementById("emailError");
    const msgErr = document.getElementById("msgError");

    nameErr.textContent = "";
    emailErr.textContent = "";
    msgErr.textContent = "";

    nameInput.value = name;
    emailInput.value = email;
    messageInput.value = message;

    // Custom error messages for inputs
    if (name.length < 2) nameErr.textContent = "Enter a name with at least 2 characters.";
    if (!email || !emailInput.validity.valid) emailErr.textContent = "Enter a valid email address.";
    if (message.length < 5) msgErr.textContent = "Enter a message with at least 5 characters.";

    // Disallows form submission if any of the above are true
    if (nameErr.textContent || emailErr.textContent || msgErr.textContent) return;

    // Uses localStorage to send data to sent.html
    localStorage.setItem("submission", JSON.stringify({
        name: name,
        email: email,
        message: message,
    }));
    window.location.href = "sent.html";
};