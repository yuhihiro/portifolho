import { Code2, Database, Smartphone, CreditCard, type LucideIcon } from 'lucide-react'
import { skills } from '@/data'
import { delay } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'

const icons: Record<string, LucideIcon> = {
  Frontend: Code2,
  Backend: Database,
  Mobile: Smartphone,
  Integrações: CreditCard,
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        index="02"
        eyebrow="Stack"
        title="Ferramentas que uso para entregar."
        description="Do pixel ao banco de dados: tecnologias que uso no dia a dia em projetos reais."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, i) => {
          const Icon = icons[group.name] ?? Code2
          return (
            <article
              key={group.name}
              className="reveal card card-hover group flex flex-col p-6"
              style={delay(i * 80)}
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 transition-colors group-hover:border-accent-400/40 group-hover:bg-accent-500/10">
                <Icon className="h-5 w-5 text-zinc-300 transition-colors group-hover:text-accent-300" />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-white">{group.name}</h3>
              <p className="mt-1 text-sm text-zinc-500">{group.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
