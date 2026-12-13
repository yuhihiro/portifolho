import { ArrowDown, ArrowRight, Github, Briefcase, Linkedin, Mail } from 'lucide-react'
import { profile, stats } from '@/data'
import { delay } from '@/lib/utils'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Fundo */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent-600/20 blur-[120px]"
      />

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl grid-cols-1 items-center gap-14 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div>
          <div className="reveal inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Disponível para novos projetos
          </div>

          <h1
            className="reveal mt-7 text-[clamp(3rem,9vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white"
            style={delay(80)}
          >
            {profile.firstName}
            <br />
            <span className="bg-gradient-to-r from-accent-300 via-accent-400 to-sky-400 bg-clip-text text-transparent">
              {profile.lastName}
            </span>
          </h1>

          <p
            className="reveal mt-7 max-w-xl text-pretty text-lg leading-relaxed text-zinc-400 sm:text-xl"
            style={delay(160)}
          >
            {profile.role} com foco em <span className="text-white">{profile.focus}</span>.
            Transformo ideias em produtos digitais claros, rápidos e agradáveis de usar, na web e no mobile.
          </p>

          <div
            className="reveal mt-9 flex flex-wrap items-center gap-3"
            style={delay(240)}
          >
            <a href="#projects" className="btn-primary group">
              Ver projetos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" className="btn-ghost">
              Entrar em contato
            </a>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: profile.github, label: 'GitHub', icon: Github },
                { href: profile.linkedin, label: 'LinkedIn', icon: Linkedin },
                { href: `mailto:${profile.email}`, label: 'E-mail', icon: Mail },
              ].map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-11 w-11 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <dl
            className="reveal mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-8"
            style={delay(320)}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{s.value}</span>
                  <span className="ml-1 text-sm text-zinc-500">{s.suffix}</span>
                  <p className="mt-1 text-xs leading-snug text-zinc-500 sm:text-sm">{s.label}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Foto */}
        <div
          className="reveal relative mx-auto w-full max-w-[340px] lg:max-w-[400px]"
          style={delay(200)}
        >
          <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent-500/30 to-sky-500/20 blur-3xl" />
          <div className="relative animate-float">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900 p-2 shadow-2xl shadow-black/50">
              <img
                src={profile.photo}
                alt={`Foto de ${profile.name}`}
                width={400}
                height={480}
                fetchPriority="high"
                className="aspect-[5/6] w-full rounded-[1.5rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-950/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-8">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
                <Briefcase className="h-4 w-4 text-accent-300" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{profile.currentJob}</p>
                <p className="text-xs text-zinc-500">{profile.currentCompany}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Rolar para a seção Sobre"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-white lg:flex"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" /> Role para explorar
      </a>
    </section>
  )
}
