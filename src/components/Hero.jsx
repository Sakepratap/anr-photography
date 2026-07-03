import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronDown, Terminal, Database, Play } from 'lucide-react'
import Magnetic from './Magnetic'

export default function Hero() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const particlesRef = useRef(null)

  const [images, setImages] = useState([])
  const [loadStatus, setLoadStatus] = useState({
    foldersDetected: 3,
    folderPaths: [
      'public/ezgif-184ae461befed86e-jpg',
      'public/ezgif-1c939b8f7e90d3a4-jpg',
      'public/ezgif-1f7c7185c54b2afa-jpg'
    ],
    totalFramesFound: 831,
    framesLoaded: 0,
    missingFrames: 'None'
  })
  
  const [loading, setLoading] = useState(true)
  const [shutterBlock, setShutterBlock] = useState(false)
  const [shutterFlash, setShutterFlash] = useState(false)
  const [activeFrame, setActiveFrame] = useState(0)

  // Preload and merge all 3 frame-sequence folders into one continuous timeline
  useEffect(() => {
    let isMounted = true
    const mergedList = []
    
    const seqConfigs = [
      { path: '/ezgif-184ae461befed86e-jpg/ezgif-frame-', count: 300, offset: 0 },
      { path: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-', count: 270, offset: 300 },
      { path: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-', count: 261, offset: 570 }
    ]

    const isMobile = window.innerWidth < 768
    const frameStep = isMobile ? 4 : 2

    let totalLoaded = 0
    let expectedTotal = 0
    seqConfigs.forEach(c => {
      expectedTotal += Math.ceil(c.count / frameStep)
    })

    const checkFinished = () => {
      if (totalLoaded === expectedTotal && isMounted) {
        // Filter out any empty items to ensure continuous playback arrays
        setImages(mergedList.filter(Boolean))
        setLoading(false)
        console.log('--- TELEMETRY FRAME REPORT ---')
        console.log('Folders Detected:', 3)
        console.log('Total JPG Frames Found:', expectedTotal)
      }
    }

    // Load sequences sequentially to preserve memory priority with stepped optimization
    seqConfigs.forEach((config) => {
      let idx = 0
      for (let i = 0; i < config.count; i += frameStep) {
        const img = new Image()
        const frameNum = String(i + 1).padStart(3, '0')
        img.src = `${config.path}${frameNum}.jpg`

        const targetOffset = config.offset / frameStep + idx
        idx++

        img.onload = () => {
          if (!isMounted) return
          mergedList[targetOffset] = img
          totalLoaded++
          setLoadStatus(prev => ({
            ...prev,
            framesLoaded: totalLoaded
          }))
          checkFinished()
        }

        img.onerror = () => {
          if (!isMounted) return
          totalLoaded++
          setLoadStatus(prev => ({
            ...prev,
            framesLoaded: totalLoaded
          }))
          checkFinished()
        }
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  // Floating background particles
  useEffect(() => {
    const canvas = particlesRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: 30 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.5,
      speedY: -Math.random() * 0.4 - 0.1,
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.4 + 0.1
    }))

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.y += p.speedY
        p.x += p.speedX
        if (p.y < 0) {
          p.y = canvas.height
          p.x = Math.random() * canvas.width
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`
        ctx.fill()
      })
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Photographer sequence loop playing at an optimized speed (27fps / 37ms delay: +13.5% speedup)
  useEffect(() => {
    if (loading || images.length === 0) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    canvas.width = 1280
    canvas.height = 720

    const drawCrossfadedFrames = (img1, img2, alpha) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const canvasRatio = canvas.width / canvas.height

      const drawSingle = (img, op) => {
        if (!img) return
        ctx.globalAlpha = op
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

      if (alpha > 0 && img2) {
        drawSingle(img1, 1 - alpha)
        drawSingle(img2, alpha)
      } else {
        drawSingle(img1, 1.0)
      }
      ctx.globalAlpha = 1.0 // reset
    }

    let frame = 0
    let timer
    let triggeredFlash = false

    const runLoop = () => {
      // Optimized playback speed: 37ms delay per frame (approx 27.0 FPS, 13.5% speed optimization)
      const delay = 37 

      // Seamless crossfade blending on loop end to prevent jump cuts
      const fadeRange = 25
      const fadeStart = images.length - fadeRange

      if (frame >= fadeStart) {
        const alpha = (frame - fadeStart) / fadeRange
        const startFrameIdx = frame - fadeStart
        drawCrossfadedFrames(images[frame], images[startFrameIdx], alpha)
      } else {
        drawCrossfadedFrames(images[frame], null, 0)
      }

      setActiveFrame(frame)

      // Shutter click flash triggers precisely at scaled frame index
      const isMobile = window.innerWidth < 768
      const frameStep = isMobile ? 4 : 2
      const flashFrame = Math.round(657 / frameStep)
      if (frame === flashFrame && !triggeredFlash) {
        triggeredFlash = true
        handleShutter()
      }

      // Loop naturally and continuously
      frame = (frame + 1) % images.length
      timer = setTimeout(runLoop, delay)
    }

    runLoop()

    return () => clearTimeout(timer)
  }, [loading, images])

  // Shutter Flash action sequence
  const handleShutter = () => {
    setShutterBlock(true)
    setTimeout(() => {
      setShutterBlock(false)
      setShutterFlash(true)
    }, 110)

    setTimeout(() => {
      setShutterFlash(false)
    }, 900)
  }

  const handlePortfolioScroll = () => {
    const el = document.getElementById('portfolio')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleContactScroll = () => {
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Staggered reveals (immediately showing on page load for normal video background experience)
  const containerReveal = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.05
      }
    }
  }

  const itemReveal = {
    hidden: { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section 
      ref={containerRef}
      id="home" 
      className="relative min-h-screen w-full flex items-center justify-start bg-luxury-black-deep border-b border-white/5 select-none overflow-hidden"
    >
      <style>{`
        @keyframes shine-sweep {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .gold-shine-sweep {
          background: linear-gradient(120deg, #D4AF37 30%, #FFF7D6 50%, #D4AF37 70%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine-sweep 8s linear infinite;
        }
      `}</style>

      {/* 1. Full-screen Photographer Canvas (plays continuous film sequence at optimized speed) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center filter brightness-[0.26] contrast-[1.02]">
        <canvas ref={canvasRef} className="w-full h-full object-cover" />
      </div>

      {/* 2. Dark Luxury Gradient overlays (Edge-to-edge) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/95 via-black/55 to-transparent pointer-events-none hidden lg:block" />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/90 via-black/45 to-black/90 pointer-events-none lg:hidden" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />

      {/* 3. Canvas Drift Particles */}
      <canvas 
        ref={particlesRef} 
        className="absolute inset-0 z-0 pointer-events-none opacity-40" 
      />

      {/* Camera shutter blackout overlay */}
      {shutterBlock && (
        <div className="absolute inset-0 z-[120] bg-black" />
      )}

      {/* Camera shutter whiteout flash overlay */}
      <AnimatePresence>
        {shutterFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="absolute inset-0 z-[120] bg-white flex flex-col items-center justify-center pointer-events-none"
          >
            <motion.div 
              initial={{ letterSpacing: '0.15em', opacity: 0 }}
              animate={{ letterSpacing: '0.5em', opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-luxury-black font-serif text-3xl font-bold tracking-widest"
            >
              ANR STUDIO
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading preloader progress indicator (styled as HUD blueprint) */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            className="absolute inset-0 z-[110] flex flex-col items-center justify-center bg-luxury-black-deep/95 backdrop-blur-md"
          >
            <div className="text-center max-w-md w-full px-6">
              <Database className="w-8 h-8 text-luxury-gold mx-auto mb-4 animate-pulse" />
              <span className="font-serif text-2xl font-light tracking-[0.25em] text-luxury-gold gold-gradient-text block mb-2">
                ANR PORTAL SEQUENCE
              </span>
              <span className="text-[8px] font-mono uppercase tracking-[0.25em] text-neutral-500 block mb-6">
                Merging multi-folder frame assets
              </span>
              
              {/* Load Progress bar */}
              <div className="w-full h-[2px] bg-neutral-800 relative overflow-hidden rounded-full mb-6">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-luxury-gold"
                  style={{ width: `${Math.round((loadStatus.framesLoaded / loadStatus.totalFramesFound) * 100)}%` }}
                />
              </div>

              {/* Loader telemetry stats */}
              <div className="glassmorphism p-4 border border-white/5 text-left font-mono text-[9px] text-neutral-400 flex flex-col gap-2">
                <div>FOLDERS DETECTED: <span className="text-white">{loadStatus.foldersDetected}</span></div>
                <div>TOTAL FRAMES FOUND: <span className="text-white">{loadStatus.totalFramesFound}</span></div>
                <div>FRAMES LOADED: <span className="text-luxury-gold">{loadStatus.framesLoaded} / 831</span></div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Left-Center Content Area - Vertically centered and instantly visible on page load */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 w-full z-20 relative flex items-center justify-start min-h-screen">
        <div className="max-w-3xl flex flex-col items-start text-left">
          
          <motion.div
            variants={containerReveal}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start"
          >
            {/* Brand Micro-header */}
            <motion.p
              variants={itemReveal}
              className="text-[9px] sm:text-[10px] font-sans uppercase tracking-[0.45em] text-luxury-gold mb-6 font-semibold"
            >
              ANR STUDIO
            </motion.p>

            {/* Huge Luxury Serif Headline (ONE PLACE FOR ALL CREATIVE WORKS) */}
            <motion.h1
              variants={itemReveal}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-[0.1em] leading-[1.12] mb-8 uppercase gold-shine-sweep select-none drop-shadow-xl"
            >
              ONE PLACE FOR ALL<br />
              <span className="italic font-serif">CREATIVE WORKS</span>
            </motion.h1>

            {/* Staggered Tagline Sentiments */}
            <div className="flex flex-col items-start gap-2 mb-12 border-l border-luxury-gold/25 pl-5 py-1">
              <motion.h2 
                variants={itemReveal}
                className="text-sm sm:text-base md:text-lg font-serif italic text-neutral-300 font-light tracking-[0.02em]"
              >
                Capturing Emotions.
              </motion.h2>
              <motion.h2 
                variants={itemReveal}
                className="text-sm sm:text-base md:text-lg font-serif italic text-neutral-300 font-light tracking-[0.02em]"
              >
                Preserving Memories.
              </motion.h2>
              <motion.h2 
                variants={itemReveal}
                className="text-sm sm:text-base md:text-lg font-serif italic text-neutral-300 font-light tracking-[0.02em]"
              >
                Creating Timeless Stories.
              </motion.h2>
            </div>

            {/* Action CTAs */}
            <motion.div
              variants={itemReveal}
              className="flex flex-row gap-8 w-full sm:w-auto mt-6"
            >
              <Magnetic>
                <button
                  onClick={handlePortfolioScroll}
                  className="group relative text-[10px] font-sans uppercase tracking-[0.25em] font-bold text-white py-2"
                >
                  <span>View Portfolio</span>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-gold origin-left scale-x-100 group-hover:scale-x-75 transition-transform duration-300" />
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  onClick={handleContactScroll}
                  className="group relative text-[10px] font-sans uppercase tracking-[0.25em] font-bold text-neutral-400 hover:text-white py-2"
                >
                  <span>Book Session</span>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10 group-hover:bg-luxury-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </button>
              </Magnetic>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none z-20">
        <span className="text-[8px] font-sans uppercase tracking-[0.3em] text-neutral-400">
          Scroll down
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-luxury-gold/50 animate-bounce" />
      </div>
    </section>
  )
}
