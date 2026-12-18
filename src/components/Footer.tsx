import { site } from '../data/content'
import { scrollToTarget } from '../lib/scroll'
import { KeyStripe } from './KeyStripe'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="concert text-ivory">
      <KeyStripe />
      <div className="shell flex flex-col items-center gap-8 py-16 text-center">
        <p className="font-script text-5xl text-ivory sm:text-6xl">{site.name}</p>
        <p className="text-[0.66rem] tracking-[0.28em] text-ivory/60 uppercase">Pianist · Abu Dhabi</p>
        <a
          href="#top"
          aria-label="Back to top"
          className="group flex flex-col items-center gap-3"
          onClick={(event) => {
            event.preventDefault()
            scrollToTarget('#top')
          }}
        >
          <span className="relative block h-14 w-9 border border-ivory/40 bg-ivory transition-transform group-hover:translate-y-1">
            <span className="absolute top-0 left-1/2 h-6 w-4 -translate-x-1/2 bg-ink" />
          </span>
          <span className="text-[0.62rem] tracking-[0.22em] text-ivory/70 uppercase">Top</span>
        </a>
        <p className="text-sm text-ivory/55">© {year} {site.name}</p>
      </div>
    </footer>
  )
}
