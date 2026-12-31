import React, { useState } from 'react'
import { HUMAN_CONTACT_TOPICS, PROFILE } from '../../data/profile'
import { playTick } from '../../utils/sound'
import { PillButton } from '../PillButton'

interface HumanContactProps {
  selectedTopic: string
  onTopicChange: (topic: string) => void
}

const TORN_TOP_PATH =
  'M0,18 L0,10 L18,6 L34,11 L52,5 L71,10 L90,4 L112,9 L132,3 L154,9 L174,5 L196,10 L218,4 L240,9 L264,4 L288,10 L312,5 L336,10 L360,4 L384,9 L408,5 L432,10 L456,4 L480,9 L504,5 L528,10 L552,4 L576,9 L600,6 L600,18 Z'

const TORN_BOTTOM_PATH =
  'M0,0 L600,0 L600,9 L578,13 L556,7 L532,14 L510,8 L486,15 L462,8 L438,14 L414,7 L390,14 L366,8 L342,15 L318,7 L294,13 L270,8 L246,14 L222,7 L198,13 L174,8 L150,15 L126,7 L102,13 L78,8 L54,14 L30,8 L12,13 L0,9 Z'

export const HumanContact: React.FC<HumanContactProps> = ({
  selectedTopic,
  onTopicChange,
}) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [context, setContext] = useState('')
  const [sentNotice, setSentNotice] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    playTick()
    const subject = encodeURIComponent(`${selectedTopic} — ${name || 'Inquiry'}`)
    const body = encodeURIComponent(
      `Hi ${PROFILE.shortName},\n\nTopic: ${selectedTopic}\nFrom: ${name || '(Name)'} <${email || '(Email)'}>\n\n${context || 'Here is the context:'}\n`,
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setSentNotice(true)
    window.setTimeout(() => setSentNotice(false), 5000)
  }

  return (
    <section className="h-contact" id="talk" aria-label="Contact">
      <div className="h-contact-left">
        <div>
          <h2 className="h-contact-title">
            LET US DO
            <br />
            SERIOUS WORK.
          </h2>
          <p className="h-contact-sub">
            Tell me the actual problem. The better the context, the less time we
            waste performing email gymnastics.
          </p>
        </div>

        <div>
          <a href={`mailto:${PROFILE.email}`} className="h-contact-email">
            {PROFILE.email}
          </a>
          <p className="h-contact-loc">{PROFILE.location}</p>
        </div>
      </div>

      <div className="note-sheet-wrap">
        <div className="note-sheet">
          <span className="note-tape" aria-hidden="true" />
          <svg
            className="note-tear-top"
            viewBox="0 0 600 18"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={TORN_TOP_PATH} fill="#eceae4" />
          </svg>
          <div className="note-crease" aria-hidden="true" />

          <form className="note-form" onSubmit={handleSubmit}>
            <div className="note-row-2">
              <div className="note-field">
                <label htmlFor="h-name">Your name</label>
                <input
                  id="h-name"
                  className="note-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
              <div className="note-field">
                <label htmlFor="h-email">Email address</label>
                <input
                  id="h-email"
                  className="note-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <span className="note-topics-label">
                What are we discussing? Circle one.
              </span>
              <div className="note-topics" role="radiogroup" aria-label="Discussion topic">
                {HUMAN_CONTACT_TOPICS.map((topic) => {
                  const active = selectedTopic === topic
                  return (
                    <button
                      key={topic}
                      type="button"
                      className={`note-topic ${active ? 'is-active' : ''}`}
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        playTick()
                        onTopicChange(topic)
                      }}
                    >
                      {active && (
                        <svg
                          className="note-topic-circle"
                          viewBox="0 0 120 44"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M12,24 C8,8 46,3 88,7 C116,10 118,28 102,36 C82,45 30,43 13,34 C2,28 7,14 26,9"
                            fill="none"
                            stroke="#d0312d"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                          />
                        </svg>
                      )}
                      {topic}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="note-field">
              <label htmlFor="h-context">Give me the useful context</label>
              <textarea
                id="h-context"
                className="note-textarea"
                rows={4}
                value={context}
                onChange={(e) => setContext(e.target.value)}
              />
            </div>

            <div className="note-actions">
              <PillButton
                label="Prepare email"
                variant="red"
                icon="chat"
                type="submit"
              />
              {sentNotice && (
                <span className="note-sent">
                  Email draft ready for {PROFILE.email}
                </span>
              )}
              <p className="note-disclaimer">
                This opens your email app with the message ready. No mysterious
                database. No spam shrine.
              </p>
            </div>
          </form>

          <svg
            className="note-tear-bottom"
            viewBox="0 0 600 18"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={TORN_BOTTOM_PATH} fill="#eceae4" />
          </svg>
        </div>
      </div>
    </section>
  )
}
