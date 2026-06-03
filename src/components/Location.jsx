import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const position = [-6.9147, 107.6098]

export default function Location() {
  return (
    <section id="location" className="py-24 bg-(--color-background)">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-16 gap-6 lg:gap-12">
          <div className="text-left max-w-xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-(--color-accent)" />
              <span className="text-sm font-medium tracking-widest text-(--color-accent) uppercase">Lokasi & Kontak</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-(--color-primary) mb-4">Temukan Kami</h2>
            <p className="text-lg text-(--color-secondary)">
              Kunjungi AWANNA dan rasakan sendiri pengalaman kuliner terbaik
            </p>
          </div>
        </div>

        {/* Split Layout: Map + Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">

          {/* Map — 3 kolom */}
          <div className="lg:col-span-3 relative overflow-hidden bg-(--color-muted) z-0 min-h-75 lg:min-h-90">
            <MapContainer
              center={position}
              zoom={15}
              scrollWheelZoom={false}
              dragging={false}
              zoomControl={false}
              doubleClickZoom={false}
              touchZoom={false}
              trackResize={true}
              className="w-full h-full absolute inset-0"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={position}>
                <Popup>
                  AWANNA Cafe & Restaurant<br />
                  Jl. Merdeka No. 42, Bandung
                </Popup>
              </Marker>
            </MapContainer>
          </div>

          {/* Info Cards — 2 kolom */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-5">
            {/* Alamat */}
            <div className="bg-(--color-card) p-5 sm:p-6 border border-(--color-border)">
              <div className="w-9 h-9 bg-(--color-primary) flex items-center justify-center mb-3">
                <svg className="w-4 h-4 text-(--color-on-primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              </div>
              <h3 className="font-semibold text-sm text-(--color-foreground) mb-1">Alamat</h3>
              <p className="text-sm text-(--color-secondary) leading-relaxed">
                Jl. Merdeka No. 42<br />Bandung, Jawa Barat 40115
              </p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-(--color-accent) text-xs font-medium mt-2 hover:underline">
                Buka di Google Maps →
              </a>
            </div>

            {/* Jam Operasional */}
            <div className="bg-(--color-card) p-5 sm:p-6 border border-(--color-border)">
              <div className="w-9 h-9 bg-(--color-primary) flex items-center justify-center mb-3">
                <svg className="w-4 h-4 text-(--color-on-primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
              <h3 className="font-semibold text-sm text-(--color-foreground) mb-2">Jam Operasional</h3>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-(--color-secondary)">Sen – Jum</span>
                  <span className="font-medium text-(--color-foreground)">08:00 – 22:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-(--color-secondary)">Sab – Min</span>
                  <span className="font-medium text-(--color-foreground)">09:00 – 23:00</span>
                </div>
              </div>
            </div>

            {/* Kontak */}
            <div className="bg-(--color-card) p-5 sm:p-6 border border-(--color-border)">
              <div className="w-9 h-9 bg-(--color-primary) flex items-center justify-center mb-3">
                <svg className="w-4 h-4 text-(--color-on-primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
              </div>
              <h3 className="font-semibold text-sm text-(--color-foreground) mb-1">Kontak</h3>
              <p className="text-sm text-(--color-secondary)">+62 812-3456-7890</p>
              <p className="text-sm text-(--color-secondary)">hello@awanna.cafe</p>
            </div>

            {/* Social */}
            <div className="bg-(--color-primary) p-5 sm:p-6 flex flex-col items-center justify-center text-center border border-(--color-primary)">
              <p className="text-(--color-on-primary)/50 text-xs uppercase tracking-wider mb-3">Ikuti Kami</p>
              <div className="flex gap-3 mb-3">
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-(--color-on-primary)/15 hover:bg-(--color-on-primary)/25 flex items-center justify-center transition-colors" aria-label="WhatsApp">
                  <svg className="w-4 h-4 text-(--color-on-primary)" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
                <a href="https://instagram.com/awanna.cafe" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-(--color-on-primary)/15 hover:bg-(--color-on-primary)/25 flex items-center justify-center transition-colors" aria-label="Instagram">
                  <svg className="w-4 h-4 text-(--color-on-primary)" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
              </div>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="text-xs text-(--color-on-primary)/70 hover:text-(--color-on-primary) border border-(--color-on-primary)/20 px-3 py-1.5 hover:bg-(--color-on-primary)/10 transition-colors">
                Chat WhatsApp
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
