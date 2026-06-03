export default function Gallery() {
  const photos = [
    { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80', alt: 'Suasana interior AWANNA', span: 'lg:col-span-2 lg:row-span-2' },
    { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80', alt: 'Kopi spesial AWANNA', span: '' },
    { src: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80', alt: 'Hidangan AWANNA', span: '' },
    { src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&q=80', alt: 'Cafe ambiance', span: '' },
    { src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80', alt: 'Coffee art', span: '' },
    { src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&q=80', alt: 'Barista AWANNA', span: '' },
    { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80', alt: 'Fine dining AWANNA', span: 'lg:col-span-2' },
  ]

  return (
    <section id="gallery" className="py-24 bg-[#F8F4F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-right mb-16">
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

        {/* Masonry Gallery */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`relative overflow-hidden bg-(--color-muted) aspect-square ${photo.span} group cursor-pointer`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-(--color-primary)/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-medium">{photo.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
