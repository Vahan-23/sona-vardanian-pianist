import { useEffect, useRef, useState } from 'react'
import { createPiano, midiToFreq, type Piano } from '../lib/audio'
import { Eyebrow, Reveal } from './Reveal'

const WHITE = [
  { id: 'C4', name: 'C4', midi: 60, hint: 'A' },
  { id: 'D4', name: 'D4', midi: 62, hint: 'S' },
  { id: 'E4', name: 'E4', midi: 64, hint: 'D' },
  { id: 'F4', name: 'F4', midi: 65, hint: 'F' },
  { id: 'G4', name: 'G4', midi: 67, hint: 'G' },
  { id: 'A4', name: 'A4', midi: 69, hint: 'H' },
  { id: 'B4', name: 'B4', midi: 71, hint: 'J' },
  { id: 'C5', name: 'C5', midi: 72, hint: 'K' },
  { id: 'D5', name: 'D5', midi: 74, hint: 'L' },
  { id: 'E5', name: 'E5', midi: 76, hint: '' },
  { id: 'F5', name: 'F5', midi: 77, hint: '' },
  { id: 'G5', name: 'G5', midi: 79, hint: '' },
  { id: 'A5', name: 'A5', midi: 81, hint: '' },
  { id: 'B5', name: 'B5', midi: 83, hint: '' },
  { id: 'C6', name: 'C6', midi: 84, hint: '' },
] as const

const BLACK = [
  { id: 'Cs4', name: 'C♯4', midi: 61, key: 'w', after: 0 },
  { id: 'Ds4', name: 'D♯4', midi: 63, key: 'e', after: 1 },
  { id: 'Fs4', name: 'F♯4', midi: 66, key: 't', after: 3 },
  { id: 'Gs4', name: 'G♯4', midi: 68, key: 'y', after: 4 },
  { id: 'As4', name: 'A♯4', midi: 70, key: 'u', after: 5 },
  { id: 'Cs5', name: 'C♯5', midi: 73, key: 'o', after: 7 },
  { id: 'Ds5', name: 'D♯5', midi: 75, key: 'p', after: 8 },
  { id: 'Fs5', name: 'F♯5', midi: 78, key: '3', after: 10 },
  { id: 'Gs5', name: 'G♯5', midi: 80, key: '6', after: 11 },
  { id: 'As5', name: 'A♯5', midi: 82, key: '8', after: 12 },
] as const

const WHITE_KEYS = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'z', 'x', 'c', 'v']

const KEY_MAP = new Map<string, { id: string; midi: number }>()
WHITE.forEach((note, index) => {
  const binding = WHITE_KEYS[index]
  if (binding) KEY_MAP.set(binding, { id: note.id, midi: note.midi })
})
KEY_MAP.set(':', { id: 'E5', midi: 76 })
KEY_MAP.set('"', { id: 'F5', midi: 77 })
BLACK.forEach((note) => KEY_MAP.set(note.key, { id: note.id, midi: note.midi }))

function Keybed({
  notes,
  active,
  press,
  release,
  blackWidth,
  blackInset,
  showHints,
}: {
  notes: readonly (typeof WHITE)[number][]
  active: string[]
  press: (id: string, midi: number) => void
  release: (id: string) => void
  blackWidth: string
  blackInset: string
  showHints: boolean
}) {
  const start = WHITE.findIndex((note) => note.id === notes[0]?.id)
  const blacks = BLACK.filter((note) => note.after >= start && note.after < start + notes.length - 1)

  return (
    <div className="relative h-48 touch-none sm:h-52 md:h-60">
      <div className="flex h-full">
        {notes.map((note) => {
          const on = active.includes(note.id)
          return (
            <button
              key={note.id}
              type="button"
              aria-label={note.name}
              aria-pressed={on}
              className={`key-white relative h-full flex-1 border-x border-ink/10 ${on ? 'is-on' : ''}`}
              onPointerDown={() => press(note.id, note.midi)}
              onPointerUp={() => release(note.id)}
              onPointerCancel={() => release(note.id)}
              onPointerEnter={(event) => {
                if (event.buttons === 1) press(note.id, note.midi)
              }}
              onPointerLeave={() => release(note.id)}
            >
              {showHints && note.hint && (
                <span className={`absolute bottom-3 left-1/2 -translate-x-1/2 text-[0.62rem] tracking-[0.14em] ${on ? 'text-ivory/80' : 'text-ink/35'}`}>
                  {note.hint}
                </span>
              )}
            </button>
          )
        })}
      </div>
      {blacks.map((note) => {
        const on = active.includes(note.id)
        return (
          <button
            key={note.id}
            type="button"
            aria-label={note.name}
            aria-pressed={on}
            className={`key-black absolute top-0 z-10 h-[62%] ${on ? 'is-on' : ''}`}
            style={{
              left: `calc(${((note.after - start + 1) / notes.length) * 100}% - ${blackInset})`,
              width: blackWidth,
            }}
            onPointerDown={(event) => {
              event.stopPropagation()
              press(note.id, note.midi)
            }}
            onPointerUp={() => release(note.id)}
            onPointerCancel={() => release(note.id)}
            onPointerEnter={(event) => {
              if (event.buttons === 1) press(note.id, note.midi)
            }}
            onPointerLeave={() => release(note.id)}
          />
        )
      })}
    </div>
  )
}

export function MiniPiano() {
  const piano = useRef<Piano | null>(null)
  const held = useRef<Set<string>>(new Set())
  const mutedRef = useRef(false)
  const [active, setActive] = useState<string[]>([])
  const [muted, setMuted] = useState(false)
  const [octave, setOctave] = useState<0 | 1>(0)

  useEffect(() => {
    const instance = createPiano()
    piano.current = instance
    return () => instance.close()
  }, [])

  useEffect(() => {
    mutedRef.current = muted
    piano.current?.setMuted(muted)
  }, [muted])

  const sync = () => setActive([...held.current])

  const press = (id: string, midi: number) => {
    if (held.current.has(id)) return
    held.current.add(id)
    sync()
    if (!mutedRef.current) piano.current?.play(id, midiToFreq(midi))
  }

  const release = (id: string) => {
    if (!held.current.has(id)) return
    held.current.delete(id)
    sync()
    piano.current?.release(id)
  }

  useEffect(() => {
    const onDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target
      if (target instanceof HTMLElement) {
        const tag = target.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) return
      }
      const note = KEY_MAP.get(event.key.toLowerCase()) ?? KEY_MAP.get(event.key)
      if (!note) return
      event.preventDefault()
      press(note.id, note.midi)
    }
    const onUp = (event: KeyboardEvent) => {
      const note = KEY_MAP.get(event.key.toLowerCase()) ?? KEY_MAP.get(event.key)
      if (!note) return
      release(note.id)
    }
    const clear = () => {
      for (const id of [...held.current]) release(id)
    }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    window.addEventListener('pointerup', clear)
    window.addEventListener('pointercancel', clear)
    window.addEventListener('blur', clear)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
      window.removeEventListener('pointerup', clear)
      window.removeEventListener('pointercancel', clear)
      window.removeEventListener('blur', clear)
    }
  }, [])

  return (
    <section id="piano" className="concert scroll-mt-20 relative py-20 text-ivory md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,106,0.14),transparent_58%)]" aria-hidden="true" />
      <div className="shell relative">
        <Reveal>
          <Eyebrow light>The keyboard</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl font-serif text-5xl leading-none font-medium text-pretty md:text-6xl">
              Play a few notes
            </h2>
            <p className="max-w-xs text-sm text-ivory/70">
              Two octaves, from a soft piano voice. Sound starts when you play.
            </p>
          </div>
        </Reveal>

        <div
          className="mt-10 rounded-sm border border-gold/30 bg-ink p-3 shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:mt-12 md:p-5"
          role="group"
          aria-label="Playable two-octave piano"
        >
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="font-script text-3xl text-gold">Sona</span>
            <button
              type="button"
              aria-pressed={muted}
              aria-label={muted ? 'Unmute piano' : 'Mute piano'}
              onClick={() => setMuted((value) => !value)}
              className="text-[0.66rem] font-medium tracking-[0.22em] text-ivory/80 uppercase"
            >
              {muted ? 'Muted' : 'Sound'}
            </button>
          </div>
          <div className="mb-3 grid grid-cols-2 border border-gold/30 md:hidden">
            {([0, 1] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={octave === value}
                onClick={() => setOctave(value)}
                className={`py-2 text-[0.66rem] tracking-[0.2em] uppercase ${octave === value ? 'bg-crimson text-ivory' : 'text-ivory/70'}`}
              >
                {value === 0 ? 'Lower' : 'Upper'}
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <Keybed
              notes={octave === 0 ? WHITE.slice(0, 8) : WHITE.slice(7)}
              active={active}
              press={press}
              release={release}
              blackWidth="7%"
              blackInset="3.5%"
              showHints
            />
          </div>
          <div className="hidden md:block">
            <Keybed
              notes={WHITE}
              active={active}
              press={press}
              release={release}
              blackWidth="3.8%"
              blackInset="1.9%"
              showHints
            />
          </div>
        </div>
      </div>
    </section>
  )
}
