import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import './index.css'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Methodology from './components/Methodology'
import WhyUs from './components/WhyUs'
import Portfolio from './components/Portfolio'
import Testimonials from './components/Testimonials'
import CtaBanner from './components/CtaBanner'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

const WHATSAPP_URL = 'https://wa.me/237687240209'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar whatsappUrl={WHATSAPP_URL} />
          <main>
            <Hero whatsappUrl={WHATSAPP_URL} />
            <About />
            <Services />
            <Methodology />
            <WhyUs />
            <Portfolio />
            <Testimonials />
            <CtaBanner whatsappUrl={WHATSAPP_URL} />
            <Contact whatsappUrl={WHATSAPP_URL} />
          </main>
          <Footer whatsappUrl={WHATSAPP_URL} />
          <WhatsAppFloat whatsappUrl={WHATSAPP_URL} />
        </>
      )}
    </>
  )
}

export default App
