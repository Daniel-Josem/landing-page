const testimonials = [
  {
    name: 'Ana García',
    role: 'Emprendedora',
    avatar: 'AG',
    stars: 5,
    text: 'Excelente atención desde el primer contacto. El equipo fue muy profesional y entregaron todo a tiempo. Totalmente recomendado.',
  },
  {
    name: 'Carlos Martínez',
    role: 'Gerente de empresa',
    avatar: 'CM',
    stars: 5,
    text: 'Llevamos 3 años trabajando con ellos y la calidad nunca ha bajado. Son de total confianza y sus precios son muy competitivos.',
  },
  {
    name: 'Laura Rodríguez',
    role: 'Diseñadora',
    avatar: 'LR',
    stars: 5,
    text: 'Me sorprendió la rapidez y el nivel de detalle en el trabajo. Sin duda el mejor servicio que he contratado en mucho tiempo.',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-accent-500 text-lg">★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">
            Opiniones reales
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <Stars count={t.stars} />
              <p className="mt-4 text-gray-600 leading-relaxed italic">"{t.text}"</p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
