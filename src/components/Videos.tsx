import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { site, videos } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { startScroll, stopScroll } from '../lib/scroll'
import { Eyebrow, Reveal } from './Reveal'

function embedSrc(id: string) {
  const origin = encodeURIComponent(window.location.origin)
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1&controls=1&fs=1&origin=${origin}`
}

function Frame({ id, title, caption }: { id: string; title: string; caption: string }) {
  return (
    <iframe
      title={`${title} — ${caption}`}
      src={embedSrc(id)}
      width={1280}
      height={720}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className="absolute inset-0 h-full w-full border-0"
    />
  )
}

function Performance({ id, title, caption }: { id: string; title: string; caption: string }) {
  const [playing, setPlaying] = useState(false)
  const [phone, setPhone] = useState(false)
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${id}/hq720.jpg`)
  const tilt = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)')
    const apply = () => setPhone(query.matches)
    apply()
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    if (!playing || !phone) return
    stopScroll()
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPlaying(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      startScroll()
      document.documentElement.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [phone, playing])

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = tilt.current
    if (!el || reduced) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg)`
  }

  const onLeave = () => {
    if (tilt.current) tilt.current.style.transform = ''
  }

  const stage = playing && !phone

  return (
    <article className="md:[perspective:1200px]">
      <div
        ref={tilt}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative aspect-video overflow-hidden bg-ink shadow-[0_0_0_1px_rgba(200,169,106,0.25)] transition-shadow duration-500 hover:shadow-[0_24px_70px_rgba(179,38,30,0.38)]"
      >
        {stage ? (
          <div data-cursor="player" className="absolute inset-0">
            <Frame id={id} title={title} caption={caption} />
          </div>
        ) : (
          <button
            type="button"
            data-cursor="play"
            className="absolute inset-0"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${caption}: ${title}`}
          >
            <img
              src={thumb}
              alt=""
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
              onError={() => setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
            />
            <span className="absolute inset-0 bg-ink/25" aria-hidden="true" />
            <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-crimson text-ivory">
              <svg viewBox="0 0 16 16" className="ml-1 h-5 w-5 fill-current" aria-hidden="true">
                <path d="M4 2.5v11l10-5.5L4 2.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      {playing &&
        phone &&
        createPortal(
          <div className="fixed inset-0 z-[90] flex flex-col bg-ink text-ivory" role="dialog" aria-modal="true" aria-label={caption}>
            <div className="flex items-center justify-between gap-4 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
              <p className="font-serif text-2xl leading-tight">{caption}</p>
              <button
                ref={closeRef}
                type="button"
                className="shrink-0 px-3 py-2 text-[0.68rem] tracking-[0.2em] uppercase"
                onClick={() => setPlaying(false)}
              >
                Close
              </button>
            </div>
            <div className="flex flex-1 items-center pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="relative aspect-video w-full">
                <Frame id={id} title={title} caption={caption} />
              </div>
            </div>
          </div>,
          document.body,
        )}
      <h3 className="mt-5 font-serif text-3xl font-medium">{caption}</h3>
      <p className="text-sm text-ivory/60">{title}</p>
    </article>
  )
}

export function Videos() {
  return (
    <section id="performances" className="concert scroll-mt-20 relative py-20 text-ivory md:py-28">
      <div className="shell relative">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow light>Performances</Eyebrow>
              <h2 className="font-serif text-5xl leading-none font-medium md:text-6xl">On stage</h2>
            </div>
            <a
              href={site.youtube}
              target="_blank"
              rel="noreferrer"
              className="text-[0.68rem] font-medium tracking-[0.22em] text-gold uppercase"
            >
              Watch on YouTube
            </a>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {videos.map((video, index) => (
            <Reveal key={video.id} delay={index * 0.08}>
              <Performance {...video} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
