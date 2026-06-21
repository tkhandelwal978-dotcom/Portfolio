import { motion } from 'framer-motion'
import { footerSocials, brand } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-unit-xl border-t border-white/5 mt-unit-2xl">
      <div className="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop gap-unit-md max-w-container-max mx-auto">
        <div className="font-headline-lg text-headline-lg-mobile text-primary font-bold">
          {brand}
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant text-center">
          © {new Date().getFullYear()} Tanishq Khandelwal. All rights reserved.
        </p>
        <div className="flex gap-unit-lg">
          {footerSocials.map(({ label, icon: Icon, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              whileHover={{ y: -3, color: '#4cd7f6' }}
              whileTap={{ scale: 0.9 }}
              className="flex items-center gap-2 text-on-surface-variant transition-colors"
            >
              <Icon size={20} />
              <span className="font-label-sm text-label-sm uppercase tracking-widest hidden sm:inline">
                {label}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}
