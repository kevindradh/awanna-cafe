import { useState, useEffect, useRef } from 'react'

export default function Hero({ lenis, mode, onToggleDark }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [activeSection, setActiveSection] = useState('home')
  const ticking = useRef(false)

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Menu', id: 'menu' },
    { name: 'About', id: 'about' },
    { name: 'Location', id: 'location' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Testimonials', id: 'testimonials' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY)
          // Active section detection
          const sections = navLinks.map((l) => document.getElementById(l.id))
          const scrollPos = window.scrollY + 120 // offset for navbar
          for (let i = sections.length - 1; i >= 0; i--) {
            if (sections[i] && sections[i].offsetTop <= scrollPos) {
              setActiveSection(navLinks[i].id)
              break
            }
          }
          ticking.current = false
        })
        ticking.current = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  })

  const scrollToSection = (e, id) => {
    e.preventDefault()
    if (lenis?.current) {
      lenis.current.scrollTo(`#${id}`, { duration: 1.2 })
      setMobileMenuOpen(false)
    } else {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        setMobileMenuOpen(false)
      }
    }
  }

  return (
    <section id="home" className="relative">
      {/* Navigation Bar — Glassmorphism */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-7xl bg-(--color-background)/80 backdrop-blur-xl border border-(--color-border)/30 shadow-lg shadow-black/5 rounded-none md:rounded-sm">
        <div className="px-4 sm:px-6">
          <div className="flex justify-between items-center h-14">
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, 'home')}
              className="text-xl font-bold text-(--color-primary) hover:text-(--color-accent) transition-colors duration-300"
            >
              AWANNA
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {/* Dark Mode Toggle */}
              <button
                onClick={onToggleDark}
                className="p-2 text-(--color-secondary) hover:text-(--color-accent) transition-colors duration-200 mr-2 cursor-pointer relative"
                aria-label={`Mode: ${mode === 'system' ? 'Sesuai perangkat' : mode === 'dark' ? 'Gelap' : 'Terang'}. Klik untuk ganti`}
                title={`${mode === 'system' ? '☀️ Sesuai Perangkat' : mode === 'dark' ? '🌙 Gelap' : '☀️ Terang'}`}
              >
                {mode === 'system' ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                  </svg>
                ) : mode === 'dark' ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                  </svg>
                )}
              </button>

              {navLinks.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-(--color-accent)'
                        : 'text-(--color-secondary) hover:text-(--color-foreground)'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-(--color-accent)" />
                    )}
                  </a>
                )
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-(--color-foreground) hover:bg-black/5 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <svg className="h-5 w-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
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
          <div className="md:hidden border-t border-(--color-border)/20 bg-(--color-background)/95 backdrop-blur-xl">
            <div className="px-4 py-3 space-y-1">
              {/* Dark Mode Toggle — Mobile */}
              <button
                onClick={onToggleDark}
                className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium text-(--color-secondary) hover:text-(--color-foreground) hover:bg-black/5 transition-colors duration-200 cursor-pointer"
              >
                {mode === 'system' ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                  </svg>
                ) : mode === 'dark' ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                  </svg>
                )}
                <span>{mode === 'system' ? 'Sesuai Perangkat' : mode === 'dark' ? 'Mode Gelap' : 'Mode Terang'}</span>
              </button>

              {navLinks.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                    className={`block px-3 py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-(--color-accent) bg-(--color-accent)/5'
                        : 'text-(--color-secondary) hover:text-(--color-foreground) hover:bg-black/5'
                    }`}
                  >
                    {link.name}
                  </a>
                )
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Content */}
      <div className="min-h-screen pt-20 bg-(--color-background) overflow-hidden relative">
        {/* Abstract Decorative Shapes with Parallax */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-15">
          {/* Large Circle - Top Right— slow */}
          <svg
            className="absolute -top-32 -right-32 w-125 h-125 text-(--color-accent) transition-transform duration-100 ease-out will-change-transform"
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
            className="absolute top-1/2 left-1/3 w-75 h-50 text-(--color-accent) transition-transform duration-100 ease-out will-change-transform"
            style={{ transform: `rotate(-15deg) translateY(${Math.min(scrollY * 0.08, 25)}px)` }}
            viewBox="0 0 200 100" fill="none"
          >
            <path d="M0 50 C 50 10, 100 90, 200 50" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {/* Small Circle - Middle Right — fast */}
          <svg
            className="absolute top-1/3 right-[40%] w-15 h-15 text-(--color-primary) transition-transform duration-100 ease-out will-change-transform"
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

              {/* Contact — Social + Hours */}
              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-(--color-border)">
                {/* Jam Operasional */}
                <div className="flex items-center gap-2 text-(--color-secondary)">
                  <svg className="w-5 h-5 text-(--color-accent)" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  <div className="text-sm">
                    <span className="font-medium text-(--color-foreground)">Buka Setiap Hari</span>
                    <span className="mx-1">·</span>
                    <span>08:00 – 22:00</span>
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="flex items-center gap-3">
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#25D366] hover:bg-[#1DA851] transition-colors duration-200"
                    aria-label="WhatsApp AWANNA"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp
                  </a>
                  <a
                    href="https://instagram.com/awanna.cafe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-linear-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90 transition-opacity duration-200"
                    aria-label="Instagram AWANNA"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                    Instagram
                  </a>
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
