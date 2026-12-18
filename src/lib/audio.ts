type Voice = {
  gain: GainNode
  oscs: OscillatorNode[]
}

export type Piano = {
  play: (id: string, frequency: number) => void
  release: (id: string) => void
  releaseAll: () => void
  setMuted: (muted: boolean) => void
  close: () => void
}

export function createPiano(): Piano {
  let ctx: AudioContext | null = null
  let master: GainNode | null = null
  let muted = false
  let noiseBuffer: AudioBuffer | null = null
  const voices = new Map<string, Voice>()

  const ensure = () => {
    if (ctx) {
      if (ctx.state === 'suspended') void ctx.resume()
      return ctx
    }
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new Ctx()
    master = ctx.createGain()
    master.gain.value = 0.85
    const compressor = ctx.createDynamicsCompressor()
    compressor.threshold.value = -16
    compressor.knee.value = 18
    compressor.ratio.value = 2.8
    compressor.attack.value = 0.004
    compressor.release.value = 0.22
    master.connect(compressor)
    compressor.connect(ctx.destination)

    const length = Math.floor(ctx.sampleRate * 0.04)
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < length; i += 1) {
      const fade = (1 - i / length) ** 2
      data[i] = (Math.random() * 2 - 1) * fade
    }
    return ctx
  }

  const release = (id: string) => {
    const voice = voices.get(id)
    if (!voice || !ctx) return
    const now = ctx.currentTime
    const current = Math.max(voice.gain.gain.value, 0.0001)
    voice.gain.gain.cancelScheduledValues(now)
    voice.gain.gain.setValueAtTime(current, now)
    voice.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32)
    for (const osc of voice.oscs) {
      try {
        osc.stop(now + 0.36)
      } catch {
        /* oscillator already stopped */
      }
    }
    voices.delete(id)
  }

  return {
    play(id, frequency) {
      if (muted) return
      const context = ensure()
      release(id)
      const now = context.currentTime
      const gain = context.createGain()
      const filter = context.createBiquadFilter()
      filter.type = 'lowpass'
      filter.Q.value = 0.55
      filter.frequency.setValueAtTime(Math.min(4800, frequency * 9), now)
      filter.frequency.exponentialRampToValueAtTime(Math.max(380, frequency * 2), now + 0.8)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(0.2, now + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.2)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6)

      const partials: { ratio: number; amount: number; type: OscillatorType }[] = [
        { ratio: 1, amount: 1, type: 'sine' },
        { ratio: 2, amount: 0.28, type: 'sine' },
        { ratio: 3.002, amount: 0.12, type: 'sine' },
        { ratio: 4.01, amount: 0.05, type: 'triangle' },
      ]
      const oscs: OscillatorNode[] = []
      for (const partial of partials) {
        const osc = context.createOscillator()
        const partialGain = context.createGain()
        osc.type = partial.type
        osc.frequency.value = frequency * partial.ratio
        partialGain.gain.value = partial.amount
        osc.connect(partialGain)
        partialGain.connect(filter)
        osc.start(now)
        osc.stop(now + 2.8)
        oscs.push(osc)
      }

      if (noiseBuffer && master) {
        const noise = context.createBufferSource()
        noise.buffer = noiseBuffer
        const noiseGain = context.createGain()
        const highpass = context.createBiquadFilter()
        highpass.type = 'highpass'
        highpass.frequency.value = 1100
        noiseGain.gain.setValueAtTime(0.09, now)
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04)
        noise.connect(highpass)
        highpass.connect(noiseGain)
        noiseGain.connect(gain)
        noise.start(now)
      }

      filter.connect(gain)
      gain.connect(master!)
      voices.set(id, { gain, oscs })
    },
    release,
    releaseAll() {
      for (const id of [...voices.keys()]) release(id)
    },
    setMuted(next) {
      muted = next
      if (next) {
        for (const id of [...voices.keys()]) release(id)
      }
    },
    close() {
      for (const id of [...voices.keys()]) release(id)
      void ctx?.close()
      ctx = null
      master = null
    },
  }
}

export function midiToFreq(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12)
}
