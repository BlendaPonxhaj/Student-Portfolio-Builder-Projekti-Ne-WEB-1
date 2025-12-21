import { useEffect, useState } from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { navLinks } from '../data/homeData'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1100) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.body.style.overflowY = isMenuOpen ? 'hidden' : 'auto'
    return () => {
      document.body.style.overflowY = 'auto'
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)
  const toggleMenu = () => setIsMenuOpen((open) => !open)

  return (
    <>
      <Navbar expand="lg" className="site-header" as="header">
        <Container fluid className="header-inner">
          <Navbar.Brand className="brand" href="index.html">
            <div className="logo">
              <img src="/images/logo-portfoliofy-white.png" alt="Portfoliofy logo" />
            </div>
          </Navbar.Brand>

          <Nav as="nav" className="primary-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Nav.Link
                key={link.label}
                href={link.href}
                className={link.isActive ? 'active' : undefined}
              >
                {link.label}
              </Nav.Link>
            ))}
          </Nav>

          <div className="actions">
            <Button as="a" href="sign_in.html" variant="link" className="signin">
              Log In
            </Button>
            <Button as="a" href="sign_up.html" className="get-started">
              Get Started
            </Button>
            <button
              id="hamburger"
              className={`hamburger${isMenuOpen ? ' open' : ''}`}
              aria-label="Open menu"
              aria-controls="mobile-sidebar"
              aria-expanded={isMenuOpen}
              type="button"
              onClick={toggleMenu}
            >
              <span className="hamburger-box">
                <span className="hamburger-inner"></span>
              </span>
            </button>
          </div>
        </Container>
      </Navbar>

      <div
        id="overlay"
        className={`overlay${isMenuOpen ? ' show' : ''}`}
        tabIndex={-1}
        hidden={!isMenuOpen}
        onClick={closeMenu}
      ></div>

      <aside
        id="mobile-sidebar"
        className={`mobile-sidebar${isMenuOpen ? ' open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <button
          id="closeBtn"
          className="close-btn"
          aria-label="Close menu"
          type="button"
          onClick={closeMenu}
        >
          <span className="material-icons" aria-hidden="true">
            close
          </span>
        </button>
        <Nav as="nav" className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Nav.Link
              key={link.label}
              href={link.href}
              className={link.isActive ? 'active' : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </Nav.Link>
          ))}
        </Nav>
        <div className="mobile-actions">
          <Button as="a" href="sign_in.html" variant="link" className="mobile-signin">
            Log In
          </Button>
          <Button as="a" href="sign_up.html" className="mobile-get-started" onClick={closeMenu}>
            Get Started
          </Button>
        </div>
      </aside>
    </>
  )
}

export default Header
