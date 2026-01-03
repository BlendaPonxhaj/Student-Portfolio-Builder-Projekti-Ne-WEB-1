import About from './components/About'
import Features from './components/Features'
import Header from './components/Header'
import Hero from './components/Hero'
import RotatedLabel from './components/RotatedLabel'
import Showcase from './components/Showcase'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <RotatedLabel />
      <main role="main">
        <Hero />
        <Features />
        <Showcase />
        <About />
        <Testimonials />
      </main>
      <Footer />
    </>
  )
}

export default App
