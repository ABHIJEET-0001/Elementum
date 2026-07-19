import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Approach from './components/Approach.jsx'
import Services from './components/Services.jsx'
import Testimonials from './components/Testimonials.jsx'
import Newsletter from './components/Newsletter.jsx'
import Footer from './components/Footer.jsx'
import useScrollReveal from './hooks/useScrollReveal.js'

export default function App() {
  useScrollReveal()

  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <Approach />
        <Services />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
