import React, { useEffect, useState } from 'react'
import { ENTRY_COPY, PROFILE } from '../data/profile'
import { playTick } from '../utils/sound'
import { AnimatedFace } from './AnimatedFace'
import { BrandLogo } from './BrandLogo'
import { PillButton } from './PillButton'

interface EntryPortalProps {
  onEnterHuman: () => void
  onEnterTechie: () => void
}

export const EntryPortal: React.FC<EntryPortalProps> = ({
  onEnterHuman,
  onEnterTechie,
}) => {
  const [focusSide, setFocusSide] = useState<'none' | 'human' | 'machine'>('none')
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

  const splitPct =
    isMobile ? 50 : focusSide === 'human' ? 62 : focusSide === 'machine' ? 38 : 50

  const handleShift = (side: 'human' | 'machine') => {
    playTick()
    setFocusSide((prev) => (prev === side ? 'none' : side))
  }

  return (
    <main
      className="entry"
      style={{ '--split': `${splitPct}%` } as React.CSSProperties}
      aria-label={`${PROFILE.name} — choose your side`}
    >
      {/* Left Half: Human */}
      <section className="half is-human" aria-label="Human side">
        <div className="entry-top">
          <BrandLogo hideWordmarkOnMobile />
        </div>

        <h1 className="entry-headline">
          {ENTRY_COPY.human.titleLines.map((line) => (
            <React.Fragment key={line}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </h1>

        <div className="entry-pick">
          <h2>{ENTRY_COPY.human.heading}</h2>
          <p>{ENTRY_COPY.human.desc}</p>
          <PillButton
            label={isMobile ? ENTRY_COPY.human.ctaMobile : ENTRY_COPY.human.ctaDesktop}
            ariaLabel={ENTRY_COPY.human.ctaDesktop}
            variant={focusSide === 'human' ? 'red' : 'outline-light'}
            icon="gallery"
            redChip={focusSide !== 'human'}
            onClick={() => {
              playTick()
              onEnterHuman()
            }}
          />
        </div>
      </section>

      {/* Right Half: Techie */}
      <section className="half is-machine" aria-label="Techie side">
        <div className="entry-top is-right">
          <span className="entry-tag">{ENTRY_COPY.machine.tag}</span>
        </div>

        <h2 className="entry-headline">
          {ENTRY_COPY.machine.titleLines.map((line, i) => (
            <React.Fragment key={line}>
              <span className={i === 1 ? 'soft' : undefined}>{line}</span>
              <br />
            </React.Fragment>
          ))}
        </h2>

        <div className="entry-pick is-right">
          <h2>{ENTRY_COPY.machine.heading}</h2>
          <p>{ENTRY_COPY.machine.desc}</p>
          <PillButton
            label={isMobile ? ENTRY_COPY.machine.ctaMobile : ENTRY_COPY.machine.ctaDesktop}
            ariaLabel={ENTRY_COPY.machine.ctaDesktop}
            variant={focusSide === 'machine' ? 'red' : 'outline-dark'}
            icon="code"
            redChip={focusSide !== 'machine'}
            onClick={() => {
              playTick()
              onEnterTechie()
            }}
          />
        </div>
      </section>

      {/* Center Split Animated Portrait */}
      <div className="entry-portrait-stage" aria-hidden="true">
        <div className="entry-portrait-box">
          <AnimatedFace mode="split" splitPct={splitPct} />
        </div>
      </div>

      {/* Seam Arrow Controls (Desktop) */}
      <div className="entry-seam">
        <button
          type="button"
          className={`entry-arrow is-left ${focusSide === 'human' ? 'is-active' : ''}`}
          onClick={() => handleShift('human')}
          aria-label="Look at the human side"
          aria-pressed={focusSide === 'human'}
        >
          ←
        </button>
        <button
          type="button"
          className={`entry-arrow is-right ${focusSide === 'machine' ? 'is-active' : ''}`}
          onClick={() => handleShift('machine')}
          aria-label="Look at the techie side"
          aria-pressed={focusSide === 'machine'}
        >
          →
        </button>
      </div>
    </main>
  )
}
