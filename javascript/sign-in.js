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

  // Replace this with real backend call
  loginError.textContent = "";
  loginError.classList.remove("error-visible");
  alert("Log in submitted.");
});


const googleLoginBtn = document.getElementById("google-login-btn");
const facebookLoginBtn = document.getElementById("facebook-login-btn");
const appleLoginBtn = document.getElementById("apple-login-btn");


if(googleLoginBtn) {
  googleLoginBtn.addEventListener("click", () =>  {
    alert("Google log-in submited");
  })
  }

if(facebookLoginBtn) {
  facebookLoginBtn.addEventListener("click", () =>  {
    alert("Facebook log-in submited");
  })
  }
if(appleLoginBtn) {
  appleLoginBtn.addEventListener("click", () =>  {
    alert("Apple log-in submited");
  })
  }




// if (googleLoginBtn) {
//   googleLoginBtn.addEventListener("click", () => {
//     openPopup("google-popup.html", "googleLogin");
//   });
// }

// if (facebookLoginBtn) {
//   facebookLoginBtn.addEventListener("click", () => {
//     openPopup("facebook-popup.html", "facebookLogin");
//   });
// }

// if (appleLoginBtn) {
//   appleLoginBtn.addEventListener("click", () => {
//     openPopup("apple-popup.html", "appleLogin");
//   });
// }


