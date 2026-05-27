const values = [
  { label: 'Misión', text: 'Brindar soluciones de alta calidad que generen valor real en la vida de nuestros clientes.' },
  { label: 'Visión', text: 'Ser el referente número uno del sector en nuestra región para el año 2030.' },
  { label: 'Valores', text: 'Honestidad, compromiso, innovación y respeto guían cada decisión que tomamos.' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Image placeholder */}
          <div className="relative">
            <div className="w-full h-96 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-8xl shadow-2xl">
              🏢
            </div>
            {/* Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4">
              <div className="bg-primary-100 rounded-xl p-3 text-2xl">⭐</div>
              <div>
                <p className="font-extrabold text-gray-900 text-xl">4.9 / 5</p>
                <p className="text-gray-500 text-sm">Calificación promedio</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">
              Quiénes somos
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Más de una década de <span className="text-primary-600">experiencia</span>
            </h2>
            <p className="mt-5 text-gray-500 text-lg leading-relaxed">
              Somos un equipo apasionado de profesionales dedicados a ofrecer los mejores
              servicios del mercado. Desde nuestra fundación, hemos ayudado a cientos de
              familias y empresas a alcanzar sus objetivos.
            </p>

            <div className="mt-8 space-y-5">
              {values.map((v) => (
                <div key={v.label} className="flex gap-4">
                  <div className="w-2 rounded-full bg-primary-500 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-gray-900">{v.label}</p>
                    <p className="text-gray-500 text-sm mt-0.5">{v.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contacto"
              className="mt-10 inline-block bg-primary-600 text-white font-bold px-8 py-4 rounded-full hover:bg-primary-700 transition-colors"
            >
              Conoce más
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
