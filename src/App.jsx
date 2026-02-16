import Navbar from './components/Navbnar'
import Hero from './components/Hero'
import Features from './components/Features'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <CTA />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
