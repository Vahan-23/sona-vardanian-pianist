import { useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Cursor } from './components/Cursor'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { EdgeKeys, KeyStripe } from './components/KeyStripe'
import { Languages } from './components/Languages'
import { MiniPiano } from './components/MiniPiano'
import { PortraitBreak } from './components/PortraitBreak'
import { Preloader } from './components/Preloader'
import { ScrollProgress } from './components/ScrollProgress'
import { Services } from './components/Services'
import { Timeline } from './components/Timeline'
import { Videos } from './components/Videos'
import { destroyLenis, mountLenis, startScroll, stopScroll } from './lib/scroll'

export default function App() {
  const [booting, setBooting] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const finishBoot = useCallback(() => setBooting(false), [])

  useEffect(() => {
    mountLenis()
    return () => destroyLenis()
  }, [])

  useEffect(() => {
    if (booting) stopScroll()
    else startScroll()
  }, [booting])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:bg-ivory focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Cursor />
      <EdgeKeys />
      {booting && <Preloader onDone={finishBoot} />}
      <Header />
      <main id="main">
        <Hero />
        <KeyStripe />
        <About />
        <KeyStripe />
        <MiniPiano />
        <KeyStripe />
        <Videos />
        <KeyStripe />
        <Timeline />
        <PortraitBreak />
        <KeyStripe />
        <Services />
        <KeyStripe />
        <Education />
        <Gallery />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
