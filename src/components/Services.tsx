interface ServiceRow {
  code: string
  title: string
  summary: string
}

const SERVICES: readonly ServiceRow[] = [
  {
    code: '01',
    title: 'Mantenimiento Preventivo y Pasta Térmica',
    summary:
      'Desarme completo, limpieza profunda de polvo en filtros, coolers y disipadores, renovación de pasta térmica en CPU/GPU y prueba de temperaturas bajo carga.',
  },
  {
    code: '02',
    title: 'Formateo y Optimización de Sistema',
    summary:
      'Respaldo previo de archivos importantes, instalación limpia de Windows, drivers oficiales, configuración de arranque y eliminación de procesos innecesarios.',
  },
  {
    code: '03',
    title: 'Armado de PC y Asesoramiento a Medida',
    summary:
      'Selección de componentes compatibles según tu presupuesto, ensamblaje prolijo con gestión de cables (cable management) y test de estabilidad previo a la entrega.',
  },
]

export function Services() {
  return (
    <section
      id="servicios"
      className="scroll-mt-16 border-b border-white/15 py-14 md:py-20"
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

        <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
          {SERVICES.map((service) => (
            <div
              key={service.code}
              className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8 sm:py-7"
            >
              <span className="shrink-0 font-mono text-sm font-medium text-[#A1A1AA]">
                {service.code}
              </span>
              <div className="max-w-3xl">
                <h3 className="font-heading text-lg font-semibold text-white sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {service.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
