import React, { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight === 0) return
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] bg-neutral-900/50 z-[150] pointer-events-none">
      <div 
        className="h-full bg-luxury-gold transition-all duration-75 ease-out shadow-luxury-glow"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  )
}
