import React from 'react'
import { PROFILE } from '../data/profile'

interface BrandLogoProps {
  onClick?: () => void
  onDark?: boolean
  hideWordmarkOnMobile?: boolean
  wordmarkClassName?: string
  ariaLabel?: string
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  onClick,
  onDark = false,
  hideWordmarkOnMobile = false,
  wordmarkClassName = '',
  ariaLabel = `${PROFILE.name} — back to top`,
}) => {
  const inner = (
    <>
      <span className={`logo-crest ${onDark ? 'on-dark' : ''}`} aria-hidden="true">
        <img src={PROFILE.humanFacePath} alt="" />
        <span className="logo-crest-cap">{PROFILE.shortName.slice(0, 7).toUpperCase()}</span>
        <span className="logo-crest-tag">FULL-STACK</span>
      </span>
      <span
        className={`logo-wordmark ${hideWordmarkOnMobile ? 'entry-logo-wordmark' : ''} ${wordmarkClassName}`}
      >
        {PROFILE.wordmark}
      </span>
    </>
  )

  if (onClick) {
    return (
      <button type="button" className="logo" onClick={onClick} aria-label={ariaLabel}>
        {inner}
      </button>
    )
  }

  return (
    <div className="logo" aria-label={PROFILE.wordmark}>
      {inner}
    </div>
  )
}
