import { useState, useEffect, useRef } from 'react'

export default function About() {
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

  return (
    <section id="about" className="relative py-24 bg-(--color-section-alt)">
      {/* Circle Rings — top left */}
      <div className="pointer-events-none opacity-10 overflow-hidden absolute inset-0">
        <svg
          className="absolute -top-16 -left-16 w-100 h-100 text-(--color-accent) transition-transform duration-100 ease-out will-change-transform"
          style={{ transform: `translateY(${Math.min(scrollY * -0.08, -25)}px)` }}
          viewBox="0 0 160 160" fill="none"
        >
          <circle cx="80" cy="80" r="75" stroke="currentColor" strokeWidth="2" />
          <circle cx="80" cy="80" r="65" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="80" cy="80" r="55" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-right mb-16">
          <div className="inline-flex items-center gap-2 mb-4 flex-row-reverse">
            <div className="h-px w-8 bg-(--color-accent)" />
            <span className="text-sm font-medium tracking-widest text-(--color-accent) uppercase">Tentang Kami</span>
            <div className="h-px w-8 bg-(--color-accent)" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-(--color-primary) mb-4">Cerita Di Balik AWANNA</h2>
          <p className="text-lg text-(--color-secondary) max-w-2xl ml-auto">
            Lebih dari sekadar kafe — tempat untuk terhubung, berkarya, dan menikmati hidup
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">

          {/* Photo large — spans 7 columns */}
          <div className="lg:col-span-7 row-span-2 relative overflow-hidden aspect-4/3 lg:aspect-auto lg:min-h-105">
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000&q=80"
              alt="Suasana AWANNA"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Brand story — spans 5 columns */}
          <div className="lg:col-span-5 bg-(--color-card) p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <span className="text-xs font-bold tracking-widest text-(--color-accent) uppercase mb-3">Sejak 2020</span>
            <h3 className="text-2xl sm:text-3xl font-bold text-(--color-primary) mb-4 leading-tight">
              Mimpi Sederhana Menjadi Ruang Ketiga
            </h3>
            <p className="text-(--color-secondary) leading-relaxed mb-4">
              AWANNA lahir dari kecintaan kami terhadap kopi berkualitas dan kuliner yang autentik.
              Berawal dari sebuah mimpi sederhana untuk menciptakan ruang ketiga —
              tempat di mana cerita bertemu cita rasa.
            </p>
            <p className="text-(--color-secondary) leading-relaxed">
              Setiap cangkir kopi yang kami sajikan menggunakan biji kopi pilihan dari petani lokal
              Indonesia. Setiap hidangan yang kami hadirkan dibuat dengan bahan-bahan segar
              dan penuh cinta.
            </p>
          </div>

          {/* Photo small — spans 5 columns */}
          <div className="lg:col-span-5 relative overflow-hidden aspect-4/3">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80"
              alt="Kopi AWANNA"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Quote card — spans 4 columns */}
          <div className="lg:col-span-4 bg-(--color-primary) text-(--color-on-primary) p-6 sm:p-8 flex flex-col justify-center">
            <svg className="w-8 h-8 text-(--color-accent) mb-3" viewBox="0 0 24 24" fill="currentColor" opacity="0.6">
              <path d="M10 11H6v-1c0-2.2 1.8-4 4-4V4c-3.3 0-6 2.7-6 6v5c0 1.7 1.3 3 3 3h3c1.7 0 3-1.3 3-3v-1c0-1.7-1.3-3-3-3zm10 0h-4v-1c0-2.2 1.8-4 4-4V4c-3.3 0-6 2.7-6 6v5c0 1.7 1.3 3 3 3h3c1.7 0 3-1.3 3-3v-1c0-1.7-1.3-3-3-3z"/>
            </svg>
            <blockquote className="text-lg sm:text-xl font-medium leading-relaxed mb-4">
              "Kopi yang baik tidak hanya tentang rasa, tapi tentang cerita yang menyertainya."
            </blockquote>
            <div className="text-sm opacity-70">— Pendiri AWANNA</div>
          </div>

          {/* Stats card — spans 3 columns */}
          <div className="lg:col-span-3 bg-(--color-card) p-6 sm:p-8 flex flex-col justify-center gap-5">
            {[
              { num: '50+', label: 'Menu Pilihan' },
              { num: '1K+', label: 'Pelanggan Puas' },
              { num: '4.9', label: 'Google Rating' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-(--color-accent)">{stat.num}</div>
                <div className="text-xs text-(--color-secondary) mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>

        {/* Visi Misi + Values — full width row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="bg-(--color-card) p-6 sm:p-8 border-l-2 border-(--color-accent)">
            <h4 className="font-bold text-(--color-foreground) mb-3">Visi Kami</h4>
            <p className="text-sm text-(--color-secondary) leading-relaxed">
              Menjadi kafe pilihan utama yang menginspirasi dan menghubungkan komunitas melalui
              pengalaman kuliner yang tak terlupakan.
            </p>
          </div>
          <div className="bg-(--color-card) p-6 sm:p-8 border-l-2 border-(--color-accent)">
            <h4 className="font-bold text-(--color-foreground) mb-3">Misi Kami</h4>
            <p className="text-sm text-(--color-secondary) leading-relaxed">
              Menyajikan produk berkualitas tinggi dengan harga terjangkau, mendukung petani dan
              pelaku usaha lokal, serta menciptakan suasana yang nyaman untuk semua.
            </p>
          </div>
        </div>

        {/* Values Tags */}
        <div className="flex flex-wrap gap-3 justify-center mt-8">
          {[
            { icon: 'M10 2v2M14 2v2M4 8h16M4 16h16M6 20h12a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'Specialty Coffee' },
            { icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', label: 'Bahan Segar' },
            { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', label: 'Komunitas' },
            { icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Lokal Pride' },
            { icon: 'M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3', label: 'Live Music' },
            { icon: 'M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01M4.929 19.07a9 9 0 0114.142 0M4.929 12.93a5 5 0 017.778 0M12 8h.01', label: 'Wi-Fi Gratis' },
          ].map(({ icon, label }) => (
            <span key={label} className="inline-flex items-center gap-2 px-4 py-2 bg-(--color-card) text-sm text-(--color-foreground) border border-(--color-border)">
              <svg className="w-4 h-4 text-(--color-accent)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
