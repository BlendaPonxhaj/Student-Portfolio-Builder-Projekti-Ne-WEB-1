import { Button } from 'react-bootstrap'

const About = () => (
  <section id="about" className="about">
    <h2 className="section-title">About Portfoliofy</h2>
    <p className="section-sub">
      Portfoliofy is a lightweight builder for students, turn class projects, designs and code into a clean, mobile-ready portfolio. Use templates, GitHub import, and one-click CV export to share your work with recruiters and professors.
    </p>
    <Button as="a" href="about.html" className="btn-features">
      Learn More
    </Button>
  </section>
)

export default About
