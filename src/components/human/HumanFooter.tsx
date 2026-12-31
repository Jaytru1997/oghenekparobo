import React from 'react'
import { PROFILE, SOCIAL_LINKS } from '../../data/profile'
import { playTick } from '../../utils/sound'
import { AnimatedFace } from '../AnimatedFace'
import { PillButton } from '../PillButton'

interface HumanFooterProps {
  onSwitchTechie: () => void
}

export const HumanFooter: React.FC<HumanFooterProps> = ({ onSwitchTechie }) => {
  return (
    <footer className="h-footer" aria-label="Footer">
      <div className="h-footer-top">
        <div className="h-footer-cta-block">
          <h2 className="h-footer-title">
            NOW MEET
            <br />
            THE TECHIE.
          </h2>
          <PillButton
            label="Enter techie mode"
            variant="white"
            icon="nodes"
            onClick={() => {
              playTick()
              onSwitchTechie()
            }}
          />
        </div>

        <button
          type="button"
          className="h-footer-face"
          onClick={() => {
            playTick()
            onSwitchTechie()
          }}
          aria-label="Enter techie mode"
        >
          <AnimatedFace mode="machine" enableTilt={false} />
        </button>
      </div>

      <div className="h-footer-bottom">
        <nav className="h-footer-socials" aria-label="Social links">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="h-footer-copy">{PROFILE.copyright}</p>
      </div>
    </footer>
  )
}
