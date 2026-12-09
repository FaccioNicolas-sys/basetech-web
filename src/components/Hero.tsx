import { ArrowRight, Check } from 'lucide-react'
import { getWhatsAppUrl } from '../config/contact'

const DIAGNOSTIC_ITEMS = [
  {
    label: 'Estado térmico (carga CPU/GPU)',
    value: '84 °C → 59 °C',
    highlight: true,
  },
  {
    label: 'Compuesto térmico',
    value: 'Pasta renovada',
    highlight: false,
  },
  {
    label: 'Ventilación interna',
    value: 'Flujo y cables optimizados',
    highlight: false,
  },
  {
    label: 'Sistema operativo',
    value: 'Limpio, sin procesos extra',
    highlight: false,
  },
] as const

export function Hero() {
  const whatsappHref = getWhatsAppUrl(
    'Hola BaseTech, quiero consultar por mantenimiento o armado de PC.'
  )

  return (
    <section className="border-b border-white/10 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
            SERVICIO TÉCNICO Y ARMADO DE PC
          </p>

          <h1 className="mt-4 font-heading text-3xl font-semibold leading-[1.12] text-white sm:text-4xl lg:text-5xl">
            Mantenimiento, optimización y armado de PC con criterio técnico.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            Cuidamos cada equipo con diagnóstico transparente, limpieza profunda
            y configuración prolija para que rinda estable desde el primer día.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-[#0B0D10] transition-colors hover:bg-white/90"
            >
              Consultar por WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#181B20]"
            >
              Ver servicios
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-lg border border-white/10 bg-[#181B20] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                  FICHA DE TALLER · REGISTRO REAL
                </p>
                <p className="mt-1 font-heading text-base font-medium text-white">
                  Mantenimiento Preventivo Completo
                </p>
              </div>
              <span className="rounded border border-white/10 bg-[#0B0D10] px-2.5 py-1 font-mono text-[11px] text-white">
                VERIFICADO
              </span>
            </div>

            <dl className="mt-4 divide-y divide-white/10">
              {DIAGNOSTIC_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <dt className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                    <Check className="h-3.5 w-3.5 shrink-0 text-white" />
                    <span>{item.label}</span>
                  </dt>
                  <dd
                    className={`font-mono text-xs sm:text-right ${
                      item.highlight ? 'font-semibold text-white' : 'text-white/90'
                    }`}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#9CA3AF]">
              <span>TEST DE CARGA: 30 MIN</span>
              <span>ESTADO: ÓPTIMO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
