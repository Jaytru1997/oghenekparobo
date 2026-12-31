import React, { useEffect, useMemo, useRef, useState } from 'react'
import { IDE_CODE_LINES, IDE_FILES, PROJECTS } from '../../data/profile'
import { PillButton } from '../PillButton'

export const WorkshopSection: React.FC = () => {
  const featured = PROJECTS.find((p) => p.featured) || PROJECTS[0]
  const others = PROJECTS.filter((p) => p.showInHumanRow)

  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [activeFile, setActiveFile] = useState('createNextRelayHandler.ts')
  const [typedChars, setTypedChars] = useState(0)
  const [execLine, setExecLine] = useState<number | null>(null)
  const [hasStarted, setHasStarted] = useState(false)

  // Flatten code into total character count for smooth typewriter reveal
  const lineLengths = useMemo(
    () => IDE_CODE_LINES.map((l) => l.tokens.reduce((s, t) => s + t.text.length, 0)),
    [],
  )
  const totalChars = useMemo(() => lineLengths.reduce((a, b) => a + b, 0), [lineLengths])

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasStarted(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Typewriter over ~2.8s then loop active execution highlight
  useEffect(() => {
    if (!hasStarted) return
    if (typedChars < totalChars) {
      const id = window.setTimeout(() => {
        setTypedChars((c) => Math.min(totalChars, c + 4))
      }, 22)
      return () => window.clearTimeout(id)
    }

    const execSequence = [4, 5, 6, 7, 13]
    let step = 0
    setExecLine(execSequence[0])
    const interval = window.setInterval(() => {
      step = (step + 1) % execSequence.length
      setExecLine(execSequence[step])
    }, 950)
    return () => window.clearInterval(interval)
  }, [hasStarted, typedChars, totalChars])

  const handleIdeMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -ny * 8, ry: nx * 10 })
  }

  // Render lines truncated at typedChars
  let remaining = typedChars
  let cursorPlaced = false

  return (
    <section className="workshop" id="building" aria-label="In the workshop">
      <div className="workshop-head">
        <h2 className="workshop-title">IN THE WORKSHOP</h2>
        <p className="workshop-sub">
          Things I am building before common sense interrupts.
        </p>
      </div>

      {/* Featured Dark Card with Live IDE */}
      <div className="featured-card" ref={cardRef}>
        <div className="featured-card-left">
          <h3 className="featured-name">{featured.name}</h3>
          <p className="featured-desc">{featured.humanSummary}</p>
          {featured.quote && <p className="featured-quote">{featured.quote}</p>}
          {featured.ctaLabel && featured.ctaUrl && (
            <PillButton
              label={featured.ctaLabel}
              variant="white"
              icon="branch"
              href={featured.ctaUrl}
              target="_blank"
              rel="noreferrer"
            />
          )}
        </div>

        <div
          className="ide-stage"
          onMouseMove={handleIdeMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <div
            className="ide-window"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="ide-bar">
              <div className="ide-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>src/relay/{activeFile}</span>
              <span>NPM v1.1.2</span>
            </div>

            <div className="ide-body">
              <div className="ide-tree" aria-label="Project files">
                {IDE_FILES.map((file) => (
                  <button
                    key={file.name}
                    type="button"
                    className={`ide-tree-item ${activeFile === file.name ? 'is-active' : ''}`}
                    style={{ paddingLeft: `${8 + file.depth * 12}px` }}
                    onClick={() => {
                      if (!file.folder) setActiveFile(file.name)
                    }}
                  >
                    {file.name}
                  </button>
                ))}
              </div>

              <div className="ide-code" aria-label="Source code preview">
                {IDE_CODE_LINES.map((line, lIdx) => {
                  const lineLen = lineLengths[lIdx]
                  const showCount = Math.max(0, Math.min(lineLen, remaining))
                  remaining -= lineLen

                  let charCursor = 0
                  const isActiveExec = typedChars >= totalChars && execLine === line.num
                  const isLastVisible =
                    !cursorPlaced && (showCount < lineLen || lIdx === IDE_CODE_LINES.length - 1)
                  if (isLastVisible && hasStarted) cursorPlaced = true

                  return (
                    <div
                      key={line.num}
                      className={`ide-line ${isActiveExec ? 'is-exec' : ''}`}
                    >
                      <span className="ide-ln">{line.num}</span>
                      <span className="ide-content">
                        {line.tokens.map((tok, tIdx) => {
                          const start = charCursor
                          charCursor += tok.text.length
                          if (start >= showCount) return null
                          const slice = tok.text.slice(0, showCount - start)
                          return (
                            <span key={tIdx} className={`tok-${tok.kind}`}>
                              {slice}
                            </span>
                          )
                        })}
                        {isLastVisible && hasStarted && typedChars < totalChars && (
                          <span className="ide-cursor" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stacked Horizontal Project Rows */}
      <div className="project-rows">
        {others.map((project) => (
          <div className="project-row" key={project.id}>
            <h3 className="project-row-name">{project.name}</h3>
            <p className="project-row-desc">{project.humanSummary}</p>
            <div>
              {project.ctaLabel && project.ctaUrl ? (
                <PillButton
                  label={project.ctaLabel}
                  variant="outline-light"
                  icon="external"
                  compact
                  href={project.ctaUrl}
                  target="_blank"
                  rel="noreferrer"
                />
              ) : (
                <span className="project-row-status">
                  <span className="project-row-dot" aria-hidden="true" />
                  {project.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
