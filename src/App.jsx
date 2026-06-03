import { useState, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Location from './components/Location'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

// Lenis Smooth Scroll
function useLenis() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    })

    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return lenisRef
}

function BackToTop({ lenis }) {
  const [visible, setVisible] = useState(false)
  const [onFooter, setOnFooter] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setVisible(scrollY > 400)

      const footer = document.getElementById('footer-section')
      if (footer) {
        const rect = footer.getBoundingClientRect()
        setOnFooter(rect.top < window.innerHeight && rect.bottom > 0)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    if (lenis?.current) {
      lenis.current.scrollTo(0, { duration: 1.5 })
    }
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-40 w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      } ${
        onFooter
          ? 'bg-white text-(--color-primary) hover:bg-(--color-muted)'
          : 'bg-(--color-primary) text-(--color-on-primary) hover:bg-(--color-accent)'
      }`}
      aria-label="Kembali ke atas"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  )
}

function App() {
  const lenis = useLenis()

  return (
    <div className="min-h-screen">
      <Hero lenis={lenis} />
      <Menu />
      <About />
      <Location />
      <Gallery />
      <Testimonials />
      <Footer />
      <BackToTop lenis={lenis} />
    </div>
  )
}

export default App
