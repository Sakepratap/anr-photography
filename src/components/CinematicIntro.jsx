import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Maximize, Cpu } from 'lucide-react'

export default function CinematicIntro({ onComplete }) {
  const canvasRef = useRef(null)
  const particlesCanvasRef = useRef(null)
  
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadProgress, setLoadProgress] = useState(0)
  
  // Scene coordination state
  const [currentScene, setCurrentScene] = useState(1) // 1 to 8
  const [sceneText, setSceneText] = useState('SCENE 01 // CALIBRATING SYSTEM')
  const [shutterBlock, setShutterBlock] = useState(false)
  const [flashActive, setFlashActive] = useState(false)
  const [showSkip, setShowSkip] = useState(false)

  const totalFrames = 100
  const step = 3

  // 1. Preload photographer frame sequence
  useEffect(() => {
    let isMounted = true
    const list = []
    let loadedCount = 0

    const checkAllLoaded = () => {
      if (loadedCount === totalFrames && isMounted) {
        setImages(list.filter(Boolean))
        setLoading(false)
        setShowSkip(true)
      }
    }

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image()
      const frameIdx = 1 + i * step
      const frameNum = String(frameIdx).padStart(3, '0')
      img.src = `/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-${frameNum}.jpg`

      img.onload = () => {
        if (!isMounted) return
        list[i] = img
        loadedCount++
        setLoadProgress(Math.round((loadedCount / totalFrames) * 100))
        checkAllLoaded()
      }

      img.onerror = () => {
        if (!isMounted) return
        loadedCount++
        setLoadProgress(Math.round((loadedCount / totalFrames) * 100))
        checkAllLoaded()
      }
    }

    return () => {
      isMounted = false
    }
  }, [])

  // 2. Gold floating particles canvas (Scene 1 background)
  useEffect(() => {
    const canvas = particlesCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: 45 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.8 - 0.2,
      opacity: Math.random() * 0.6 + 0.1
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
        if (p.x < 0 || p.x > canvas.width) {
          p.x = Math.random() * canvas.width
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`
        ctx.shadowBlur = 8
        ctx.shadowColor = '#D4AF37'
        ctx.fill()
      })
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // 3. Playback timeline (Scenes 1-8 coordination)
  useEffect(() => {
    if (loading || images.length === 0) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    canvas.width = 1280
    canvas.height = 720

    const drawFrame = (img) => {
      if (!img) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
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

    let activeFrameIdx = 0
    let timelineTimer

    // Timeline steps trigger
    // Scene 1: Dark Screen + Particles (0s - 2.5s)
    // Scene 2: Photographer walks in (2.5s - 4.5s) [Frames 0-30]
    // Scene 3 & 4: Pick up camera + Photoshop grid overlay (4.5s - 6.5s) [Frames 30-60]
    // Scene 5: Golden sweep light (6.5s - 8s) [Frames 60]
    // Scene 6: Raise camera to viewfinder (8s - 10s) [Frames 60-85]
    // Scene 7: Click shutter + White flash (10s - 11s) [Frames 85-95]
    // Scene 8: Flash transition completes (11.2s+)

    const runTimeline = () => {
      let timeElapsed = 0

      const loop = () => {
        timeElapsed += 50 // ms ticker

        // 1. Scene coordination mapping
        if (timeElapsed < 2500) {
          setCurrentScene(1)
          setSceneText('SCENE 01 // SYSTEM INITIALIZATION // DRIVER LOADED')
        } 
        else if (timeElapsed < 4500) {
          setCurrentScene(2)
          setSceneText('SCENE 02 // SUBJECT WALKING IN // AMBIENT LOCK')
          
          // Animate photographer frames 0 to 30
          const progress = (timeElapsed - 2500) / 2000
          activeFrameIdx = Math.min(30, Math.floor(progress * 30))
          drawFrame(images[activeFrameIdx])
        } 
        else if (timeElapsed < 6500) {
          setCurrentScene(3)
          setSceneText('SCENE 03 // SUBJECT PICKING UP OPTICS // INTERPOLATION')
          
          // Animate photographer frames 30 to 60
          const progress = (timeElapsed - 4500) / 2000
          activeFrameIdx = Math.min(60, 30 + Math.floor(progress * 30))
          drawFrame(images[activeFrameIdx])
        } 
        else if (timeElapsed < 8000) {
          setCurrentScene(5)
          setSceneText('SCENE 04 // LIGHT MAPPING // VOLUMETRIC SWEEP')
          // Freeze around frame 60 during light sweep
          drawFrame(images[60])
        } 
        else if (timeElapsed < 10000) {
          setCurrentScene(6)
          setSceneText('SCENE 05 // VIEWPORT TARGET LOCK // VIEW FINDER LOCK')
          
          // Animate photographer frames 60 to 85 (aiming)
          const progress = (timeElapsed - 8000) / 2000
          activeFrameIdx = Math.min(85, 60 + Math.floor(progress * 25))
          drawFrame(images[activeFrameIdx])
        } 
        else if (timeElapsed < 10100) {
          // Scene 7 Shutter Blackout
          setShutterBlock(true)
        } 
        else if (timeElapsed < 10800) {
          setShutterBlock(false)
          setFlashActive(true)
        } 
        else {
          // Scene 8: Complete
          clearInterval(timelineTimer)
          onComplete()
          return
        }

        timelineTimer = setTimeout(loop, 50)
      }

      loop()
    }

    runTimeline()

    return () => {
      clearTimeout(timelineTimer)
    }
  }, [loading, images])

  const handleSkip = () => {
    onComplete()
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-luxury-black flex items-center justify-center overflow-hidden select-none">
      
      {/* Skip Button */}
      {showSkip && (
        <button
          onClick={handleSkip}
          className="absolute top-8 right-8 z-[10000] px-4 py-2 border border-white/10 hover:border-luxury-gold/50 bg-black/60 hover:bg-luxury-gold/5 backdrop-blur-md text-[9px] font-mono text-neutral-400 hover:text-luxury-gold uppercase tracking-[0.25em] transition-all"
        >
          [ Skip Intro ]
        </button>
      )}

      {/* Fullscreen Shutter block blackout overlay */}
      {shutterBlock && (
        <div className="absolute inset-0 z-50 bg-black" />
      )}

      {/* Fullscreen White Shutter Flash overlay */}
      <AnimatePresence>
        {flashActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [1, 1, 0] }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute inset-0 z-50 bg-white"
          />
        )}
      </AnimatePresence>

      {/* 1. Scene 1 Canvas Particles (Background) */}
      <canvas 
        ref={particlesCanvasRef} 
        className="absolute inset-0 z-0 pointer-events-none opacity-60" 
      />

      {/* Viewport Frame sequence canvas */}
      <div 
        className="absolute inset-0 z-10 flex items-center justify-center transition-all duration-[1200ms] pointer-events-none"
        style={{
          opacity: currentScene > 1 ? 0.75 : 0,
          filter: currentScene === 5 ? 'brightness(1.25) contrast(1.1)' : 'brightness(1) contrast(1)'
        }}
      >
        <canvas ref={canvasRef} className="w-full h-full object-cover" />
      </div>

      {/* Grid line overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:60px_60px] opacity-40 pointer-events-none z-10" />

      {/* Viewfinder Telemetry Bracket overlays */}
      <AnimatePresence>
        {currentScene >= 6 && (
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-8 border border-white/5 z-20 pointer-events-none flex flex-col justify-between p-4"
          >
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/20" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/20" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/20" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/20" />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <Maximize className="w-16 h-16 text-luxury-gold/20 animate-pulse" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene 5: Golden Light Sweep gradient block */}
      <AnimatePresence>
        {currentScene === 5 && (
          <motion.div
            initial={{ left: '-100%', opacity: 0 }}
            animate={{ left: '100%', opacity: [0, 0.45, 0.45, 0] }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-luxury-gold to-transparent mix-blend-screen z-20 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Creative studio editing monitors overlays (Scene 3 & 4) */}
      <AnimatePresence>
        {currentScene === 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 pointer-events-none flex items-center justify-between p-12 text-[8px] font-mono text-neutral-500 uppercase tracking-widest hidden md:flex"
          >
            <div className="flex flex-col gap-4">
              <span>PHOTO EDITING BAY // ACTIVE</span>
              <span>PHOTOSHOP CC // CONNECTED</span>
              <span>HISTOGRAM: BALANCED</span>
            </div>
            <div className="flex flex-col items-end gap-4">
              <span>LIGHTING RIG // ACTIVE</span>
              <span>MONITOR CALIBRATION // 100% sRGB</span>
              <span>LUT: PALACE_GOLD_GRADE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading Progress display */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-luxury-black-deep"
          >
            <div className="text-center">
              <span className="font-serif text-3xl font-light tracking-[0.25em] text-luxury-gold gold-gradient-text block mb-4 animate-pulse">
                ANR STUDIO
              </span>
              <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-500 block mb-6">
                CALIBRATING CINEMATIC DRIVERS...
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

      {/* Title Text Overlays (Scene 1) */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none px-6">
        <AnimatePresence>
          {currentScene === 1 && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex items-center justify-center gap-2 mb-6"
              >
                <Cpu className="w-4 h-4 text-luxury-gold animate-spin" style={{ animationDuration: '6s' }} />
                <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-gold-light uppercase font-semibold">
                  A PORTRAIT OF ANR
                </span>
              </motion.div>
              
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white tracking-[0.2em] uppercase leading-tight mb-4 select-none">
                ANR STUDIO
              </h1>
              
              <span className="text-[9px] font-sans tracking-[0.4em] text-neutral-500 uppercase">
                EDITORIAL • FINE ART • CINEMA
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Scene Ticker Telemetry logs */}
      {!loading && (
        <div className="absolute bottom-8 left-12 right-12 z-20 flex justify-between items-center text-[8px] font-mono text-neutral-500 uppercase tracking-widest">
          <div className="flex gap-4">
            <span>INDEX: 0{currentScene} / 08</span>
            <span>SYSTEM: ONLINE</span>
          </div>
          <span className="text-luxury-gold tracking-widest">{sceneText}</span>
        </div>
      )}

    </div>
  )
}
