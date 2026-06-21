import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'
import { staggerContainer, viewportOnce } from '../lib/motion'
import SectionHeading from './SectionHeading'
import BouncyBalls from './BouncyBalls'

const pop = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
}

// Static, animated grid — used on touch devices and when motion is reduced.
function SkillsGrid() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="flex flex-wrap justify-center gap-gutter"
    >
      {skills.map(({ name, icon: Icon }) => (
        <motion.div
          key={name}
          variants={pop}
          whileHover={{ y: -6, borderColor: '#d0bcff', boxShadow: '0 0 20px rgba(208,188,255,0.15)' }}
          className="group glass p-unit-lg rounded-2xl text-center border border-white/10 transition-colors w-32 sm:w-36"
        >
          <Icon
            size={36}
            className="mx-auto mb-unit-md text-secondary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
          />
          <h3 className="font-label-sm text-label-sm uppercase tracking-widest">{name}</h3>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default function Skills() {
  // Physics is great with a mouse, but can trap scroll on touch — so we only
  // enable it on fine-pointer screens with motion allowed.
  const [usePhysics, setUsePhysics] = useState(false)

  useEffect(() => {
    const ok =
      window.matchMedia('(min-width: 768px) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setUsePhysics(ok)
  }, [])

  return (
    <section
      id="skills"
      className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-unit-2xl"
    >
      <SectionHeading
        title="Core Stack"
        subtitle="Gen AI, full-stack web, and data/ML — the tools I build with day to day."
      />

      {usePhysics ? <BouncyBalls /> : <SkillsGrid />}
    </section>
  )
}
