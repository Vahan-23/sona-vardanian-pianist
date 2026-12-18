import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { gallery, type GalleryItem } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { startScroll, stopScroll } from '../lib/scroll'
import { Eyebrow, Reveal } from './Reveal'
import { Photo } from './Photo'

function Frame({
  item,
  onOpen,
  className = '',
  aspect,
}: {
  item: GalleryItem | undefined
  onOpen: (id: GalleryItem['id']) => void
  className?: string
  aspect?: string
}) {
  const reduced = usePrefersReducedMotion()
  if (!item) return null

  return (
    <motion.button
      type="button"
      className={`block w-full text-left ${className}`}
      aria-label={item.alt}
      onClick={() => onOpen(item.id)}
      initial={reduced ? undefined : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {aspect ? (
        <span className={`relative block overflow-hidden ${aspect}`}>
          <Photo
            id={item.id}
            alt=""
            sizes="50vw"
            objectPosition={item.position}
            className="absolute inset-0 block h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </span>
      ) : (
        <Photo id={item.id} alt="" sizes="100vw" className="block w-full" imgClassName="block h-auto w-full" />
      )}
    </motion.button>
  )
}

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef(0)
  const reduced = usePrefersReducedMotion()
  const active = index !== null ? gallery[index] : null
  const byId = (id: GalleryItem['id']) => gallery.find((item) => item.id === id)

  const open = (id: GalleryItem['id']) => {
    const next = gallery.findIndex((item) => item.id === id)
    if (next >= 0) setIndex(next)
  }

  useEffect(() => {
    if (index === null) return
    stopScroll()
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIndex(null)
      if (event.key === 'ArrowRight') setIndex((current) => (current === null ? current : (current + 1) % gallery.length))
      if (event.key === 'ArrowLeft') {
        setIndex((current) => (current === null ? current : (current - 1 + gallery.length) % gallery.length))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      startScroll()
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index])

  return (
    <section id="gallery" className="scroll-mt-20 bg-ivory py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <Eyebrow>Gallery</Eyebrow>
          <h2 className="font-serif text-5xl leading-none font-medium md:text-6xl">In the room</h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-2.5 md:hidden">
          <Frame item={byId('red-closeup')} onOpen={open} className="col-span-2" />
          <Frame item={byId('black-gloves')} onOpen={open} aspect="aspect-[2/3]" />
          <Frame item={byId('black-window')} onOpen={open} aspect="aspect-[2/3]" />
          <Frame item={byId('hero')} onOpen={open} className="col-span-2" />
          <Frame item={byId('black-bw')} onOpen={open} aspect="aspect-[3/2]" />
          <Frame item={byId('black-flower')} onOpen={open} aspect="aspect-[3/2]" />
          <Frame item={byId('red-seated')} onOpen={open} className="col-span-2" />
        </div>
        <div className="mt-12 hidden gap-4 md:columns-2 md:block lg:columns-3">
          {gallery.map((item, itemIndex) => (
            <motion.button
              key={item.id}
              type="button"
              className="mb-4 block w-full break-inside-avoid"
              aria-label={item.alt}
              onClick={() => setIndex(itemIndex)}
              initial={reduced ? undefined : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -5% 0px' }}
              transition={{ duration: 0.7, delay: (itemIndex % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Photo
                id={item.id}
                alt={item.alt}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                objectPosition={item.position}
                imgClassName="w-full"
                className="block"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {active &&
        index !== null &&
        createPortal(
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 text-ivory"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={() => setIndex(null)}
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0]?.clientX ?? 0
          }}
          onTouchEnd={(event) => {
            const end = event.changedTouches[0]?.clientX ?? 0
            const delta = end - touchX.current
            if (delta > 48) setIndex((current) => (current === null ? current : (current - 1 + gallery.length) % gallery.length))
            if (delta < -48) setIndex((current) => (current === null ? current : (current + 1) % gallery.length))
          }}
        >
          <button
            ref={closeRef}
            type="button"
            className="absolute top-4 right-4 px-3 py-2 text-[0.68rem] tracking-[0.2em] uppercase"
            onClick={() => setIndex(null)}
          >
            Close
          </button>
          <button
            type="button"
            className="absolute top-1/2 left-3 hidden -translate-y-1/2 px-3 py-6 sm:block"
            aria-label="Previous photograph"
            onClick={(event) => {
              event.stopPropagation()
              setIndex((current) => (current === null ? current : (current - 1 + gallery.length) % gallery.length))
            }}
          >
            ←
          </button>
          <figure className="max-h-[86vh] max-w-5xl pb-16 sm:pb-0" onClick={(event) => event.stopPropagation()}>
            <Photo
              id={active.id}
              alt={active.alt}
              sizes="100vw"
              className="block"
              imgClassName="mx-auto max-h-[64vh] w-auto max-w-full object-contain sm:max-h-[78vh]"
            />
            <figcaption className="mt-3 px-6 text-center text-sm text-ivory/75">{active.alt}</figcaption>
          </figure>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink/80 px-3 py-3 sm:hidden">
            <button
              type="button"
              className="px-4 py-2 text-[0.68rem] tracking-[0.2em] uppercase"
              aria-label="Previous photograph"
              onClick={(event) => {
                event.stopPropagation()
                setIndex((current) => (current === null ? current : (current - 1 + gallery.length) % gallery.length))
              }}
            >
              Prev
            </button>
            <span className="text-[0.68rem] tracking-[0.2em] text-gold">
              {index + 1} / {gallery.length}
            </span>
            <button
              type="button"
              className="px-4 py-2 text-[0.68rem] tracking-[0.2em] uppercase"
              aria-label="Next photograph"
              onClick={(event) => {
                event.stopPropagation()
                setIndex((current) => (current === null ? current : (current + 1) % gallery.length))
              }}
            >
              Next
            </button>
          </div>
          <button
            type="button"
            className="absolute top-1/2 right-3 hidden -translate-y-1/2 px-3 py-6 sm:block"
            aria-label="Next photograph"
            onClick={(event) => {
              event.stopPropagation()
              setIndex((current) => (current === null ? current : (current + 1) % gallery.length))
            }}
          >
            →
          </button>
        </div>,
          document.body,
        )}
    </section>
  )
}
