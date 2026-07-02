import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCw, Aperture, Layers } from 'lucide-react'

export default function CinematicScroll() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const [imagesSeq1, setImagesSeq1] = useState([])
  const [imagesSeq2, setImagesSeq2] = useState([])
  const [imagesSeq3, setImagesSeq3] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadProgress, setLoadProgress] = useState(0)
  
  const [activePhase, setActivePhase] = useState(1)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [startPreload, setStartPreload] = useState(false)
  const [triggerFlash, setTriggerFlash] = useState(false)

  const totalFramesPerSeq = 300
  const step = 4

  // Intersection Observer to delay loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartPreload(true)
          observer.disconnect()
        }
      },
      { rootMargin: '300px' }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Preload images
  useEffect(() => {
    if (!startPreload) return

    let isMounted = true
    const seq1List = []
    const seq2List = []
    const seq3List = []
    
    const framesToLoad = []
    for (let i = 1; i <= totalFramesPerSeq; i += step) {
      framesToLoad.push(i)
    }

    const totalImagesToLoad = framesToLoad.length * 3
    let loadedCount = 0

    const checkAllLoaded = () => {
      if (loadedCount === totalImagesToLoad && isMounted) {
        setImagesSeq1(seq1List.filter(Boolean))
        setImagesSeq2(seq2List.filter(Boolean))
        setImagesSeq3(seq3List.filter(Boolean))
        setLoading(false)
      }
    }

    const loadSequence = (dirName, list) => {
      framesToLoad.forEach((frameIdx, idx) => {
        const img = new Image()
        const frameNum = String(frameIdx).padStart(3, '0')
        img.src = `/${dirName}/ezgif-frame-${frameNum}.jpg`
        
        img.onload = () => {
          if (!isMounted) return
          list[idx] = img
          loadedCount++
          setLoadProgress(Math.round((loadedCount / totalImagesToLoad) * 100))
          checkAllLoaded()
        }
        
        img.onerror = () => {
          if (!isMounted) return
          loadedCount++
          setLoadProgress(Math.round((loadedCount / totalImagesToLoad) * 100))
          checkAllLoaded()
        }
      })
    }

    loadSequence('ezgif-184ae461befed86e-jpg', seq1List)
    loadSequence('ezgif-1c939b8f7e90d3a4-jpg', seq2List)
    loadSequence('ezgif-1f7c7185c54b2afa-jpg', seq3List)

    return () => {
      isMounted = false
    }
  }, [startPreload])

  // Drawing and scroll handling
  useEffect(() => {
    if (loading || imagesSeq1.length === 0 || imagesSeq2.length === 0 || imagesSeq3.length === 0) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    canvas.width = 1920
    canvas.height = 1080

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

    drawFrame(imagesSeq1[0])

    const handleScroll = () => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const scrollHeight = container.scrollHeight
      const viewportHeight = window.innerHeight

      const scrolled = -rect.top
      const maxScroll = scrollHeight - viewportHeight

      if (maxScroll <= 0) return

      let progress = scrolled / maxScroll
      progress = Math.max(0, Math.min(1, progress))
      setScrollProgress(progress)

      // Trigger fullscreen camera flash at the click moment (near the end of sequence 3)
      if (progress > 0.96) {
        setTriggerFlash(true)
      } else {
        setTriggerFlash(false)
      }

      let targetImg = null

      if (progress < 0.33) {
        setActivePhase(1)
        const subProgress = progress / 0.33
        const idx = Math.min(imagesSeq1.length - 1, Math.floor(subProgress * imagesSeq1.length))
        targetImg = imagesSeq1[idx]
      } else if (progress < 0.66) {
        setActivePhase(2)
        const subProgress = (progress - 0.33) / 0.33
        const idx = Math.min(imagesSeq2.length - 1, Math.floor(subProgress * imagesSeq2.length))
        targetImg = imagesSeq2[idx]
      } else {
        setActivePhase(3)
        const subProgress = (progress - 0.66) / 0.34
        const idx = Math.min(imagesSeq3.length - 1, Math.floor(subProgress * imagesSeq3.length))
        targetImg = imagesSeq3[idx]
      }

      if (targetImg) {
        requestAnimationFrame(() => drawFrame(targetImg))
      }
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [loading, imagesSeq1, imagesSeq2, imagesSeq3])

  const phaseDetails = {
    1: {
      step: "01 / ASSEMBLY",
      title: "Assembly of Light Vectors",
      icon: <Layers className="w-5 h-5 text-luxury-gold" />,
      desc: "Calibrating the studio. Golden dust particles and abstract geometric outlines form the optics canvas."
    },
    2: {
      step: "02 / ORBIT",
      title: "Rotational Mechanical Calibration",
      icon: <RotateCw className="w-5 h-5 text-luxury-gold" />,
      desc: "A 360° inspection of the DSLR body. Analyzing lens barrel alignment and floating glass focus components."
    },
    3: {
      step: "03 / CAPTURE",
      title: "The Artist Aiming the Lens",
      icon: <Aperture className="w-5 h-5 text-luxury-gold" />,
      desc: "The photographer lifts the optical chassis, matches the focus grid, and freezes the poetry of light."
    }
  }

  const currentPhase = phaseDetails[activePhase]

  return (
    <div 
      ref={containerRef}
      className="relative h-[450vh] bg-luxury-black-deep border-y border-white/5"
    >
      {/* Sticky Frame Viewer Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Preloader Overlay */}
        <AnimatePresence>
          {(!startPreload || loading) && (
            <motion.div 
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-luxury-black-deep/95 backdrop-blur-xl"
            >
              <div className="text-center max-w-xs">
                <span className="font-serif text-3xl font-light tracking-[0.2em] text-luxury-gold gold-gradient-text block mb-4">
                  ANR STUDIO
                </span>
                
                {!startPreload ? (
                  <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-500 block">
                    Scroll down to load timeline...
                  </span>
                ) : (
                  <>
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 block mb-6">
                      Preloading 3D Timeline...
                    </span>
                    <div className="w-48 h-[2px] bg-neutral-800 relative overflow-hidden rounded-full mx-auto">
                      <motion.div 
                        className="absolute top-0 left-0 h-full bg-luxury-gold"
                        style={{ width: `${loadProgress}%` }}
                      />
                    </div>
                    <span className="text-xs font-sans text-luxury-gold/80 block mt-2 font-semibold">
                      {loadProgress}%
                    </span>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fullscreen Camera Flash Overlay Effect */}
        <AnimatePresence>
          {triggerFlash && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute inset-0 bg-white z-30 pointer-events-none mix-blend-screen"
            />
          )}
        </AnimatePresence>

        {/* The Storytelling Canvas */}
        <canvas 
          ref={canvasRef} 
          className="w-full h-full object-cover transition-opacity duration-700 opacity-90"
        />

        {/* Floating cinematic overlay box */}
        <div className="absolute left-6 md:left-12 bottom-12 md:bottom-20 z-10 max-w-sm md:max-w-md w-full px-4 pointer-events-none">
          <AnimatePresence mode="wait">
            {!loading && (
              <motion.div
                key={activePhase}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="glassmorphism p-8 rounded-none border border-white/10 shadow-luxury-glow"
              >
                <div className="flex items-center gap-3 mb-3">
                  {currentPhase.icon}
                  <span className="text-[9px] font-mono tracking-[0.25em] text-luxury-gold font-bold">
                    {currentPhase.step}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-3">
                  {currentPhase.title}
                </h3>
                <p className="text-xs font-sans text-neutral-400 leading-relaxed font-light">
                  {currentPhase.desc}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* HUD coordinates ticker */}
        <div className="absolute right-6 md:right-12 top-24 z-10 pointer-events-none text-right hidden md:block">
          {!loading && (
            <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest bg-black/40 px-3 py-1.5 border border-white/5 backdrop-blur-md">
              TL: {(scrollProgress * 100).toFixed(1)}% • SEQ: {activePhase} / 3
            </div>
          )}
        </div>

        {/* Cinematic Step Progress dots */}
        <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-10 pointer-events-none">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center justify-end gap-3 group">
              <span className={`text-[8px] font-mono transition-opacity duration-300 ${
                activePhase === num ? 'text-luxury-gold opacity-100' : 'text-neutral-600 opacity-0'
              }`}>
                0{num}
              </span>
              <div 
                className={`w-2.5 h-2.5 border transition-all duration-300 rounded-none ${
                  activePhase === num 
                    ? 'border-luxury-gold bg-luxury-gold shadow-luxury-glow'
                    : 'border-neutral-700 bg-transparent'
                }`}
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
