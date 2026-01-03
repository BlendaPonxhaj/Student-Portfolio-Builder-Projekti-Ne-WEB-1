const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  if (!email || !password) {
    loginError.textContent = "Please enter both email and password.";
    loginError.classList.add("error-visible");
    return;
  }

  loginError.textContent = "";
  loginError.classList.remove("error-visible");

  window.location.href = "home-page.html"; 
});

// Google login button
const googleLoginBtn = document.getElementById("google-login-btn");
if (googleLoginBtn) {
  googleLoginBtn.addEventListener("click", () => {
    alert("Google log-in submitted");
    window.location.href = "home-page.html"; 
  });
}

const facebookLoginBtn = document.getElementById("facebook-login-btn");
if (facebookLoginBtn) {
  facebookLoginBtn.addEventListener("click", () => {
    alert("Facebook log-in submitted");
    window.location.href = "home-page.html"; 
  });
}

const appleLoginBtn = document.getElementById("apple-login-btn");
if (appleLoginBtn) {
  appleLoginBtn.addEventListener("click", () => {
    alert("Apple log-in submitted");
    window.location.href = "home-page.html"; 
  });
}


