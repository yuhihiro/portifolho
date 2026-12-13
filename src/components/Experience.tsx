import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { experiences } from '@/data'
import { cn, delay } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  // A experiência atual começa aberta; as outras podem ser expandidas
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="experience" className="section">
      <SectionHeading
        index="03"
        eyebrow="Experiência"
        title="Minha trajetória até aqui."
        description="Da primeira linha de código no estágio aos sistemas em produção."
      />

      <ol className="relative space-y-4 border-l border-white/10 pl-6 sm:pl-10">
        {experiences.map((exp, i) => {
          const isOpen = open === i
          return (
            <li key={exp.company} className="reveal relative" style={delay(i * 80)}>
              {/* Ponto da linha do tempo */}
              <span
                aria-hidden
                className={cn(
                  'absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 sm:-left-[47px]',
                  exp.current ? 'border-emerald-400 bg-emerald-400/30' : 'border-zinc-600 bg-ink-950',
                )}
              />
              <div className={cn('card', isOpen ? 'border-white/[0.14] bg-white/[0.04]' : 'card-hover')}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`exp-${i}`}
                  className="flex w-full flex-col gap-3 p-6 text-left sm:flex-row sm:items-center sm:justify-between sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                      {exp.current && (
                        <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                          Atual
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-zinc-400">
                      {exp.company} <span className="text-zinc-600">·</span> {exp.type}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    {exp.period && <span className="font-mono text-xs text-zinc-500">{exp.period}</span>}
                    <ChevronDown
                      className={cn('h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-300', isOpen && 'rotate-180')}
                    />
                  </div>
                </button>

                <div
                  id={`exp-${i}`}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <ul className="space-y-3 border-t border-white/[0.06] px-6 pb-7 pt-6 sm:px-8">
                      {exp.description.map((item) => (
                        <li key={item} className="flex gap-3 text-zinc-400">
                          <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
