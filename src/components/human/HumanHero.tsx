import React, { useEffect, useState } from 'react'
import { HUMAN_HERO, PROFILE } from '../../data/profile'
import {
  formatAudioTime,
  getProfileAudioState,
  type ProfileAudioState,
  subscribeProfileAudio,
  toggleProfileAudio,
} from '../../utils/profileAudio'
import { PillButton } from '../PillButton'

interface HumanHeroProps {
  onBookClick: () => void
  onBuildingClick: () => void
}

export const HumanHero: React.FC<HumanHeroProps> = ({
  onBookClick,
  onBuildingClick,
}) => {
  const [audio, setAudio] = useState<ProfileAudioState>(getProfileAudioState)

  useEffect(() => subscribeProfileAudio(setAudio), [])

  const isPlaying = audio.status === 'playing'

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

        <button
          type="button"
          className={`listen-pill ${isPlaying ? 'is-playing' : ''}`}
          onClick={toggleProfileAudio}
          aria-pressed={isPlaying}
        >
          <span className="listen-chip" aria-hidden="true">
            {isPlaying ? (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            )}
          </span>
          <span>
            {isPlaying
              ? `Listening · ${formatAudioTime(audio.currentTime)}`
              : audio.status === 'paused'
                ? 'Resume my profile'
                : 'Listen to my profile'}
          </span>
          {isPlaying && (
            <span className="eq-bars is-dark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          )}
        </button>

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
