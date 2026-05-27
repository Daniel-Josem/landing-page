import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Trophy, Headphones, DollarSign, ShieldCheck, Globe } from 'lucide-react'

const services = [
  { icon: Zap,          title: 'Servicio Rápido',  description: 'Entregas y atención en tiempo récord. Valoramos tu tiempo y actuamos con agilidad en cada proceso.' },
  { icon: Trophy,       title: 'Alta Calidad',      description: 'Materiales y procesos de primer nivel. Todo lo que hacemos pasa por un riguroso control de calidad.' },
  { icon: Headphones,   title: 'Soporte 24/7',      description: 'Siempre disponibles para atenderte. Nuestro equipo está listo para responder cualquier consulta.' },
  { icon: DollarSign,   title: 'Mejores Precios',   description: 'Tarifas competitivas sin sacrificar la calidad. Encuentra la opción que mejor se adapte a tu presupuesto.' },
  { icon: ShieldCheck,  title: 'Garantía Total',    description: 'Respaldamos cada trabajo con garantía escrita. Tu satisfacción es nuestra prioridad número uno.' },
  { icon: Globe,        title: 'Cobertura Amplia',  description: 'Llegamos a toda la región. Sin importar dónde estés, podemos ayudarte de manera eficiente.' },
]

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { icon: Icon, title, description } = service

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="group p-8 rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 bg-white hover:bg-primary-50 cursor-default"
    >
      <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary-600 transition-colors duration-300">
        <Icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors">
        {title}
      </h3>
      <p className="text-gray-500 leading-relaxed">{description}</p>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">
            Lo que ofrecemos
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">
            Nuestros Servicios
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto text-lg">
            Diseñados para satisfacer tus necesidades con la mayor eficiencia y calidad posible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
