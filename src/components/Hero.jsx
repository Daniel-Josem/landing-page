import { motion } from 'framer-motion'
import { ArrowRight, Star, Users, Clock } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

const stats = [
  { icon: Users, value: '500+', label: 'Clientes' },
  { icon: Clock, value: '10+', label: 'Años' },
  { icon: Star, value: '98%', label: 'Satisfacción' },
]

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-700 via-primary-600 to-accent-500" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />

      {/* Floating dots decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <motion.span
          {...fadeUp(0.1)}
          className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-white/20"
        >
          ✦ Bienvenido a nuestro negocio
        </motion.span>

        <motion.h1 {...fadeUp(0.2)} className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Soluciones que{' '}
          <span className="relative inline-block">
            <span className="text-accent-400">transforman</span>
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-1 bg-accent-400/60 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            />
          </span>{' '}
          tu vida
        </motion.h1>

        <motion.p {...fadeUp(0.35)} className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
          Ofrecemos los mejores servicios del sector con calidad garantizada,
          atención personalizada y los mejores precios del mercado.
        </motion.p>

        <motion.div {...fadeUp(0.5)} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#servicios"
            className="group flex items-center justify-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-full hover:bg-primary-50 transition-all shadow-lg text-lg hover:shadow-xl"
          >
            Ver servicios
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contacto"
            className="border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white/10 transition-all text-lg backdrop-blur-sm"
          >
            Contactarnos
          </a>
        </motion.div>

        <motion.div {...fadeUp(0.7)} className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center">
              <Icon className="w-6 h-6 text-white/60 mb-2" />
              <p className="text-3xl font-extrabold">{value}</p>
              <p className="text-white/70 text-sm mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80H1440V40C1200 80 960 0 720 40C480 80 240 0 0 40V80Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
