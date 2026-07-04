'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-cs-border"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cs-purple to-cs-orange flex items-center justify-center font-syne font-bold text-white text-sm">
            C
          </div>
          <span className="font-syne font-bold text-lg text-cs-cream tracking-tight">
            Coinspace
          </span>
        </motion.a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8 font-jakarta text-sm text-cs-muted">
          {['Features', 'How It Works', 'Stats', 'Creator'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="hover:text-cs-cream transition-colors duration-200 relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cs-purple to-cs-orange transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:block font-jakarta text-sm text-cs-muted hover:text-cs-cream transition-colors px-2">
            Sign In
          </button>
          <button className="btn-3d text-sm py-2 px-5">
            Launch App
          </button>
        </div>
      </div>
    </motion.nav>
  )
}
