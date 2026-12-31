import React from 'react'
import { PillButton } from '../PillButton'
import { AnimatedFace } from '../AnimatedFace'

interface TechieWhoamiProps {
  shutterClosed: number
  onBookClick: () => void
  onProjectsClick: () => void
}

export const TechieWhoami: React.FC<TechieWhoamiProps> = ({
  shutterClosed,
  onBookClick,
  onProjectsClick,
}) => {
  return (
    <div className="t-whoami-wrap" id="whoami">
      <section className="t-whoami" aria-label="Whoami">
        <div className="t-whoami-copy">
          <h1 className="t-whoami-title">
            LOUD IN VISION,
            <br />
            PRECISE IN CODE.
          </h1>
          <p className="t-whoami-lead">
            I architect full-stack systems, multi-LLM AI engines, n8n automations,
            and Web3 protocols built to hold up in production.
          </p>
          <div className="t-whoami-actions">
            <PillButton
              label="Book a conversation"
              variant="white"
              icon="chat"
              onClick={onBookClick}
            />
            <PillButton
              label="Open my projects"
              variant="outline-dark"
              icon="folder"
              onClick={onProjectsClick}
            />
          </div>
        </div>

        <div className="t-whoami-face-col">
          <div className="t-whoami-face-box">
            <AnimatedFace
              mode="loupe"
              shutterClosed={shutterClosed}
              loupeRadiusPct={23}
            />
          </div>
          <span className="t-loupe-hint">move cursor to x-ray</span>
        </div>
      </section>
    </div>
  )
}
