import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../lib/motion'

export default function SectionHeading({ title, subtitle, align = 'center' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`mb-unit-2xl ${align === 'center' ? 'text-center' : ''}`}
    >
      <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-unit-sm">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-on-surface-variant max-w-xl ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
