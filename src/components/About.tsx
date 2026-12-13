import { Briefcase, MapPin, Sparkles, Layers } from 'lucide-react'
import { profile } from '@/data'
import { delay } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'

const facts = [
  { icon: Briefcase, label: 'Hoje', value: `${profile.currentJob} no ${profile.currentCompany}` },
  { icon: Layers, label: 'Atuação', value: 'Setor público, web, mobile e pagamentos' },
  { icon: MapPin, label: 'Localização', value: profile.location },
]

const principles = [
  { title: 'Clareza primeiro', text: 'Interfaces que explicam a si mesmas, sem manual.' },
  { title: 'Detalhe importa', text: 'Estados de carregamento, erro e vazio pensados desde o início.' },
  { title: 'Rápido de verdade', text: 'Performance também é experiência do usuário.' },
]

export function About() {
  return (
    <section id="about" className="section">
      <SectionHeading
        index="01"
        eyebrow="Sobre mim"
        title={
          <>
            Código bem feito, <span className="text-zinc-500">com cuidado de designer.</span>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="reveal card p-8 sm:p-10 lg:col-span-3">
          <div className="space-y-5 text-lg leading-relaxed text-zinc-400">
            <p>
              Sou um desenvolvedor apaixonado por criar experiências digitais excepcionais. Com foco especial
              em <span className="font-medium text-white">UI/UX</span>, transformo ideias complexas em interfaces
              intuitivas e elegantes.
            </p>
            <p>
              Hoje sou <span className="font-medium text-white">Engenheiro de Software</span> no{' '}
              <span className="font-medium text-white">Governo de Minas Gerais</span>, criando serviços digitais
              para o setor público. Antes, na <span className="font-medium text-white">Zix Informática</span>,
              desenvolvi sistemas web e apps mobile com integrações de pagamento. Minha jornada começou com estágio
              na <span className="font-medium text-white">Natura</span>.
            </p>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <Sparkles className="h-4 w-4 text-accent-300" />
                <p className="mt-3 text-sm font-semibold text-white">{p.title}</p>
                <p className="mt-1 text-sm leading-snug text-zinc-500">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid gap-4 lg:col-span-2">
          {facts.map(({ icon: Icon, label, value }, i) => (
            <li key={label} className="reveal card card-hover flex items-center gap-5 p-6" style={delay(i * 80)}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5">
                <Icon className="h-5 w-5 text-accent-300" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">{label}</p>
                <p className="mt-1 font-medium text-white">{value}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
