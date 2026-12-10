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
    <section id="contacto" className="scroll-mt-16 py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
          CONTACTO DIRECTO
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold text-white sm:text-4xl">
          ¿Necesitás revisar o armar tu equipo?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Escribinos por WhatsApp o Instagram con el modelo de tu PC o tu
          consulta y coordinamos diagnóstico y turno en taller.
        </p>
        <p className="mt-3 font-mono text-xs text-[#A1A1AA]">
          Atención local con coordinación previa por WhatsApp.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-medium text-black transition-colors hover:bg-white/90 sm:w-auto"
          >
            <MessageSquare className="h-4 w-4" />
            Escribir por WhatsApp
          </a>

          <a
            href={instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-white/15 bg-[#0A0A0A] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/30 sm:w-auto"
          >
            <span>Instagram · @{CONTACT_CONFIG.instagramHandle}</span>
            <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" />
          </a>
        </div>
      </div>
    </section>
  )
}
