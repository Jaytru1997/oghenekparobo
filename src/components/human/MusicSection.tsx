import React, { useCallback, useEffect, useState } from 'react'
import { type InstrumentType, playNote, playTick } from '../../utils/sound'

interface PianoKeyDef {
  id: string
  label: string
  shortcut: string
  code: string
  freq: number
  isBlack: boolean
  desktopOnly?: boolean
  /** For black keys: left offset percentage between white keys (10 white keys = 10% each) */
  whiteIndex?: number
}

const WHITE_KEYS: PianoKeyDef[] = [
  { id: 'C4', label: 'C', shortcut: 'A', code: 'KeyA', freq: 261.63, isBlack: false },
  { id: 'D4', label: 'D', shortcut: 'S', code: 'KeyS', freq: 293.66, isBlack: false },
  { id: 'E4', label: 'E', shortcut: 'D', code: 'KeyD', freq: 329.63, isBlack: false },
  { id: 'F4', label: 'F', shortcut: 'F', code: 'KeyF', freq: 349.23, isBlack: false },
  { id: 'G4', label: 'G', shortcut: 'G', code: 'KeyG', freq: 392.0, isBlack: false },
  { id: 'A4', label: 'A', shortcut: 'H', code: 'KeyH', freq: 440.0, isBlack: false },
  { id: 'B4', label: 'B', shortcut: 'J', code: 'KeyJ', freq: 493.88, isBlack: false },
  { id: 'C5', label: 'C', shortcut: 'K', code: 'KeyK', freq: 523.25, isBlack: false, desktopOnly: true },
  { id: 'D5', label: 'D', shortcut: 'L', code: 'KeyL', freq: 587.33, isBlack: false, desktopOnly: true },
  { id: 'E5', label: 'E', shortcut: ';', code: 'Semicolon', freq: 659.25, isBlack: false, desktopOnly: true },
]

const BLACK_KEYS: PianoKeyDef[] = [
  { id: 'C#4', label: 'C#', shortcut: 'W', code: 'KeyW', freq: 277.18, isBlack: true, whiteIndex: 1 },
  { id: 'D#4', label: 'D#', shortcut: 'E', code: 'KeyE', freq: 311.13, isBlack: true, whiteIndex: 2 },
  { id: 'F#4', label: 'F#', shortcut: 'T', code: 'KeyT', freq: 369.99, isBlack: true, whiteIndex: 4 },
  { id: 'G#4', label: 'G#', shortcut: 'Y', code: 'KeyY', freq: 415.3, isBlack: true, whiteIndex: 5 },
  { id: 'A#4', label: 'A#', shortcut: 'U', code: 'KeyU', freq: 466.16, isBlack: true, whiteIndex: 6 },
  { id: 'C#5', label: 'C#', shortcut: 'O', code: 'KeyO', freq: 554.37, isBlack: true, whiteIndex: 8, desktopOnly: true },
  { id: 'D#5', label: 'D#', shortcut: 'P', code: 'KeyP', freq: 622.25, isBlack: true, whiteIndex: 9, desktopOnly: true },
]

const ALL_KEYS = [...WHITE_KEYS, ...BLACK_KEYS]

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const
const FRET_COUNT = 10
const INLAY_FRETS = new Set([3, 5, 7, 9])

function midiToNote(midi: number): string {
  const octave = Math.floor(midi / 12) - 1
  return `${NOTE_NAMES[midi % 12]}${octave}`
}

function fretFreq(baseFreq: number, fret: number): number {
  return baseFreq * Math.pow(2, fret / 12)
}

interface StringDef {
  id: string
  note: string
  shortcut: string
  code: string
  midi: number
  freq: number
  thick: number
}

const GUITAR_STRINGS: StringDef[] = [
  { id: 'g-e4', note: 'e4', shortcut: 'J', code: 'KeyJ', midi: 64, freq: 329.63, thick: 1.5 },
  { id: 'g-b3', note: 'B3', shortcut: 'H', code: 'KeyH', midi: 59, freq: 246.94, thick: 2 },
  { id: 'g-g3', note: 'G3', shortcut: 'G', code: 'KeyG', midi: 55, freq: 196.0, thick: 2.5 },
  { id: 'g-d3', note: 'D3', shortcut: 'F', code: 'KeyF', midi: 50, freq: 146.83, thick: 3.2 },
  { id: 'g-a2', note: 'A2', shortcut: 'D', code: 'KeyD', midi: 45, freq: 110.0, thick: 4 },
  { id: 'g-e2', note: 'E2', shortcut: 'A', code: 'KeyA', midi: 40, freq: 82.41, thick: 4.8 },
]

const BASS_STRINGS: StringDef[] = [
  { id: 'b-g2', note: 'G2', shortcut: 'F', code: 'KeyF', midi: 43, freq: 98.0, thick: 3.5 },
  { id: 'b-d2', note: 'D2', shortcut: 'D', code: 'KeyD', midi: 38, freq: 73.42, thick: 4.5 },
  { id: 'b-a1', note: 'A1', shortcut: 'S', code: 'KeyS', midi: 33, freq: 55.0, thick: 5.5 },
  { id: 'b-e1', note: 'E1', shortcut: 'A', code: 'KeyA', midi: 28, freq: 41.2, thick: 6.5 },
]

export const MusicSection: React.FC = () => {
  const [instrument, setInstrument] = useState<InstrumentType>('keyboard')
  const [activeIds, setActiveIds] = useState<Set<string>>(new Set())
  const [activeFrets, setActiveFrets] = useState<Set<string>>(new Set())
  const [isPointerDown, setIsPointerDown] = useState(false)
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 768,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const onChange = () => setIsMobile(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const triggerNote = useCallback(
    (id: string, freq: number, fretKey?: string) => {
      playNote(freq, instrument)
      setActiveIds((prev) => {
        const next = new Set(prev)
        next.add(id)
        return next
      })
      if (fretKey) {
        setActiveFrets((prev) => {
          const next = new Set(prev)
          next.add(fretKey)
          return next
        })
      }
      window.setTimeout(() => {
        setActiveIds((prev) => {
          const next = new Set(prev)
          next.delete(id)
          return next
        })
        if (fretKey) {
          setActiveFrets((prev) => {
            const next = new Set(prev)
            next.delete(fretKey)
            return next
          })
        }
      }, 240)
    },
    [instrument],
  )

  // Keyboard playback (ignored when typing inside inputs/textareas)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (document.activeElement?.tagName || '').toUpperCase()
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        (document.activeElement as HTMLElement | null)?.isContentEditable
      ) {
        return
      }
      if (instrument === 'keyboard') {
        const match = ALL_KEYS.find((k) => k.code === e.code)
        if (match) triggerNote(match.id, match.freq)
      } else {
        const pool = instrument === 'guitar' ? GUITAR_STRINGS : BASS_STRINGS
        const sMatch = pool.find((s) => s.code === e.code)
        if (sMatch) {
          triggerNote(sMatch.id, sMatch.freq, `${sMatch.id}:0`)
        } else {
          const kMatch = ALL_KEYS.find((k) => k.code === e.code)
          if (kMatch) triggerNote(kMatch.id, kMatch.freq)
        }
      }
    }

    const onPointerUp = () => setIsPointerDown(false)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerup', onPointerUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [triggerNote, instrument])

  const whiteCount = isMobile ? 7 : 10
  const strings = instrument === 'guitar' ? GUITAR_STRINGS : BASS_STRINGS

  return (
    <section className="music" id="music" aria-label="Music and interactive instrument">
      <div className="music-head">
        <div>
          <p className="music-eyebrow">I play instruments and</p>
          <h2 className="music-title">
            DISTURB SILENCE
            <br />
            RESPONSIBLY.
          </h2>
        </div>

        <div className="music-controls">
          <div className="inst-pills" role="group" aria-label="Choose instrument">
            {(['keyboard', 'guitar', 'bass'] as const).map((inst) => (
              <button
                key={inst}
                type="button"
                className={`inst-pill ${instrument === inst ? 'is-active' : ''}`}
                aria-pressed={instrument === inst}
                onClick={() => {
                  playTick()
                  setInstrument(inst)
                }}
              >
                {inst.charAt(0).toUpperCase() + inst.slice(1)}
              </button>
            ))}
          </div>
          <p className="music-help">
            {isMobile
              ? 'Tap the keys, or slide across them.'
              : 'Play it with your mouse, or the letters on your own keyboard.'}
          </p>
          <p className="music-quote">
            “Sometimes the bug is in the code. Sometimes na your ears never tune.”
          </p>
        </div>
      </div>

      {instrument === 'keyboard' ? (
        <div
          className="piano"
          role="application"
          aria-label="Playable piano keyboard"
          onPointerDown={() => setIsPointerDown(true)}
          onPointerLeave={() => setIsPointerDown(false)}
        >
          {WHITE_KEYS.map((key) => (
            <button
              key={key.id}
              type="button"
              className={`piano-white ${key.desktopOnly ? 'is-desktop-only' : ''} ${
                activeIds.has(key.id) ? 'is-down' : ''
              }`}
              aria-label={`Piano key ${key.id} (keyboard ${key.shortcut})`}
              onPointerDown={() => triggerNote(key.id, key.freq)}
              onPointerEnter={() => {
                if (isPointerDown) triggerNote(key.id, key.freq)
              }}
            >
              <span className="piano-note">{key.label}</span>
              <kbd className="piano-kbd">{key.shortcut}</kbd>
            </button>
          ))}

          {BLACK_KEYS.map((key) => {
            const leftPct = ((key.whiteIndex || 1) / whiteCount) * 100
            const widthPct = (100 / whiteCount) * 0.62
            return (
              <button
                key={key.id}
                type="button"
                className={`piano-black ${key.desktopOnly ? 'is-desktop-only' : ''} ${
                  activeIds.has(key.id) ? 'is-down' : ''
                }`}
                style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                aria-label={`Piano key ${key.id} (keyboard ${key.shortcut})`}
                onPointerDown={(e) => {
                  e.stopPropagation()
                  setIsPointerDown(true)
                  triggerNote(key.id, key.freq)
                }}
                onPointerEnter={() => {
                  if (isPointerDown) triggerNote(key.id, key.freq)
                }}
              >
                <span className="piano-note">{key.label}</span>
                <kbd className="piano-kbd">{key.shortcut}</kbd>
              </button>
            )
          })}
        </div>
      ) : (
        <div
          className="fretboard"
          role="application"
          aria-label={`Playable ${instrument} fretboard`}
          onPointerDown={() => setIsPointerDown(true)}
          onPointerLeave={() => setIsPointerDown(false)}
        >
          <div className="fret-lines" aria-hidden="true">
            {Array.from({ length: FRET_COUNT }).map((_, fret) => (
              <span
                key={fret}
                className={`${fret === 0 ? 'is-nut' : ''} ${
                  fret >= 7 ? 'is-desktop-only' : ''
                }`}
              >
                {INLAY_FRETS.has(fret) && <i className="fret-inlay" />}
                <em className="fret-num">{fret === 0 ? 'OPEN' : fret}</em>
              </span>
            ))}
          </div>

          {strings.map((s) => (
            <div
              key={s.id}
              className={`fret-string-row ${activeIds.has(s.id) ? 'is-plucked' : ''}`}
            >
              <span className="fret-wire" style={{ height: `${s.thick}px` }} />
              {Array.from({ length: FRET_COUNT }).map((_, fret) => {
                const fretKey = `${s.id}:${fret}`
                const noteLabel = midiToNote(s.midi + fret)
                const freq = fretFreq(s.freq, fret)
                const isHit = activeFrets.has(fretKey)
                return (
                  <button
                    key={fretKey}
                    type="button"
                    data-fret={fret}
                    className={`fret-cell ${fret === 0 ? 'is-open' : ''} ${
                      fret >= 7 ? 'is-desktop-only' : ''
                    } ${isHit ? 'is-hit' : ''}`}
                    onPointerDown={(e) => {
                      e.stopPropagation()
                      setIsPointerDown(true)
                      triggerNote(s.id, freq, fretKey)
                    }}
                    onPointerEnter={() => {
                      if (isPointerDown) triggerNote(s.id, freq, fretKey)
                    }}
                    aria-label={`${instrument} string ${s.note} fret ${fret} (${noteLabel})`}
                  >
                    {fret === 0 ? (
                      <span className="fret-note-badge">
                        {s.note} <small>{s.shortcut}</small>
                      </span>
                    ) : (
                      <span className="fret-hit-note">{noteLabel}</span>
                    )}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
