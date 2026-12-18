import { useState } from 'react'
import { countries, engagements } from '../data/content'
import { Eyebrow, Reveal } from './Reveal'

const BLACK_AFTER = new Set([0, 1, 3, 4, 5, 7, 8, 10, 11])

export function Timeline() {
  const [open, setOpen] = useState<string | null>(engagements[0].years + engagements[0].venue)

  return (
    <section id="experience" className="scroll-mt-20 bg-ivory py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <Eyebrow>Experience</Eyebrow>
          <h2 className="max-w-2xl font-serif text-5xl leading-none font-medium text-pretty md:text-6xl">
            Rooms she has already tuned to the evening
          </h2>
          <p className="mt-5 max-w-lg text-mist">
            <span className="lg:hidden">Newest first. Swipe through the rooms.</span>
            <span className="hidden lg:inline">Newest first. Press a key to read the room.</span>
          </p>
        </Reveal>

        <div className="snap-row mt-8 flex lg:hidden" data-lenis-prevent>
          {engagements.map((item) => (
            <article key={item.years + item.venue} className="flex min-h-48 flex-col justify-between border border-ink/10 bg-paper p-5">
              <span className="text-[0.66rem] font-medium tracking-[0.22em] text-crimson uppercase">{item.years}</span>
              <span className="mt-4 font-serif text-[1.65rem] leading-tight font-medium">{item.venue}</span>
              <span className="mt-2 text-sm text-mist">{item.place}</span>
            </article>
          ))}
        </div>

        <div className="mt-16 hidden lg:block">
          <div className="relative overflow-x-auto pt-36 pb-6" data-lenis-prevent>
            <div className="relative flex min-w-max items-end px-2">
              {engagements.map((item, index) => {
                const id = item.years + item.venue
                const on = open === id
                const align = index === 0 ? 'left-0' : index === engagements.length - 1 ? 'right-0' : 'left-1/2 -translate-x-1/2'
                return (
                  <div key={id} className="relative w-[4.6rem]">
                    <div
                      className={`pointer-events-none absolute bottom-full z-20 mb-4 w-60 ${align} ${on ? 'opacity-100' : 'opacity-0'} transition-opacity`}
                    >
                      <p className="font-serif text-2xl leading-tight font-medium">{item.venue}</p>
                      <p className="mt-1 text-[0.68rem] tracking-[0.16em] text-mist uppercase">{item.place}</p>
                    </div>
                    {BLACK_AFTER.has(index) && (
                      <span
                        className="pointer-events-none absolute top-0 left-[78%] z-10 h-[42%] w-5 bg-ink"
                        aria-hidden="true"
                      />
                    )}
                    <button
                      type="button"
                      aria-expanded={on}
                      onMouseEnter={() => setOpen(id)}
                      onFocus={() => setOpen(id)}
                      onClick={() => setOpen(id)}
                      className={`relative flex h-72 w-full items-end justify-center border-x border-ink/10 bg-gradient-to-b from-white to-[#f3eee6] px-1 pt-24 pb-4 transition-shadow duration-200 ${on ? 'shadow-[inset_0_10px_0_#b3261e]' : 'shadow-[inset_0_-12px_16px_rgba(17,17,17,0.05)]'}`}
                    >
                      <span className="text-[0.68rem] font-medium tracking-[0.22em] text-ink uppercase [writing-mode:vertical-rl]">
                        {item.years}
                      </span>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <Reveal>
          <div className="mt-16 border border-ink/10 bg-paper/70 px-5 py-8 sm:px-8">
            <p className="text-[0.68rem] font-medium tracking-[0.28em] text-crimson uppercase">Six countries</p>
            <svg viewBox="0 0 1000 90" className="mt-6 hidden w-full sm:block" aria-hidden="true">
              <path
                d="M40 58 C 160 18, 280 78, 420 48 S 700 20, 960 50"
                fill="none"
                stroke="#C8A96A"
                strokeWidth="1.2"
              />
              {countries.map((country, index) => {
                const x = 40 + index * 184
                return <circle key={country.name} cx={x} cy={index % 2 === 0 ? 58 : 40} r="4.5" fill="#B3261E" />
              })}
            </svg>
            <ol className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
              {countries.map((country) => (
                <li key={country.name}>
                  <span className="mb-3 block h-2 w-2 rounded-full bg-crimson sm:hidden" aria-hidden="true" />
                  <span className="block font-serif text-2xl leading-none font-medium">{country.name}</span>
                  <span className="mt-2 block text-[0.66rem] tracking-[0.16em] text-mist uppercase">{country.detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
