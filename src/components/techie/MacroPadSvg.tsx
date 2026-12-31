import React from 'react'
import { SERVICES, type ServiceItem } from '../../data/profile'

interface MacroPadSvgProps {
  activeId: string
  onSelect: (service: ServiceItem) => void
}

/**
 * Isometric 3D mechanical macro-pad SVG with 7 clickable keys (1..7),
 * rotary encoder knob, braided USB cable, and red LED active indicator.
 */
const KEY_LAYOUT: Array<{
  id: string
  num: number
  label: string
  col: number
  row: number
  wide?: boolean
}> = [
  { id: 'full-stack-systems', num: 1, label: 'FULL-STACK', col: 0, row: 0 },
  { id: 'ai-systems', num: 2, label: 'AI SYSTEMS', col: 1, row: 0 },
  { id: 'automation', num: 3, label: 'AUTOMATION', col: 0, row: 1 },
  { id: 'web3', num: 4, label: 'WEB3', col: 1, row: 1 },
  { id: 'systems-architecture', num: 5, label: 'ARCHITECTURE', col: 2, row: 1 },
  { id: 'speaking', num: 6, label: 'SPEAKING', col: 0, row: 2 },
  { id: 'principal-advisory', num: 7, label: 'ADVISORY', col: 1, row: 2 },
]

// Isometric projection helper for crisp hardware look
function iso(u: number, v: number, z = 0) {
  const ox = 250
  const oy = 96
  return {
    x: ox + (u - v) * 0.94,
    y: oy + (u + v) * 0.54 - z,
  }
}

function pts(list: Array<{ x: number; y: number }>) {
  return list.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
}

export const MacroPadSvg: React.FC<MacroPadSvgProps> = ({ activeId, onSelect }) => {
  // Base deck bounds in u,v space
  const baseTop = [iso(-22, -22, 0), iso(378, -22, 0), iso(378, 250, 0), iso(-22, 250, 0)]
  const baseLeft = [iso(-22, 250, 0), iso(378, 250, 0), iso(378, 250, -34), iso(-22, 250, -34)]
  const baseRight = [iso(378, -22, 0), iso(378, 250, 0), iso(378, 250, -34), iso(378, -22, -34)]

  const knobCenter = iso(315, 200, 14)

  return (
    <svg
      className="macropad-svg"
      viewBox="0 0 640 420"
      role="group"
      aria-label="Interactive 7-key mechanical macro pad service selector"
    >
      {/* Braided Cable exiting top-right */}
      <path
        d="M520,108 C565,58 612,56 645,76"
        fill="none"
        stroke="#4f4a46"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M520,108 C565,58 612,56 645,76"
        fill="none"
        stroke="#8d8781"
        strokeWidth="2.5"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />

      {/* Soft contact shadow */}
      <polygon
        points={pts([iso(-10, -10, -44), iso(392, -10, -44), iso(392, 266, -44), iso(-10, 266, -44)])}
        fill="rgba(0,0,0,0.65)"
      />

      {/* Chassis body */}
      <polygon points={pts(baseLeft)} fill="#181615" stroke="#080808" strokeWidth="2" />
      <polygon points={pts(baseRight)} fill="#11100f" stroke="#080808" strokeWidth="2" />
      <polygon points={pts(baseTop)} fill="#1c1a19" stroke="#3c3734" strokeWidth="2" />

      {/* Recessed inner plate */}
      <polygon
        points={pts([iso(-6, -6, 2), iso(362, -6, 2), iso(362, 234, 2), iso(-6, 234, 2)])}
        fill="#0d0c0c"
        stroke="#2f2c29"
        strokeWidth="1.5"
      />

      {/* 7 Mechanical Keycaps */}
      {KEY_LAYOUT.map((k) => {
        const service = SERVICES.find((s) => s.id === k.id) || SERVICES[0]
        const active = activeId === k.id
        const w = 166
        const h = 66
        const gap = 12
        const u0 = k.col * (w - 40) + k.col * gap + (k.col === 2 ? -40 : 0)
        // Use clean 3-row staggered layout matching hardware aesthetic
        const rowDefs = [
          // Row 0: 2 wide keys
          [
            { u: 0, v: 0, uw: 172, vh: 70 },
            { u: 184, v: 0, uw: 172, vh: 70 },
          ],
          // Row 1: 3 keys
          [
            { u: 0, v: 82, uw: 112, vh: 70 },
            { u: 124, v: 82, uw: 112, vh: 70 },
            { u: 248, v: 82, uw: 108, vh: 70 },
          ],
          // Row 2: 2 keys + rotary knob in slot 3
          [
            { u: 0, v: 164, uw: 112, vh: 64 },
            { u: 124, v: 164, uw: 120, vh: 64 },
          ],
        ]
        const box = rowDefs[k.row][k.col]
        void u0
        void w
        void h

        const zTop = active ? 20 : 28
        const zBot = 4
        const topFace = [
          iso(box.u + 6, box.v + 6, zTop),
          iso(box.u + box.uw - 6, box.v + 6, zTop),
          iso(box.u + box.uw - 6, box.v + box.vh - 6, zTop),
          iso(box.u + 6, box.v + box.vh - 6, zTop),
        ]
        const frontFace = [
          iso(box.u + 2, box.v + box.vh - 2, zBot),
          iso(box.u + box.uw - 2, box.v + box.vh - 2, zBot),
          iso(box.u + box.uw - 6, box.v + box.vh - 6, zTop),
          iso(box.u + 6, box.v + box.vh - 6, zTop),
        ]
        const sideFace = [
          iso(box.u + box.uw - 2, box.v + 2, zBot),
          iso(box.u + box.uw - 2, box.v + box.vh - 2, zBot),
          iso(box.u + box.uw - 6, box.v + box.vh - 6, zTop),
          iso(box.u + box.uw - 6, box.v + 6, zTop),
        ]

        const labelAnchor = iso(box.u + 16, box.v + box.vh * 0.52, zTop)
        const numAnchor = iso(box.u + box.uw - 20, box.v + box.vh - 18, zTop)
        const ledStart = iso(box.u + box.uw - 44, box.v + 16, zTop)
        const ledEnd = iso(box.u + box.uw - 18, box.v + 16, zTop)

        return (
          <g
            key={k.id}
            className={`macropad-key ${active ? 'is-active' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${k.num}. ${service.title}`}
            aria-pressed={active}
            onClick={() => onSelect(service)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(service)
              }
            }}
          >
            <polygon
              points={pts(frontFace)}
              fill={active ? '#c9c5bf' : '#2a2725'}
              stroke="#0a0a0a"
              strokeWidth="1.6"
            />
            <polygon
              points={pts(sideFace)}
              fill={active ? '#b4afa9' : '#1f1d1b'}
              stroke="#0a0a0a"
              strokeWidth="1.6"
            />
            <polygon
              points={pts(topFace)}
              fill={active ? '#f7f5f1' : '#3a3633'}
              stroke={active ? '#ffffff' : '#524d48'}
              strokeWidth="1.4"
            />

            {/* Red LED bar on active key */}
            <line
              x1={ledStart.x}
              y1={ledStart.y}
              x2={ledEnd.x}
              y2={ledEnd.y}
              stroke={active ? '#d0312d' : '#1f1d1b'}
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Isometric rotated keycap legend */}
            <text
              x={labelAnchor.x}
              y={labelAnchor.y}
              fill={active ? '#0b0b0b' : '#f2f0ec'}
              fontFamily='"Anton", "Helvetica Compressed", Impact, sans-serif'
              fontSize={box.uw > 150 ? '16' : '11.5'}
              letterSpacing="0.03em"
              transform={`matrix(0.86, 0.49, -0.82, 0.47, ${labelAnchor.x}, ${labelAnchor.y})`}
            >
              {k.label}
            </text>

            <text
              x={numAnchor.x}
              y={numAnchor.y}
              fill={active ? '#55504a' : '#8e8881'}
              fontFamily='"JetBrains Mono", monospace'
              fontSize="11"
              fontWeight="600"
            >
              {k.num}
            </text>
          </g>
        )
      })}

      {/* Rotary Encoder Knob */}
      <g aria-hidden="true">
        <ellipse
          cx={knobCenter.x}
          cy={knobCenter.y + 18}
          rx="36"
          ry="20"
          fill="#2d2926"
          stroke="#080808"
          strokeWidth="2"
        />
        <rect
          x={knobCenter.x - 36}
          y={knobCenter.y}
          width="72"
          height="18"
          fill="#262320"
        />
        <ellipse
          cx={knobCenter.x}
          cy={knobCenter.y}
          rx="36"
          ry="20"
          fill="#f1efeb"
          stroke="#111"
          strokeWidth="2"
        />
        <ellipse
          cx={knobCenter.x}
          cy={knobCenter.y}
          rx="27"
          ry="15"
          fill="#201e1c"
          stroke="#3d3935"
          strokeWidth="1.5"
        />
        <line
          x1={knobCenter.x - 16}
          y1={knobCenter.y - 8}
          x2={knobCenter.x + 2}
          y2={knobCenter.y + 2}
          stroke="#d0312d"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}
