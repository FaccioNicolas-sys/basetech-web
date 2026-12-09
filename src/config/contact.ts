/**
 * Configuración centralizada de canales de contacto.
 * Reemplazar los placeholders antes de desplegar a producción.
 */
export const CONTACT_CONFIG = {
  whatsappNumber: 'WHATSAPP_NUMBER',
  instagramHandle: 'INSTAGRAM_HANDLE',
} as const

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export function getInstagramUrl(): string {
  const handle = CONTACT_CONFIG.instagramHandle.replace(/^@/, '')
  return `https://instagram.com/${handle}`
}
