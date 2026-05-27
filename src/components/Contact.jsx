import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contacto" className="py-24 bg-gradient-to-br from-primary-700 to-primary-600">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left text */}
          <div className="text-white">
            <span className="bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full backdrop-blur-sm">
              Hablemos
            </span>
            <h2 className="mt-6 text-4xl md:text-5xl font-extrabold leading-tight">
              ¿Listo para empezar?
            </h2>
            <p className="mt-5 text-white/80 text-lg leading-relaxed">
              Cuéntanos qué necesitas y te daremos una solución personalizada.
              Respondemos en menos de 24 horas.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { icon: '📍', label: 'Dirección', value: 'Calle 123 #45-67, Ciudad' },
                { icon: '📞', label: 'Teléfono', value: '+57 300 000 0000' },
                { icon: '✉️', label: 'Email', value: 'info@minegocio.com' },
                { icon: '🕐', label: 'Horario', value: 'Lun–Vie: 8am – 6pm' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-white/60 text-xs">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            {sent ? (
              <div className="text-center py-10">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-2xl font-bold text-gray-900">¡Mensaje enviado!</h3>
                <p className="text-gray-500 mt-2">Nos pondremos en contacto pronto.</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-primary-600 font-semibold hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Envíanos un mensaje</h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Nombre</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Teléfono</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+57 300..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Correo</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Mensaje</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 text-white font-bold py-4 rounded-xl hover:bg-primary-700 transition-colors text-lg"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
