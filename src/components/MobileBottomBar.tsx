import { getWhatsAppUrl } from '../config/contact'

export function MobileBottomBar() {
  const whatsappHref = getWhatsAppUrl(
    'Hola BaseTech, quiero hacer una consulta.'
  )

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-black/90 px-4 py-3 backdrop-blur md:hidden">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center rounded-md bg-white px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90"
      >
        Escribir por WhatsApp
      </a>
    </div>
  )
}
