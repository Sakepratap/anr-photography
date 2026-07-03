import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Aperture } from 'lucide-react'

export default function LoadingScreen({ onFinished }) {
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const duration = 2000 // 2 seconds loader
    const intervalTime = 20
    const step = 100 / (duration / intervalTime)

    const timer = setInterval(() => {
      setPercent((prev) => {
        const next = prev + step
        if (next >= 100) {
          clearInterval(timer)
          setTimeout(() => {
            onFinished()
          }, 400)
          return 100
        }
        return next
      })
    }, intervalTime)

    return () => clearInterval(timer)
  }, [onFinished])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-[300] bg-luxury-black-deep flex flex-col items-center justify-center select-none"
    >
      <div className="text-center max-w-sm px-8">
        
        {/* Animated lens logo */}
        <motion.div
          initial={{ rotate: -45, scale: 0.9, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex justify-center"
        >
          <div className="p-4 border border-white/5 bg-white/5 relative">
            <Aperture className="w-8 h-8 text-luxury-gold animate-spin-slow" />
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-luxury-gold/50" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-luxury-gold/50" />
          </div>
        </motion.div>

        {/* Title reveal */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl font-serif font-bold text-white tracking-[0.2em] mb-2 uppercase"
        >
          ANR PHOTOGRAPHY
        </motion.h1>

        {/* Subtitle reveal */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[8px] font-sans uppercase tracking-[0.35em] text-neutral-400 mb-8"
        >
          One Place For All Creative Works
        </motion.p>

        {/* Numeric progress percentage */}
        <div className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase mb-4">
          PRELOADING ENGINE [ {Math.round(percent)}% ]
        </div>

        {/* Loading bar progress tracker */}
        <div className="w-48 h-[1px] bg-neutral-800 relative mx-auto overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-luxury-gold"
            style={{ width: `${percent}%` }}
          />
        </div>

      </div>
    </motion.div>
  )
}
