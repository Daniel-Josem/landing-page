import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Target, Eye, Heart, ArrowRight, Star } from 'lucide-react'

const values = [
  { icon: Target, label: 'Misión',  text: 'Brindar soluciones de alta calidad que generen valor real en la vida de nuestros clientes.' },
  { icon: Eye,    label: 'Visión',  text: 'Ser el referente número uno del sector en nuestra región para el año 2030.' },
  { icon: Heart,  label: 'Valores', text: 'Honestidad, compromiso, innovación y respeto guían cada decisión que tomamos.' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="nosotros" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <div className="w-full h-96 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-2xl overflow-hidden">
              <div className="text-white text-center">
                <div className="text-8xl mb-4">🏢</div>
                <p className="text-white/80 font-medium">Nuestra empresa</p>
              </div>
              {/* Decorative rings */}
              <div className="absolute -top-8 -right-8 w-32 h-32 border-2 border-white/20 rounded-full" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 border-2 border-white/10 rounded-full" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4"
            >
              <div className="bg-amber-100 rounded-xl p-3">
                <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
              </div>
              <div>
                <p className="font-extrabold text-gray-900 text-xl">4.9 / 5</p>
                <p className="text-gray-500 text-sm">Calificación promedio</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">
              Quiénes somos
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Más de una década de{' '}
              <span className="text-primary-600">experiencia</span>
            </h2>
            <p className="mt-5 text-gray-500 text-lg leading-relaxed">
              Somos un equipo apasionado de profesionales dedicados a ofrecer los mejores
              servicios del mercado. Desde nuestra fundación, hemos ayudado a cientos de
              familias y empresas a alcanzar sus objetivos.
            </p>

            <div className="mt-8 space-y-5">
              {values.map(({ icon: Icon, label, text }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{label}</p>
                    <p className="text-gray-500 text-sm mt-0.5">{text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              href="#contacto"
              className="mt-10 inline-flex items-center gap-2 bg-primary-600 text-white font-bold px-8 py-4 rounded-full hover:bg-primary-700 transition-all hover:shadow-lg hover:shadow-primary-200 group"
            >
              Conoce más
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
