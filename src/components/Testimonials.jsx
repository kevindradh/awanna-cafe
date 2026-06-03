const testimonials = [
  {
    name: 'Sarah Wijaya',
    role: 'Regular Customer',
    text: 'AWANNA adalah kafe favorit saya di Bandung! Kopinya luar biasa, suasananya nyaman, dan pelayanannya ramah.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    name: 'Andi Pratama',
    role: 'Food Blogger',
    text: 'Nasi Goreng AWANNA juara banget! Porsi besar, rasanya pas, dan penyajiannya cantik. Tempatnya juga aesthetic.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    name: 'Dian Permata',
    role: 'Event Organizer',
    text: 'Tim AWANNA sangat profesional, menu prasmanannya lengkap, dan tamu-tamu selalu puas. Recommended buat gathering!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
  {
    name: 'Rizky Hidayat',
    role: 'Freelancer',
    text: 'Cappuccino di sini salah satu yang terbaik. Harganya reasonable, tempatnya adem, stop kontak banyak. Perfect work from cafe!',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  },
  {
    name: 'Maya Sari',
    role: 'Mahasiswa',
    text: 'AWANNA tempat nongkrong favorit anak kampus. Es Kopi Susunya enak, harga bersahabat, sering ada diskon pelajar.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
  },
  {
    name: 'Fajar Nugroho',
    role: 'Pengusaha',
    text: 'Suasana AWANNA bikin betah berlama-lama. Tempat yang pas untuk meeting santai sambil ngopi.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
  },
  {
    name: 'Linda Kusuma',
    role: 'Designer',
    text: 'Desain interiornya aesthetic banget, cocok buat foto-foto. Kopinya juga juara!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
  },
  {
    name: 'Bambang S.',
    role: 'Koki',
    text: 'Porsinya generous, harganya terjangkau. Jadi langganan tetap sejak buka.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=100&q=80',
  },
]

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`w-3.5 h-3.5 ${s <= rating ? 'text-(--color-accent)' : 'text-(--color-border)'}`} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ t }) {
  return (
    <div className="shrink-0 w-85 bg-(--color-card) border border-(--color-border) p-6 mx-4 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex gap-4">
        <img
          src={t.avatar}
          alt={t.name}
          className="w-12 h-12 rounded-full object-cover shrink-0"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <Stars rating={t.rating} />
          <p className="text-sm text-(--color-secondary) leading-relaxed mt-3 line-clamp-3">
            "{t.text}"
          </p>
          <div className="mt-3">
            <div className="font-semibold text-sm text-(--color-foreground) truncate">{t.name}</div>
            <div className="text-xs text-(--color-secondary)">{t.role}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const half = Math.ceil(testimonials.length / 2)
  const row1 = testimonials.slice(0, half)
  const row2 = testimonials.slice(half)

  return (
    <section id="testimonials" className="py-24 bg-(--color-background) overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-(--color-accent)" />
            <span className="text-sm font-medium tracking-widest text-(--color-accent) uppercase">Testimoni</span>
            <div className="h-px w-8 bg-(--color-accent)" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-(--color-primary) mb-4">Apa Kata Mereka</h2>
          <p className="text-lg text-(--color-secondary) max-w-2xl mx-auto">
            Pengalaman nyata dari pelanggan setia AWANNA
          </p>
        </div>

        {/* Aggregate */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-4">
            <div className="text-5xl font-bold text-(--color-primary)">4.8</div>
            <div className="text-left">
              <Stars rating={5} />
              <div className="text-sm text-(--color-secondary) mt-1">Rating Keseluruhan</div>
            </div>
          </div>
          <div className="flex -space-x-2">
            {testimonials.slice(0, 5).map((t, i) => (
              <img key={i} src={t.avatar} alt={`User ${t.name}`} className="w-10 h-10 rounded-full border-2 border-white object-cover" />
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-white bg-(--color-primary) flex items-center justify-center text-(--color-on-primary) text-xs font-bold">+{testimonials.length - 5}</div>
          </div>
        </div>
      </div>

      {/* Running Cards */}
      <div className="space-y-6">
        {/* Row 1 — ke kanan */}
        <div className="group flex overflow-hidden">
          <div className="flex animate-scroll-right group-hover:[animation-play-state:paused]">
            {[...row1, ...row1, ...row1].map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>

        {/* Row 2 — ke kiri */}
        <div className="group flex overflow-hidden">
          <div className="flex animate-scroll-left group-hover:[animation-play-state:paused]">
            {[...row2, ...row2, ...row2].map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
