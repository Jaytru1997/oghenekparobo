import React, { useEffect, useState } from 'react'
import { BIO_COPY } from '../../data/profile'
import {
  getProfileAudioState,
  type ProfileAudioState,
  subscribeProfileAudio,
  toggleProfileAudio,
  toggleProfileTranscript,
} from '../../utils/profileAudio'

export const BioManifesto: React.FC = () => {
  const words = BIO_COPY.manifesto.split(' ')
  const [audio, setAudio] = useState<ProfileAudioState>(getProfileAudioState)

  useEffect(() => subscribeProfileAudio(setAudio), [])

  const isPlaying = audio.status === 'playing'

  return (
    <section className="bio" aria-label="Manifesto">
      <p className="bio-copy">
        {words.map((word, idx) => (
          <React.Fragment key={idx}>
            <span className="w" style={{ opacity: 0.14 }}>
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </p>
      <p className="bio-pidgin">{BIO_COPY.punchline}</p>

      <div className="bio-audio-row">
        <button
          type="button"
          className={`listen-pill is-editorial ${isPlaying ? 'is-playing' : ''}`}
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
              ? 'Pause profile'
              : audio.status === 'paused'
                ? 'Resume full profile'
                : 'Listen to full profile'}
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

        <button
          type="button"
          className="bio-read-link"
          onClick={toggleProfileTranscript}
        >
          Read full profile
        </button>
      </div>
    </section>
  )
}
