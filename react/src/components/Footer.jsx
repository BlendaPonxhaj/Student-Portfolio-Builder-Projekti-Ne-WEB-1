import { Container } from 'react-bootstrap'

const Footer = () => {

  return (
    <footer className="footer" role="contentinfo" id="app-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-col">
            <div className="logo">Portfoliofy</div>
            <p>Create stunning portfolios with ease. No coding required.</p>
            <div className="social-links">
              <a href="#" aria-label="Twitter">
                <i className="fab fa-twitter" aria-hidden="true"></i>
              </a>
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook" aria-hidden="true"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram" aria-hidden="true"></i>
              </a>
              <a href="#" aria-label="LinkedIn">
                <i className="fab fa-linkedin" aria-hidden="true"></i>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Pages</h4>
            <ul>
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>
                <a href="designss.html">Designs</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Info</h4>
            <ul>
              <li>
                <a href="about.html">About</a>
              </li>
              <li>
                <a href="pricing.html">Pricings</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Account</h4>
            <ul>
              <li>
                <a href="contact_us.html">Contact Us</a>
              </li>
              <li>
                <a href="log-in.html">Log In</a>
              </li>
              <li>
                <a href="sign-up.html">Get Started</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Portfoliofy. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
