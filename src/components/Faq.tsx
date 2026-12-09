import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface FaqItem {
  question: string
  answer: string
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: '¿Pierdo mis archivos si formateo la computadora?',
    answer:
      'No. Antes de formatear coordinamos qué carpetas, documentos o archivos querés conservar y realizamos un respaldo previo para volver a dejarlos disponibles tras la instalación limpia.',
  },
  {
    question: '¿Cada cuánto conviene hacer mantenimiento y cambio de pasta térmica?',
    answer:
      'En uso habitual recomendamos una limpieza interna y revisión térmica cada 12 meses. Si el equipo trabaja en ambientes con polvo o bajo carga intensa diaria, conviene hacerlo cada 6 a 9 meses.',
  },
  {
    question: '¿Trabajan tanto con PC de escritorio como con notebooks?',
    answer:
      'Sí. Realizamos mantenimiento preventivo, limpieza de disipadores, cambio de pasta térmica, optimización de sistema y formateo tanto en PC de escritorio como en notebooks.',
  },
  {
    question: '¿Cómo coordinamos para llevar el equipo o pedir presupuesto?',
    answer:
      'Escribinos por WhatsApp o Instagram contándonos qué equipo tenés y qué necesitás. Evaluamos el caso, te pasamos el detalle del trabajo a realizar y coordinamos día y horario de recepción.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
            PREGUNTAS FRECUENTES
          </p>
          <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
            Dudas habituales
          </h2>
        </div>

        <div className="mt-10 divide-y divide-white/10 rounded-lg border border-white/10 bg-[#181B20]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02]"
                >
                  <span className="font-heading text-base font-medium text-white sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#9CA3AF] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#9CA3AF]">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
