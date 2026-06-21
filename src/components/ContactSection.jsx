import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send, Check, Loader2, AlertCircle } from 'lucide-react'
import { profile } from '../data/portfolio'
import { sendContactMessage } from '../lib/sendMessage'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

const inputClass =
  'w-full bg-white/5 border border-white/10 rounded-lg px-unit-md py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/40 transition-all text-on-surface placeholder:text-on-surface-variant/40'

// status: 'idle' | 'sending' | 'sent' | 'error'
export default function ContactSection() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    setStatus('sending')
    try {
      const ok = await sendContactMessage(new FormData(form))
      setStatus(ok ? 'sent' : 'error')
      if (ok) form.reset()
    } catch {
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), 4000)
  }

  const sending = status === 'sending'
  const sent = status === 'sent'
  const error = status === 'error'

  return (
    <section
      id="contact"
      className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-unit-2xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-unit-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2
            variants={fadeUp}
            className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-unit-lg"
          >
            Let's Create
            <br />
            <span className="text-secondary">Something Great.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-on-surface-variant mb-unit-xl max-w-md"
          >
            Whether you have a specific project in mind or just want to say hi, my inbox is always
            open.
          </motion.p>

          <motion.div variants={fadeUp} className="space-y-unit-lg">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-unit-md"
            >
              <div className="w-12 h-12 glass rounded-lg flex items-center justify-center text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest opacity-50">Email me</div>
                <div className="font-body-md group-hover:text-primary transition-colors">
                  {profile.email}
                </div>
              </div>
            </a>
            <div className="flex items-center gap-unit-md">
              <div className="w-12 h-12 glass rounded-lg flex items-center justify-center text-primary">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest opacity-50">Location</div>
                <div className="font-body-md">{profile.location}</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          onSubmit={handleSubmit}
          className="space-y-unit-md glass p-unit-xl rounded-2xl"
        >
          {/* Honeypot — bots fill this, humans never see it */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-unit-md">
            <div className="space-y-unit-xs">
              <label className="font-label-sm text-label-sm uppercase tracking-widest opacity-60">
                Full Name
              </label>
              <input
                name="name"
                className={inputClass}
                placeholder="John Doe"
                type="text"
                required
              />
            </div>
            <div className="space-y-unit-xs">
              <label className="font-label-sm text-label-sm uppercase tracking-widest opacity-60">
                Email Address
              </label>
              <input
                name="email"
                className={inputClass}
                placeholder="john@example.com"
                type="email"
                required
              />
            </div>
          </div>
          <div className="space-y-unit-xs">
            <label className="font-label-sm text-label-sm uppercase tracking-widest opacity-60">
              Subject
            </label>
            <input
              name="subject"
              className={inputClass}
              placeholder="Project Inquiry"
              type="text"
            />
          </div>
          <div className="space-y-unit-xs">
            <label className="font-label-sm text-label-sm uppercase tracking-widest opacity-60">
              Message
            </label>
            <textarea
              name="message"
              className={inputClass}
              placeholder="Tell me about your vision..."
              rows="4"
              required
            />
          </div>

          <motion.button
            type="submit"
            disabled={sending}
            whileHover={sending ? {} : { scale: 1.02, boxShadow: '0 0 24px rgba(208,188,255,0.4)' }}
            whileTap={sending ? {} : { scale: 0.95 }}
            className={`w-full py-unit-md flex items-center justify-center gap-2 font-label-sm text-label-sm uppercase tracking-widest rounded-lg transition-colors mt-unit-md disabled:opacity-80 ${
              sent
                ? 'bg-secondary text-on-secondary'
                : error
                ? 'bg-error text-on-error'
                : 'bg-primary text-on-primary'
            }`}
          >
            {sending ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending...
              </>
            ) : sent ? (
              <>
                <Check size={16} /> Message Sent
              </>
            ) : error ? (
              <>
                <AlertCircle size={16} /> Something went wrong
              </>
            ) : (
              <>
                <Send size={16} /> Send Message
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}
