'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useSpring, useTransform, animate } from 'framer-motion'

function Counter({ from = 0, to, duration = 2, suffix = '', prefix = '' }: {
  from?: number; to: number; duration?: number; suffix?: string; prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [display, setDisplay] = useState(from)

  useEffect(() => {
    if (!isInView || !ref.current) return
    const controls = animate(from, to, {
      duration,
      ease: 'easeOut',
      onUpdate(value: number) {
        setDisplay(Math.round(value))
      },
    })
    return controls.stop
  }, [isInView, from, to, duration])

  return (
    <span ref={ref}>
      {prefix}{display.toLocaleString()}{suffix}
    </span>
  )
}

const stats = [
  {
    value: 12847,
    suffix: '+',
    label: 'Active Learners',
    desc: 'Indonesian students accessing knowledge every month',
    accent: '#604cc3',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    value: 3420,
    suffix: '+',
    label: 'Knowledge Modules',
    desc: 'Textbooks, lecture notes, comics, poetry — all on-chain',
    accent: '#ff7f3e',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    value: 2840000,
    prefix: '~',
    suffix: ' MIST',
    label: 'Creator Earnings Paid',
    desc: 'SUI and MIST distributed directly to creators on-chain',
    accent: '#604cc3',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    value: 5,
    suffix: '%',
    label: 'Platform Fee',
    desc: 'vs 85–90% on traditional platforms. The math is undeniable.',
    accent: '#ff7f3e',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
]

export default function StatsSection() {
  return (
    <section id="stats" className="relative py-32 px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cs-purple/5 to-transparent" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-jakarta font-medium text-cs-orange uppercase tracking-widest mb-4 block">
            By The Numbers
          </span>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-cs-cream leading-tight">
            Numbers Don't<br />
            <span className="gradient-text">Lie</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-7 text-center relative overflow-hidden group"
            >
              {/* Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle, ${stat.accent}12 0%, transparent 70%)` }}
              />

              <div
                className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center"
                style={{ background: `${stat.accent}20`, color: stat.accent }}
              >
                {stat.icon}
              </div>

              <div
                className="font-mono font-bold text-4xl sm:text-5xl mb-2"
                style={{ color: stat.accent }}
              >
                <Counter
                  from={0}
                  to={stat.value}
                  duration={2.5}
                  prefix={stat.prefix ?? ''}
                  suffix={stat.suffix ?? ''}
                />
              </div>

              <div className="font-syne font-bold text-cs-cream text-base mb-1">
                {stat.label}
              </div>
              <div className="font-jakarta text-xs text-cs-muted leading-relaxed">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
