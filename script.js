// Toggle password visibility
function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// Form validation
document.getElementById("registerForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const fullName = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const country = document.getElementById("country").value;
  const terms = document.getElementById("terms").checked;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  if (!terms) {
    alert("You must agree to the Terms and Privacy Policy.");
    return;
  }

  alert(`Welcome, ${fullName}! Your account has been created.`);
});
