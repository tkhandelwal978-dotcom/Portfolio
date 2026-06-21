import { motion } from 'framer-motion'
import { profile, socials, links } from '../data/portfolio'
import { fadeUp, staggerContainer } from '../lib/motion'

export default function Hero() {
  const scrollTo = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[88vh] flex flex-col justify-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-unit-2xl overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10"
      >
        <motion.span
          variants={fadeUp}
          className="inline-flex items-center gap-2 mb-unit-md px-unit-md py-unit-xs glass rounded-full font-label-sm text-label-sm uppercase tracking-widest text-secondary"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
          </span>
          {profile.tagline}
        </motion.span>

        <motion.h1
          variants={fadeUp}
          className="font-display-hero text-display-hero-mobile md:text-display-hero mb-unit-md max-w-4xl"
        >
          Hi, I'm <span className="text-primary">{profile.name}</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-unit-xl max-w-2xl gradient-text"
        >
          {profile.role}
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-wrap gap-unit-md mb-unit-2xl">
          <motion.a
            href="#work"
            onClick={(e) => scrollTo(e, '#work')}
            whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(208,188,255,0.45)' }}
            whileTap={{ scale: 0.95 }}
            className="px-unit-xl py-unit-md bg-gradient-to-r from-primary to-secondary text-on-primary font-label-sm text-label-sm uppercase tracking-widest rounded-lg transition-shadow"
          >
            View Projects
          </motion.a>
          <motion.a
            href={links.resume}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,0.06)' }}
            whileTap={{ scale: 0.95 }}
            className="px-unit-xl py-unit-md glass text-primary font-label-sm text-label-sm uppercase tracking-widest rounded-lg border border-primary/30 transition-colors"
          >
            View Resume
          </motion.a>
        </motion.div>

        <motion.div variants={fadeUp} className="flex gap-unit-lg">
          {socials.map(({ label, icon: Icon, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              whileHover={{ y: -4, color: '#d0bcff' }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 glass rounded-full flex items-center justify-center text-on-surface-variant transition-colors"
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
