import { profile, socials } from '../data/site.js'
import { ArrowRight, DownloadIcon, StarIcon } from './Icons.jsx'

const navLinks = [
  { label: 'WORK', href: '#projects' },
  { label: 'SERVICES', href: '#services' },
  { label: 'STACK', href: '#stack' },
]

const corner = 'pointer-events-none absolute h-10 w-10 border-4 border-white md:h-16 md:w-16'

const marqueeItems = [
  'FRONTEND DEVELOPER',
  'REACT.JS',
  'JAVASCRIPT',
  'NODE.JS',
  'EXPRESS.JS',
  'POSTGRESQL',
  'GEMINI API',
  'RAG',
]

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-brand-red">
      {/* subtle radial shading like the figma diamond gradient */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(255,255,255,0.22), rgba(0,0,0,0.28) 140%)',
        }}
      />

      <div className="relative">
        {/* corner brackets */}
        <div aria-hidden className={`${corner} left-4 top-4 border-r-0 border-b-0 md:left-8 md:top-8`} />
        <div aria-hidden className={`${corner} right-4 top-4 border-l-0 border-b-0 md:right-8 md:top-8`} />
        <div aria-hidden className={`${corner} bottom-4 left-4 border-r-0 border-t-0 md:bottom-8 md:left-8`} />
        <div aria-hidden className={`${corner} bottom-4 right-4 border-l-0 border-t-0 md:bottom-8 md:right-8`} />

      <nav className="relative z-30 flex items-center justify-end gap-5 px-5 pt-8 font-display text-base tracking-wide text-white md:gap-14 md:px-24 md:pt-10 md:text-4xl">
        {navLinks.map((l) => (
          <a key={l.label} href={l.href} className="link-sweep transition-opacity hover:opacity-80">
            {l.label}
          </a>
        ))}
      </nav>

      <div className="relative z-10 mx-auto grid max-w-[1512px] grid-cols-1 items-center gap-6 px-6 md:grid-cols-[1.12fr_0.88fr] md:px-24">
        {/* headline */}
        <div className="relative z-20 mt-6 md:mt-0">
          <p
            className="anim-fade-up font-display text-2xl font-normal text-white md:text-[2.5rem]"
            style={{ animationDelay: '80ms' }}
          >
            {profile.tagline}
          </p>
          <h1
            className="anim-fade-up mt-2 font-display text-[4rem] font-bold uppercase leading-[1.05] text-white md:text-[clamp(4.25rem,9vw,9rem)]"
            style={{ animationDelay: '160ms' }}
          >
            {profile.firstName}
            <br />
            <span className="inline-flex items-center gap-[0.25em]">
              <StarIcon className="anim-spin-slow h-[0.4em] w-[0.4em] shrink-0" aria-hidden />
              {profile.lastName}
            </span>
          </h1>

          <p
            className="anim-fade-up mt-4 max-w-md font-body text-sm leading-relaxed text-white/80 md:mt-6 md:text-base"
            style={{ animationDelay: '260ms' }}
          >
            {profile.heroLine}
          </p>
        </div>

        {/* portrait */}
        <div className="anim-fade-in relative z-10 mt-2 flex justify-center md:mt-4 md:justify-end"
          style={{ animationDelay: '200ms' }}
        >
          <div className="group relative">
            {/* offset accent frame */}
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border border-white/40 md:translate-x-5 md:translate-y-5 md:rounded-[36px]"
            />
            <div className="relative overflow-hidden rounded-[24px] border-[3px] border-white/85 bg-white/10 shadow-2xl md:rounded-[32px]">
              <img
                src={profile.photo}
                alt={profile.photoAlt}
                className="aspect-[3/4] h-[300px] w-auto object-cover transition-transform duration-700 group-hover:scale-[1.03] md:h-auto md:w-[24.375rem]"
                draggable="false"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
              />
              {/* availability chip */}
              <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur-sm md:bottom-4 md:left-4 md:px-4 md:py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-body text-[10px] font-medium uppercase tracking-wider text-white md:text-xs">
                  {profile.availability}
                </span>
              </div>
            </div>

            {/* floating badge */}
            <div className="anim-float absolute -left-4 top-6 hidden rounded-2xl bg-white px-4 py-3 shadow-xl md:block">
              <p className="font-display text-2xl font-bold leading-none text-brand-red">2+</p>
              <p className="mt-1 font-body text-[10px] font-medium uppercase tracking-wider text-black/60">
                years
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* bottom row */}
      <div className="relative z-20 mx-auto flex max-w-[1512px] flex-col gap-10 px-6 pb-10 md:flex-row md:items-end md:justify-between md:px-24 md:pb-14">
        <div className="flex flex-col items-start gap-5">
          <a
            href="#projects"
            className="group inline-flex items-center gap-4 font-display text-2xl text-white md:text-[2.5rem]"
          >
            EXPLORE MORE
            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-2 md:h-9 md:w-9" />
          </a>

          <a
            href={profile.cv}
            download={profile.cvFileName}
            className="group inline-flex items-center gap-3 rounded-full border border-white/70 px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-brand-red md:px-7 md:py-3.5 md:text-sm"
          >
            <DownloadIcon className="h-4 w-4 transition-transform group-hover:translate-y-0.5 md:h-5 md:w-5" />
            Download CV
          </a>
        </div>

        <p className="font-display text-xl text-white md:hidden">Just scroll down</p>

        <p className="hidden font-display text-2xl text-white/80 md:block md:pb-3">Just scroll down</p>

        <div className="md:pb-2">
          <p className="font-display text-3xl font-normal text-white md:text-5xl">Follow me</p>
          <div className="mt-4 flex items-center gap-5">
            {socials.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-black transition-transform duration-300 hover:-translate-y-1.5 hover:scale-110"
              >
                <Icon className="h-7 w-7 md:h-9 md:w-9" />
              </a>
            ))}
          </div>
        </div>
      </div>
      </div>

      {/* marquee strip */}
      <div className="relative z-20 overflow-hidden border-t border-white/25 py-3 md:py-4">
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap md:gap-12">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-8 font-display text-sm uppercase tracking-widest text-white/60 md:gap-12 md:text-base"
            >
              {item}
              <StarIcon className="h-2.5 w-2.5 text-white/40 md:h-3 md:w-3" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
