import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wifi, MapPin, Award } from 'lucide-react'
import { experience } from '../data/portfolio'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'
import SectionHeading from './SectionHeading'

// A certificate link counts only if it's set and not a placeholder.
const hasLink = (url) => Boolean(url) && url !== '#'

function ExperienceCard({ job }) {
  const [pending, setPending] = useState(false)
  const timer = useRef()

  const flagPending = () => {
    setPending(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPending(false), 1800)
  }

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, borderColor: '#d0bcff', boxShadow: '0 0 20px rgba(208,188,255,0.15)' }}
      className="flex flex-col glass p-unit-xl rounded-2xl border border-white/10 transition-colors"
    >
      <div className="flex justify-between items-center gap-unit-sm mb-unit-xs">
        <span className="text-secondary font-label-sm text-label-sm uppercase tracking-widest">
          {job.period}
        </span>
        {job.mode && (
          <span className="flex items-center gap-1 px-unit-sm py-1 glass rounded-full text-[10px] uppercase tracking-widest text-on-surface-variant whitespace-nowrap">
            {job.mode === 'Remote' ? <Wifi size={11} /> : <MapPin size={11} />}
            {job.mode}
          </span>
        )}
      </div>
      <h3 className="font-headline-md text-2xl mb-unit-xs">{job.title}</h3>
      <p className="text-on-surface-variant font-body-md mb-unit-md italic">{job.company}</p>
      <p className="text-on-surface/70 text-sm leading-relaxed flex-1">{job.description}</p>

      {job.certificate && (
        <div className="mt-unit-md pt-unit-md border-t border-white/5 flex justify-end items-center gap-unit-sm">
          <AnimatePresence>
            {pending && (
              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                className="text-[10px] uppercase tracking-widest text-on-surface-variant/70 whitespace-nowrap"
              >
                Coming soon
              </motion.span>
            )}
          </AnimatePresence>

          {hasLink(job.certificate) ? (
            <motion.a
              href={job.certificate}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${job.company} certificate`}
              title="View certificate"
              whileHover={{ scale: 1.1, color: '#d0bcff' }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 glass rounded-full flex items-center justify-center text-on-surface-variant border border-primary/20 transition-colors"
            >
              <Award size={18} />
            </motion.a>
          ) : (
            <motion.button
              type="button"
              onClick={flagPending}
              aria-label={`${job.company} certificate — coming soon`}
              title="Certificate coming soon"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 glass rounded-full flex items-center justify-center text-on-surface-variant/50 border border-white/10 transition-colors"
            >
              <Award size={18} />
            </motion.button>
          )}
        </div>
      )}
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-unit-2xl"
    >
      <SectionHeading
        title="Experience"
        subtitle="Internships where I've built real-world AI, ML, and data-driven products."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
      >
        {experience.map((job) => (
          <ExperienceCard key={job.title} job={job} />
        ))}
      </motion.div>
    </section>
  )
}
