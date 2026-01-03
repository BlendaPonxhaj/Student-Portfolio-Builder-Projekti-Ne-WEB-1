const signupForm = document.getElementById("signup-form");
const signupError = document.getElementById("signup-error");

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("signup-email").value.trim();
  const email2 = document
    .getElementById("signup-email-confirm")
    .value.trim();
  const pass = document.getElementById("signup-password").value;
  const pass2 = document.getElementById("signup-password-confirm").value;

  if (email !== email2) {
    signupError.textContent = "Emails don’t match.";
    signupError.classList.add("error-visible");
    return;
  }

  if (pass.length < 6) {
    signupError.textContent =
      "Password should be at least 6 characters long.";
    signupError.classList.add("error-visible");
    return;
  }

  if (pass !== pass2) {
    signupError.textContent = "Passwords don’t match.";
    signupError.classList.add("error-visible");
    return;
  }

  signupError.textContent = "";
  signupError.classList.remove("error-visible");

  alert("Sign up successful. Redirecting to login page...");
  window.location.href = "log-in.html"; 
});

const googleSignupBtn = document.getElementById("google-signup-btn");
const facebookSignupBtn = document.getElementById("facebook-signup-btn");
const appleSignupBtn = document.getElementById("apple-signup-btn");

if (googleSignupBtn) {
  googleSignupBtn.addEventListener("click", () => {
    alert("Google log-in submitted");
  });
}

if (facebookSignupBtn) {
  facebookSignupBtn.addEventListener("click", () => {
    alert("Facebook log-in submitted");
  });
}

if (appleSignupBtn) {
  appleSignupBtn.addEventListener("click", () => {
    alert("Apple log-in submitted");
  });
}
