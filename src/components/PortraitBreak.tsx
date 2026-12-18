import { gallery } from '../data/content'
import { Photo } from './Photo'

const frame = gallery.find((item) => item.id === 'black-flower')

export function PortraitBreak() {
  if (!frame) return null

  return (
    <section className="relative md:hidden" aria-label={frame.alt}>
      <Photo
        id="black-flower"
        alt={frame.alt}
        sizes="100vw"
        objectPosition={frame.position}
        className="block w-full"
        imgClassName="block aspect-[3/2] w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent px-5 pt-20 pb-7 text-center">
        <p className="font-script text-5xl leading-none text-ivory">Sona</p>
        <p className="mt-2 text-[0.68rem] tracking-[0.32em] text-gold uppercase">Abu Dhabi</p>
      </div>
    </section>
  )
}
