import Lenis from 'lenis'

let lenis: Lenis | null = null

export function mountLenis() {
  if (lenis) return lenis
  lenis = new Lenis({
    autoRaf: true,
    anchors: { offset: -12 },
    lerp: 0.085,
    stopInertiaOnNavigate: true,
  })
  return lenis
}

export function destroyLenis() {
  lenis?.destroy()
  lenis = null
}

export function scrollToTarget(target: string | HTMLElement) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!(el instanceof HTMLElement)) return
  if (lenis) lenis.scrollTo(el, { offset: -12 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function stopScroll() {
  lenis?.stop()
}

export function startScroll() {
  lenis?.start()
}
