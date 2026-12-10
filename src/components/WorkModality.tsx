interface ModalityPanel {
  tag: string
  title: string
  points: readonly string[]
}

const MODALITIES: readonly ModalityPanel[] = [
  {
    tag: 'MODALIDAD 01',
    title: 'Mantenimiento y Software',
    points: [
      'Recepción coordinada con revisión inicial del equipo.',
      'Diagnóstico claro y presupuesto confirmado antes de intervenir.',
      'Limpieza, cambio térmico u optimización con entrega probada.',
    ],
  },
  {
    tag: 'MODALIDAD 02',
    title: 'Armado a Medida',
    points: [
      'Selección de componentes compatibles según tu presupuesto real.',
      'Ensamblaje prolijo, ruteo de cables y actualización de BIOS.',
      'Pruebas de estrés térmico y estabilidad antes de entregar.',
    ],
  },
]

export function WorkModality() {
  return (
    <section
      id="como-trabajamos"
      className="scroll-mt-16 border-b border-white/15 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
            MODALIDAD DE TRABAJO
          </p>
          <h2 className="mt-2 font-heading text-2xl font-semibold text-white sm:text-3xl">
            Cómo trabajamos cada caso
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {MODALITIES.map((panel) => (
            <div
              key={panel.title}
              className="border border-white/15 bg-[#0A0A0A] p-6 sm:p-8"
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                {panel.tag}
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-white">
                {panel.title}
              </h3>

              <ul className="mt-5 space-y-3 border-t border-white/15 pt-5">
                {panel.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 bg-white" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
