import React, { useState } from 'react'
import { ROLE_BANDS } from '../../data/profile'
import { playTick } from '../../utils/sound'
import { AnimatedFace } from '../AnimatedFace'

export const FaceSlicer: React.FC = () => {
  const [machineBands, setMachineBands] = useState<boolean[]>(() =>
    ROLE_BANDS.map((b) => b.initialMachine),
  )

  const toggleBand = (index: number) => {
    playTick()
    setMachineBands((prev) =>
      prev.map((val, i) => (i === index ? !val : val)),
    )
  }

  return (
    <section
      className="roles-wrap"
      id="about"
      aria-label="Roles: Engineer, Architect, Builder"
    >
      <div className="roles-sticky">
        {ROLE_BANDS.map((band, index) => {
          const isMachine = machineBands[index]
          return (
            <button
              key={band.id}
              type="button"
              className={`role-band theme-${band.theme} ${isMachine ? 'is-machine' : ''}`}
              data-slice={band.slice}
              onClick={() => toggleBand(index)}
              aria-label={`${band.word} ${band.tail} — click to flip face slice`}
              aria-pressed={isMachine}
            >
              <span className="role-text" data-dir={index % 2 === 0 ? -1 : 1}>
                <span className={`role-word color-${band.wordColor}`}>
                  {band.word}
                </span>
                <span className="role-tail">{band.tail}</span>
              </span>

              <span
                className="role-slice-slot"
                data-dir={index % 2 === 0 ? 1 : -1}
              >
                <span className="role-slice-inner">
                  <AnimatedFace
                    mode={isMachine ? 'machine' : 'human'}
                    enableTilt={false}
                    staticEyes={band.slice !== 'mid'}
                  />
                </span>
              </span>

              <span className="role-hint">
                {isMachine ? 'click -> human' : 'click -> robot'}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
