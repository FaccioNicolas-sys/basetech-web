interface ProcessStep {
  number: string
  title: string
  description: string
}

const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Diagnóstico sin vueltas',
    description:
      'Revisamos el equipo o tu consulta y te explicamos exactamente qué necesita antes de tocar nada.',
  },
  {
    number: '02',
    title: 'Trabajo prolijo en taller',
    description:
      'Realizamos la limpieza, el armado o la optimización con herramientas adecuadas y control de temperaturas.',
  },
  {
    number: '03',
    title: 'Entrega y verificación',
    description:
      'Probamos el rendimiento general y te entregamos el equipo listo para usar.',
  },
]

export function Process() {
  return (
    <section
      id="proceso"
      className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
            CÓMO TRABAJAMOS
          </p>
          <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
            Proceso claro de principio a fin
          </h2>
        </div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 left-0 hidden h-px bg-white/10 md:block"
          />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="relative">
                <div className="inline-flex items-center bg-[#0B0D10] pr-4">
                  <span className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-lg font-semibold text-white">
                  {step.number} · {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
