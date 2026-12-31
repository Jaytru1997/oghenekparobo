import React from 'react'

export type PillIcon =
  | 'gallery'
  | 'code'
  | 'chat'
  | 'folder'
  | 'branch'
  | 'external'
  | 'nodes'

interface PillButtonProps {
  label: string
  variant: 'red' | 'white' | 'outline-light' | 'outline-dark'
  icon: PillIcon
  redChip?: boolean
  compact?: boolean
  className?: string
  onClick?: () => void
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
}

const IconSvg: React.FC<{ icon: PillIcon }> = ({ icon }) => {
  switch (icon) {
    case 'gallery':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="M21 15l-5-5L5 20" />
        </svg>
      )
    case 'code':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M9.5 9.5L7 12l2.5 2.5" />
          <path d="M14.5 9.5L17 12l-2.5 2.5" />
          <path d="M12.6 8.8l-1.2 6.4" />
        </svg>
      )
    case 'chat':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          <circle cx="9.2" cy="11.5" r="0.8" fill="currentColor" />
          <circle cx="12.5" cy="11.5" r="0.8" fill="currentColor" />
          <circle cx="15.8" cy="11.5" r="0.8" fill="currentColor" />
        </svg>
      )
    case 'folder':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
          <path d="M9 13h6" />
        </svg>
      )
    case 'branch':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="8" r="2.5" />
          <path d="M6 8.5v7" />
          <path d="M18 10.5c0 4-6 3-12 5" />
        </svg>
      )
    case 'external':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 4h6v6" />
          <path d="M10 14L20 4" />
          <path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" />
        </svg>
      )
    case 'nodes':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="18" r="2.3" />
          <circle cx="18" cy="6" r="2.3" />
          <circle cx="6" cy="6" r="2.3" />
          <path d="M6 8.3v7.4" />
          <path d="M8.3 6h7.4" />
          <path d="M16.4 7.7L7.6 16.3" />
        </svg>
      )
  }
}

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  variant,
  icon,
  redChip = false,
  compact = false,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
}) => {
  const classes = `btn is-${variant} ${compact ? 'is-compact' : ''} ${className}`.trim()
  const content = (
    <>
      <span className={`chip ${redChip ? 'is-red-chip' : ''}`} aria-hidden="true">
        <IconSvg icon={icon} />
      </span>
      <span className="btn-t">{label}</span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        aria-label={ariaLabel || label}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel || label}
    >
      {content}
    </button>
  )
}
