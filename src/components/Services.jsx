import { services } from '../data/site.js'
import Reveal from './Reveal.jsx'
import { SparkIcon } from './Icons.jsx'

function ServicePill({ num, label, index }) {
  return (
    <Reveal variant="up" delay={index * 70}>
      <div
        className={`group flex items-center gap-3 md:gap-6 ${
          index % 2 === 1 ? 'md:pl-[18%]' : ''
        }`}
      >
        <span className="w-16 shrink-0 font-display text-6xl font-bold leading-none text-brand-red-soft transition-colors duration-300 group-hover:text-white md:w-auto md:text-[6rem]">
          {num}
        </span>
        <div className="flex h-16 min-w-0 flex-1 items-center rounded-[50px] bg-brand-red/50 px-6 transition-all duration-300 group-hover:bg-brand-red group-hover:shadow-[0_10px_40px_-12px_rgba(43,67,96,0.9)] md:h-[7.5rem] md:px-10">
          <span className="font-display text-2xl font-normal text-white md:text-[2.75rem]">{label}</span>
        </div>
      </div>
    </Reveal>
  )
}

function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-brand-gray">
      <div className="mx-auto max-w-[1512px] px-6 py-16 md:px-14 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal variant="left">
            <h2 className="font-display text-5xl font-bold text-white md:text-[4rem]">SERVICES</h2>
            <p className="mt-2 font-display text-xl font-normal text-white/70 md:text-[2rem]">
              What I can build for you
            </p>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <p className="max-w-md font-body text-sm leading-relaxed text-white/75 md:text-base">
              {services.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:mt-16 md:gap-5">
          {services.items.map((s, i) => (
            <ServicePill key={s.num} num={s.num} label={s.label} index={i} />
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/20 pt-10 md:mt-16 md:grid-cols-[1.4fr_1fr] md:gap-12 md:pt-14">
          <Reveal>
            <p className="font-display text-2xl leading-snug text-white md:text-[2.5rem] md:leading-[1.3]">
              {services.outro}
            </p>
          </Reveal>
          <Reveal variant="right" delay={140} className="md:justify-self-end">
            <div className="group inline-flex items-start gap-4 rounded-3xl border border-white/25 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10">
              <SparkIcon className="mt-1 h-6 w-6 shrink-0 text-brand-red-soft transition-transform duration-500 group-hover:rotate-90 md:h-8 md:w-8" />
              <p className="whitespace-pre-line font-display text-2xl leading-tight text-white md:text-[2.25rem]">
                {services.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Services
