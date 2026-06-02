import Hero from './components/Hero'

function App() {
  return (
    <div className="min-h-screen">
      <Hero />

      {/* Placeholder sections for future implementation */}
      <section id="menu" className="min-h-screen flex items-center justify-center bg-(--color-muted)">
        <h2 className="text-4xl font-bold text-(--color-primary)">Menu Section</h2>
      </section>

      <section id="about" className="min-h-screen flex items-center justify-center bg-(--color-background)">
        <h2 className="text-4xl font-bold text-(--color-primary)">About Section</h2>
      </section>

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
