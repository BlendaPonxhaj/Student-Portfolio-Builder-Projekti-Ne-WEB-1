import { Card, Col, Container, Row } from 'react-bootstrap'
import { testimonials } from '../data/homeData'

const Testimonials = () => (
  <section id="testimonials" className="testimonials">
    <Container>
      <div className="ts-header">
        <h2 className="section-title">What our users say</h2>
        <p className="section-sub">Real feedback from folks building with our tools</p>
      </div>

      <Row className="testimonials-grid" aria-label="User testimonials">
        {testimonials.map((item, index) => (
          <Col key={item.id} xs={12} md={6} className="d-flex">
            <Card className="ts-card" role="group" aria-label={`Testimonial ${index + 1}`}>
              <Card.Body className="p-0">
                <Card.Text className="ts-quote">{item.quote}</Card.Text>
                <div className="ts-meta">
                  <img src={item.avatar} alt={item.alt} className="ts-avatar" />
                  <div className="ts-person">
                    <strong className="ts-name">{item.name}</strong>
                    <div className="ts-role">{item.role}</div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
)

export default Testimonials
