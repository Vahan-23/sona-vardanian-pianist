import { achievements, schools } from '../data/content'
import { Eyebrow, Reveal } from './Reveal'

export function Education() {
  return (
    <section id="education" className="staff-bg scroll-mt-20 bg-ivory py-20 md:py-28">
      <div className="shell grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <Eyebrow>Education</Eyebrow>
          <h2 className="font-serif text-5xl leading-none font-medium md:text-6xl">Formed in Odesa</h2>
          <ul className="mt-10 space-y-8">
            {schools.map((school) => (
              <li key={school.name} className="border-t border-ink/10 pt-6">
                <h3 className="font-serif text-3xl leading-tight font-medium">{school.name}</h3>
                <p className="mt-2 text-sm tracking-[0.14em] text-mist uppercase">{school.place}</p>
                <p className="mt-3 text-ink">{school.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <Eyebrow>Achievements</Eyebrow>
          <ol className="mt-10">
            {achievements.map((item) => (
              <li key={item.years + item.text} className="grid gap-2 border-t border-ink/10 py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                <span className="font-serif text-2xl text-crimson">{item.years}</span>
                <span className="text-ink">{item.text}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
