import type { ReactNode } from 'react'
import { repertoire, services } from '../data/content'
import { Eyebrow, Reveal } from './Reveal'

function Icon({ name }: { name: string }) {
  const common = {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.2,
    className: 'h-8 w-8',
    'aria-hidden': true as const,
  }
  const paths: Record<string, ReactNode> = {
    hotel: (
      <>
        <path d="M5 28V9l11-5 11 5v19" />
        <path d="M12 28v-7h8v7" />
        <path d="M3 28h26" />
      </>
    ),
    dining: (
      <>
        <path d="M11 4v8a3 3 0 0 0 6 0V4" />
        <path d="M14 15v13" />
        <path d="M22 4c2 3 2 6 0 9v12" />
      </>
    ),
    wedding: (
      <>
        <circle cx="11" cy="16" r="5" />
        <circle cx="20" cy="16" r="5" />
      </>
    ),
    gala: (
      <>
        <path d="M16 5l2.2 6.2H25l-5.2 3.8 2 6.2L16 18.2 10.2 21l2-6.2L7 11.2h6.8L16 5z" />
      </>
    ),
    recital: (
      <>
        <path d="M12 24V8l12-2v14" />
        <circle cx="9" cy="24" r="3" />
        <circle cx="21" cy="20" r="3" />
      </>
    ),
  }
  return <svg {...common}>{paths[name]}</svg>
}

export function Services() {
  return (
    <section id="repertoire" className="concert scroll-mt-20 relative py-20 text-ivory md:py-28">
      <div className="shell relative">
        <Reveal>
          <Eyebrow light>Repertoire & services</Eyebrow>
          <h2 className="max-w-2xl font-serif text-5xl leading-none font-medium text-pretty md:text-6xl">
            Music for the room you are hosting
          </h2>
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => (
            <li
              key={service.title}
              className={`border border-ivory/15 bg-white/5 p-6 lg:col-span-2 ${index === 3 ? 'lg:col-start-2' : ''}`}
            >
              <Reveal delay={index * 0.05}>
                <span className="text-gold">
                  <Icon name={service.icon} />
                </span>
                <h3 className="mt-6 font-serif text-3xl leading-tight font-medium">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">{service.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Repertoire">
          {repertoire.map((item) => (
            <li
              key={item}
              className="border border-gold/40 px-4 py-2 text-[0.68rem] font-medium tracking-[0.18em] text-gold uppercase"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
