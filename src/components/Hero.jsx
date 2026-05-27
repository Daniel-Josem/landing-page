export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-700 via-primary-600 to-accent-500" />

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <span className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
          Bienvenido a nuestro negocio
        </span>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Soluciones que{' '}
          <span className="text-accent-400">transforman</span>{' '}
          tu vida
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
          Ofrecemos los mejores servicios del sector con calidad garantizada,
          atención personalizada y los mejores precios del mercado.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#servicios"
            className="bg-white text-primary-700 font-bold px-8 py-4 rounded-full hover:bg-primary-50 transition-colors shadow-lg text-lg"
          >
            Ver servicios
          </a>
          <a
            href="#contacto"
            className="border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white/10 transition-colors text-lg"
          >
            Contactarnos
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: '500+', label: 'Clientes' },
            { value: '10+', label: 'Años' },
            { value: '98%', label: 'Satisfacción' },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-extrabold">{s.value}</p>
              <p className="text-white/70 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80H1440V40C1200 80 960 0 720 40C480 80 240 0 0 40V80Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
