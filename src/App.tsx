import React, { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EntryPortal } from './components/EntryPortal'
import { HumanView } from './components/human/HumanView'
import { TechieView } from './components/techie/TechieView'

type AppMode = 'entry' | 'human' | 'techie'

function readModeFromHash(): AppMode {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase()
  if (hash === 'human' || ['about', 'building', 'speaking', 'music', 'talk'].includes(hash)) {
    return 'human'
  }
  if (hash === 'techie' || ['whoami', 'stack', 'projects', 'services', 'contact'].includes(hash)) {
    return 'techie'
  }
  return 'entry'
}

export const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(readModeFromHash)

  useEffect(() => {
    const onHash = () => setMode(readModeFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = useCallback((next: AppMode) => {
    setMode(next)
    window.location.hash = next === 'entry' ? '' : `#${next}`
    window.scrollTo(0, 0)
  }, [])

  return (
    <AnimatePresence mode="wait">
      {mode === 'entry' && (
        <motion.div
          key="entry"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <EntryPortal
            onEnterHuman={() => navigate('human')}
            onEnterTechie={() => navigate('techie')}
          />
        </motion.div>
      )}
      {mode === 'human' && (
        <motion.div
          key="human"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          <HumanView
            onSwitchTechie={() => navigate('techie')}
            onGoEntry={() => navigate('entry')}
          />
        </motion.div>
      )}
      {mode === 'techie' && (
        <motion.div
          key="techie"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          <TechieView
            onSwitchHuman={() => navigate('human')}
            onGoEntry={() => navigate('entry')}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App
