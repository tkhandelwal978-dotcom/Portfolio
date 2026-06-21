import { motion } from 'framer-motion'
import { profile, stats } from '../data/portfolio'
import { fadeUp, fadeIn, staggerContainer, viewportOnce } from '../lib/motion'
import CountUp from './CountUp'
import TerminalCard from './TerminalCard'

export default function About() {
  return (
    <section
      id="about"
      className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-unit-2xl border-t border-white/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-unit-2xl items-center">
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <TerminalCard />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2
            variants={fadeUp}
            className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-unit-lg text-primary"
          >
            Where Full-Stack Meets Gen AI
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-body-lg text-body-lg text-on-surface-variant mb-unit-xl"
          >
            {profile.bio}
          </motion.p>

          <motion.div variants={fadeUp} className="grid grid-cols-3 gap-unit-md sm:gap-unit-lg">
            {stats.map((stat) => (
              <motion.div
                key={stat.id}
                whileHover={{ y: -4, borderColor: '#d0bcff' }}
                className="glass p-unit-md sm:p-unit-lg rounded-xl text-center border border-transparent transition-colors"
              >
                <div className="font-headline-md text-2xl sm:text-headline-md text-secondary">
                  {stat.text ? stat.text : <CountUp to={stat.value} />}
                </div>
                <div className="font-label-sm text-label-sm uppercase tracking-tighter opacity-60 mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
