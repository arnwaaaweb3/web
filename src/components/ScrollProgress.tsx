'use client'

import { motion, useSpring } from 'framer-motion'

interface ScrollProgressProps {
  progress: ReturnType<typeof motion.useScroll>[0]
}

export default function ScrollProgress({ progress }: ScrollProgressProps) {
  const scaleX = useSpring(progress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[9999] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #604cc3 0%, #ff7f3e 100%)',
      }}
    />
  )
}
