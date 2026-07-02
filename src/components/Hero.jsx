import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Radio, Maximize, Volume2, ChevronDown, Play, Camera } from 'lucide-react'

export default function Hero() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadProgress, setLoadProgress] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [activeFrameIdx, setActiveFrameIdx] = useState(0)
  
  // Shutter action states
  const [shutterFlash, setShutterFlash] = useState(false)
  const [currentSceneText, setCurrentSceneText] = useState('Scene 01: Standing Idle')

  const totalFrames = 300
  const step = 3 // Load every 3rd frame (100 images total) for optimized payload

  // 1. Preload photographer frame sequence
  useEffect(() => {
    let isMounted = true
    const list = []
    let loadedCount = 0

    const checkAllLoaded = () => {
      if (loadedCount === 100 && isMounted) {
        setImages(list.filter(Boolean))
        setLoading(false)
      }
    }

    for (let i = 0; i < 100; i++) {
      const img = new Image()
      const frameIdx = 1 + i * step
      const frameNum = String(frameIdx).padStart(3, '0')
      img.src = `/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-${frameNum}.jpg`

      img.onload = () => {
        if (!isMounted) return
        list[i] = img
        loadedCount++
        setLoadProgress(Math.round((loadedCount / 100) * 100))
        checkAllLoaded()
      }

      img.onerror = () => {
        if (!isMounted) return
        loadedCount++
        setLoadProgress(Math.round((loadedCount / 100) * 100))
        checkAllLoaded()
      }
    }

    return () => {
      isMounted = false
    }
  }, [])

  // 2. Playback timeline loops simulating video scenes
  useEffect(() => {
    if (loading || images.length === 0) return

    let currentFrame = 0
    let playMode = 'idle' // 'idle' (0-30), 'raise' (30-70), 'aim' (70-85), 'click' (85-100)

    const interval = setInterval(() => {
      // Automatic cinematic storyboard playback
      if (playMode === 'idle') {
        setCurrentSceneText('Scene 01: Dark Luxury Studio')
        currentFrame++
        if (currentFrame > 28) {
          // transition to picking up camera
          playMode = 'raise'
        }
      } else if (playMode === 'raise') {
        setCurrentSceneText('Scene 02: Lifting the Optics')
        currentFrame++
        if (currentFrame > 65) {
          playMode = 'aim'
        }
      } else if (playMode === 'aim') {
        setCurrentSceneText('Scene 03: Calibrating Focus')
        currentFrame++
        if (currentFrame > 85) {
          playMode = 'click'
        }
      } else if (playMode === 'click') {
        setCurrentSceneText('Scene 04: The Capture')
        currentFrame++
        if (currentFrame >= images.length) {
          // Trigger camera flash overlay
          setShutterFlash(true)
          setTimeout(() => setShutterFlash(false), 250)
          
          // Reset to idle
          currentFrame = 0
          playMode = 'idle'
        }
      }

      setActiveFrameIdx(currentFrame)
    }, 90) // ~11fps for premium slow motion

    return () => clearInterval(interval)
  }, [loading, images])

  // 3. Render current image to fit canvas
  useEffect(() => {
    if (loading || images.length === 0 || !images[activeFrameIdx]) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    canvas.width = 1280
    canvas.height = 720

    const img = images[activeFrameIdx]
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Aspect ratio fill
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
  }, [loading, images, activeFrameIdx])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1
    setMousePos({ x, y })
  }

  // Shutter action: Click to trigger rapid flash and auto-scroll to portfolio
  const handleShutterTrigger = () => {
    if (loading) return
    setShutterFlash(true)
    
    setTimeout(() => {
      setShutterFlash(false)
      const el = document.getElementById('portfolio')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }, 300)
  }

  const titleWords = "Capturing the Poetry of Light".split(" ")

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }
    }
  }

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        setMousePos({ x: 0, y: 0 })
      }}
      id="home" 
      className="relative min-h-screen w-full flex items-center justify-center bg-luxury-black-deep border-b border-white/5 select-none overflow-hidden"
    >
      {/* 1. Fullscreen Cinematic Video Canvas with mouse parallax */}
      <div 
        className="absolute inset-0 z-0 transition-transform duration-700 ease-out"
        style={{
          transform: `scale(1.05) translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`,
          filter: 'brightness(0.65) contrast(1.05)'
        }}
      >
        <canvas ref={canvasRef} className="w-full h-full object-cover" />
      </div>

      {/* Floating lens reflections */}
      <div 
        className="absolute inset-0 pointer-events-none z-10 transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(${-mousePos.x * 35}px, ${-mousePos.y * 35}px)`
        }}
      >
        <div className="absolute top-[20%] left-[15%] w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(0,216,255,0.06)_0%,transparent_70%)] blur-xl" />
        <div className="absolute bottom-[30%] right-[25%] w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_70%)] blur-xl" />
      </div>

      {/* Grid line mapping overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:60px_60px] opacity-40 pointer-events-none z-10" />

      {/* Fullscreen camera flash animation */}
      <AnimatePresence>
        {shutterFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute inset-0 bg-white z-30 pointer-events-none mix-blend-screen"
          />
        )}
      </AnimatePresence>

      {/* Loader overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-luxury-black-deep/95 backdrop-blur-md"
          >
            <div className="text-center">
              <span className="font-serif text-3xl font-light tracking-[0.25em] text-luxury-gold gold-gradient-text block mb-4 animate-pulse">
                ANR PHOTOGRAPHY
              </span>
              <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-500 block mb-6">
                Loading Cinematic Sequence...
              </span>
              <div className="w-40 h-[2px] bg-neutral-800 relative overflow-hidden rounded-full mx-auto">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-luxury-gold"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Viewfinder Telemetry overlay */}
      <div className="absolute inset-4 md:inset-8 border border-white/5 pointer-events-none z-20 flex flex-col justify-between p-4">
        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/20" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/20" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/20" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/20" />

        {/* Top HUD */}
        <div className="flex justify-between items-start text-[8px] font-mono text-neutral-400 uppercase tracking-widest p-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
            <span>REC [24FPS]</span>
          </div>
          <div className="flex gap-4">
            <span>SCENE: {activeFrameIdx + 1} / 100</span>
            <span>SHUTTER SPEED: 1/120s</span>
          </div>
        </div>

        {/* Focus telemetry brackets in center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center">
          <Maximize className="w-12 h-12 text-white/10" />
          <div className="mt-8 text-[7px] font-mono text-luxury-gold/60 tracking-widest whitespace-nowrap bg-black/30 px-2 py-1">
            {currentSceneText}
          </div>
        </div>

        {/* Bottom HUD */}
        <div className="flex justify-between items-end text-[8px] font-mono text-neutral-400 uppercase tracking-widest p-2">
          <div className="flex gap-4">
            <span>F/1.4</span>
            <span className="text-white">ISO 400</span>
            <span>LOG-PROFILE</span>
          </div>
          <span>STABLE</span>
        </div>
      </div>

      {/* 2. Hero Text Content Overlay */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-20 pointer-events-none mt-20">
        <div className="max-w-xl flex flex-col items-start text-left">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 px-3.5 py-1.5 border border-luxury-gold/20 bg-luxury-black-card/80 backdrop-blur-md shadow-luxury-glow mb-6"
          >
            <Radio className="w-3.5 h-3.5 text-luxury-gold animate-pulse" />
            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-luxury-gold-light font-semibold">
              The Portrait of ANR
            </span>
          </motion.div>

          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white tracking-tight leading-[1.05] mb-6 flex flex-wrap gap-x-3 gap-y-1"
          >
            {titleWords.map((word, idx) => (
              <span key={idx} className="overflow-hidden inline-block">
                <motion.span
                  variants={wordVariants}
                  className={`inline-block ${
                    word === "Poetry" || word === "Light" 
                      ? 'gold-gradient-text italic font-serif' 
                      : ''
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-xs md:text-sm font-sans font-light tracking-[0.08em] text-neutral-300 leading-relaxed mb-10"
          >
            Meet the artist behind the lens. A cinematic slow-motion narrative capturing the dedication, optical focus, and storytelling precision of ANR Photography.
          </motion.p>

          {/* Trigger capture button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex gap-4 pointer-events-auto"
          >
            <button
              onClick={handleShutterTrigger}
              className="flex items-center gap-3 px-8 py-4 text-xs font-sans uppercase tracking-[0.2em] font-bold text-luxury-black bg-luxury-gold hover:bg-white transition-all duration-300 shadow-luxury-glow hover:shadow-luxury-glow-lg gold-border-glow gold-border-glow-hover"
            >
              <Camera className="w-4 h-4" />
              Trigger Shutter Capture
            </button>
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-20">
        <span className="text-[8px] font-sans uppercase tracking-[0.3em] text-neutral-400">
          Scroll down
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-luxury-gold/60" />
      </div>
    </section>
  )
}
