import { Zap, Facebook, Instagram, MessageCircle, ArrowUp } from 'lucide-react'

const navLinks = [
  ['Inicio', '#hero'],
  ['Servicios', '#servicios'],
  ['Nosotros', '#nosotros'],
  ['Testimonios', '#testimonios'],
  ['Contacto', '#contacto'],
]

const social = [
  { icon: Facebook,       label: 'Facebook',  href: '#' },
  { icon: Instagram,      label: 'Instagram', href: '#' },
  { icon: MessageCircle,  label: 'WhatsApp',  href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <a href="#hero" className="flex items-center gap-2 text-2xl font-bold text-white mb-4">
              <Zap className="w-6 h-6 text-accent-500" />
              Mi<span className="text-accent-500">Negocio</span>
            </a>
            <p className="text-sm leading-relaxed">
              Ofrecemos los mejores servicios del sector con calidad garantizada
              y atención personalizada.
            </p>
          </div>

          <div>
            <p className="text-white font-semibold mb-5">Navegación</p>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="hover:text-white transition-colors hover:pl-1 duration-200 block">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-semibold mb-5">Síguenos</p>
            <div className="flex gap-3">
              {social.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-primary-600 transition-all duration-200 hover:scale-110 hover:shadow-lg"
                >
                  <Icon className="w-5 h-5 text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
          <p>© {new Date().getFullYear()} MiNegocio. Todos los derechos reservados.</p>
          <a
            href="#hero"
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors group"
          >
            Volver arriba
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  )
}
