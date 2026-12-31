import React from 'react'
import { PROFILE } from '../../data/profile'

interface ReceiptPrinterSvgProps {
  topic: string
  line1: string
  line2: string
  line3: string
  onPrint: () => void
}

function truncate(text: string, max: number): string {
  const clean = text.trim()
  if (!clean) return '...........................'
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean
}

export const ReceiptPrinterSvg: React.FC<ReceiptPrinterSvgProps> = ({
  topic,
  line1,
  line2,
  line3,
  onPrint,
}) => {
  const filled = [line1, line2, line3].filter((v) => v.trim().length > 0).length

  return (
    <svg
      className="receipt-svg"
      viewBox="0 0 640 420"
      role="img"
      aria-label={`Live receipt printer preview: ${filled} of 3 lines completed`}
    >
      {/* Braided Cable */}
      <path
        d="M548,225 C585,222 622,208 645,190"
        fill="none"
        stroke="#4f4a46"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M548,225 C585,222 622,208 645,190"
        fill="none"
        stroke="#8d8781"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />

      {/* Printer Shadow */}
      <polygon
        points="210,165 445,42 586,136 355,288"
        fill="rgba(0,0,0,0.55)"
      />

      {/* Printer Back/Top Shell */}
      <polygon points="222,126 420,24 576,120 388,242" fill="#292624" stroke="#0c0b0b" strokeWidth="2.4" />
      {/* Front Face */}
      <polygon points="222,126 388,242 388,314 222,200" fill="#1b1918" stroke="#0c0b0b" strokeWidth="2.4" />
      {/* Right Side Face */}
      <polygon points="388,242 576,120 576,192 388,314" fill="#141312" stroke="#0c0b0b" strokeWidth="2.4" />

      {/* Paper Roll Lid (top white glossy recess) */}
      <polygon points="300,114 420,50 494,96 376,162" fill="#f1efeb" stroke="#0b0b0b" strokeWidth="2" />
      <polygon points="316,112 418,58 474,94 374,148" fill="#d9d6d0" />

      {/* Cooling vents on front face */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={i}
          x1={328 + i * 9}
          y1={232 + i * 6}
          x2={328 + i * 9}
          y2={258 + i * 6}
          stroke="#0a0a0a"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ))}

      {/* OLED Completion Counter */}
      <polygon points="242,158 292,190 292,216 242,184" fill="#0d0c0c" stroke="#3c3734" strokeWidth="1.8" />
      <text
        x="252"
        y="181"
        fill="#f2f0ec"
        fontFamily='"JetBrains Mono", monospace'
        fontSize="16"
        fontWeight="700"
        transform="matrix(0.84, 0.54, 0, 1, 248, 178)"
      >
        {filled}/3
      </text>

      {/* Mechanical Print Keycap */}
      <g
        className="receipt-print-btn"
        role="button"
        tabIndex={0}
        aria-label="Print and prepare email"
        onClick={onPrint}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onPrint()
          }
        }}
      >
        <polygon points="434,158 492,126 534,154 476,188" fill="#c7c3bd" stroke="#111" strokeWidth="1.8" />
        <polygon points="442,144 494,114 528,136 476,166" fill="#f7f5f2" stroke="#111" strokeWidth="1.8" />
        <ellipse cx="480" cy="148" rx="4" ry="2.4" fill="#d0312d" />
        <path
          d="M482,134 L498,130 L494,142 M497,131 L486,144"
          fill="none"
          stroke="#111"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Paper Output Slot */}
      <line x1="226" y1="194" x2="364" y2="278" stroke="#080808" strokeWidth="8" strokeLinecap="round" />

      {/* Live Jagged Thermal Receipt Paper */}
      <g>
        <path
          d="M232,198 L354,272 L248,378 L234,376 L224,383 L208,374 L196,380 L182,368 L168,374 L152,360 L138,365 L124,352 L108,356 L96,342 L84,344 L76,334 Z"
          fill="#f6f4ef"
          stroke="#111"
          strokeWidth="1.6"
        />
        <path
          d="M232,198 L354,272 L346,282 L224,208 Z"
          fill="rgba(0,0,0,0.08)"
        />

        {/* Printed Live Text (aligned to isometric receipt plane) */}
        <g transform="translate(238, 224) matrix(0.84, 0.51, -0.71, 0.68, 0, 0)">
          <text
            x="0"
            y="18"
            fill="#0b0b0b"
            fontFamily='"Anton", "Helvetica Compressed", Impact, sans-serif'
            fontSize="26"
            letterSpacing="0.02em"
          >
            {topic.toUpperCase()}
          </text>
          <text
            x="0"
            y="36"
            fill="#55504a"
            fontFamily='"JetBrains Mono", monospace'
            fontSize="9.5"
          >
            To {PROFILE.email}
          </text>
          <text
            x="0"
            y="58"
            fill="#0b0b0b"
            fontFamily='"JetBrains Mono", monospace'
            fontSize="9.5"
            fontWeight="700"
          >
            1 What are you building?
          </text>
          <text
            x="0"
            y="72"
            fill={line1.trim() ? '#d0312d' : '#7b756f'}
            fontFamily='"JetBrains Mono", monospace'
            fontSize="9"
          >
            {truncate(line1, 28)}
          </text>

          <text
            x="0"
            y="95"
            fill="#0b0b0b"
            fontFamily='"JetBrains Mono", monospace'
            fontSize="9.5"
            fontWeight="700"
          >
            2 What is blocking you?
          </text>
          <text
            x="0"
            y="109"
            fill={line2.trim() ? '#d0312d' : '#7b756f'}
            fontFamily='"JetBrains Mono", monospace'
            fontSize="9"
          >
            {truncate(line2, 28)}
          </text>

          <text
            x="0"
            y="132"
            fill="#0b0b0b"
            fontFamily='"JetBrains Mono", monospace'
            fontSize="9.5"
            fontWeight="700"
          >
            3 What does success look like?
          </text>
          <text
            x="0"
            y="146"
            fill={line3.trim() ? '#d0312d' : '#7b756f'}
            fontFamily='"JetBrains Mono", monospace'
            fontSize="9"
          >
            {truncate(line3, 28)}
          </text>
        </g>
      </g>
    </svg>
  )
}
