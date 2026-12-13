import { ArrowUp } from 'lucide-react'
import { profile } from '@/data'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white font-mono text-xs font-bold text-ink-950">
            {profile.initials}
          </span>
          <p className="text-sm text-zinc-500">
            © {year} <span className="text-zinc-300">{profile.name}</span> · {profile.role}
          </p>
        </div>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
        >
          Voltar ao topo
          <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  )
}
