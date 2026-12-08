import { about, profile } from '../data/site.js'
import { DownloadIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-[1512px] px-6 pt-16 md:px-14 md:pt-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <Reveal variant="left">
            <h2 className="font-display text-5xl font-bold text-black md:text-[4rem]">ABOUT ME</h2>
            <p className="mt-2 font-body text-sm uppercase tracking-[0.2em] text-brand-red md:text-base">
              {profile.role} · {profile.location}
            </p>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <p className="whitespace-pre-line font-display text-3xl leading-tight text-black md:text-right md:text-[3rem]">
              {about.eyebrow}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-10 md:mt-14">
        {/* red band */}
        <div className="relative overflow-hidden bg-brand-red-deep pb-14 pt-12 md:pb-20 md:pt-16">
          <div className="mx-auto max-w-[1512px] px-6 md:px-14">
            <div className="md:max-w-[58%]">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 110}>
                  <p
                    className={`font-display text-xl leading-snug text-white md:text-[2.125rem] md:leading-[1.4] ${
                      i > 0 ? 'mt-6 md:mt-8' : ''
                    }`}
                  >
                    {p}
                  </p>
                </Reveal>
              ))}

              <Reveal delay={340}>
                <a
                  href={profile.cv}
                  download={profile.cvFileName}
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-wider text-brand-red-deep transition-transform hover:scale-[1.03] md:mt-10 md:px-7 md:py-3.5 md:text-sm"
                >
                  <DownloadIcon className="h-4 w-4 transition-transform group-hover:translate-y-0.5 md:h-5 md:w-5" />
                  Download CV
                </a>
              </Reveal>
            </div>
          </div>

          {/* framed portrait, overlaps the band like the original character */}
          <div className="absolute right-14 top-1/2 hidden -translate-y-1/2 rotate-3 lg:block">
            <div className="rounded-[18px] border-[6px] border-white/90 bg-white shadow-2xl transition-transform duration-500 hover:rotate-0">
              <img
                src={profile.photo}
                alt={profile.photoAlt}
                className="h-[17.5rem] w-[13.125rem] rounded-[12px] object-cover"
                draggable="false"
              />
            </div>
            <p className="mt-3 rotate-[-3deg] text-center font-body text-[10px] uppercase tracking-[0.2em] text-white/70">
              {profile.role}
            </p>
          </div>
        </div>

        {/* stats strip */}
        <div className="mx-auto max-w-[1512px] px-6 md:px-14">
          <div className="grid grid-cols-2 gap-y-8 border-b border-black/10 py-10 md:grid-cols-4 md:gap-6 md:py-12">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="text-center md:text-left">
                <p className="font-display text-4xl font-bold leading-none text-brand-red md:text-[3.5rem]">
                  {s.value}
                </p>
                <p className="mt-2 font-body text-[11px] uppercase tracking-[0.18em] text-black/55 md:text-xs">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
