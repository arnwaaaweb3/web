'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import StatsSection from '@/components/StatsSection'
import HowItWorksSection from '@/components/HowItWorksSection'
import CTASection from '@/components/CTASection'
import FooterSection from '@/components/FooterSection'
import CustomCursor from '@/components/CustomCursor'
import ScrollProgress from '@/components/ScrollProgress'
import Navbar from '@/components/Navbar'
import PageTransition from '@/components/PageTransition'

// Lazy-load the heavy 3D scene
const CoinScene = dynamic(() => import('@/components/CoinScene'), {
  ssr: false,
  loading: () => (
    <div className="webgl-fallback">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-cs-muted font-jakarta text-sm">Loading 3D experience…</p>
      </div>
    </div>
  ),
})

// Check WebGL support
const checkWebGL = (): boolean => {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export default function Home() {
  const [showTransition, setShowTransition] = useState(true)
  const [webglSupported, setWebglSupported] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  useEffect(() => {
    setWebglSupported(checkWebGL())
    const timer = setTimeout(() => setShowTransition(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <CustomCursor />
      <ScrollProgress progress={scaleX} />

      <AnimatePresence>
        {showTransition && <PageTransition onComplete={() => setShowTransition(false)} />}
      </AnimatePresence>

      <div ref={containerRef} className="relative">
        {/* 3D Background Layer */}
        <div className="fixed inset-0 z-0">
          {webglSupported ? (
            <CoinScene />
          ) : (
            <div className="webgl-fallback">
              <div className="absolute inset-0 bg-gradient-radial from-[#1a1040] via-[#06060e] to-[#06060e]" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#06060e] z-[1]" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10">
          <Navbar />

          <main>
            <HeroSection />
            <FeaturesSection />
            <StatsSection />
            <HowItWorksSection />
            <CTASection />
          </main>

          <FooterSection />
        </div>
      </div>
    </>
  )
}
