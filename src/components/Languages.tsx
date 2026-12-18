import { languages } from '../data/content'

export function Languages() {
  return (
    <section aria-label="Languages" className="border-y border-ink/10 bg-ink/10 sm:border-y sm:bg-ivory">
      <ul className="grid grid-cols-2 gap-px sm:flex sm:flex-wrap sm:justify-center sm:gap-0">
        {languages.map((language, index) => (
          <li
            key={language}
            className="bg-ivory px-4 py-7 text-center font-serif text-2xl tracking-wide text-ink sm:bg-transparent sm:px-6 sm:py-10 sm:text-3xl"
          >
            {index > 0 && (
              <span className="mr-5 hidden text-gold sm:inline" aria-hidden="true">
                ·
              </span>
            )}
            {language}
          </li>
        ))}
      </ul>
    </section>
  )
}
