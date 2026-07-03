import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if device supports fine cursor controls
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    setIsVisible(true)

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e) => {
      const target = e.target
      if (target && target.closest && target.closest('a, button, select, input, textarea, [role="button"], option')) {
        setIsHovered(true)
      } else {
        setIsHovered(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Outer Viewfinder Circle */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[999] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isHovered ? '48px' : '28px',
          height: isHovered ? '48px' : '28px',
          borderColor: isHovered ? '#D4AF37' : '#ffffff',
          borderWidth: '1px',
          borderStyle: isHovered ? 'dashed' : 'solid',
          borderRadius: '50%',
          opacity: 0.8
        }}
      >
        {/* Viewfinder crosshairs on hover */}
        {isHovered && (
          <>
            <div className="absolute top-1/2 left-0 w-1 h-[1px] bg-luxury-gold -translate-y-1/2" />
            <div className="absolute top-1/2 right-0 w-1 h-[1px] bg-luxury-gold -translate-y-1/2" />
            <div className="absolute top-0 left-1/2 h-1 w-[1px] bg-luxury-gold -translate-x-1/2" />
            <div className="absolute bottom-0 left-1/2 h-1 w-[1px] bg-luxury-gold -translate-x-1/2" />
          </>
        )}
      </div>

      {/* Inner Precision Dot */}
      <div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-luxury-gold pointer-events-none z-[999] rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 0.4 : 1})`
        }}
      />
    </>
  )
}
