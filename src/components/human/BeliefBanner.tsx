import React from 'react'
import { BELIEF_COPY } from '../../data/profile'

export const BeliefBanner: React.FC = () => {
  return (
    <div className="belief-outer">
      <section className="belief" aria-label="Core belief">
        <h2 className="belief-title">
          {BELIEF_COPY.lines.map((line, lIdx) => (
            <span className="belief-line" key={lIdx}>
              {line.split('').map((ch, cIdx) => (
                <span className="belief-ch" key={cIdx}>
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </span>
          ))}
        </h2>
        <p className="belief-sub">{BELIEF_COPY.subtitle}</p>
      </section>
    </div>
  )
}
