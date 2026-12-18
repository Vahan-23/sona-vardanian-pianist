import { useEffect } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const KEYS = 10

export function Preloader({ onDone }: { onDone: () => void }) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) {
      onDone()
      return
    }
    const timer = window.setTimeout(onDone, 1200)
    return () => window.clearTimeout(timer)
  }, [onDone, reduced])

  if (reduced) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ivory"
      role="status"
      aria-live="polite"
      aria-label="Loading Sona Vardanian"
    >
      <svg viewBox="0 0 720 140" className="w-[min(88vw,680px)] overflow-visible" aria-hidden="true">
        <text
          x="360"
          y="100"
          textAnchor="middle"
          fontFamily="Pinyon Script, cursive"
          fontSize="96"
          className="signature-stroke"
        >
          Sona Vardanian
        </text>
      </svg>
      <div className="mt-10 flex h-16 items-end gap-1" aria-hidden="true">
        {Array.from({ length: KEYS }, (_, index) => (
          <span
            key={index}
            className="pre-key relative h-14 w-5 border border-ink/15 bg-paper sm:w-6"
            style={{ animationDelay: `${index * 0.07}s` }}
          >
            {(index === 2 || index === 5 || index === 7) && (
              <span className="absolute top-0 left-1/2 h-7 w-3 -translate-x-1/2 bg-ink" />
            )}
          </span>
        ))}
      </div>
    </div>
  )
}
