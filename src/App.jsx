import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Menu />
      <About />

      <section id="location" className="min-h-screen flex items-center justify-center bg-(--color-muted)">
        <h2 className="text-4xl font-bold text-(--color-primary)">Location/Contact Section</h2>
      </section>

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
