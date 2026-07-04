'use client'

import { useEffect, useRef, useState } from 'react'

interface CursorProps {
  className?: string
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const posRef = useRef({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
      if (!isVisible) setIsVisible(true)
    }

    const show = () => setIsVisible(true)
    const hide = () => setIsVisible(false)

    const handleHoverIn = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovering(true)
      }
    }

    const handleHoverOut = () => setIsHovering(false)

    document.addEventListener('mousemove', move)
    document.addEventListener('mouseenter', show)
    document.addEventListener('mouseleave', hide)
    document.addEventListener('mouseover', handleHoverIn)
    document.addEventListener('mouseout', handleHoverOut)

    // Smooth lerp animation
    let rafId: number
    const animate = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.15
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.15

      if (cursorRef.current) {
        cursorRef.current.style.left = `${posRef.current.x}px`
        cursorRef.current.style.top = `${posRef.current.y}px`
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${targetRef.current.x}px`
        cursorDotRef.current.style.top = `${targetRef.current.y}px`
      }

      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseenter', show)
      document.removeEventListener('mouseleave', hide)
      document.removeEventListener('mouseover', handleHoverIn)
      document.removeEventListener('mouseout', handleHoverOut)
      cancelAnimationFrame(rafId)
    }
  }, [isVisible])

  return (
    <>
      {/* Outer ring cursor */}
      <div
        ref={cursorRef}
        className={`cursor ${isHovering ? 'hovering' : ''}`}
        style={{ opacity: isVisible ? 1 : 0 }}
      />
      {/* Inner dot */}
      <div
        ref={cursorDotRef}
        className="cursor-dot"
        style={{ opacity: isVisible ? 1 : 0 }}
      />
    </>
  )
}
