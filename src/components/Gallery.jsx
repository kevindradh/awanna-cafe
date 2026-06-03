import { useState } from 'react'

const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'suasana', label: 'Suasana' },
  { id: 'kopi', label: 'Kopi' },
  { id: 'makanan', label: 'Makanan' },
]

const photos = [
  { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80', alt: 'Interior utama AWANNA', cat: 'suasana', featured: true },
  { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80', alt: 'Espresso AWANNA', cat: 'kopi' },
  { src: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80', alt: 'Hidangan spesial AWANNA', cat: 'makanan' },
  { src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80', alt: 'Sudut cozy AWANNA', cat: 'suasana' },
  { src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80', alt: 'Latte art', cat: 'kopi' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', alt: 'Dining area AWANNA', cat: 'suasana', featured: true },
  { src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80', alt: 'Barista AWANNA', cat: 'suasana' },
  { src: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80', alt: 'Cappuccino classic', cat: 'kopi' },
  { src: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80', alt: 'Nasi Goreng AWANNA', cat: 'makanan' },
  { src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80', alt: 'Iced coffee', cat: 'kopi' },
  { src: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80', alt: 'Pasta special', cat: 'makanan' },
  { src: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80', alt: 'Cheesecake AWANNA', cat: 'makanan' },
]

export default function Gallery() {
  const [activeCat, setActiveCat] = useState('all')

  const filtered = activeCat === 'all'
    ? photos
    : photos.filter((p) => p.cat === activeCat)

  return (
    <section id="gallery" className="py-24 bg-(--color-section-alt)">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — rata kanan (desktop) */}
        <div className="text-right mb-12">
          <div className="inline-flex items-center gap-2 mb-4 flex-row-reverse">
            <div className="h-px w-8 bg-(--color-accent)" />
            <span className="text-sm font-medium tracking-widest text-(--color-accent) uppercase">Galeri</span>
            <div className="h-px w-8 bg-(--color-accent)" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-(--color-primary) mb-4">Dokumentasi AWANNA</h2>
          <p className="text-lg text-(--color-secondary) max-w-2xl ml-auto">
            Momen-momen terbaik di AWANNA — dari secangkir kopi hingga suasana hangat kebersamaan
          </p>
        </div>

        {/* Desktop tabs — muncul lg ke atas */}
        <div className="hidden lg:flex justify-end gap-2 mb-10 flex-wrap">
          {categories.map((cat) => {
            const isActive = activeCat === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={`px-5 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-(--color-primary) text-(--color-on-primary)'
                    : 'bg-(--color-card) text-(--color-secondary) border border-(--color-border) hover:border-(--color-accent)'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Mobile/Tablet Tabs — Sticky, hanya muncul di bawah lg */}
        <div className="sticky lg:hidden top-19 z-30 mx-auto w-[calc(100%+0)] sm:w-auto max-w-7xl bg-(--color-background)/80 backdrop-blur-xl border border-(--color-border)/30 shadow-lg shadow-black/5 py-2.5 px-4 mb-8 overflow-x-auto scrollbar-hide rounded-none sm:rounded-sm">
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => {
              const isActive = activeCat === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className={`px-6 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-(--color-primary) text-(--color-on-primary)'
                      : 'bg-(--color-card) text-(--color-foreground) border border-(--color-border) hover:border-(--color-accent) hover:text-(--color-accent)'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300">
          {filtered.map((photo, i) => {
            const isFeatured = photo.featured
            const isLastRowSmall = filtered.length - i <= 2 && filtered.length > 4

            return (
              <div
                key={i}
                className={`relative overflow-hidden bg-(--color-muted) group cursor-pointer ${
                  isFeatured ? 'lg:col-span-2 lg:row-span-2' : ''
                } ${isLastRowSmall && !isFeatured ? 'lg:col-span-2' : ''} aspect-square lg:aspect-auto ${
                  isFeatured ? 'lg:min-h-80' : 'lg:aspect-square'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-(--color-primary)/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-5">
                  <div>
                    <span className="text-white text-sm font-medium block">{photo.alt}</span>
                    <span className="text-white/60 text-xs capitalize mt-0.5">
                      {categories.find((c) => c.id === photo.cat)?.label}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-(--color-secondary)">
            <p>Tidak ada foto untuk kategori ini</p>
          </div>
        )}
      </div>
    </section>
  )
}
