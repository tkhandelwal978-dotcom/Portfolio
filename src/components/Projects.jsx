import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Link2, Ban } from 'lucide-react'
import { projects } from '../data/portfolio'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

// A link counts only if it's set and not a placeholder.
const hasLink = (url) => Boolean(url) && url !== '#'

const iconClass =
  'p-unit-md glass rounded-full text-on-surface hover:bg-primary hover:text-on-primary transition-colors'

function ProjectCard({ project }) {
  const [unavailable, setUnavailable] = useState(false)
  const timer = useRef()

  const showUnavailable = () => {
    setUnavailable(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setUnavailable(false), 1800)
  }

  // Renders an icon as a real link, or a button that flags "link unavailable".
  const action = (url, Icon, verb) =>
    hasLink(url) ? (
      <motion.a
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label={`${verb} ${project.title}`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={iconClass}
      >
        <Icon size={20} />
      </motion.a>
    ) : (
      <motion.button
        type="button"
        onClick={showUnavailable}
        aria-label={`${verb} ${project.title} — link unavailable`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={iconClass}
      >
        <Icon size={20} />
      </motion.button>
    )

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ scale: 1.01 }}
      className="group relative overflow-hidden rounded-2xl glass transition-all duration-500"
    >
      <div className="aspect-video relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/40 backdrop-blur-sm">
          <div className="flex gap-unit-md">
            {action(project.preview, Eye, 'Preview')}
            {action(project.live, Link2, 'Open')}
          </div>
        </div>

        {/* "Link unavailable" toast */}
        <AnimatePresence>
          {unavailable && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 px-unit-md py-unit-xs rounded-full glass text-[10px] uppercase tracking-widest text-on-surface-variant whitespace-nowrap"
            >
              <Ban size={12} /> Link unavailable
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-unit-lg relative z-10">
        <div className="flex justify-between items-start gap-unit-sm mb-unit-sm">
          <h3 className="font-headline-md text-2xl sm:text-headline-md min-w-0">{project.title}</h3>
          <div className="flex flex-nowrap gap-unit-xs justify-end shrink-0">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-unit-sm py-1 glass rounded text-[10px] uppercase tracking-widest whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <p className="text-on-surface-variant">{project.description}</p>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section
      id="work"
      className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-unit-2xl"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-unit-2xl"
      >
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">
          Selected Work
        </h2>
        <p className="text-on-surface-variant">
          A showcase of passion projects and professional endeavors.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-2 gap-gutter"
      >
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </motion.div>
    </section>
  )
}
