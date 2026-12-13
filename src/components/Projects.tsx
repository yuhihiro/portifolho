import { useState } from 'react'
import { ArrowUpRight, Github, Play } from 'lucide-react'
import { profile, projects, type Project } from '@/data'
import { cn, delay } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'

/** Vídeo que só baixa quando a pessoa clica em play (o arquivo é grande). */
function LazyVideo({ src, title }: { src: string; title: string }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <video
        className="absolute inset-0 h-full w-full bg-black object-contain"
        controls
        autoPlay
        muted
        loop
        playsInline
        aria-label={`Demonstração do ${title}`}
      >
        <source src={src} type="video/webm" />
        Seu navegador não suporta vídeos HTML5.
      </video>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group/play absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-accent-600/30 via-ink-900 to-sky-600/20"
      aria-label={`Assistir demonstração do ${title}`}
    >
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:none]" />
      <span className="relative flex flex-col items-center gap-4">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-ink-950 shadow-2xl shadow-accent-500/30 transition-transform duration-300 group-hover/play:scale-110">
          <Play className="ml-0.5 h-6 w-6 fill-current" />
        </span>
        <span className="text-sm font-medium text-white">Assistir demo</span>
      </span>
    </button>
  )
}

function Media({ project }: { project: Project }) {
  if (project.video) return <LazyVideo src={project.video} title={project.title} />
  if (!project.image) return null
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: project.imageBg }}>
      <img
        src={project.image}
        alt={`Imagem do projeto ${project.title}`}
        loading="lazy"
        style={{ objectPosition: project.imagePosition }}
        className={cn(
          'h-full w-full transition-transform duration-700 ease-out group-hover:scale-105',
          project.imageFit === 'contain' ? 'object-contain p-10' : 'object-cover',
        )}
      />
    </div>
  )
}

function ProjectCard({ project, featured, index }: { project: Project; featured?: boolean; index: number }) {
  return (
    <article
      className={cn(
        'reveal card card-hover group flex flex-col overflow-hidden',
        featured && 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1.4fr_1fr]',
      )}
      style={delay(index * 80)}
    >
      <div className={cn('relative aspect-[16/10] overflow-hidden border-b border-white/[0.06]', featured && 'lg:aspect-auto lg:min-h-[380px] lg:border-b-0 lg:border-r')}>
        <Media project={project} />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">{project.category}</span>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver ${project.title} no GitHub`}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>

        <h3 className={cn('mt-4 font-semibold tracking-tight text-white', featured ? 'text-3xl' : 'text-2xl')}>
          {project.title}
        </h3>
        <p className="mt-3 text-pretty leading-relaxed text-zinc-400">{project.description}</p>

        <ul className="mt-5 space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm text-zinc-300">
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent-400" />
              {h}
            </li>
          ))}
        </ul>

        <ul className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.technologies.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group mt-6 self-start"
          >
            Ver site no ar
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading
        index="04"
        eyebrow="Projetos"
        title="Trabalhos em destaque."
        description="Sites, sistemas web e apps mobile que desenvolvi, do setor público a integrações de pagamento."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} featured={i === 0} index={i} />
        ))}
      </div>

      <div className="reveal mt-12 flex justify-center">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost group">
          <Github className="h-4 w-4" />
          Ver mais no GitHub
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  )
}
