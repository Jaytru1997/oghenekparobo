import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { playTick } from '../../utils/sound'
import { AnimatedFace } from '../AnimatedFace'
import { BrandLogo } from '../BrandLogo'
import { PillButton } from '../PillButton'
import { ProfileAudioPlayer } from '../ProfileAudioPlayer'
import { BeliefBanner } from './BeliefBanner'
import { BioManifesto } from './BioManifesto'
import { FaceSlicer } from './FaceSlicer'
import { HumanContact } from './HumanContact'
import { HumanFooter } from './HumanFooter'
import { HumanHero } from './HumanHero'
import { MusicSection } from './MusicSection'
import { SpeakingSection } from './SpeakingSection'
import { WorkshopSection } from './WorkshopSection'

gsap.registerPlugin(ScrollTrigger)

interface HumanViewProps {
  onSwitchTechie: () => void
  onGoEntry: () => void
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'building', label: 'Building' },
  { id: 'speaking', label: 'Speaking' },
  { id: 'music', label: 'Music' },
  { id: 'talk', label: 'Contact' },
]

export const HumanView: React.FC<HumanViewProps> = ({
  onSwitchTechie,
  onGoEntry,
}) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [contactTopic, setContactTopic] = useState('Consultation')

  const scrollToSection = useCallback((id: string) => {
    setDrawerOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.0 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleSelectTalk = useCallback(
    (topic: string) => {
      setContactTopic(topic)
      scrollToSection('talk')
    },
    [scrollToSection],
  )

  useEffect(() => {
    window.scrollTo(0, 0)
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Desktop 3-band Face Slicer scrub with locked alignment hold plateau
      mm.add('(min-width: 769px)', () => {
        const bands = gsap.utils.toArray<HTMLElement>('.role-band')
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.roles-wrap',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
          },
        })

        bands.forEach((band, i) => {
          const text = band.querySelector('.role-text')
          const slice = band.querySelector('.role-slice-slot')
          const tail = band.querySelector('.role-tail')
          const dir = i % 2 === 0 ? -1 : 1
          const startAt = i * 0.08
          tl.fromTo(
            text,
            { xPercent: dir * 32 },
            { xPercent: 0, ease: 'power2.out', duration: 0.45 },
            startAt,
          )
          tl.fromTo(
            slice,
            { xPercent: -dir * 55 },
            { xPercent: 0, ease: 'power2.out', duration: 0.45 },
            startAt,
          )
          tl.fromTo(
            tail,
            { x: 20, opacity: 0 },
            { x: 0, opacity: 1, ease: 'power2.out', duration: 0.35 },
            startAt + 0.12,
          )
        })

        // Hold all 3 bands locked at exact xPercent: 0 through the second half
        tl.to({}, { duration: 0.55 })
      })

      // Bio word-by-word scroll reveal
      const words = gsap.utils.toArray<HTMLElement>('.bio-copy .w')
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.bio',
              start: 'top 78%',
              end: 'bottom 58%',
              scrub: 0.4,
            },
          },
        )
      }

      gsap.fromTo(
        '.bio-pidgin',
        { x: 52, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.bio-pidgin',
            start: 'top 90%',
          },
        },
      )

      // Belief banner clip-path expansion + character rise
      gsap.fromTo(
        '.belief',
        { clipPath: 'inset(18% 24% 18% 24% round 36px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: '.belief-outer',
            start: 'top 92%',
            end: 'top 25%',
            scrub: 0.6,
          },
        },
      )

      gsap.fromTo(
        '.belief-ch',
        { yPercent: 118 },
        {
          yPercent: 0,
          stagger: 0.014,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.belief',
            start: 'top 70%',
          },
        },
      )

      gsap.fromTo(
        '.belief-sub',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.belief',
            start: 'top 58%',
          },
        },
      )
    }, rootRef)

    const updateNavContrast = () => {
      const root = rootRef.current
      if (!root) return
      const photo = root.querySelector<HTMLElement>('.h-hero-right')
      const items = root.querySelectorAll<HTMLElement>(
        '.human-nav-links button, .human-nav-links a',
      )
      if (!photo || window.innerWidth <= 900) {
        items.forEach((el) => el.classList.remove('is-over-photo'))
        return
      }
      const photoLeft = photo.getBoundingClientRect().left
      items.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const overPhoto = rect.left + rect.width * 0.35 >= photoLeft
        el.classList.toggle('is-over-photo', overPhoto)
      })
    }

    updateNavContrast()
    window.addEventListener('resize', updateNavContrast, { passive: true })
    document.fonts?.ready.then(updateNavContrast)

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh()
      updateNavContrast()
    }, 260)

    return () => {
      window.clearTimeout(refreshId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateNavContrast)
      gsap.ticker.remove(raf)
      ctx.revert()
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return (
    <div className="human-shell" ref={rootRef}>
      {/* Persistent Top Nav */}
      <header className={`human-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="human-nav-left">
          <BrandLogo onClick={onGoEntry} ariaLabel="Back to split entry" />
          <nav className="human-nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playTick()
                  scrollToSection(item.id)
                }}
              >
                {item.label}
              </button>
            ))}
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              Podcast
            </a>
          </nav>
        </div>

        <div className="human-nav-right">
          <button
            type="button"
            className="nav-pill"
            onClick={() => {
              playTick()
              scrollToSection('talk')
            }}
          >
            Book me
          </button>
          <button
            type="button"
            className="human-burger"
            onClick={() => {
              playTick()
              setDrawerOpen(true)
            }}
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M5 9h14" />
              <path d="M5 15h14" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="human-drawer"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="human-drawer-head">
              <BrandLogo onClick={onGoEntry} />
              <button
                type="button"
                className="human-burger"
                style={{ display: 'grid' }}
                onClick={() => {
                  playTick()
                  setDrawerOpen(false)
                }}
                aria-label="Close menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="human-drawer-body">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="human-drawer-link"
                  onClick={() => {
                    playTick()
                    scrollToSection(item.id)
                  }}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="human-drawer-link"
              >
                Podcast
              </a>

              <div className="human-drawer-cta">
                <PillButton
                  label="Book a conversation"
                  variant="red"
                  icon="chat"
                  onClick={() => {
                    playTick()
                    scrollToSection('talk')
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              className="human-drawer-switch"
              onClick={() => {
                playTick()
                setDrawerOpen(false)
                onSwitchTechie()
              }}
            >
              <span className="human-drawer-switch-text">
                Switch to
                <br />
                Techie
              </span>
              <span className="human-drawer-switch-face">
                <AnimatedFace mode="machine" enableTilt={false} staticEyes />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Right Vertical Rail (Desktop) */}
      <button
        type="button"
        className="mode-rail is-right"
        onClick={() => {
          playTick()
          onSwitchTechie()
        }}
        aria-label="Switch to Techie workspace"
      >
        <span className="mode-rail-face">
          <AnimatedFace mode="machine" enableTilt={false} staticEyes />
        </span>
        <span className="mode-rail-label">Switch to Techie</span>
      </button>

      {/* Main Content */}
      <main className="human-main">
        <HumanHero
          onBookClick={() => {
            playTick()
            scrollToSection('talk')
          }}
          onBuildingClick={() => {
            playTick()
            scrollToSection('building')
          }}
        />
        <FaceSlicer />
        <BioManifesto />
        <BeliefBanner />
        <WorkshopSection />
        <SpeakingSection onSelectTalk={handleSelectTalk} />
        <MusicSection />
        <HumanContact
          selectedTopic={contactTopic}
          onTopicChange={setContactTopic}
        />
        <HumanFooter onSwitchTechie={onSwitchTechie} />
      </main>

      <ProfileAudioPlayer />
    </div>
  )
}
