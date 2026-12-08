import { footer, profile, socials } from '../data/site.js'
import { DownloadIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

function Footer() {
  return (
    <footer id="contact" className="bg-white">
      <div className="mx-auto max-w-[1512px] px-6 py-14 md:px-14 md:py-20">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-black/15 pb-8 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-4xl font-medium leading-none text-black md:text-[3.75rem]">
              {profile.fullName}
            </h2>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-black/45 md:text-sm">
              {profile.role} · {profile.location}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3">
          <Reveal>
            <p className="font-display text-base leading-relaxed text-black md:text-2xl">
              {footer.bio}
            </p>
            <p className="mt-4 font-body text-base font-semibold text-black md:text-xl">Socials:</p>
            <div className="mt-3 flex items-center gap-5">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-black transition-transform duration-300 hover:-translate-y-1 hover:text-brand-red"
                >
                  <Icon className="h-6 w-6 md:h-8 md:w-8" />
                </a>
              ))}
            </div>

            <a
              href={profile.cv}
              download={profile.cvFileName}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-black/20 px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-wider text-black transition-colors hover:border-brand-red hover:bg-brand-red hover:text-white md:text-xs"
            >
              <DownloadIcon className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              Download CV
            </a>
          </Reveal>

          <Reveal delay={100}>
            <p className="font-body text-base font-semibold text-black md:text-2xl">Sections</p>
            <ul className="mt-3 flex flex-col gap-2">
              {footer.sections.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="link-sweep font-body text-base text-black/70 transition-colors hover:text-brand-red md:text-xl"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={180}>
            <p className="font-body text-base font-semibold text-black md:text-2xl">Contact</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 block font-body text-base text-black/70 transition-colors hover:text-brand-red md:text-xl"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="mt-2 block font-body text-base text-black/70 transition-colors hover:text-brand-red md:text-xl"
            >
              {profile.phone}
            </a>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-black/[0.04] px-3 py-1.5 font-body text-[11px] uppercase tracking-wider text-black/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {profile.availability}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-black/20 pt-6 md:flex-row md:items-center md:justify-between">
          <span className="font-display text-sm text-black md:text-lg">All rights are reserved</span>
          <span className="font-display text-sm text-black md:text-lg">{footer.copyright}</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
