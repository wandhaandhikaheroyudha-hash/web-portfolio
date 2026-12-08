import { profile, techStack } from '../data/site.js'
import Reveal from './Reveal.jsx'
import { useInView } from '../hooks/useInView.js'
import { ArrowUpRight, StarIcon } from './Icons.jsx'

const StepArrow = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="hidden h-4 w-4 shrink-0 text-black md:block"
    aria-hidden
  >
    <path d="M6 18 18 6" />
    <path d="M9 6h9v9" />
  </svg>
)

function SkillBar({ name, level, index }) {
  const [ref, inView] = useInView({ threshold: 0.3 })

  return (
    <li ref={ref} className="group">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-body text-sm font-medium text-black md:text-[0.9375rem]">{name}</span>
        <span className="font-display text-xs text-black/40 transition-colors group-hover:text-brand-red md:text-sm">
          {level}%
        </span>
      </div>
      <div className="mt-2 h-[6px] w-full overflow-hidden rounded-full bg-black/10">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#1c2c40,#2b4360)] transition-[width] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)]"
          style={{
            width: inView ? `${level}%` : '0%',
            transitionDelay: `${index * 80}ms`,
          }}
        />
      </div>
    </li>
  )
}

function TechStack() {
  return (
    <section id="stack" className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-[1512px] px-6 py-16 md:px-14 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal variant="left">
            <h2 className="font-display text-5xl font-bold text-black md:text-[4rem]">
              {techStack.title}
            </h2>
            <p className="mt-1 font-display text-2xl font-normal text-brand-red-deep md:text-[2.5rem]">
              {techStack.subtitle}
            </p>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <p className="max-w-sm font-body text-sm leading-relaxed text-black/60 md:text-base">
              {techStack.intro}
            </p>
          </Reveal>
        </div>

        {/* main stack pills */}
        <div className="mt-10 flex flex-wrap items-center gap-3 md:mt-14 md:gap-4">
          {techStack.steps.map((step, i) => (
            <Reveal key={step} delay={i * 70} className="flex items-center gap-3 md:gap-4">
              <div className="group rounded-[50px] bg-[linear-gradient(#000,#35506f)] p-[3px] transition-transform duration-300 hover:-translate-y-1 md:p-[4px]">
                <div className="flex h-11 items-center justify-center rounded-[46px] bg-white px-5 transition-colors duration-300 group-hover:bg-transparent md:h-[4.625rem] md:px-9">
                  <span className="font-display text-base text-black transition-colors duration-300 group-hover:text-white md:text-2xl">
                    {step}
                  </span>
                </div>
              </div>
              {i < techStack.steps.length - 1 && <StepArrow />}
            </Reveal>
          ))}
        </div>

        {/* grouped proficiency */}
        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-black/10 pt-10 md:mt-16 md:grid-cols-3 md:pt-14">
          {techStack.groups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 120}>
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold uppercase tracking-wide text-black md:text-2xl">
                <StarIcon className="h-3 w-3 text-brand-red" aria-hidden />
                {group.title}
              </h3>
              <ul className="mt-6 flex flex-col gap-5">
                {group.items.map((item, i) => (
                  <SkillBar key={item.name} name={item.name} level={item.level} index={i} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* extras */}
        <Reveal className="mt-12 md:mt-14">
          <p className="font-body text-[11px] uppercase tracking-[0.22em] text-black/40">
            Also in the toolbox
          </p>
          <div className="mt-4 flex flex-wrap gap-2 md:gap-3">
            {techStack.extras.map((extra, i) => (
              <span
                key={extra}
                className="cursor-default rounded-full border border-black/15 px-3 py-1.5 font-body text-xs text-black/70 transition-all duration-300 hover:border-brand-red hover:bg-brand-red hover:text-white md:px-4 md:py-2 md:text-sm"
                style={{ transitionDelay: `${i * 10}ms` }}
              >
                {extra}
              </span>
            ))}
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal className="mt-14 md:mt-20">
          <div className="flex flex-col gap-6 rounded-[28px] bg-black px-6 py-10 md:flex-row md:items-center md:justify-between md:rounded-[40px] md:px-12 md:py-12">
            <div>
              <h3 className="font-display text-3xl font-medium leading-tight text-white md:text-[3.5rem]">
                {techStack.ctaTitle}
              </h3>
              <p className="mt-2 font-display text-lg font-light text-white/70 md:text-[1.75rem]">
                {techStack.ctaLabel}{' '}
                <a
                  href={`mailto:${profile.email}`}
                  className="link-sweep font-normal text-white underline-offset-4"
                >
                  {profile.email}
                </a>
              </p>
            </div>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="group flex h-14 w-14 shrink-0 items-center justify-center self-start rounded-full bg-brand-red text-white transition-transform duration-300 hover:rotate-45 md:h-20 md:w-20"
            >
              <ArrowUpRight className="h-6 w-6 md:h-8 md:w-8" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default TechStack
