import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Code2 } from 'lucide-react'
import { leetcode } from '../data/portfolio'
import { fadeUp, viewportOnce } from '../lib/motion'
import SectionHeading from './SectionHeading'

const RADIUS = 45
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function LeetCode() {
  // Start with last-known values so something real shows instantly,
  // then refresh from the live API once it responds.
  const [stats, setStats] = useState(leetcode)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://alfa-leetcode-api.onrender.com/${leetcode.username}/solved`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (data?.solvedProblem == null) return
        const map = {
          Easy: data.easySolved,
          Medium: data.mediumSolved,
          Hard: data.hardSolved,
        }
        setStats((prev) => ({
          ...prev,
          totalSolved: data.solvedProblem,
          breakdown: prev.breakdown.map((b) => ({
            ...b,
            solved: map[b.level] ?? b.solved,
          })),
        }))
        setLive(true)
      })
      .catch(() => {
        /* keep fallback values */
      })
    return () => controller.abort()
  }, [])

  const totalQuestions = stats.breakdown.reduce((sum, b) => sum + b.total, 0)
  const ringPercent = Math.min(100, (stats.totalSolved / totalQuestions) * 100)

  return (
    <section
      id="leetcode"
      className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-unit-2xl"
    >
      <SectionHeading
        title="Coding Proficiency"
        subtitle="Algorithm performance and competitive programming milestones."
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="max-w-3xl mx-auto"
      >
        <div className="glass p-unit-xl rounded-2xl border border-primary/20 relative overflow-hidden">
          <Code2 className="absolute -top-4 -right-4 w-32 h-32 text-primary opacity-[0.06]" />

          <div className="flex flex-col md:flex-row items-center gap-unit-2xl relative z-10">
            {/* Progress ring */}
            <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r={RADIUS}
                  fill="transparent"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r={RADIUS}
                  fill="transparent"
                  stroke="#d0bcff"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  initial={{ strokeDashoffset: CIRCUMFERENCE }}
                  animate={{ strokeDashoffset: CIRCUMFERENCE * (1 - ringPercent / 100) }}
                  transition={{ duration: 1.4, ease: 'easeInOut' }}
                />
              </svg>
              <div className="absolute text-center">
                <div className="text-4xl font-bold font-headline-md text-primary tabular-nums">
                  {stats.totalSolved}
                </div>
                <div className="text-[10px] uppercase tracking-widest opacity-50">Solved</div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 w-full">
              <div className="flex justify-between items-center mb-unit-lg flex-wrap gap-unit-sm">
                <div className="flex items-center gap-unit-sm">
                  <span className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center text-primary">
                    <Code2 size={16} />
                  </span>
                  <span className="font-headline-md text-xl">LeetCode Stats</span>
                  {live && (
                    <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-secondary">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
                      </span>
                      Live
                    </span>
                  )}
                </div>
                <motion.a
                  href={stats.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.06)' }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-1 px-unit-md py-unit-xs glass rounded-lg text-[10px] uppercase tracking-widest border border-primary/20 transition-colors"
                >
                  View Profile <ExternalLink size={12} />
                </motion.a>
              </div>

              <div className="space-y-unit-md">
                {stats.breakdown.map((item) => {
                  const pct = Math.round((item.solved / item.total) * 100)
                  return (
                    <div key={item.level}>
                      <div className="flex justify-between text-label-sm mb-1 uppercase tracking-tighter">
                        <span>{item.level}</span>
                        <span className="text-on-surface-variant tabular-nums">
                          {item.solved} / {item.total}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full ${item.color} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
