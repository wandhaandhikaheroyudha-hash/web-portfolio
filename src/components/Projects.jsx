import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/site.js'
import { ArrowUpRight, CloseIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

function ProjectCard({ project, index, onOpen }) {
  return (
    <Reveal variant={index % 2 === 0 ? 'left' : 'right'} delay={(index % 2) * 90}>
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="group flex w-full flex-col rounded-[28px] bg-black p-4 text-left transition-transform duration-500 hover:-translate-y-1.5 md:rounded-[46px] md:p-7"
      >
        <div className="relative overflow-hidden rounded-[18px] md:rounded-[24px]">
          <img
            src={project.cover}
            alt={project.title}
            className="aspect-[463/398] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            draggable="false"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 font-body text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-sm md:text-xs">
            {project.tag}
          </span>
          <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45 md:h-12 md:w-12">
            <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" />
          </span>
        </div>

        <div className="flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className="mt-4 font-display text-2xl font-bold text-white md:mt-6 md:text-[2.25rem]">
              {project.title}
            </h3>
            <p className="mt-2 max-w-lg font-body text-sm leading-relaxed text-white/75 md:mt-3 md:text-[1.125rem] md:leading-8">
              {project.summary}
            </p>
          </div>
          <span className="mt-5 shrink-0 font-display text-sm text-white/40 md:mt-7 md:text-lg">
            {project.year}
          </span>
        </div>

        <span className="mt-4 inline-flex items-center gap-2 px-1 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 transition-colors group-hover:text-white md:text-xs">
          View detail
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </button>
    </Reveal>
  )
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6">
      <div
        className="anim-fade-in absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="anim-pop relative z-10 max-h-[92vh] w-full max-w-[67.5rem] overflow-y-auto rounded-t-[28px] bg-[#0e0e10] text-white shadow-2xl md:max-h-[88vh] md:rounded-[32px]"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0e0e10]/95 px-5 py-4 backdrop-blur-sm md:px-8 md:py-5">
          <div className="flex items-center gap-3">
            <span className="font-display text-xs uppercase tracking-[0.2em] text-white/40 md:text-sm">
              {project.tag}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="font-display text-xs text-white/40 md:text-sm">{project.year}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project detail"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-brand-red hover:bg-brand-red hover:text-white md:h-11 md:w-11"
          >
            <CloseIcon className="h-4 w-4 md:h-5 md:w-5" />
          </button>
        </div>

        <div className="overflow-hidden">
          <img
            src={project.cover}
            alt={`${project.title} cover`}
            className="h-44 w-full object-cover md:h-64"
            draggable="false"
          />
        </div>

        <div className="px-5 py-7 md:px-8 md:py-9">
          <h3
            id="project-modal-title"
            className="font-display text-4xl font-bold leading-none text-white md:text-[4rem]"
          >
            {project.title}
          </h3>
          <p className="mt-3 font-body text-sm text-white/50 md:text-base">
            {project.role} · {project.tag}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/15 px-3 py-1 font-body text-[11px] text-white/80 md:px-4 md:py-1.5 md:text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="mt-7 font-body text-sm leading-relaxed text-white/80 md:text-[1.0625rem] md:leading-8">
            {project.description}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {project.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4"
              >
                <p className="font-display text-2xl font-semibold text-brand-red-soft md:text-[2rem]">
                  {h.value}
                </p>
                <p className="mt-1 font-body text-[10px] uppercase tracking-[0.16em] text-white/45 md:text-[11px]">
                  {h.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9">
            <h4 className="font-display text-lg uppercase tracking-wide text-white md:text-2xl">
              What I built
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red-soft" />
                  <span className="font-body text-sm leading-relaxed text-white/75 md:text-[0.9375rem] md:leading-7">
                    {f}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {project.links.length > 0 && (
            <div className="mt-9 flex flex-wrap gap-3">
              {project.links.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-wider transition-transform hover:scale-[1.03] md:text-sm ${
                    i === 0
                      ? 'bg-brand-red text-white'
                      : 'border border-white/25 text-white/85 hover:border-white'
                  }`}
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Projects() {
  // deep link support: /?project=parmafood opens the detail view directly
  const [active, setActive] = useState(() => {
    if (typeof window === 'undefined') return null
    const id = new URLSearchParams(window.location.search).get('project')
    return projects.find((p) => p.id === id) ?? null
  })

  return (
    <section id="projects" className="relative overflow-hidden bg-brand-red-deep">
      <div className="mx-auto max-w-[1512px] px-6 py-16 md:px-14 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal variant="left">
            <h2 className="font-display text-5xl font-bold text-white md:text-[4rem]">PROJECTS</h2>
            <p className="mt-3 font-display text-lg text-white md:text-[2rem]">
              Click any project to see the details
            </p>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <div className="flex items-center gap-4 rounded-2xl border border-white/25 px-4 py-3">
              <span className="font-display text-3xl font-bold leading-none text-white md:text-4xl">
                04
              </span>
              <p className="font-body text-[11px] uppercase tracking-[0.18em] text-white/70">
                Selected
                <br />
                works
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative mt-10 md:mt-14">
          {/* wireframe accents from the original design */}
          <div aria-hidden className="absolute left-1/2 top-0 hidden h-full w-px bg-white/30 md:block" />
          <div aria-hidden className="absolute left-0 top-1/2 hidden h-px w-full bg-white/30 md:block" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-24 md:gap-y-16">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onOpen={setActive} />
            ))}
          </div>
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}

export default Projects
