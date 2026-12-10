const GUARANTEES = [
  '24–48 hs · Entrega habitual',
  'Respaldo previo · Antes de formatear',
  'Control térmico · Test bajo carga',
] as const

export function Guarantees() {
  return (
    <section
      aria-label="Garantías de taller"
      className="border-b border-white/15 px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 divide-y divide-white/15 border border-white/15 bg-[#0A0A0A] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {GUARANTEES.map((item) => (
            <div
              key={item}
              className="px-4 py-3.5 text-center font-mono text-xs text-white/90 sm:px-5 sm:py-4"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
