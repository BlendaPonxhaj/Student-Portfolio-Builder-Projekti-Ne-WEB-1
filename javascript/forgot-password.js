const forgotForm = document.getElementById("forgot-form");
const forgotError = document.getElementById("forgot-error");

forgotForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("forgot-email").value.trim();

  if (!email) {
    forgotError.textContent = "Please enter the email for your account.";
    forgotError.classList.add("error-visible");
    return;
  }

  // Here you would call your backend endpoint, e.g.:
  // fetch('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) })

  forgotError.textContent = "";
  forgotError.classList.remove("error-visible");

  alert(
    "If an account exists with that email, a password reset link will be sent."
  );
});
