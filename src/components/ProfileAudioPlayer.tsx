import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE, PROFILE_NARRATION } from '../data/profile'
import {
  formatAudioTime,
  getProfileAudioState,
  type ProfileAudioState,
  seekProfileAudio,
  stopProfileAudio,
  subscribeProfileAudio,
  toggleProfileAudio,
  toggleProfileTranscript,
} from '../utils/profileAudio'

interface ProfileAudioPlayerProps {
  elevatedAboveTerminal?: boolean
}

export const ProfileAudioPlayer: React.FC<ProfileAudioPlayerProps> = ({
  elevatedAboveTerminal = false,
}) => {
  const [audio, setAudio] = useState<ProfileAudioState>(getProfileAudioState)

  useEffect(() => subscribeProfileAudio(setAudio), [])

  const pct =
    audio.duration > 0
      ? Math.max(0, Math.min(100, (audio.currentTime / audio.duration) * 100))
      : 0

  const handleSeek = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    seekProfileAudio((e.clientX - rect.left) / rect.width)
  }

  return (
    <AnimatePresence>
      {audio.visible && (
        <motion.aside
          className={`audio-dock ${elevatedAboveTerminal ? 'above-terminal' : ''}`}
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Profile audio player"
        >
          <AnimatePresence>
            {audio.transcriptOpen && (
              <motion.div
                className="audio-transcript"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.18 }}
              >
                <div className="audio-transcript-head">
                  <span>{PROFILE.name} — Spoken Profile</span>
                  <button
                    type="button"
                    onClick={toggleProfileTranscript}
                    aria-label="Hide transcript"
                  >
                    Hide
                  </button>
                </div>
                <p>{PROFILE_NARRATION}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="audio-bar">
            <button
              type="button"
              className="audio-play-chip"
              onClick={toggleProfileAudio}
              aria-label={
                audio.status === 'playing'
                  ? 'Pause profile narration'
                  : 'Play profile narration'
              }
            >
              {audio.status === 'playing' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              )}
            </button>

            <div className="audio-meta">
              <div className="audio-meta-top">
                <span className="audio-title">
                  {audio.status === 'playing' && (
                    <span className="eq-bars" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                  Profile Voiceover
                </span>
                <span className="audio-time">
                  {formatAudioTime(audio.currentTime)}
                  {audio.duration > 0 ? ` / ${formatAudioTime(audio.duration)}` : ''}
                </span>
              </div>

              <button
                type="button"
                className="audio-progress"
                onClick={handleSeek}
                aria-label="Seek profile audio"
              >
                <span className="audio-progress-fill" style={{ width: `${pct}%` }} />
              </button>
            </div>

            <button
              type="button"
              className={`audio-text-btn ${audio.transcriptOpen ? 'is-active' : ''}`}
              onClick={toggleProfileTranscript}
              aria-expanded={audio.transcriptOpen}
            >
              Transcript
            </button>

            <button
              type="button"
              className="audio-close-btn"
              onClick={stopProfileAudio}
              aria-label="Close audio player"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </svg>
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
