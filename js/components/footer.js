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
                    <div class="social-links">
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>

                <div class="footer-col">
                    <h4>Pages</h4>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="designss.html">Designs</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4>Info</h4>
                    <ul>
                        <li><a href="about.html">About</a></li>
                        <li><a href="pricing.html">Pricings</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4>Account</h4>
                    <ul>
                        <li><a href="contact_us.html">Contact Us</a></li>
                        <li><a href="log-in.html">Log In</a></li>
                        <li><a href="sign-up.html">Get Started</a></li>
                    </ul>
                </div>

            </div>

            <div class="footer-bottom">
                <p>&copy; 2025 Portfoliofy. All rights reserved.</p>
            </div>
        </div>
    </footer>
  `;
})();
