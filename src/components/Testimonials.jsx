import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ana García',
    role: 'Emprendedora',
    avatar: 'AG',
    color: 'from-pink-500 to-rose-500',
    text: 'Excelente atención desde el primer contacto. El equipo fue muy profesional y entregaron todo a tiempo. Totalmente recomendado.',
  },
  {
    name: 'Carlos Martínez',
    role: 'Gerente de empresa',
    avatar: 'CM',
    color: 'from-blue-500 to-primary-600',
    text: 'Llevamos 3 años trabajando con ellos y la calidad nunca ha bajado. Son de total confianza y sus precios son muy competitivos.',
  },
  {
    name: 'Laura Rodríguez',
    role: 'Diseñadora',
    avatar: 'LR',
    color: 'from-violet-500 to-purple-600',
    text: 'Me sorprendió la rapidez y el nivel de detalle en el trabajo. Sin duda el mejor servicio que he contratado en mucho tiempo.',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="testimonios" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">
            Opiniones reales
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">
            Lo que dicen nuestros clientes
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15, ease: 'easeOut' }}
              className="relative p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary-100 group-hover:text-primary-200 transition-colors" />

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed italic mb-6">"{t.text}"</p>

              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
