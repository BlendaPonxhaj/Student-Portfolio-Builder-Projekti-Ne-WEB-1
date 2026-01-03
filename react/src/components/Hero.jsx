import { Button } from 'react-bootstrap'
import { heroPalette } from '../data/homeData'

const Hero = () => (
  <section className="hero" id="hero">
    <div className="left-floating">
      <div className="palette">
        {heroPalette.map((color) => (
          <span key={color} className="dot" style={{ background: color }}></span>
        ))}
      </div>

      <div className="product-card" role="group" aria-label="product preview">
        <img src="/images/laptop.jpg" alt="Lamp product image" />
        <div className="price">Design. Code. Create.</div>
      </div>

      <div className="big-logo">FRAME</div>
    </div>

    <div className="center-content">
      <h1 className="headline">
        Create a portfolio
        <br />
        without limits
      </h1>
      <p className="sub">Bring your ideas to life on the leading portfolio builder.</p>

      <div className="cta">
        <Button as="a" href="designss.html" className="primary-btn">
          Get Started
        </Button>
        <div className="micro">Start for free. No credit card required.</div>
      </div>
    </div>

    <div className="right-stack">
      <div className="decor-square">
        <img src="/images/floating_img.png" alt="Decor" />
      </div>

      <div className="pill">
        <span className="pill-icon material-icons" aria-hidden="true">
          auto_awesome
        </span>
        <span className="pill-text">AI image editor</span>
      </div>

      <div className="profile-card">
        <img src="/images/profile.png" alt="Profile" />
      </div>
    </div>
  </section>
)

export default Hero
