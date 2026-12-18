import { animate, motion, useInView, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { about, gallery, stats } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Eyebrow, Reveal } from './Reveal'
import { Photo } from './Photo'

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduced = usePrefersReducedMotion()
  const count = useMotionValue(0)
  const text = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      count.set(value)
      return
    }
    const controls = animate(count, value, { duration: 1.45, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [count, inView, reduced, value])

  return (
    <div ref={ref}>
      <p className="font-serif text-5xl leading-none font-medium text-ink [font-variant-numeric:lining-nums] md:text-6xl">
        <motion.span>{text}</motion.span>
      </p>
      <p className="mt-3 text-[0.68rem] font-medium tracking-[0.2em] text-mist uppercase">{label}</p>
    </div>
  )
}

export function About() {
  const frame = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const [wide, setWide] = useState(false)
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const portrait = gallery[1]

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const apply = () => setWide(query.matches)
    apply()
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [])

  return (
    <section id="about" className="scroll-mt-20 bg-ivory">
      <div className="grid lg:grid-cols-2">
        <div ref={frame} className="relative overflow-hidden lg:min-h-[48rem]">
          <motion.div
            className="lg:absolute lg:inset-x-0 lg:-top-[8%] lg:h-[116%]"
            style={reduced || !wide ? undefined : { y }}
          >
            <Photo
              id="red-closeup"
              alt={portrait.alt}
              sizes="(min-width: 1024px) 50vw, 100vw"
              objectPosition={portrait.position}
              className="block h-full w-full"
              imgClassName="block h-auto w-full lg:h-full lg:object-cover"
            />
          </motion.div>
        </div>

        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:px-14 lg:py-24">
          <Reveal>
            <Eyebrow>Biography</Eyebrow>
            <p className="font-serif text-3xl leading-snug font-medium text-pretty text-ink sm:text-4xl">
              {about.lead}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-xl text-mist">{about.body}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 border-t border-ink/10 pt-8 text-center md:grid-cols-4 md:text-left">
            {stats.map((stat) => (
              <Counter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
