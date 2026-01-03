const signupForm = document.getElementById("signup-form");
const signupError = document.getElementById("signup-error");

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("signup-email").value.trim();
  const pass = document.getElementById("signup-password").value;
  const pass2 = document.getElementById("signup-password-confirm").value;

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

  // Replace this with real backend call
  signupError.textContent = "";
  signupError.classList.remove("error-visible");
  alert("Sign up submitted .");
  window.location.href="log-in.html"
});
// --- Social signup demo popups ---

const googleSignupBtn = document.getElementById("google-signup-btn");
const facebookSignupBtn = document.getElementById("facebook-signup-btn");
const appleSignupBtn = document.getElementById("apple-signup-btn");

function openPopup(url, name) {
  window.open(
    url,
    name,
    "width=500,height=600,left=400,top=100,resizable=yes,scrollbars=yes"
  );
}

if(googleSignupBtn) {
  googleSignupBtn.addEventListener("click", () =>  {
    alert("Google log-in submited");
    window.location.href="index.html";
  })
  }

if(facebookSignupBtn) {
  facebookSignupBtn.addEventListener("click", () =>  {
    alert("Facebook log-in submited");
    window.location.href="index.html";
  })
  }
if(appleSignupBtn) {
  appleSignupBtn.addEventListener("click", () =>  {
    alert("Apple log-in submited");
    window.location.href="index.html";
  })
  }

// if (googleSignupBtn) {
//   googleSignupBtn.addEventListener("click", () => {
//     openPopup("google-popup.html", "googleSignup");
//   });
// }

// if (facebookSignupBtn) {
//   facebookSignupBtn.addEventListener("click", () => {
//     openPopup("facebook-popup.html", "facebookSignup");
//   });
// }

// if (appleSignupBtn) {
//   appleSignupBtn.addEventListener("click", () => {
//     openPopup("apple-popup.html", "appleSignup");
//   });
// }
