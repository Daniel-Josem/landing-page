const services = [
  {
    icon: '⚡',
    title: 'Servicio Rápido',
    description:
      'Entregas y atención en tiempo récord. Valoramos tu tiempo y actuamos con agilidad en cada proceso.',
  },
  {
    icon: '🏆',
    title: 'Alta Calidad',
    description:
      'Materiales y procesos de primer nivel. Todo lo que hacemos pasa por un riguroso control de calidad.',
  },
  {
    icon: '💬',
    title: 'Soporte 24/7',
    description:
      'Siempre disponibles para atenderte. Nuestro equipo está listo para responder cualquier consulta.',
  },
  {
    icon: '💰',
    title: 'Mejores Precios',
    description:
      'Tarifas competitivas sin sacrificar la calidad. Encuentra la opción que mejor se adapte a tu presupuesto.',
  },
  {
    icon: '🔒',
    title: 'Garantía Total',
    description:
      'Respaldamos cada trabajo con garantía escrita. Tu satisfacción es nuestra prioridad número uno.',
  },
  {
    icon: '🌍',
    title: 'Cobertura Amplia',
    description:
      'Llegamos a toda la región. Sin importar dónde estés, podemos ayudarte de manera eficiente.',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">
            Lo que ofrecemos
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">
            Nuestros Servicios
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto text-lg">
            Diseñados para satisfacer tus necesidades con la mayor eficiencia y calidad posible.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="group p-8 rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 bg-white hover:bg-primary-50"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors">
                {s.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
