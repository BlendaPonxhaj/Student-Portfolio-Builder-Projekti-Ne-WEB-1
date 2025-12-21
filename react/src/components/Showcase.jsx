import { Container } from 'react-bootstrap'
import { showcaseItems } from '../data/homeData'

const Showcase = () => (
  <section id="showcase" className="showcase">
    <Container className="showcase-container">
      <div className="showcase-cards">
        {showcaseItems.map((item) => (
          <div key={item.id} className="showcase-item">
            <div className="showcase-image">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="showcase-info">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="showcase-text">
        <h2 className="section-title">Portfolio Showcase</h2>
        <p className="section-sub">
          Check out these stunning portfolio examples - modern designs that highlight creativity,
          personality, and expertise.
        </p>
      </div>
    </Container>
  </section>
)

export default Showcase
