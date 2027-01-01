type Listener = (enabled: boolean) => void

let audioCtx: AudioContext | null = null
let soundEnabled = true
const listeners = new Set<Listener>()

function ensureCtx(): AudioContext | null {
  if (typeof window === 'undefined' || !soundEnabled) return null
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    if (!AudioContextClass) return null
    audioCtx = new AudioContextClass()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function isSoundEnabled(): boolean {
  return soundEnabled
}

export function setSoundEnabled(next: boolean): void {
  soundEnabled = next
  listeners.forEach((fn) => fn(soundEnabled))
}

export function toggleSound(): boolean {
  setSoundEnabled(!soundEnabled)
  if (soundEnabled) playTick()
  return soundEnabled
}

export function subscribeSound(fn: Listener): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** Crisp minimal UI click / face-slice flip */
export function playTick(): void {
  const ctx = ensureCtx()
  if (!ctx) return
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(640, now)
  osc.frequency.exponentialRampToValueAtTime(190, now + 0.045)
  gain.gain.setValueAtTime(0.08, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 0.055)
}

/** Tactile mechanical switch thock for Macro Pad */
export function playKeySwitch(): void {
  const ctx = ensureCtx()
  if (!ctx) return
  const now = ctx.currentTime

  // Low body thock
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(210, now)
  osc.frequency.exponentialRampToValueAtTime(68, now + 0.055)
  gain.gain.setValueAtTime(0.18, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 0.07)

  // Filtered click transient
  const bufferSize = Math.floor(ctx.sampleRate * 0.018)
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25))
  }
  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(2400, now)
  filter.Q.setValueAtTime(1.8, now)
  const nGain = ctx.createGain()
  nGain.gain.setValueAtTime(0.12, now)
  noise.connect(filter)
  filter.connect(nGain)
  nGain.connect(ctx.destination)
  noise.start(now)
}

/** Subtle thermal paper feed click */
export function playReceiptTick(): void {
  const ctx = ensureCtx()
  if (!ctx) return
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'square'
  osc.frequency.setValueAtTime(920, now)
  osc.frequency.exponentialRampToValueAtTime(320, now + 0.025)
  gain.gain.setValueAtTime(0.035, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 0.032)
}

export type InstrumentType = 'keyboard' | 'guitar' | 'bass'

/** Playable musical synth for Keyboard, Guitar, and Bass */
export function playNote(freq: number, instrument: InstrumentType): void {
  const ctx = ensureCtx()
  if (!ctx) return
  const now = ctx.currentTime

  if (instrument === 'keyboard') {
    const osc1 = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()

    osc1.type = 'triangle'
    osc2.type = 'sine'
    osc1.frequency.setValueAtTime(freq, now)
    osc2.frequency.setValueAtTime(freq * 2, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(2800, now)
    filter.frequency.exponentialRampToValueAtTime(650, now + 0.85)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(0.22, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05)

    const osc2Gain = ctx.createGain()
    osc2Gain.gain.setValueAtTime(0.09, now)

    osc1.connect(filter)
    osc2.connect(osc2Gain)
    osc2Gain.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc1.start(now)
    osc2.start(now)
    osc1.stop(now + 1.1)
    osc2.stop(now + 1.1)
    return
  }

  if (instrument === 'guitar') {
    // Plucked warm acoustic/electric hybrid
    const osc = ctx.createOscillator()
    const oscHarm = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()

    osc.type = 'sawtooth'
    oscHarm.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now)
    oscHarm.frequency.setValueAtTime(freq * 2.002, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(3400, now)
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.9)
    filter.Q.setValueAtTime(2.1, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(0.16, now + 0.006)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25)

    const hGain = ctx.createGain()
    hGain.gain.setValueAtTime(0.07, now)

    osc.connect(filter)
    oscHarm.connect(hGain)
    hGain.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    oscHarm.start(now)
    osc.stop(now + 1.3)
    oscHarm.stop(now + 1.3)
    return
  }

  // Bass: deep punchy low-end (only drop high keyboard notes so fretted bass strings ascend smoothly)
  const bassFreq = freq >= 240 ? freq * 0.5 : freq
  const osc = ctx.createOscillator()
  const sub = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()

  osc.type = 'sawtooth'
  sub.type = 'sine'
  osc.frequency.setValueAtTime(bassFreq, now)
  sub.frequency.setValueAtTime(bassFreq * 0.5, now)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(760, now)
  filter.frequency.exponentialRampToValueAtTime(160, now + 0.45)
  filter.Q.setValueAtTime(1.5, now)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(0.28, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72)

  const subGain = ctx.createGain()
  subGain.gain.setValueAtTime(0.22, now)

  osc.connect(filter)
  sub.connect(subGain)
  subGain.connect(gain)
  filter.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  sub.start(now)
  osc.stop(now + 0.76)
  sub.stop(now + 0.76)
}
