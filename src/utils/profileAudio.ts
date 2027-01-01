import { PROFILE, PROFILE_NARRATION } from '../data/profile'

export type AudioStatus = 'idle' | 'playing' | 'paused'

export interface ProfileAudioState {
  status: AudioStatus
  currentTime: number
  duration: number
  mode: 'mp3' | 'speech'
  transcriptOpen: boolean
  visible: boolean
}

type Listener = (state: ProfileAudioState) => void

let state: ProfileAudioState = {
  status: 'idle',
  currentTime: 0,
  duration: 0,
  mode: 'mp3',
  transcriptOpen: false,
  visible: false,
}

const listeners = new Set<Listener>()
let audioEl: HTMLAudioElement | null = null
let speechTimer: number | null = null
let speechStartAt = 0
let speechAccumulated = 0
let speechEstDuration = 72 // fallback estimate in seconds (~150 wpm)

function emit() {
  const snapshot = { ...state }
  listeners.forEach((fn) => fn(snapshot))
}

function setState(patch: Partial<ProfileAudioState>) {
  state = { ...state, ...patch }
  emit()
}

function clearSpeechTimer() {
  if (speechTimer !== null) {
    window.clearInterval(speechTimer)
    speechTimer = null
  }
}

function pickBestVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return null
  const preferred = [
    (v: SpeechSynthesisVoice) => /en-NG/i.test(v.lang),
    (v: SpeechSynthesisVoice) => /en-GB/i.test(v.lang) && /Daniel|Ryan|Oliver|Natural|Neural/i.test(v.name),
    (v: SpeechSynthesisVoice) => /en-US/i.test(v.lang) && /Natural|Neural|Samantha|Aaron|Alex/i.test(v.name),
    (v: SpeechSynthesisVoice) => /en/i.test(v.lang),
  ]
  for (const test of preferred) {
    const found = voices.find(test)
    if (found) return found
  }
  return voices[0]
}

function startSpeechFallback() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    setState({ status: 'idle', mode: 'speech' })
    return
  }

  window.speechSynthesis.cancel()
  clearSpeechTimer()

  const words = PROFILE_NARRATION.split(/\s+/).length
  speechEstDuration = Math.max(40, Math.round(words / 2.35))
  speechAccumulated = 0
  speechStartAt = Date.now()

  const utter = new SpeechSynthesisUtterance(PROFILE_NARRATION)
  const voice = pickBestVoice()
  if (voice) utter.voice = voice
  utter.rate = 0.96
  utter.pitch = 0.98

  utter.onstart = () => {
    setState({
      status: 'playing',
      mode: 'speech',
      duration: speechEstDuration,
      currentTime: 0,
      visible: true,
    })
  }

  utter.onend = () => {
    clearSpeechTimer()
    setState({
      status: 'idle',
      currentTime: 0,
    })
  }

  utter.onerror = () => {
    clearSpeechTimer()
    setState({ status: 'idle' })
  }

  setState({
    status: 'playing',
    mode: 'speech',
    duration: speechEstDuration,
    currentTime: 0,
    visible: true,
  })

  speechTimer = window.setInterval(() => {
    if (state.status !== 'playing' || state.mode !== 'speech') return
    const elapsed = speechAccumulated + (Date.now() - speechStartAt) / 1000
    setState({ currentTime: Math.min(speechEstDuration, elapsed) })
  }, 250)

  window.speechSynthesis.speak(utter)
}

function ensureAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null
  if (!audioEl) {
    audioEl = new Audio(PROFILE.audioPath)
    audioEl.preload = 'metadata'
    audioEl.addEventListener('loadedmetadata', () => {
      if (audioEl && Number.isFinite(audioEl.duration)) {
        setState({ duration: audioEl.duration })
      }
    })
    audioEl.addEventListener('timeupdate', () => {
      if (audioEl) {
        setState({ currentTime: audioEl.currentTime })
      }
    })
    audioEl.addEventListener('ended', () => {
      setState({ status: 'idle', currentTime: 0 })
    })
    audioEl.addEventListener('error', () => {
      // Seamless fallback to Web Speech API if MP3 isn't available
      if (state.status === 'playing' || state.visible) {
        startSpeechFallback()
      }
    })
  }
  return audioEl
}

export function getProfileAudioState(): ProfileAudioState {
  return { ...state }
}

export function subscribeProfileAudio(fn: Listener): () => void {
  listeners.add(fn)
  fn({ ...state })
  return () => listeners.delete(fn)
}

export function toggleProfileAudio(): void {
  if (state.status === 'playing') {
    pauseProfileAudio()
    return
  }

  if (state.status === 'paused') {
    if (state.mode === 'speech' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      speechStartAt = Date.now()
      window.speechSynthesis.resume()
      setState({ status: 'playing', visible: true })
      return
    }
    const el = ensureAudio()
    if (el) {
      el.play()
        .then(() => setState({ status: 'playing', mode: 'mp3', visible: true }))
        .catch(() => startSpeechFallback())
      return
    }
  }

  // Starting from idle
  const el = ensureAudio()
  if (el) {
    el.currentTime = 0
    setState({ visible: true, mode: 'mp3', status: 'playing' })
    el.play().catch(() => {
      startSpeechFallback()
    })
  } else {
    startSpeechFallback()
  }
}

export function pauseProfileAudio(): void {
  if (state.mode === 'speech' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    speechAccumulated += (Date.now() - speechStartAt) / 1000
    window.speechSynthesis.pause()
    setState({ status: 'paused' })
    return
  }
  if (audioEl) {
    audioEl.pause()
  }
  setState({ status: 'paused' })
}

export function stopProfileAudio(): void {
  clearSpeechTimer()
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
  if (audioEl) {
    audioEl.pause()
    audioEl.currentTime = 0
  }
  setState({
    status: 'idle',
    currentTime: 0,
    transcriptOpen: false,
    visible: false,
  })
}

export function seekProfileAudio(ratio: number): void {
  const clamped = Math.max(0, Math.min(1, ratio))
  if (state.mode === 'mp3' && audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
    audioEl.currentTime = clamped * audioEl.duration
    setState({ currentTime: audioEl.currentTime })
  }
}

export function toggleProfileTranscript(): void {
  setState({
    transcriptOpen: !state.transcriptOpen,
    visible: true,
  })
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}
