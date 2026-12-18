import { useEffect, useRef, useState } from 'react'

type Mode = 'off' | 'dot' | 'link' | 'play'

function isPlayer(target: EventTarget | null) {
  return target instanceof Element && Boolean(target.closest('iframe, [data-cursor="player"]'))
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const modeRef = useRef<Mode>('off')
  const [mode, setMode] = useState<Mode>('off')

  const setCursor = (next: Mode) => {
    if (modeRef.current === next) return
    modeRef.current = next
    setMode(next)
  }

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let enabled = false

    const sync = () => {
      enabled = fine.matches && !reduced.matches
      document.documentElement.classList.toggle('has-cursor', enabled)
      setCursor(enabled ? 'dot' : 'off')
      if (!enabled) cancelAnimationFrame(frame)
    }
    sync()

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let cx = x
    let cy = y

    const tick = () => {
      cx += (x - cx) * 0.22
      cy += (y - cy) * 0.22
      if (dot.current) {
        dot.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`
      }
      const hit = document.elementFromPoint(x, y)
      if (isPlayer(hit)) setCursor('off')
      frame = requestAnimationFrame(tick)
    }

    const onMove = (event: MouseEvent) => {
      x = event.clientX
      y = event.clientY
      if (!enabled) return
      const target = event.target
      if (!(target instanceof Element)) return
      if (isPlayer(target) || target.closest('input, textarea, select')) {
        setCursor('off')
        return
      }
      if (target.closest('[data-cursor="play"]')) {
        setCursor('play')
        return
      }
      if (target.closest('a, button, [data-cursor="link"]')) {
        setCursor('link')
        return
      }
      setCursor('dot')
    }

    const onLeavePlayer = (event: MouseEvent) => {
      if (!enabled) return
      if (event.target instanceof HTMLIFrameElement || event.relatedTarget === null) setCursor('off')
    }

    if (enabled) frame = requestAnimationFrame(tick)
    const onFine = () => {
      cancelAnimationFrame(frame)
      sync()
      if (enabled) frame = requestAnimationFrame(tick)
    }
    fine.addEventListener('change', onFine)
    reduced.addEventListener('change', onFine)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseout', onLeavePlayer)

    return () => {
      cancelAnimationFrame(frame)
      fine.removeEventListener('change', onFine)
      reduced.removeEventListener('change', onFine)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseout', onLeavePlayer)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  const size =
    mode === 'play' ? 'h-14 w-14' : mode === 'link' ? 'h-11 w-11' : mode === 'dot' ? 'h-3 w-3' : 'h-0 w-0 opacity-0'

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[100] flex items-center justify-center rounded-full bg-crimson text-ivory transition-[width,height,opacity] duration-200 ${size}`}
    >
      {mode === 'play' && (
        <svg viewBox="0 0 16 16" className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true">
          <path d="M4 2.5v11l10-5.5L4 2.5z" />
        </svg>
      )}
    </div>
  )
}
