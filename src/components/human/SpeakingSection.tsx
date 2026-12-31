import React from 'react'
import { PROFILE, TALK_TOPICS } from '../../data/profile'
import { playTick } from '../../utils/sound'
import { PillButton } from '../PillButton'

interface SpeakingSectionProps {
  onSelectTalk: (topic: string) => void
}

export const SpeakingSection: React.FC<SpeakingSectionProps> = ({
  onSelectTalk,
}) => {
  return (
    <section className="speaking" id="speaking" aria-label="Speaking">
      <div className="speaking-left">
        <p className="speaking-eyebrow">I do not just speak about the future.</p>
        <h2 className="speaking-title">I INTERROGATE IT.</h2>

        <div className="talk-list">
          {TALK_TOPICS.map((talk) => (
            <button
              key={talk.title}
              type="button"
              className="talk-item"
              onClick={() => {
                playTick()
                onSelectTalk(talk.topic)
              }}
            >
              <span className="talk-title">{talk.title}</span>
              <span className="talk-book">Book this talk</span>
            </button>
          ))}
        </div>

        <PillButton
          label="Invite me to speak"
          variant="red"
          icon="chat"
          onClick={() => {
            playTick()
            onSelectTalk('Keynote')
          }}
        />
      </div>

      <div className="speaking-right">
        <img
          src={PROFILE.speakingPortraitPath}
          alt={`${PROFILE.name} speaking portrait`}
        />
        <div className="speaking-overlay">
          <h3>BEYOND CODE</h3>
          <p>Oghenekparobo Onosemuode · Full-Stack Software Engineer</p>
        </div>
      </div>
    </section>
  )
}
