import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ScrollSequence({ 
  dirName, 
  frameCount = 300, 
  step = 3, // Load every 3rd frame (100 frames total) to optimize network/load times
  title = "Scrub to Orbit",
  subtitle = "Interactive Camera Sequence"
}) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadProgress, setLoadProgress] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)

  // Map step-down index to file name
  const getFrameUrl = (index) => {
    // Frames are 1-indexed, e.g. ezgif-frame-001.jpg
    const frameNum = String(index).padStart(3, '0')
    return `/public/${dirName}/ezgif-frame-${frameNum}.jpg`
  }

  useEffect(() => {
    let isMounted = true
    const loadedImages = []
    let loadedCount = 0

    // Compute which frames to load
    const framesToLoad = []
    for (let i = 1; i <= frameCount; i += step) {
      framesToLoad.push(i)
    }

    const totalToLoad = framesToLoad.length

    // Preload images
    framesToLoad.forEach((frameIdx, arrayIdx) => {
      const img = new Image()
      // Use direct path without /public prefix since public folder contents are served from root in dev/prod
      const url = getFrameUrl(frameIdx).replace('/public/', '/') 
      img.src = url
      img.onload = () => {
        if (!isMounted) return
        loadedImages[arrayIdx] = { image: img, frameIdx }
        loadedCount++
        
        const progress = Math.round((loadedCount / totalToLoad) * 100)
        setLoadProgress(progress)

        if (loadedCount === totalToLoad) {
          // Sort by frame index to preserve correct order
          const sorted = loadedImages.filter(Boolean)
          setImages(sorted.map(item => item.image))
          setLoading(false)
        }
      }
      img.onerror = () => {
        console.error(`Failed to load frame ${frameIdx} from ${url}`)
        if (!isMounted) return
        loadedCount++ // Proceed anyway
        if (loadedCount === totalToLoad) {
          setImages(loadedImages.filter(Boolean).map(item => item.image))
          setLoading(false)
        }
      }
    });

    return () => {
      isMounted = false
    }
  }, [dirName, frameCount, step])

  // Handle drawing and scroll tracking
  useEffect(() => {
    if (loading || images.length === 0) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    // Set canvas dimensions
    canvas.width = 1920
    canvas.height = 1080

    const drawFrame = (index) => {
      const img = images[index]
      if (!img) return
      
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Cover effect (aspect-ratio fit)
      const canvasRatio = canvas.width / canvas.height
      const imgRatio = img.width / img.height
      let drawWidth, drawHeight, drawX, drawY

      if (imgRatio > canvasRatio) {
        drawHeight = canvas.height
        drawWidth = canvas.height * imgRatio
        drawX = (canvas.width - drawWidth) / 2
        drawY = 0
      } else {
        drawWidth = canvas.width
        drawHeight = canvas.width / imgRatio
        drawX = 0
        drawY = (canvas.height - drawHeight) / 2
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight)
    }

    // Initial draw
    drawFrame(0)

    const handleScroll = () => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const scrollHeight = container.scrollHeight
      const viewportHeight = window.innerHeight

      // Calculate scroll progress percentage within this scroll track
      // progress goes from 0 (top of section enters view) to 1 (bottom of section leaves view)
      const scrolled = -rect.top
      const maxScroll = scrollHeight - viewportHeight

      if (maxScroll <= 0) return

      let progress = scrolled / maxScroll
      progress = Math.max(0, Math.min(1, progress)) // Clamp 0-1

      const frameIdx = Math.min(
        images.length - 1,
        Math.floor(progress * images.length)
      )

      setActiveIndex(frameIdx)
      requestAnimationFrame(() => drawFrame(frameIdx))
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleScroll)
    // Run once on load to align
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [loading, images])

  return (
    <div 
      ref={containerRef} 
      className="relative h-[250vh] bg-luxury-black-deep border-y border-white/5"
    >
      {/* Sticky container for the Canvas */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Loading overlay */}
        <AnimatePresence>
          {loading && (
            <motion.div 
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-luxury-black-deep/90 backdrop-blur-xl"
            >
              <div className="text-center max-w-xs">
                <span className="font-serif text-3xl font-light tracking-[0.2em] text-luxury-gold gold-gradient-text block mb-4">
                  ANR STUDIO
                </span>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 block mb-6">
                  Preloading Showcase...
                </span>
                
                {/* Progress bar */}
                <div className="w-48 h-[2px] bg-neutral-800 relative overflow-hidden rounded-full mx-auto">
                  <motion.div 
                    className="absolute top-0 left-0 h-full bg-luxury-gold"
                    style={{ width: `${loadProgress}%` }}
                    layoutId="loading-bar"
                  />
                </div>
                <span className="text-xs font-sans text-luxury-gold/80 block mt-2 font-semibold">
                  {loadProgress}%
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Frame Canvas */}
        <canvas 
          ref={canvasRef} 
          className="w-full h-full object-cover transition-opacity duration-700 opacity-90"
        />

        {/* Cinematic Text Overlay */}
        <div className="absolute inset-x-0 bottom-16 md:bottom-24 z-10 px-6 text-center pointer-events-none">
          <div className="max-w-2xl mx-auto glassmorphism py-6 px-10 rounded-none shadow-luxury-glow">
            <h3 className="text-2xl md:text-4xl font-serif font-bold text-white mb-2 tracking-wide uppercase">
              {title}
            </h3>
            <p className="text-[10px] md:text-xs font-sans uppercase tracking-[0.3em] text-luxury-gold">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Small Scroll Progress Indicator on Side */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-4 z-10">
          <span className="text-[8px] font-sans uppercase tracking-[0.25em] text-neutral-500 rotate-90 origin-center mb-6">
            Sequence Orbit
          </span>
          <div className="h-32 w-[1px] bg-neutral-800 relative">
            <div 
              className="absolute top-0 left-0 w-full bg-luxury-gold transition-all duration-100"
              style={{ height: `${(activeIndex / (images.length || 1)) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
