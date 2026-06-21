import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/portfolio'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section
      id="education"
      className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-unit-2xl"
    >
      <SectionHeading title="Education" subtitle="Where I'm building my foundations." />

      <div className="max-w-2xl mx-auto space-y-gutter">
        {education.map((edu) => (
          <motion.div
            key={edu.degree}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            whileHover={{ y: -4, borderColor: '#d0bcff', boxShadow: '0 0 20px rgba(208,188,255,0.15)' }}
            className="glass rounded-2xl border border-white/10 p-unit-xl flex items-start gap-unit-lg transition-colors"
          >
            {/* Icon badge */}
            <motion.div
              variants={fadeUp}
              className="shrink-0 w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center text-primary"
            >
              <GraduationCap size={24} />
            </motion.div>

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start gap-unit-sm">
                <motion.h3 variants={fadeUp} className="font-headline-md text-xl sm:text-2xl">
                  {edu.degree}
                </motion.h3>
                <motion.span
                  variants={fadeUp}
                  className="shrink-0 text-secondary font-label-sm text-label-sm uppercase tracking-widest whitespace-nowrap pt-1"
                >
                  {edu.period}
                </motion.span>
              </div>

              <motion.p
                variants={fadeUp}
                className="flex items-center gap-1 text-on-surface-variant font-body-md mt-1"
              >
                <MapPin size={14} className="shrink-0" />
                {edu.institution}
              </motion.p>

              {edu.detail && (
                <motion.p
                  variants={fadeUp}
                  className="text-on-surface/70 text-sm leading-relaxed mt-unit-md"
                >
                  {edu.detail}
                </motion.p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
