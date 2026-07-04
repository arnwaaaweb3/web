'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

type FormState = 'idle' | 'loading' | 'success' | 'error'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const [email, setEmail] = useState('')
  const [formState, setFormState] = useState<FormState>('idle')
  const [message, setMessage] = useState('')

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!EMAIL_REGEX.test(email.trim())) {
      setFormState('error')
      setMessage('Please enter a valid email address.')
      return
    }

    setFormState('loading')
    setMessage('')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })

      const data = await res.json()

      if (data.success) {
        setFormState('success')
        setMessage(data.message)
        setEmail('')
      } else {
        setFormState('error')
        setMessage(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setFormState('error')
      setMessage('Connection failed. Please check your internet and try again.')
    }
  }

  const inputId = 'waitlist-email'

  return (
    <section id="creator" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      {/* Ambient background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="w-[500px] h-[500px] rounded-full bg-gradient-radial from-cs-purple/30 via-transparent to-transparent"
        />
      </div>

      <motion.div ref={ref} style={{ y, opacity }} className="relative max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-glow text-xs font-jakarta font-medium text-cs-cream/80 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cs-orange animate-pulse" />
          Open Beta — Limited Slots
        </motion.span>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-syne font-extrabold text-5xl sm:text-6xl md:text-7xl text-cs-cream leading-tight mb-6"
        >
          Ready to Monetize<br />
          <span className="gradient-text">What You Know?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-jakarta text-lg text-cs-muted max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Join thousands of Indonesian creators earning directly from their expertise.
          No middleman. No platform risk. Just your knowledge, fairly priced.
        </motion.p>

        {/* Email capture form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <AnimatePresence mode="wait">
            {formState !== 'success' ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-lg mx-auto"
              >
                <div className="relative flex-1">
                  <label htmlFor={inputId} className="sr-only">
                    Email address
                  </label>
                  <input
                    id={inputId}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (formState === 'error') setFormState('idle')
                    }}
                    placeholder="your@email.com"
                    disabled={formState === 'loading'}
                    aria-describedby={formState === 'error' ? 'waitlist-error' : undefined}
                    aria-invalid={formState === 'error'}
                    className={[
                      'w-full px-5 py-4 bg-cs-surface border rounded-xl font-jakarta text-sm text-cs-cream placeholder:text-cs-muted/50 transition-all focus:outline-none',
                      'focus:ring-2 focus:ring-cs-purple/20',
                      formState === 'error'
                        ? 'border-red-500/60 focus:border-red-500/80 focus:ring-red-500/20'
                        : 'border-cs-border focus:border-cs-purple/60',
                    ].join(' ')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className={[
                    'btn-3d btn-3d-orange whitespace-nowrap py-4 px-8 flex items-center justify-center gap-2',
                    formState === 'loading' ? 'opacity-70 cursor-not-allowed' : '',
                  ].join(' ')}
                >
                  {formState === 'loading' ? (
                    <>
                      <svg
                        className="w-4 h-4 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Joining…
                    </>
                  ) : (
                    'Join Waitlist'
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-3 max-w-lg mx-auto"
              >
                <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p className="font-syne font-bold text-cs-cream text-lg">{message}</p>
                <p className="font-jakarta text-sm text-cs-muted">
                  Keep an eye on your inbox — we only email when it matters.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error message */}
          <AnimatePresence>
            {formState === 'error' && message && (
              <motion.p
                id="waitlist-error"
                role="alert"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-3 text-sm font-jakarta text-red-400 text-center"
              >
                {message}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Privacy note */}
          {formState !== 'success' && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-4 text-xs font-jakarta text-cs-muted/60"
            >
              No spam. Unsubscribe anytime. We only email when it matters.
            </motion.p>
          )}
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            className="btn-3d btn-3d-orange text-lg px-10 py-5"
            style={{ boxShadow: '0 8px 0 #c4601a, 0 16px 40px rgba(255,127,62,0.5)' }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Start Creating — It&apos;s Free
          </button>
          <button className="btn-3d text-base px-8 py-5">Explore Marketplace</button>
        </motion.div>
      </motion.div>
    </section>
  )
}
