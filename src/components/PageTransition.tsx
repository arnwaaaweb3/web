'use client'

import { motion } from 'framer-motion'

interface PageTransitionProps {
  onComplete?: () => void
}

export default function PageTransition({ onComplete }: PageTransitionProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[99998] bg-cs-bg flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={onComplete}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-4"
      >
        <motion.div
          animate={{
            boxShadow: [
              '0 0 20px rgba(96,76,195,0.3)',
              '0 0 60px rgba(96,76,195,0.8)',
              '0 0 20px rgba(255,127,62,0.3)',
            ],
          }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cs-purple to-cs-orange flex items-center justify-center"
        >
          <span className="font-syne font-extrabold text-white text-2xl">C</span>
        </motion.div>
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="font-syne font-bold text-cs-cream text-lg"
        >
          Coinspace
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
