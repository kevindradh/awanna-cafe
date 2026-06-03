import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Location from './components/Location'

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Menu />
      <About />
      <Location />

      <section id="gallery" className="min-h-screen flex items-center justify-center bg-(--color-background)">
        <h2 className="text-4xl font-bold text-(--color-primary)">Gallery Section</h2>
      </section>

      <section id="testimonials" className="min-h-screen flex items-center justify-center bg-(--color-muted)">
        <h2 className="text-4xl font-bold text-(--color-primary)">Testimonials Section</h2>
      </section>
    </div>
  )
}

export default App
