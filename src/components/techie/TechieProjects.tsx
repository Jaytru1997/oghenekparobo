import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROJECTS, type ProjectItem } from '../../data/profile'
import { playTick } from '../../utils/sound'
import { IsometricDiagram } from './IsometricDiagrams'

interface TechieProjectsProps {
  activeProjectId: string
  onSelectProject: (project: ProjectItem) => void
}

export const TechieProjects: React.FC<TechieProjectsProps> = ({
  activeProjectId,
  onSelectProject,
}) => {
  const techieProjects = PROJECTS.filter((p) => p.showInTechie && p.diagram)
  const activeProject =
    techieProjects.find((p) => p.id === activeProjectId) || techieProjects[0]

  return (
    <section className="t-section t-projects" id="projects" aria-label="Projects">
      <div className="t-projects-left">
        <div className="t-proj-list" role="tablist" aria-label="Projects">
          {techieProjects.map((project) => {
            const isActive = project.id === activeProject.id
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`t-proj-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  playTick()
                  onSelectProject(project)
                }}
              >
                {project.name}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            <p className="t-proj-summary">{activeProject.shortSummary}</p>
            <p className="t-proj-stack">{activeProject.techStack}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="t-projects-right">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: '100%', display: 'grid', placeItems: 'center' }}
          >
            <IsometricDiagram variant={activeProject.diagram!} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
