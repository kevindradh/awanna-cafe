import { useState, useEffect, useRef } from 'react'

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const ticking = useRef(false)

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY)
          ticking.current = false
        })
        ticking.current = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Location/Contact', href: '#location' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
  ]

  const scrollToSection = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <section id="home" className="relative">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-(--color-background)/95 backdrop-blur-sm border-b border-(--color-border)">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              className="text-2xl font-bold text-(--color-primary) hover:text-(--color-accent) transition-colors duration-300"
            >
              AWANNA
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-(--color-foreground) hover:text-(--color-accent) transition-colors duration-200 font-medium cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-(--color-foreground) hover:bg-(--color-muted) transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-(--color-border) bg-(--color-background)">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="block px-3 py-2 rounded-md text-(--color-foreground) hover:bg-(--color-muted) hover:text-(--color-accent) transition-colors duration-200 font-medium cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Content */}
      <div className="min-h-screen pt-16 bg-(--color-background) overflow-hidden relative">
        {/* Abstract Decorative Shapes with Parallax */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-15">
          {/* Large Circle - Top Right— slow */}
          <svg
            className="absolute -top-32 -right-32 w-[500px] h-[500px] text-(--color-accent) transition-transform duration-100 ease-out will-change-transform"
            style={{ transform: `translateY(${Math.min(scrollY * -0.1, -30)}px)` }}
            viewBox="0 0 200 200" fill="none"
          >
            <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="2" />
            <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="75" stroke="currentColor" strokeWidth="1" />
          </svg>
          {/* Dot Grid - Bottom Left — gerak ke atas */}
          <svg
            className="absolute bottom-20 left-10 w-40 h-40 text-(--color-primary) transition-transform duration-100 ease-out will-change-transform"
            style={{ transform: `translateY(${Math.min(scrollY * 0.12, 40)}px)` }}
            viewBox="0 0 100 100" fill="currentColor"
          >
            {Array.from({ length: 25 }).map((_, i) => (
              <circle key={i} cx={10 + (i % 5) * 20} cy={10 + Math.floor(i / 5) * 20} r="2" />
            ))}
          </svg>
          {/* Curved Line — medium */}
          <svg
            className="absolute top-1/2 left-1/3 w-[300px] h-[200px] text-(--color-accent) transition-transform duration-100 ease-out will-change-transform"
            style={{ transform: `rotate(-15deg) translateY(${Math.min(scrollY * 0.08, 25)}px)` }}
            viewBox="0 0 200 100" fill="none"
          >
            <path d="M0 50 C 50 10, 100 90, 200 50" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {/* Small Circle - Middle Right — fast */}
          <svg
            className="absolute top-1/3 right-[40%] w-[60px] h-[60px] text-(--color-primary) transition-transform duration-100 ease-out will-change-transform"
            style={{ transform: `translateY(${Math.min(scrollY * -0.15, -50)}px)` }}
            viewBox="0 0 60 60" fill="none"
          >
            <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
          {/* Tiny Dot - Top Left — paling cepat */}
          <svg
            className="absolute top-20 left-[15%] w-3 h-3 text-(--color-accent) transition-transform duration-100 ease-out will-change-transform"
            style={{ transform: `translateY(${Math.min(scrollY * -0.2, -60)}px)` }}
            viewBox="0 0 8 8" fill="currentColor"
          >
            <circle cx="4" cy="4" r="4" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 min-h-[calc(100vh-4rem)] items-center py-12 lg:py-0">

            {/* Left Side - Text Content */}
            <div className="flex flex-col justify-center space-y-8 animate-fade-in">
              {/* Small Label */}
              <div className="inline-flex items-center space-x-2">
                <div className="h-px w-12 bg-(--color-accent)"></div>
                <span className="text-sm font-medium tracking-widest text-(--color-accent) uppercase">
                  Cafe & Restaurant
                </span>
              </div>

              {/* Brand Name */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-(--color-primary) leading-tight">
                AWANNA
              </h1>

              {/* Tagline */}
              <p className="text-lg sm:text-xl lg:text-2xl text-(--color-secondary) leading-relaxed max-w-xl">
                Tempat Terbaik untuk Menikmati Kopi & Kuliner Berkualitas dengan Suasana yang Nyaman
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#menu"
                  onClick={(e) => scrollToSection(e, '#menu')}
                  className="px-8 py-4 bg-(--color-primary) text-(--color-on-primary) rounded-none font-medium text-base hover:bg-(--color-accent) transition-all duration-300 text-center cursor-pointer relative overflow-hidden group/btn"
                >
                  <span className="relative z-10">Lihat Menu Kami</span>
                  <span className="absolute inset-0 bg-(--color-accent) translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></span>
                </a>
                <a
                  href="#location"
                  onClick={(e) => scrollToSection(e, '#location')}
                  className="px-8 py-4 bg-transparent border-2 border-(--color-primary) text-(--color-primary) rounded-none font-medium text-base hover:bg-(--color-primary) hover:text-(--color-on-primary) transition-all duration-300 text-center cursor-pointer"
                >
                  Kunjungi Kami
                </a>
              </div>

              {/* Info Stats */}
              <div className="flex flex-wrap gap-8 pt-4">
                <div className="group/stat">
                  <div className="text-3xl font-bold text-(--color-primary) transition-all duration-300 group-hover/stat:text-(--color-accent)">12+</div>
                  <div className="text-sm text-(--color-secondary) mt-1">Tahun Berpengalaman</div>
                </div>
                <div className="group/stat">
                  <div className="text-3xl font-bold text-(--color-primary) transition-all duration-300 group-hover/stat:text-(--color-accent)">50+</div>
                  <div className="text-sm text-(--color-secondary) mt-1">Menu Pilihan</div>
                </div>
                <div className="group/stat">
                  <div className="text-3xl font-bold text-(--color-primary) transition-all duration-300 group-hover/stat:text-(--color-accent)">1000+</div>
                  <div className="text-sm text-(--color-secondary) mt-1">Pelanggan Puas</div>
                </div>
              </div>
            </div>

            {/* Right Side - Images Grid */}
            <div className="relative animate-fade-in-delay">
              <div className="grid grid-cols-2 gap-4 lg:gap-6">
                {/* Large Main Image */}
                <div className="col-span-2 row-span-2 relative overflow-hidden bg-(--color-muted) aspect-4/3 group">
                  <img
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
                    alt="AWANNA Cafe Interior"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-(--color-primary)/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Small Image - Bottom Left */}
                <div className="relative overflow-hidden bg-(--color-muted) aspect-square group">
                  <img
                    src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80"
                    alt="Coffee Cup"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-(--color-primary)/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Small Image - Bottom Right */}
                <div className="relative overflow-hidden bg-(--color-muted) aspect-square group">
                  <img
                    src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80"
                    alt="Delicious Food"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-(--color-primary)/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
