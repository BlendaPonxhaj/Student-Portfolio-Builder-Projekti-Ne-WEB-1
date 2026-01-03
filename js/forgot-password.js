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

  forgotError.textContent = "";
  forgotError.classList.remove("error-visible");

  alert(
    " A password reset link was sent to the email."
  );
});


