import React, { useEffect, useRef, useState } from 'react'
import { FACE_METRICS, PROFILE } from '../data/profile'

export type FaceMode = 'split' | 'human' | 'machine' | 'loupe'

interface AnimatedFaceProps {
  mode: FaceMode
  /** For mode="split": percentage 0..100 where seam divides human (left) and machine (right) */
  splitPct?: number
  className?: string
  enableTilt?: boolean
  /** Override shutter closure 0 (open) .. 1 (closed) for Techie scroll zoom */
  shutterClosed?: number
  /** Disable automatic eye tracking (e.g. inside tiny rail) */
  staticEyes?: boolean
  /** Show subtle white ring around loupe */
  loupeRadiusPct?: number
}

export const AnimatedFace: React.FC<AnimatedFaceProps> = ({
  mode,
  splitPct = 50,
  className = '',
  enableTilt = true,
  shutterClosed = 0,
  staticEyes = false,
  loupeRadiusPct = 22,
}) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [gaze, setGaze] = useState({ dx: 0, dy: 0 })
  const [blinking, setBlinking] = useState(false)
  const [loupe, setLoupe] = useState({ x: 54, y: 47, active: false })

  // Periodic natural blink
  useEffect(() => {
    if (staticEyes) return
    let timeoutId = 0
    let blinkEndId = 0

    const scheduleBlink = () => {
      const wait = 2800 + Math.random() * 3400
      timeoutId = window.setTimeout(() => {
        setBlinking(true)
        blinkEndId = window.setTimeout(() => {
          setBlinking(false)
          scheduleBlink()
        }, 150)
      }, wait)
    }

    scheduleBlink()
    return () => {
      window.clearTimeout(timeoutId)
      window.clearTimeout(blinkEndId)
    }
  }, [staticEyes])

  // Global cursor tracking for 3D tilt, robot iris gaze & X-ray loupe
  useEffect(() => {
    if (staticEyes && !enableTilt && mode !== 'loupe') return

    const onMove = (e: PointerEvent) => {
      const el = rootRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width * 0.5
      const cy = rect.top + rect.height * 0.48
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.5)))
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.5)))

      if (enableTilt) {
        setTilt({ rx: -ny * 7, ry: nx * 9 })
      }
      if (!staticEyes) {
        setGaze({ dx: nx * 11, dy: ny * 7 })
      }
      if (mode === 'loupe') {
        const lx = ((e.clientX - rect.left) / rect.width) * 100
        const ly = ((e.clientY - rect.top) / rect.height) * 100
        const inside = lx > -18 && lx < 118 && ly > -18 && ly < 118
        if (inside) {
          setLoupe({
            x: Math.max(8, Math.min(92, lx)),
            y: Math.max(12, Math.min(88, ly)),
            active: true,
          })
        } else {
          setLoupe((prev) => ({ ...prev, active: false }))
        }
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enableTilt, staticEyes, mode])

  const { viewBoxWidth: vw, viewBoxHeight: vh, leftEye, rightEye, skinTone, shutterColor } =
    FACE_METRICS

  const lidScale = blinking ? 1 : 0
  const robotShutter = Math.max(shutterClosed, blinking ? 0.92 : 0)

  const humanStyle: React.CSSProperties =
    mode === 'split'
      ? {
          clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
          transition: 'clip-path 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        }
      : mode === 'loupe'
        ? {
            clipPath: `circle(${loupeRadiusPct}% at ${loupe.x}% ${loupe.y}%)`,
            zIndex: 3,
          }
        : mode === 'human'
          ? { opacity: 1, zIndex: 2 }
          : { opacity: 0, pointerEvents: 'none' }

  const machineStyle: React.CSSProperties =
    mode === 'split'
      ? {
          clipPath: `inset(0 0 0 ${splitPct}%)`,
          transition: 'clip-path 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        }
      : mode === 'loupe'
        ? { opacity: 1, zIndex: 1 }
        : mode === 'machine'
          ? { opacity: 1, zIndex: 2 }
          : { opacity: 0, pointerEvents: 'none' }

  const loupeCx = (loupe.x / 100) * vw
  const loupeCy = (loupe.y / 100) * vh
  const loupeR = (loupeRadiusPct / 100) * (Math.hypot(vw, vh) / Math.SQRT2)

  return (
    <div
      ref={rootRef}
      className={`anim-face ${className}`}
      style={{
        transform: enableTilt
          ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : undefined,
      }}
      aria-hidden="true"
    >
      {/* Human Layer */}
      <div className="anim-face-layer" style={humanStyle}>
        <img src={PROFILE.humanFacePath} alt="" draggable={false} />
        {!staticEyes && (
          <svg
            className="anim-face-svg"
            viewBox={`0 0 ${vw} ${vh}`}
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Blinking Human Eyelids */}
            <g
              style={{
                transformOrigin: `${leftEye.cx}px ${leftEye.cy - leftEye.ry}px`,
                transform: `scaleY(${lidScale})`,
                transition: 'transform 0.08s ease-out',
              }}
            >
              <ellipse
                cx={leftEye.cx}
                cy={leftEye.cy}
                rx={leftEye.rx}
                ry={leftEye.ry}
                fill={skinTone}
              />
            </g>
            <g
              style={{
                transformOrigin: `${rightEye.cx}px ${rightEye.cy - rightEye.ry}px`,
                transform: `scaleY(${lidScale})`,
                transition: 'transform 0.08s ease-out',
              }}
            >
              <ellipse
                cx={rightEye.cx}
                cy={rightEye.cy}
                rx={rightEye.rx}
                ry={rightEye.ry}
                fill={skinTone}
              />
            </g>
          </svg>
        )}
      </div>

      {/* Machine Layer */}
      <div className="anim-face-layer" style={machineStyle}>
        <img src={PROFILE.machineFacePath} alt="" draggable={false} />
        {!staticEyes && (
          <svg
            className="anim-face-svg"
            viewBox={`0 0 ${vw} ${vh}`}
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Tracking Robot Optic Dot Glint */}
            {[leftEye, rightEye].map((eye, idx) => (
              <g key={idx}>
                <g
                  style={{
                    transform: `translate(${gaze.dx}px, ${gaze.dy}px)`,
                    transition: 'transform 0.12s ease-out',
                  }}
                >
                  <circle
                    cx={eye.cx}
                    cy={eye.cy}
                    r={6.5}
                    fill="#ffffff"
                    opacity={0.95}
                  />
                  <circle
                    cx={eye.cx}
                    cy={eye.cy}
                    r={14}
                    fill="none"
                    stroke={FACE_METRICS.robotEyeRed}
                    strokeWidth="2.5"
                    opacity={0.85}
                  />
                </g>
                {/* Camera Shutter Eyelid */}
                <g
                  style={{
                    transformOrigin: `${eye.cx}px ${eye.cy - eye.ry * 1.15}px`,
                    transform: `scaleY(${robotShutter})`,
                    transition:
                      shutterClosed > 0
                        ? 'none'
                        : 'transform 0.09s ease-out',
                  }}
                >
                  <ellipse
                    cx={eye.cx}
                    cy={eye.cy}
                    rx={eye.rx * 1.05}
                    ry={eye.ry * 1.2}
                    fill={shutterColor}
                    stroke="#0b0b0b"
                    strokeWidth="4"
                  />
                </g>
              </g>
            ))}
          </svg>
        )}
      </div>

      {/* Crisp Circular Loupe Lens Ring */}
      {mode === 'loupe' && (
        <svg
          className="anim-face-svg"
          viewBox={`0 0 ${vw} ${vh}`}
          preserveAspectRatio="xMidYMid meet"
          style={{ zIndex: 5 }}
        >
          <circle
            cx={loupeCx}
            cy={loupeCy}
            r={loupeR}
            fill="none"
            stroke="#ffffff"
            vectorEffect="non-scaling-stroke"
            style={{
              strokeWidth: '2.2px',
              opacity: loupe.active ? 0.95 : 0.78,
            }}
          />
        </svg>
      )}
    </div>
  )
}
