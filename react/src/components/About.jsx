import { Button } from 'react-bootstrap'

const About = () => (
  <section id="about" className="about">
    <h2 className="section-title">About Portfoliofy</h2>
    <p className="section-sub">
      Portfoliofy is built for developers, designers, and creators who want to showcase their
      work in a clean, modern, and professional way. We focus on simplicity, performance, and
      aesthetics - so your projects speak for themselves.
    </p>
    <Button as="a" href="about.html" className="btn-features">
      Learn More
    </Button>
  </section>
)

export default About
