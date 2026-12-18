import { useEffect, useRef, useState } from 'react'
import { nav, site } from '../data/content'
import { scrollToTarget, startScroll, stopScroll } from '../lib/scroll'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const bar = open
    ? 'bg-transparent text-ink'
    : scrolled
      ? 'bg-ivory/88 text-ink shadow-[0_1px_0_rgba(17,17,17,0.06)] backdrop-blur-md'
      : 'bg-transparent text-ivory'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    stopScroll()
    const previouslyFocused = document.activeElement
    const close = () => setOpen(false)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key !== 'Tab' || !menuRef.current) return
      const nodes = menuRef.current.querySelectorAll<HTMLElement>('a, button')
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    menuRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      startScroll()
      window.removeEventListener('keydown', onKey)
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    window.setTimeout(() => scrollToTarget(href), 20)
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${bar}`}>
      <div className="flex h-16 items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-14">
        <a
          href="#top"
          className="relative z-[60] leading-none"
          onClick={(event) => {
            event.preventDefault()
            go('#top')
          }}
        >
          <span className="block font-serif text-2xl font-medium tracking-wide">Sona</span>
          <span className="block font-script text-xl leading-none text-crimson">Pianist</span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.66rem] font-medium tracking-[0.2em] uppercase"
              onClick={(event) => {
                event.preventDefault()
                go(item.href)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="relative z-[60] flex items-center gap-3">
          <a
            href="#contact"
            className="btn hidden min-h-10 bg-crimson px-4 text-ivory hover:bg-crimson-deep sm:inline-flex"
            onClick={(event) => {
              event.preventDefault()
              go('#contact')
            }}
          >
            Book
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="relative h-11 w-11 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className={`absolute top-[15px] left-2.5 h-px w-6 bg-current transition ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
            <span className={`absolute top-[20px] left-2.5 h-px w-6 bg-current transition ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute top-[25px] left-2.5 h-px w-6 bg-current transition ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ivory px-6 pt-28 pb-10 text-ink lg:hidden ${open ? '' : 'pointer-events-none'}`}
      >
        <nav className="flex flex-col gap-2" aria-label="Mobile">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-serif text-[2.6rem] leading-tight font-medium"
              onClick={(event) => {
                event.preventDefault()
                go(item.href)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <p className="mt-auto font-script text-4xl text-crimson">{site.name}</p>
        <a href={`tel:${site.phone}`} className="mt-3 text-sm tracking-[0.16em] text-mist uppercase">
          {site.phoneDisplay}
        </a>
      </div>
    </header>
  )
}
