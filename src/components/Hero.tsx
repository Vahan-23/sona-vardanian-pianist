import { gallery, site } from '../data/content'
import { ButtonLink } from './Button'
import { Photo } from './Photo'

const hero = gallery[0]

export function Hero() {
  return (
    <section id="top" className="bg-ink text-ivory">
      <h1 className="sr-only">{site.title}</h1>

      <div className="md:hidden">
        <div className="relative">
          <Photo
            id="hero"
            alt={hero.alt}
            priority
            sizes="100vw"
            className="block w-full"
            imgClassName="block aspect-[3/2] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/55 to-transparent" aria-hidden="true" />
        </div>
        <div className="px-5 pt-8 pb-12 text-center">
          <p className="mb-5 text-[0.68rem] font-medium tracking-[0.42em] text-gold uppercase">Abu Dhabi</p>
          <p aria-hidden="true">
            <span className="block font-serif text-[clamp(4.4rem,22vw,6rem)] leading-[0.8] font-medium tracking-[-0.04em]">
              Sona
            </span>
            <span className="mt-1 block font-script text-[clamp(3.4rem,16vw,4.5rem)] leading-none text-crimson">
              Pianist
            </span>
            <span className="mt-3 block font-serif text-[clamp(1.65rem,7.4vw,2.4rem)] leading-none font-light tracking-[0.16em]">
              Vardanian
            </span>
          </p>
          <p className="mx-auto mt-6 max-w-xs text-[0.98rem] leading-relaxed font-light text-ivory/85">
            {site.tagline}
          </p>
          <div className="mx-auto mt-7 flex max-w-sm flex-col gap-3">
            <ButtonLink href="#performances" variant="ghost">
              Watch Performances
            </ButtonLink>
            <ButtonLink href="#contact" variant="solid">
              Book Sona
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="relative hidden min-h-[100svh] items-end overflow-hidden md:flex">
        <Photo
          id="hero"
          alt={hero.alt}
          priority
          sizes="100vw"
          objectPosition={hero.position}
          className="absolute inset-0 block h-full w-full"
          imgClassName="kenburns h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/40" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-ink/10" aria-hidden="true" />

        <div className="relative z-10 w-full px-8 pt-28 pb-24 lg:px-16">
          <p className="mb-6 text-[0.68rem] font-medium tracking-[0.42em] text-gold uppercase">Abu Dhabi</p>
          <p className="relative max-w-4xl" aria-hidden="true">
            <span className="block font-serif text-[clamp(4.5rem,16vw,9rem)] leading-[0.8] font-medium tracking-[-0.035em] [text-shadow:0_12px_40px_rgba(0,0,0,0.45)]">
              Sona
            </span>
            <span className="pointer-events-none absolute top-[22%] left-[42%] -rotate-6 font-script text-[clamp(3.3rem,12vw,7rem)] leading-none text-crimson">
              Pianist
            </span>
            <span className="mt-3 block font-serif text-[clamp(2rem,6.4vw,4.5rem)] leading-none font-light tracking-[0.14em] [text-shadow:0_10px_30px_rgba(0,0,0,0.45)]">
              Vardanian
            </span>
          </p>
          <p className="mt-8 max-w-md text-lg leading-relaxed font-light text-ivory/90">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#performances" variant="ghost">
              Watch Performances
            </ButtonLink>
            <ButtonLink href="#contact" variant="solid">
              Book Sona
            </ButtonLink>
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
          aria-label="Scroll to about"
        >
          <span className="relative block h-14 w-8 rounded-[2px] border border-ivory/70 bg-ivory/10">
            <span className="absolute top-0 left-1/2 h-6 w-3.5 -translate-x-1/2 bg-ink" />
            <span className="scroll-cue absolute top-7 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-crimson" />
          </span>
        </a>
      </div>
    </section>
  )
}
