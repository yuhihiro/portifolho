import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navItems, profile } from '@/data'
import { useActiveSection } from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const active = useActiveSection(navItems.map((i) => i.id))

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Trava o scroll do fundo e fecha com Esc quando o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isMenuOpen])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Pular para o conteúdo
      </a>

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={cn(
            'relative mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full px-3 pl-4 transition-all duration-300',
            isScrolled || isMenuOpen
              ? 'border border-white/10 bg-ink-950/70 shadow-2xl shadow-black/40 backdrop-blur-xl'
              : 'border border-transparent',
          )}
        >
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Voltar ao início">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white font-mono text-xs font-bold text-ink-950 transition-transform group-hover:rotate-[-8deg]">
              {profile.initials}
            </span>
            <span className="text-sm font-semibold text-white">{profile.name}</span>
          </a>

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-sm transition-colors',
                      active === item.id
                        ? 'bg-white/10 text-white'
                        : 'text-zinc-400 hover:text-white',
                    )}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-zinc-200 md:inline-flex"
          >
            LinkedIn <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="grid h-10 w-10 place-items-center rounded-full text-zinc-300 transition-colors hover:bg-white/10 hover:text-white md:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Barra de progresso de leitura */}
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute inset-x-6 -bottom-px h-px origin-left bg-gradient-to-r from-accent-400 to-sky-400 transition-opacity',
              isScrolled ? 'opacity-100' : 'opacity-0',
            )}
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        {/* Menu mobile */}
        <div
          id="mobile-menu"
          className={cn(
            'mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-ink-950/90 backdrop-blur-xl transition-all duration-300 md:hidden',
            isMenuOpen ? 'visible max-h-[80vh] opacity-100' : 'invisible max-h-0 opacity-0',
          )}
        >
          <nav aria-label="Menu mobile" className="p-3">
            <ul className="flex flex-col">
              {navItems.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      'flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-medium transition-colors',
                      active === item.id ? 'bg-white/10 text-white' : 'text-zinc-300 hover:bg-white/5',
                    )}
                  >
                    {item.name}
                    <span className="font-mono text-xs text-zinc-500">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}
