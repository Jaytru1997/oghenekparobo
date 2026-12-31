import React, { useState } from 'react'
import {
  PROFILE,
  TECHIE_CONTACT_TOPICS,
  TECHIE_SOCIAL_LINKS,
} from '../../data/profile'
import { playReceiptTick, playTick } from '../../utils/sound'
import { PillButton } from '../PillButton'
import { ReceiptPrinterSvg } from './ReceiptPrinterSvg'

interface TechieContactProps {
  topic: string
  onTopicChange: (topic: string) => void
}

export const TechieContact: React.FC<TechieContactProps> = ({
  topic,
  onTopicChange,
}) => {
  const [line1, setLine1] = useState('')
  const [line2, setLine2] = useState('')
  const [line3, setLine3] = useState('')
  const [toast, setToast] = useState(false)

  const handlePrepare = (e?: React.FormEvent) => {
    e?.preventDefault()
    playReceiptTick()
    const subject = encodeURIComponent(`${topic}, [your company]`)
    const body = encodeURIComponent(
      `Hi ${PROFILE.shortName},\n\nTopic: ${topic}\n\n1. What are you building?\n${line1 || '-'}\n\n2. What is blocking you?\n${line2 || '-'}\n\n3. What does success look like?\n${line3 || '-'}\n`,
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setToast(true)
    window.setTimeout(() => setToast(false), 4500)
  }

  return (
    <section className="t-section t-contact" id="contact" aria-label="Contact terminal">
      <div>
        <h2 className="t-contact-title">
          THREE LINES
          <br />
          IS ENOUGH.
        </h2>
        <p className="t-contact-sub">
          Send a short brief. I reply within 1 to 2 business days.
        </p>

        <div className="t-contact-topics" role="radiogroup" aria-label="Topic">
          {TECHIE_CONTACT_TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={topic === t}
              className={`t-filter-pill ${topic === t ? 'is-active' : ''}`}
              onClick={() => {
                playTick()
                onTopicChange(t)
              }}
            >
              {t}
            </button>
          ))}
        </div>

        <form className="t-contact-form" onSubmit={handlePrepare}>
          <div className="t-field-box">
            <label htmlFor="t-q1">What are you building?</label>
            <textarea
              id="t-q1"
              rows={1}
              placeholder="e.g. A booking app for clinics"
              value={line1}
              onChange={(e) => {
                setLine1(e.target.value)
                if (e.target.value.length % 4 === 0) playReceiptTick()
              }}
            />
          </div>

          <div className="t-field-box">
            <label htmlFor="t-q2">What is blocking you?</label>
            <textarea
              id="t-q2"
              rows={1}
              placeholder="e.g. It slows down at 8am"
              value={line2}
              onChange={(e) => {
                setLine2(e.target.value)
                if (e.target.value.length % 4 === 0) playReceiptTick()
              }}
            />
          </div>

          <div className="t-field-box">
            <label htmlFor="t-q3">What does success look like?</label>
            <textarea
              id="t-q3"
              rows={1}
              placeholder="e.g. Fast at ten times the traffic"
              value={line3}
              onChange={(e) => {
                setLine3(e.target.value)
                if (e.target.value.length % 4 === 0) playReceiptTick()
              }}
            />
          </div>

          <div className="t-contact-actions">
            <PillButton
              label="Prepare email"
              variant="white"
              icon="chat"
              type="submit"
            />
            {toast && (
              <span className="t-contact-toast">
                draft ready -&gt; {PROFILE.email}
              </span>
            )}
          </div>
        </form>
      </div>

      <div className="t-contact-right">
        <ReceiptPrinterSvg
          topic={topic}
          line1={line1}
          line2={line2}
          line3={line3}
          onPrint={() => handlePrepare()}
        />

        <div className="t-contact-socials">
          <a href={`mailto:${PROFILE.email}`} className="is-email">
            {PROFILE.email}
          </a>
          {TECHIE_SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
