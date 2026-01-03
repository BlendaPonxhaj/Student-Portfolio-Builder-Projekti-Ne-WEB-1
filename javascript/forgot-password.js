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
    "If an account exists with that email, a password reset link will be sent."
  );
});

const forgotpasswordbtn = document.getElementById("forgot-password-btn"); 
if (forgotpasswordbtn) {
  forgotpasswordbtn.addEventListener("click", () => {
    alert("A link was sent to your email");
  });
}
