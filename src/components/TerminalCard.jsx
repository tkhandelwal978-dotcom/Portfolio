import { motion } from 'framer-motion'
import { viewportOnce } from '../lib/motion'

// A developer-themed animated terminal that replaces the portrait.
// Lines reveal in sequence to feel like a live session.
const lines = [
  { prompt: true, text: 'whoami' },
  { text: 'const dev = {', indent: 0, className: 'text-on-surface-variant' },
  { text: 'name: "Tanishq Khandelwal",', indent: 1, key: 'name' },
  { text: 'role: "Full-Stack & Gen AI Developer",', indent: 1, key: 'role' },
  { text: 'stack: ["Gen AI", "React", "Python"],', indent: 1, key: 'stack' },
  { text: 'available: true,', indent: 1, key: 'available' },
  { text: '}', indent: 0, className: 'text-on-surface-variant' },
  { prompt: true, text: 'deploy --status', delay: true },
  { text: '✔ Ready to build something great.', className: 'text-secondary' },
]

const lineVariant = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
}

function Line({ line }) {
  if (line.prompt) {
    return (
      <motion.div variants={lineVariant} className="flex gap-2">
        <span className="text-primary select-none">❯</span>
        <span className="text-on-surface">{line.text}</span>
      </motion.div>
    )
  }
  return (
    <motion.div
      variants={lineVariant}
      className={line.className || 'text-secondary'}
      style={{ paddingLeft: `${(line.indent || 0) * 1.25}rem` }}
    >
      {line.key ? (
        <>
          <span className="text-primary">{line.key}</span>
          <span className="text-on-surface-variant">: </span>
          <span>{line.text.slice(line.key.length + 2)}</span>
        </>
      ) : (
        line.text
      )}
    </motion.div>
  )
}

export default function TerminalCard() {
  return (
    <div className="glow-frame rounded-2xl max-w-md mx-auto lg:mx-0">
      <div className="glass rounded-2xl overflow-hidden border border-white/10">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-unit-md py-3 border-b border-white/10 bg-white/[0.02]">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
          <span className="ml-auto text-[11px] tracking-widest uppercase opacity-40 font-label-sm">
            tanishq@tk ~ portfolio
          </span>
        </div>

        {/* Body */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="p-unit-lg font-mono text-sm leading-relaxed space-y-1 min-h-[260px]"
        >
          {lines.map((line, i) => (
            <Line key={i} line={line} />
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportOnce}
            transition={{ delay: 1.8 }}
            className="inline-block w-2 h-4 align-middle bg-primary"
            style={{ animation: 'blink 1s step-end infinite' }}
          />
        </motion.div>
      </div>
    </div>
  )
}
