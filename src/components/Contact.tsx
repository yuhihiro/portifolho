import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { profile } from '@/data'
import { cn, delay } from '@/lib/utils'

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(null), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
    } catch {
      // Se a cópia falhar, o link continua funcionando normalmente
    }
  }

  const channels = [
    {
      key: 'email',
      icon: Mail,
      label: 'E-mail',
      value: profile.email,
      href: `mailto:${profile.email}`,
      copy: profile.email,
    },
    {
      key: 'whatsapp',
      icon: MessageCircle,
      label: 'WhatsApp',
      value: profile.phone,
      href: profile.phoneHref,
      copy: profile.phone,
    },
    { key: 'linkedin', icon: Linkedin, label: 'LinkedIn', value: profile.name, href: profile.linkedin },
    { key: 'github', icon: Github, label: 'GitHub', value: '@yuhihiro', href: profile.github },
  ]

  return (
    <section id="contact" className="section">
      <div className="reveal card relative overflow-hidden px-6 py-14 sm:px-12 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-accent-600/25 blur-[100px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-sky-500/15 blur-[100px]"
        />

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">
              <span className="text-zinc-500">05</span> Contato
            </p>
            <h2 className="section-title">
              Tem um projeto em mente? <span className="text-zinc-500">Vamos conversar.</span>
            </h2>
            <p className="mt-5 max-w-md text-pretty text-lg text-zinc-400">
              Estou sempre aberto a novos desafios e oportunidades de colaboração.
            </p>
            <a href={`mailto:${profile.email}`} className="btn-primary group mt-8">
              <Mail className="h-4 w-4" />
              Enviar um e-mail
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <ul className="grid gap-3">
            {channels.map(({ key, icon: Icon, label, value, href, copy: copyText }, i) => (
              <li key={key} className="reveal" style={delay(i * 60)}>
                <div className="group flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-ink-950/50 p-2 pr-2 transition-colors hover:border-white/20">
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex min-w-0 flex-1 items-center gap-4 rounded-xl p-2"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5">
                      <Icon className="h-5 w-5 text-accent-300" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                        {label}
                      </span>
                      <span className="block truncate font-medium text-white">{value}</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-zinc-600 transition-colors group-hover:text-white" />
                  </a>
                  {copyText && (
                    <button
                      type="button"
                      onClick={() => copy(key, copyText)}
                      aria-label={copied === key ? `${label} copiado` : `Copiar ${label}`}
                      title={copied === key ? 'Copiado!' : `Copiar ${label}`}
                      className={cn(
                        'grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-colors',
                        copied === key
                          ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                          : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-white',
                      )}
                    >
                      {copied === key ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Aviso acessível de cópia */}
      <div
        role="status"
        aria-live="polite"
        className={cn(
          'fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-ink-900/90 px-4 py-2 text-sm text-white shadow-2xl backdrop-blur-xl transition-all duration-300',
          copied ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
        )}
      >
        <span className="inline-flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-400" />
          {copied ? 'Copiado para a área de transferência' : ''}
        </span>
      </div>
    </section>
  )
}
