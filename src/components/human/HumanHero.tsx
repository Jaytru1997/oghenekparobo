import React from 'react'
import { HUMAN_HERO, PROFILE } from '../../data/profile'
import { PillButton } from '../PillButton'

interface HumanHeroProps {
  onBookClick: () => void
  onBuildingClick: () => void
}

export const HumanHero: React.FC<HumanHeroProps> = ({
  onBookClick,
  onBuildingClick,
}) => {
  return (
    <section className="h-hero" id="top" aria-label="Introduction">
      <div className="h-hero-left">
        <h1 className="h-hero-title">
          <span className="muted">{HUMAN_HERO.headlineTopMuted}</span>{' '}
          {HUMAN_HERO.headlineTopSolid}
          <br />
          {HUMAN_HERO.headlineBottom}
        </h1>

        <p className="h-hero-lead">{HUMAN_HERO.lead}</p>

        <div className="h-hero-actions">
          <PillButton
            label={HUMAN_HERO.primaryCta}
            variant="red"
            icon="chat"
            onClick={onBookClick}
          />
          <PillButton
            label={HUMAN_HERO.secondaryCta}
            variant="outline-light"
            icon="folder"
            onClick={onBuildingClick}
          />
        </div>

        <dl className="h-hero-creds">
          {HUMAN_HERO.credentials.map((cred) => (
            <div key={cred.label}>
              <dt>{cred.label}</dt>
              <dd>
                {'url' in cred && cred.url ? (
                  <a
                    href={cred.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}
                  >
                    {cred.value}
                  </a>
                ) : (
                  cred.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="h-hero-right">
        <img
          src={PROFILE.portraitPath}
          alt={`${PROFILE.name} studio portrait`}
        />
      </div>
    </section>
  )
}
