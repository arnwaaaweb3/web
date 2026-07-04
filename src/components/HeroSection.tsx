'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.5,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-32 overflow-hidden"
    >
      {/* Radial glow behind content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-radial from-cs-purple/20 via-transparent to-transparent pointer-events-none" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-glow text-xs font-jakarta font-medium text-cs-cream/80 border border-cs-purple/30">
              <span className="w-1.5 h-1.5 rounded-full bg-cs-orange animate-pulse-glow inline-block" />
              Powered by Sui Blockchain
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-syne font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight"
          >
            <span className="text-cs-cream">The Future of</span>
            <br />
            <span className="gradient-text text-glow">Knowledge Economy</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={itemVariants}
            className="font-jakarta text-base sm:text-lg md:text-xl text-cs-muted max-w-2xl mx-auto leading-relaxed"
          >
            Buy and sell knowledge assets directly — no middleman, no censorship.
            Built on Sui blockchain with permanent Arweave storage.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button className="btn-3d btn-3d-orange text-base px-8 py-4 w-full sm:w-auto">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Start Exploring
            </button>
            <button className="btn-3d text-base px-8 py-4 w-full sm:w-auto border border-cs-border/50 hover:border-cs-purple/50">
              Become a Creator
            </button>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={itemVariants}
            className="pt-8 flex items-center justify-center gap-8 text-xs font-jakarta text-cs-muted"
          >
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-cs-orange" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              4.9/5 Creator Rating
            </span>
            <span className="w-px h-4 bg-cs-border" />
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-cs-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Non-custodial
            </span>
            <span className="w-px h-4 bg-cs-border" />
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-cs-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              +12,000 Active Users
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-jakarta text-cs-muted/60">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-5 h-8 border border-cs-muted/40 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-cs-purple rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
