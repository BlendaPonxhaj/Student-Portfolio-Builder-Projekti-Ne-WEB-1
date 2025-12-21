import { Button, Card, Col, Container, Row } from 'react-bootstrap'
import { features } from '../data/homeData'

const Features = () => (
  <section id="features" className="features">
    <Container>
      <div className="features-header">
        <h2 className="section-title">Create memorable brand experiences</h2>

        <div className="features-cta">
          <p className="section-sub">Everything you need to build a professional website</p>
          <Button as="a" href="designs.html" className="btn-features">
            Get Started
          </Button>
        </div>
      </div>

      <Row className="features-grid" role="list">
        {features.map((feature) => (
          <Col key={feature.id} xs={12} md={6} lg={3} className="d-flex">
            <Card className="feature-card" role="listitem">
              <div className="feature-icon">
                <span className="material-icons" aria-hidden="true">
                  {feature.icon}
                </span>
              </div>
              <Card.Body className="p-0">
                <Card.Title as="h3">{feature.title}</Card.Title>
                <Card.Text>{feature.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
)

export default Features
