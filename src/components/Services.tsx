interface ServiceItem {
  code: string
  title: string
  description: string
}

const SERVICES: readonly ServiceItem[] = [
  {
    code: '01',
    title: 'Mantenimiento Preventivo y Limpieza',
    description:
      'Desarme completo, limpieza profunda de polvo en filtros, coolers y disipadores, cambio de pasta térmica en CPU/GPU y prueba de temperaturas bajo carga.',
  },
  {
    code: '02',
    title: 'Formateo y Optimización',
    description:
      'Respaldo previo de archivos importantes, instalación limpia de Windows, drivers oficiales, configuración de arranque y eliminación de procesos que frenan el equipo (estudio, oficina o gaming).',
  },
  {
    code: '03',
    title: 'Armado y Asesoramiento a Medida',
    description:
      'Selección de componentes compatibles según presupuesto, ensamblaje prolijo con gestión de cables (cable management) y test de estabilidad antes de entregar.',
  },
]

export function Services() {
  return (
    <section
      id="servicios"
      className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
            SERVICIOS
          </p>
          <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
            Qué hacemos en taller
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            Cada trabajo se realiza con herramientas adecuadas, repuestos
            confiables y verificación real antes de devolver el equipo.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.code}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#181B20] p-6"
            >
              <div>
                <span className="font-mono text-xs text-[#9CA3AF]">
                  SERVICIO // {service.code}
                </span>
                <h3 className="mt-3 font-heading text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-white transition-opacity hover:opacity-75"
                >
                  Consultar este servicio →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
