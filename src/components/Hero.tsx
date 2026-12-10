import { ArrowUpRight } from 'lucide-react'
import {
  CONTACT_CONFIG,
  getInstagramUrl,
  getWhatsAppUrl,
} from '../config/contact'

export function Hero() {
  const whatsappHref = getWhatsAppUrl(
    'Hola BaseTech, quiero consultar por mantenimiento o armado de PC.'
  )
  const instagramHref = getInstagramUrl()

  return (
    <section className="px-4 pt-14 pb-12 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center rounded-full border border-white/15 bg-[#0A0A0A] px-3.5 py-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            TALLER TÉCNICO Y ARMADO DE PC
          </span>
        </div>

        <h1 className="mt-6 font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Mantenimiento, optimización y armado de PC con criterio técnico.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          Diagnóstico transparente antes de intervenir tu equipo, limpieza
          profunda y configuración prolija para uso diario, estudio o gaming.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-md bg-white px-6 py-3.5 text-sm font-medium text-black transition-colors hover:bg-white/90 sm:w-auto"
          >
            Consultar por WhatsApp
          </a>

          <a
            href={instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-white/15 bg-[#0A0A0A] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/30 sm:w-auto"
          >
            <span>@{CONTACT_CONFIG.instagramHandle}</span>
            <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" />
          </a>
        </div>
      </div>
    </section>
  )
}
