import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SERVICES, type ServiceItem } from '../../data/profile'
import { playKeySwitch } from '../../utils/sound'
import { PillButton } from '../PillButton'
import { MacroPadSvg } from './MacroPadSvg'

interface TechieServicesProps {
  activeServiceId: string
  onSelectService: (service: ServiceItem) => void
  onBookService: (topic: string) => void
}

export const TechieServices: React.FC<TechieServicesProps> = ({
  activeServiceId,
  onSelectService,
  onBookService,
}) => {
  const activeService =
    SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0]

  // Keyboard shortcuts 1..7 switch services when not typing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (document.activeElement?.tagName || '').toUpperCase()
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        (document.activeElement as HTMLElement | null)?.isContentEditable
      ) {
        return
      }
      const num = Number(e.key)
      if (num >= 1 && num <= SERVICES.length) {
        const match = SERVICES[num - 1]
        if (match) {
          playKeySwitch()
          onSelectService(match)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onSelectService])

  return (
    <section className="t-section t-services" id="services" aria-label="Services">
      <div>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
          >
            <h2 className="t-services-title">{activeService.title}</h2>
            <p className="t-services-summary">{activeService.summary}</p>

            <div className="t-services-cols">
              <div>
                <h3>What you get</h3>
                <ul>
                  {activeService.whatYouGet.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Best for</h3>
                <ul>
                  {activeService.bestFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="t-services-right">
        <MacroPadSvg
          activeId={activeService.id}
          onSelect={(service) => {
            playKeySwitch()
            onSelectService(service)
          }}
        />

        <div className="t-services-footer">
          <span className="t-services-pricing">{activeService.pricing}</span>
          <PillButton
            label="Book this service"
            variant="white"
            icon="chat"
            onClick={() => {
              playKeySwitch()
              onBookService(activeService.contactTopic)
            }}
          />
        </div>
      </div>
    </section>
  )
}
