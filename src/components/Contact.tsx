import { ArrowUpRight, MessageSquare } from 'lucide-react'
import {
  CONTACT_CONFIG,
  getInstagramUrl,
  getWhatsAppUrl,
} from '../config/contact'

export function Contact() {
  const whatsappHref = getWhatsAppUrl(
    'Hola BaseTech, quiero consultar por un servicio o armado de PC.'
  )
  const instagramHref = getInstagramUrl()

  return (
    <section id="contacto" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-white/10 bg-[#181B20] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
                CONTACTO DIRECTO
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
                ¿Necesitás revisar o armar tu equipo?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                Escribinos directamente por WhatsApp o Instagram con el modelo de
                tu equipo o tu consulta y coordinamos el diagnóstico.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-[#0B0D10] transition-colors hover:bg-white/90"
              >
                <MessageSquare className="h-4 w-4" />
                Escribir por WhatsApp
              </a>

              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#0B0D10]"
              >
                <span>@{CONTACT_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
