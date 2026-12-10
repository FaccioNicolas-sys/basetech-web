import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { getWhatsAppUrl } from '../config/contact'
import { Logo } from './Logo'

const NAV_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Modalidad', href: '#como-trabajamos' },
  { label: 'FAQ', href: '#faq' },
] as const

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const whatsappHref = getWhatsAppUrl(
    'Hola BaseTech, quiero hacer una consulta por servicio técnico.'
  )

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-85"
        >
          <Logo className="h-7 w-7 text-white" />
          <span className="font-heading text-lg font-semibold tracking-tight">
            BaseTech
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#A1A1AA] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-white/90"
          >
            Consultar por WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-white/15 p-2 text-[#A1A1AA] transition-colors hover:text-white md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-black px-4 py-4 md:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm text-[#A1A1AA] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
