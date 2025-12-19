(function () {
  const holder = document.getElementById("app-header");
  if (!holder) return;

  holder.innerHTML = `
    <header class="site-header">
      <div class="header-inner">

        <div class="brand">
          <div class="logo">
            <img src="images/logo-portfoliofy-white.png" alt="Portfoliofy logo">
          </div>
        </div>

        <nav class="primary-nav" aria-label="Main navigation">
          <a href="index.html">Home</a>
          <a href="designss.html">Designs</a>
          <a href="about.html">About</a>
          <a href="pricings.html">Pricings</a>
          <a href="suggestions.html">Suggestions</a>
        </nav>

        <div class="actions">
          <a class="signin" href="sign_in.html">Log In</a>
          <button class="get-started" onclick="window.location.href='sign_up.html'">Get Started</button>

          <button id="hamburger" class="hamburger" aria-label="Open menu" aria-controls="mobile-sidebar" aria-expanded="false">
            <span class="hamburger-box">
              <span class="hamburger-inner"></span>
            </span>
          </button>
        </div>

      </div>
    </header>

    <div id="overlay" class="overlay" tabindex="-1" hidden></div>

    <aside id="mobile-sidebar" class="mobile-sidebar" aria-hidden="true">
      <button id="closeBtn" class="close-btn" aria-label="Close menu">✕</button>

      <nav class="mobile-nav" aria-label="Mobile navigation">
        <a href="index.html">Home</a>
        <a href="designss.html">Designs</a>
        <a href="about.html">About</a>
        <a href="pricings.html">Pricings</a>
        <a href="suggestions.html">Suggestions</a>
      </nav>

      <div class="mobile-actions">
        <a href="sign_up.html" class="mobile-signin">Sign Up</a>
        <button class="mobile-get-started" onclick="window.location.href='sign_up.html'">Get Started</button>
      </div>
    </aside>
  `;

  // Auto-set active link based on the current filename
  const current = location.pathname.split("/").pop() || "index.html";

  holder.querySelectorAll(".primary-nav a, .mobile-nav a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === current) a.classList.add("active");
  });
})();
