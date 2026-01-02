(function () {
  const holder = document.getElementById("app-footer");
  if (!holder) return;

  const year = new Date().getFullYear();

  holder.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div class="logo">Portfoliofy</div>
            <p>Create stunning portfolios with ease. No coding required.</p>

            <div class="social-links" aria-label="Social links">
              <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
              <a href="#" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
              <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Product</h4>
            <ul>
              <li><a href="index.html#features">Features</a></li>
              <li><a href="designss.html">Templates</a></li>
              <li><a href="pricings.html">Pricing</a></li>
              <li><a href="designss.html">Examples</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Tutorials</a></li>
              <li><a href="#">Support</a></li>
              <li><a href="#">Documentation</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="about.html">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="suggestions.html">Contact</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; <span id="footerYear">${year}</span> Portfoliofy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;
})();
