'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: 'Permanent Storage',
    desc: 'Every module is locked forever on Arweave. Not a single page disappears — your knowledge lives as long as the internet does.',
    accent: '#604cc3',
    tag: 'IPFS / Arweave',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Creator Gets 95%',
    desc: 'Traditional platforms take 85–90%. Coinspace takes 5%. Your work, your wallet, your terms — paid in SUI directly.',
    accent: '#ff7f3e',
    tag: '95/5 Split',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'zkLogin — No Crypto Needed',
    desc: 'Sign in with Google. Pay with QRIS, GoPay, or Dana. The blockchain happens behind the scenes. Your students never notice.',
    accent: '#604cc3',
    tag: 'Web2 UX',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Smart Contract Escrow',
    desc: 'Funds are held in Sui Move escrow until delivery is verified. Both creator and buyer are protected by code, not trust.',
    accent: '#ff7f3e',
    tag: 'Sui Move',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Rich Media Support',
    desc: 'Upload PDF, EPUB, or images up to 15MB. Cover your work with a beautiful visual, not just a text link.',
    accent: '#604cc3',
    tag: 'PDF / EPUB',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Sponsored Gas Fees',
    desc: 'Coinspace acts as the gas sponsor. Buyers pay Module Price + Platform Fee — nothing more. Zero wallet friction.',
    accent: '#ff7f3e',
    tag: 'Sponsored TX',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-jakarta font-medium text-cs-orange uppercase tracking-widest mb-4 block">
            What Sets Us Apart
          </span>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-cs-cream leading-tight">
            Built Different,<br />
            <span className="gradient-text">By Design</span>
          </h2>
          <p className="mt-5 font-jakarta text-cs-muted max-w-xl mx-auto text-base leading-relaxed">
            Every feature is engineered to eliminate the middleman and protect both creators and learners.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-7 group cursor-default relative overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at top left, ${feature.accent}18 0%, transparent 60%)`,
                }}
              />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: `${feature.accent}20`,
                  color: feature.accent,
                }}
              >
                {feature.icon}
              </div>

              {/* Tag */}
              <span
                className="text-xs font-mono font-medium px-2 py-0.5 rounded-full"
                style={{
                  background: `${feature.accent}15`,
                  color: feature.accent,
                  border: `1px solid ${feature.accent}30`,
                }}
              >
                {feature.tag}
              </span>

              {/* Content */}
              <h3 className="font-syne font-bold text-lg text-cs-cream mt-4 mb-3">
                {feature.title}
              </h3>
              <p className="font-jakarta text-sm text-cs-muted leading-relaxed">
                {feature.desc}
              </p>

              {/* Bottom border glow */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${feature.accent}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
