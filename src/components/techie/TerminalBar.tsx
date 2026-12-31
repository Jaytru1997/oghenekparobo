import React, { useRef, useState } from 'react'
import { PROFILE } from '../../data/profile'

interface TerminalBarProps {
  command: string
  output: string
  onExecute: (raw: string) => void
}

export const TerminalBar: React.FC<TerminalBarProps> = ({
  command,
  output,
  onExecute,
}) => {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState(-1)
  const [mobileOpen, setMobileOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return
    setHistory((prev) => [trimmed, ...prev.slice(0, 24)])
    setHistIdx(-1)
    setInput('')
    onExecute(trimmed)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(history.length - 1, histIdx + 1)
      if (history[next]) {
        setHistIdx(next)
        setInput(history[next])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = histIdx - 1
      if (next < 0) {
        setHistIdx(-1)
        setInput('')
      } else {
        setHistIdx(next)
        setInput(history[next] || '')
      }
    }
  }

  return (
    <aside
      className={`terminal ${mobileOpen ? 'is-open' : ''}`}
      aria-label="Interactive command terminal"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Mobile collapsed header */}
      <button
        type="button"
        className="terminal-mobile-bar"
        onClick={(e) => {
          e.stopPropagation()
          setMobileOpen((v) => !v)
        }}
        aria-expanded={mobileOpen}
      >
        <span>~$ {command}</span>
        <span style={{ color: '#77736f', fontSize: 12 }}>
          {mobileOpen ? 'close' : 'open'}
        </span>
      </button>

      {/* Full desktop / expanded body */}
      <div className="terminal-desktop">
        <div className="terminal-row">
          <div className="terminal-cmd">
            <span className="terminal-prompt">{PROFILE.terminalUser}:~$ </span>
            <span>{command}</span>
          </div>
          <span className="terminal-hint">Type help to see every command</span>
        </div>

        <div className="terminal-out">{output}</div>

        <form className="terminal-input-row" onSubmit={handleSubmit}>
          <span className="terminal-prompt">{PROFILE.terminalUser}:~$</span>
          <div className="terminal-input-wrap">
            <input
              ref={inputRef}
              type="text"
              className="terminal-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              aria-label="Terminal command input"
            />
            {input.length === 0 && <span className="terminal-cur" aria-hidden="true" />}
          </div>
        </form>
      </div>
    </aside>
  )
}
