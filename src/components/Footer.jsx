export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <p className="text-2xl font-bold text-white mb-3">
              Mi<span className="text-accent-500">Negocio</span>
            </p>
            <p className="text-sm leading-relaxed">
              Ofrecemos los mejores servicios del sector con calidad garantizada
              y atención personalizada.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-white font-semibold mb-4">Navegación</p>
            <ul className="space-y-2 text-sm">
              {[
                ['Inicio', '#hero'],
                ['Servicios', '#servicios'],
                ['Nosotros', '#nosotros'],
                ['Testimonios', '#testimonios'],
                ['Contacto', '#contacto'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-white font-semibold mb-4">Síguenos</p>
            <div className="flex gap-4">
              {[
                { label: 'Facebook', icon: '📘' },
                { label: 'Instagram', icon: '📸' },
                { label: 'WhatsApp', icon: '💬' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors text-lg"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
          <p>© {new Date().getFullYear()} MiNegocio. Todos los derechos reservados.</p>
          <p>
            Hecho con ❤️ en Colombia
          </p>
        </div>
      </div>
    </footer>
  )
}
