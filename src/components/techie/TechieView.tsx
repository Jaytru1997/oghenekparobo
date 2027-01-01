import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  ALL_STACK_ITEMS,
  PROFILE,
  PROJECTS,
  SERVICES,
  STACK_CATEGORIES,
  TECHIE_CONTACT_TOPICS,
} from '../../data/profile'
import {
  isSoundEnabled,
  playTick,
  setSoundEnabled,
  subscribeSound,
  toggleSound,
} from '../../utils/sound'
import { getProfileAudioState, toggleProfileAudio } from '../../utils/profileAudio'
import { AnimatedFace } from '../AnimatedFace'
import { BrandLogo } from '../BrandLogo'
import { ProfileAudioPlayer } from '../ProfileAudioPlayer'
import { StackPhysics } from './StackPhysics'
import { TechieContact } from './TechieContact'
import { TechieProjects } from './TechieProjects'
import { TechieServices } from './TechieServices'
import { TechieWhoami } from './TechieWhoami'
import { TerminalBar } from './TerminalBar'

gsap.registerPlugin(ScrollTrigger)

interface TechieViewProps {
  onSwitchHuman: () => void
  onGoEntry: () => void
}

const TABS = [
  { id: 'whoami', label: 'whoami.md' },
  { id: 'stack', label: 'stack.ts' },
  { id: 'projects', label: 'projects' },
  { id: 'services', label: 'services.json' },
  { id: 'contact', label: 'contact.sh' },
] as const

export const TechieView: React.FC<TechieViewProps> = ({
  onSwitchHuman,
  onGoEntry,
}) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  const [activeTab, setActiveTab] = useState<string>('whoami')
  const [railVisible, setRailVisible] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [soundOn, setSoundOn] = useState(isSoundEnabled)
  const [shutterClosed, setShutterClosed] = useState(0)

  const [stackCat, setStackCat] = useState('ai')
  const [projectId, setProjectId] = useState(PROJECTS[0].id)
  const [serviceId, setServiceId] = useState(SERVICES[0].id)
  const [contactTopic, setContactTopic] = useState<string>(TECHIE_CONTACT_TOPICS[0])

  const [termCmd, setTermCmd] = useState('whoami')
  const [termOut, setTermOut] = useState(
    `${PROFILE.name}. Full-Stack Software Engineer. Builder.`,
  )

  useEffect(() => subscribeSound(setSoundOn), [])

  const scrollTo = useCallback((id: string) => {
    setDrawerOpen(false)
    setActiveTab(id)
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 0.95 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  // Setup Lenis + GSAP ScrollTrigger eye-zoom + active tab sync
  useEffect(() => {
    window.scrollTo(0, 0)
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      // Hide left Human rail smoothly after scrolling past whoami
      ScrollTrigger.create({
        trigger: '#whoami',
        start: 'top top',
        end: 'bottom 60%',
        onEnter: () => setRailVisible(true),
        onEnterBack: () => setRailVisible(true),
        onLeave: () => setRailVisible(false),
      })

      // Subtle eye-zoom scrub leaving whoami
      const mm = gsap.matchMedia()
      mm.add('(min-width: 901px)', () => {
        const proxy = { shut: 0 }
        gsap.to('.t-whoami-face-box', {
          scale: 3.4,
          opacity: 0.15,
          ease: 'power2.in',
          scrollTrigger: {
            trigger: '#whoami',
            start: 'top top',
            end: 'bottom 20%',
            scrub: 0.6,
          },
        })
        gsap.to(proxy, {
          shut: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#whoami',
            start: '35% top',
            end: 'bottom 30%',
            scrub: 0.5,
          },
          onUpdate: () => setShutterClosed(proxy.shut),
        })
      })

      // Sync active nav tab + terminal output on scroll
      TABS.forEach((tab) => {
        ScrollTrigger.create({
          trigger: `#${tab.id}`,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveTab(tab.id),
          onEnterBack: () => setActiveTab(tab.id),
        })
      })
    }, rootRef)

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250)

    return () => {
      window.clearTimeout(refreshId)
      gsap.ticker.remove(raf)
      ctx.revert()
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Sync terminal line when activeTab changes via scroll
  useEffect(() => {
    if (activeTab === 'whoami') {
      setTermCmd('whoami')
      setTermOut(`${PROFILE.name}. Full-Stack Software Engineer. Builder.`)
    } else if (activeTab === 'stack') {
      const cat = STACK_CATEGORIES.find((c) => c.id === stackCat) || STACK_CATEGORIES[1]
      setTermCmd(`stack --area ${cat.id}`)
      setTermOut(cat.items.map((w) => w.charAt(0) + w.slice(1).toLowerCase()).join('  '))
    } else if (activeTab === 'projects') {
      const proj = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0]
      setTermCmd(`open ${proj.id}`)
      setTermOut(proj.terminalOutput)
    } else if (activeTab === 'services') {
      const svc = SERVICES.find((s) => s.id === serviceId) || SERVICES[0]
      setTermCmd(`services ${svc.id}`)
      setTermOut(svc.terminalOutput)
    } else if (activeTab === 'contact') {
      setTermCmd(`./contact.sh ${contactTopic.toLowerCase()}`)
      setTermOut(`${PROFILE.email}, subject: '${contactTopic}, [your company]'`)
    }
  }, [activeTab, stackCat, projectId, serviceId, contactTopic])

  // CLI Command Executor
  const handleTerminalCommand = (raw: string) => {
    playTick()
    const lower = raw.toLowerCase()
    const [cmd, ...rest] = lower.split(/\s+/)
    const arg = rest.join(' ')

    setTermCmd(raw)

    if (cmd === 'help' || cmd === 'ls') {
      setTermOut(
        'Commands: whoami | listen | stack <area> | open <project> | services <name> | ./contact.sh <topic> | human | sound on|off | clear',
      )
      return
    }
    if (cmd === 'listen' || cmd === 'profile') {
      const wasPlaying = getProfileAudioState().status === 'playing'
      toggleProfileAudio()
      setTermOut(
        wasPlaying
          ? 'Profile voiceover paused.'
          : 'Playing AI voice profile narration...',
      )
      return
    }
    if (cmd === 'clear') {
      setTermOut('')
      return
    }
    if (cmd === 'sudo') {
      setTermOut('Nice try. Oga is the only root user here.')
      return
    }
    if (cmd === 'whoami') {
      scrollTo('whoami')
      setTermOut(`${PROFILE.name}. Full-Stack Software Engineer. Builder.`)
      return
    }
    if (cmd === 'human') {
      onSwitchHuman()
      return
    }
    if (cmd === 'sound') {
      if (arg === 'off') {
        setSoundEnabled(false)
        setTermOut('Audio disabled.')
      } else {
        setSoundEnabled(true)
        playTick()
        setTermOut('Audio enabled.')
      }
      return
    }
    if (cmd === 'stack') {
      scrollTo('stack')
      const cleanArg = arg.replace('--area', '').trim()
      const cat = STACK_CATEGORIES.find(
        (c) =>
          c.id === cleanArg ||
          c.label.toLowerCase() === cleanArg ||
          c.items.some((it) => it.toLowerCase() === cleanArg),
      )
      if (cat) {
        setStackCat(cat.id)
        setTermOut(cat.items.join('  '))
      } else {
        const hit = ALL_STACK_ITEMS.find((i) => i.name.toLowerCase().includes(cleanArg))
        if (hit) {
          setStackCat(hit.category)
          setTermOut(`${hit.name} -> found in ${hit.category}`)
        } else {
          setTermOut(`Areas: ${STACK_CATEGORIES.map((c) => c.id).join(', ')}`)
        }
      }
      return
    }
    if (cmd === 'open' || cmd === 'projects') {
      scrollTo('projects')
      const proj = PROJECTS.find(
        (p) =>
          p.id === arg ||
          p.name.toLowerCase() === arg ||
          p.name.toLowerCase().includes(arg),
      )
      if (proj && arg) {
        if (proj.showInTechie) setProjectId(proj.id)
        setTermOut(proj.terminalOutput)
      } else {
        setTermOut(`Projects: ${PROJECTS.map((p) => p.id).join(', ')}`)
      }
      return
    }
    if (cmd === 'services' || cmd === 'service') {
      scrollTo('services')
      const svc = SERVICES.find(
        (s) =>
          s.id === arg ||
          s.id.includes(arg) ||
          s.keyLabel.toLowerCase() === arg,
      )
      if (svc && arg) {
        setServiceId(svc.id)
        setTermOut(svc.terminalOutput)
      } else {
        setTermOut(`Services: ${SERVICES.map((s) => s.keyLabel.toLowerCase()).join(', ')}`)
      }
      return
    }
    if (cmd === './contact.sh' || cmd === 'contact') {
      scrollTo('contact')
      const topicMatch = TECHIE_CONTACT_TOPICS.find(
        (t) => t.toLowerCase() === arg,
      )
      if (topicMatch) setContactTopic(topicMatch)
      setTermOut(
        `${PROFILE.email}, subject: '${topicMatch || contactTopic}, [your company]'`,
      )
      return
    }

    setTermOut(`command not found: ${cmd}. Try: help`)
  }

  return (
    <div className="techie-shell" ref={rootRef}>
      {/* Persistent Left White Human Rail */}
      <button
        type="button"
        className="mode-rail is-left"
        style={{
          transform: railVisible ? 'translateX(0)' : 'translateX(-100%)',
        }}
        onClick={() => {
          playTick()
          onSwitchHuman()
        }}
        aria-label="Switch to Human portfolio"
      >
        <span className="mode-rail-face">
          <AnimatedFace mode="human" enableTilt={false} staticEyes />
        </span>
        <span className="mode-rail-label">Switch to Human</span>
      </button>

      {/* Fixed Top Workspace Bar */}
      <header className={`techie-nav ${railVisible ? '' : 'is-full'}`}>
        <div className="techie-nav-left">
          <BrandLogo onDark onClick={onGoEntry} ariaLabel="Back to split entry" />
          <nav className="techie-tabs" aria-label="Workspace sections">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`techie-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => {
                  playTick()
                  scrollTo(tab.id)
                }}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="techie-nav-right">
          <button
            type="button"
            className={`sound-btn ${soundOn ? '' : 'is-muted'}`}
            onClick={() => toggleSound()}
            aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
            aria-pressed={soundOn}
          >
            {soundOn ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="nav-pill"
            onClick={() => {
              playTick()
              scrollTo('contact')
            }}
          >
            Book me
          </button>

          <button
            type="button"
            className="techie-burger"
            onClick={() => {
              playTick()
              setDrawerOpen(true)
            }}
            aria-label="Open workspace menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M5 9h14" />
              <path d="M5 15h14" />
            </svg>
          </button>
        </div>
      </header>

      {/* Techie Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="techie-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
          >
            <div className="techie-drawer-head">
              <BrandLogo onDark onClick={onGoEntry} />
              <button
                type="button"
                className="techie-burger"
                style={{ display: 'grid' }}
                onClick={() => setDrawerOpen(false)}
                aria-label="Close workspace menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="techie-drawer-body">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className="techie-drawer-link"
                  onClick={() => scrollTo(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="techie-drawer-switch"
              onClick={() => {
                setDrawerOpen(false)
                onSwitchHuman()
              }}
            >
              Switch to Human →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={`techie-main ${railVisible ? '' : 'is-rail-hidden'}`}>
        <TechieWhoami
          shutterClosed={shutterClosed}
          onBookClick={() => {
            playTick()
            scrollTo('contact')
          }}
          onProjectsClick={() => {
            playTick()
            scrollTo('projects')
          }}
        />
        <StackPhysics
          activeCategory={stackCat}
          onCategoryChange={(catId, _label, items) => {
            setStackCat(catId)
            setTermCmd(`stack --area ${catId}`)
            setTermOut(
              items.map((w) => w.charAt(0) + w.slice(1).toLowerCase()).join('  '),
            )
          }}
        />
        <TechieProjects
          activeProjectId={projectId}
          onSelectProject={(project) => {
            setProjectId(project.id)
            setTermCmd(`open ${project.id}`)
            setTermOut(project.terminalOutput)
          }}
        />
        <TechieServices
          activeServiceId={serviceId}
          onSelectService={(service) => {
            setServiceId(service.id)
            setTermCmd(`services ${service.id}`)
            setTermOut(service.terminalOutput)
          }}
          onBookService={(topic) => {
            setContactTopic(topic)
            scrollTo('contact')
          }}
        />
        <TechieContact
          topic={contactTopic}
          onTopicChange={(t) => {
            setContactTopic(t)
            setTermCmd(`./contact.sh ${t.toLowerCase()}`)
            setTermOut(`${PROFILE.email}, subject: '${t}, [your company]'`)
          }}
        />
      </main>

      {/* Persistent Interactive Bottom Terminal */}
      <TerminalBar
        command={termCmd}
        output={termOut}
        onExecute={handleTerminalCommand}
      />

      <ProfileAudioPlayer elevatedAboveTerminal />
    </div>
  )
}
