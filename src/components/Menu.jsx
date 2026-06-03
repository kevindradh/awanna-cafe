import { useState } from 'react'

const categories = [
  {
    id: 'kopi-panas',
    name: 'Kopi & Minuman Panas',
    items: [
      { name: 'Espresso AWANNA', desc: 'Kopi espresso klasik dengan cita rasa kuat dan aroma khas', price: 'Rp 28K', featured: true, img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80' },
      { name: 'Cappuccino', desc: 'Espresso dengan steamed milk dan busa susu yang lembut', price: 'Rp 38K', featured: true, img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80' },
      { name: 'Café Latte', desc: 'Kombinasi espresso dan susu steamed yang creamy', price: 'Rp 42K', featured: true, img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80' },
      { name: 'Americano', desc: 'Espresso dengan tambahan air panas', price: 'Rp 32K' },
      { name: 'Flat White', desc: 'Espresso dengan microfoam susu yang halus', price: 'Rp 40K' },
      { name: 'Mocha', desc: 'Espresso dengan chocolate sauce dan steamed milk', price: 'Rp 45K' },
    ],
  },
  {
    id: 'minuman-dingin',
    name: 'Minuman Dingin',
    items: [
      { name: 'Es Kopi Susu AWANNA', desc: 'Kopi susu segar dengan es batu, signature minuman kami', price: 'Rp 35K', featured: true, img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80' },
      { name: 'Iced Matcha Latte', desc: 'Matcha premium dengan susu segar dan es batu', price: 'Rp 42K', featured: true, img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80' },
      { name: 'Cold Brew', desc: 'Kopi cold brew yang diseduh 24 jam untuk rasa maksimal', price: 'Rp 38K' },
      { name: 'Iced Americano', desc: 'Americano segar dengan es batu', price: 'Rp 35K' },
      { name: 'Smoothie Mangga', desc: 'Smoothie mangga segar dengan yogurt', price: 'Rp 45K' },
      { name: 'Lemonade Fresh', desc: 'Lemonade segar dengan mint dan es batu', price: 'Rp 32K' },
    ],
  },
  {
    id: 'makanan',
    name: 'Makanan',
    items: [
      { name: 'Nasi Goreng AWANNA', desc: 'Nasi goreng spesial dengan telur, ayam, dan udang', price: 'Rp 55K', featured: true, img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80' },
      { name: 'Pasta Carbonara', desc: 'Pasta dengan saus carbonara creamy dan bacon', price: 'Rp 58K', featured: true, img: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80' },
      { name: 'Club Sandwich', desc: 'Roti panggang dengan ayam, selada, tomat, dan mayonnaise', price: 'Rp 48K', featured: true, img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80' },
      { name: 'Caesar Salad', desc: 'Selada segar dengan crouton, parmesan, dan dressing caesar', price: 'Rp 42K' },
      { name: 'French Fries', desc: 'Kentang goreng renyah dengan saus pilihan', price: 'Rp 35K' },
      { name: 'Chicken Wrap', desc: 'Wrap tortilla dengan ayam, sayuran, dan saus ranch', price: 'Rp 45K' },
    ],
  },
  {
    id: 'dessert',
    name: 'Dessert',
    items: [
      { name: 'Tiramisu', desc: 'Tiramisu klasik Italia dengan mascarpone dan kopi', price: 'Rp 48K', featured: true, img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80' },
      { name: 'Chocolate Lava Cake', desc: 'Cake coklat dengan lelehan coklat cair di dalamnya', price: 'Rp 52K', featured: true, img: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80' },
      { name: 'New York Cheesecake', desc: 'Cheesecake creamy dengan topping berry segar', price: 'Rp 48K', featured: true, img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80' },
      { name: 'Banana Split', desc: 'Pisang dengan es krim, coklat, dan whipped cream', price: 'Rp 45K' },
      { name: 'Panna Cotta', desc: 'Pudding Italia dengan saus buah segar', price: 'Rp 42K' },
      { name: 'Cookies & Cream', desc: 'Ice cream vanilla dengan potongan cookies', price: 'Rp 38K' },
    ],
  },
]

function FeaturedCard({ item }) {
  const [imgErr, setImgErr] = useState(false)

  return (
    <div className="group bg-(--color-background) border border-(--color-border) transition-all duration-300 hover:border-(--color-accent) hover:shadow-lg">
      <div className="relative overflow-hidden aspect-4/3">
        {!imgErr ? (
          <img
            src={item.img}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgErr(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-(--color-muted) flex items-center justify-center">
            <svg className="w-10 h-10 text-(--color-border)" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-(--color-primary)/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium tracking-wider uppercase bg-(--color-accent) text-white">
          Signature
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-(--color-foreground) truncate">{item.name}</h4>
            <p className="mt-1 text-sm text-(--color-secondary) leading-relaxed line-clamp-2">{item.desc}</p>
          </div>
          <span className="text-lg font-bold text-(--color-accent) whitespace-nowrap leading-none mt-0.5">{item.price}</span>
        </div>
      </div>
    </div>
  )
}

function ListItem({ item }) {
  return (
    <div className="flex items-center justify-between py-3 px-4 border-b border-(--color-border) last:border-b-0 hover:bg-(--color-muted)/40 transition-colors duration-200">
      <div className="flex-1 min-w-0 pr-4">
        <h4 className="font-medium text-(--color-foreground)">{item.name}</h4>
        <p className="text-sm text-(--color-secondary) mt-0.5 line-clamp-1">{item.desc}</p>
      </div>
      <span className="text-base font-semibold text-(--color-accent) whitespace-nowrap">{item.price}</span>
    </div>
  )
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id)

  const active = categories.find((c) => c.id === activeCategory)

  return (
    <section id="menu" className="py-24 bg-(--color-background)">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Tabs — side by side di desktop */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8 gap-6 lg:gap-12">
          <div className="text-left max-w-xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-(--color-accent)" />
              <span className="text-sm font-medium tracking-widest text-(--color-accent) uppercase">Menu Kami</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-(--color-primary) mb-4">Nikmati Pilihan Terbaik Kami</h2>
            <p className="text-lg text-(--color-secondary)">
              Setiap hidangan dan minuman dibuat dengan bahan-bahan pilihan terbaik
            </p>
          </div>

          {/* Desktop tabs — muncul lg ke atas */}
          <div className="hidden lg:flex gap-2 flex-wrap shrink-0 self-end">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-(--color-primary) text-(--color-on-primary)'
                      : 'bg-(--color-background) text-(--color-secondary) border border-(--color-border) hover:border-(--color-accent)'
                  }`}
                >
                  {cat.name}
                </button>
              )
            })}
          </div>
        </div>

        {/* Mobile/Tablet Tabs — Sticky, hanya muncul di bawah lg */}
        <div className="sticky lg:hidden top-19 z-30 mx-auto w-[calc(100%+0)] sm:w-auto max-w-7xl bg-(--color-background)/80 backdrop-blur-xl border border-(--color-border)/30 shadow-lg shadow-black/5 py-2.5 px-4 mb-8 overflow-x-auto scrollbar-hide rounded-none sm:rounded-sm">
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-(--color-primary) text-(--color-on-primary)'
                      : 'bg-(--color-card) text-(--color-foreground) border border-(--color-border) hover:border-(--color-accent) hover:text-(--color-accent)'
                  }`}
                >
                  {cat.name}
                </button>
              )
            })}
          </div>
        </div>

        {/* Featured Items Grid + Regular Items List */}
        {active && (
          <div className="space-y-10">
            {/* Featured — card grid */}
            {active.items.filter((i) => i.featured).length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {active.items.filter((i) => i.featured).map((item, i) => (
                  <FeaturedCard key={i} item={item} />
                ))}
              </div>
            )}

            {/* Regular — compact list */}
            {active.items.filter((i) => !i.featured).length > 0 && (
              <div className="bg-(--color-background) border border-(--color-border)">
                <div className="px-4 py-3 border-b border-(--color-border) bg-(--color-muted)/30">
                  <span className="text-xs font-medium tracking-wider uppercase text-(--color-secondary)">Menu Lainnya</span>
                </div>
                {active.items.filter((i) => !i.featured).map((item, i) => (
                  <ListItem key={i} item={item} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
