import { ArrowUpRight } from 'lucide-react'
import { getWhatsAppUrl } from '../config/contact'

interface ServiceRow {
  code: string
  title: string
  summary: string
  whatsappMessage: string
}

const SERVICES: readonly ServiceRow[] = [
  {
    code: '01',
    title: 'Mantenimiento Preventivo y Pasta Térmica',
    summary:
      'Desarme completo, limpieza profunda de polvo en filtros, coolers y disipadores, renovación de pasta térmica en CPU/GPU y prueba de temperaturas bajo carga.',
    whatsappMessage:
      'Hola BaseTech, quiero pedir presupuesto por Mantenimiento Preventivo y Pasta Térmica.',
  },
  {
    code: '02',
    title: 'Formateo y Optimización de Sistema',
    summary:
      'Respaldo previo de archivos importantes, instalación limpia de Windows, drivers oficiales, configuración de arranque y eliminación de procesos innecesarios.',
    whatsappMessage:
      'Hola BaseTech, quiero pedir presupuesto por Formateo y Optimización de Sistema.',
  },
  {
    code: '03',
    title: 'Armado de PC y Asesoramiento a Medida',
    summary:
      'Selección de componentes compatibles según tu presupuesto, ensamblaje prolijo con gestión de cables (cable management) y test de estabilidad previo a la entrega.',
    whatsappMessage:
      'Hola BaseTech, quiero pedir presupuesto por Armado de PC y Asesoramiento a Medida.',
  },
]

export function Services() {
  return (
    <section
      id="servicios"
      className="scroll-mt-16 border-b border-white/15 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
              CATÁLOGO TÉCNICO
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-white sm:text-3xl">
              Servicios de taller
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A1A1AA]">
            PC DE ESCRITORIO · NOTEBOOKS
          </p>
        </div>

        <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
          {SERVICES.map((service) => (
            <div
              key={service.code}
              className="flex flex-col gap-5 py-6 sm:py-8 md:flex-row md:items-center md:justify-between md:gap-8"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="shrink-0 font-mono text-sm font-medium text-[#A1A1AA]">
                  {service.code}
                </span>
                <div className="max-w-2xl">
                  <h3 className="font-heading text-lg font-semibold text-white sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.summary}
                  </p>
                </div>
              </div>

              <div className="shrink-0 md:pl-4">
                <a
                  href={getWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-white/15 bg-[#0A0A0A] px-4 py-2.5 font-mono text-xs font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-black md:w-auto"
                >
                  <span>Pedir presupuesto</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
