import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navigation, ShieldAlert, Cpu, Eye, Compass, Volume2 } from 'lucide-react'

export default function DroneFlight() {
  const [activeStop, setActiveStop] = useState('lepakshi')
  const [telemetry, setTelemetry] = useState({
    altitude: 180,
    speed: 24,
    battery: 88,
    signal: 94
  })

  const landmarks = {
    lepakshi: {
      name: 'Lepakshi Temple',
      sub: 'Veerabhadra Architecture',
      coords: '13.8016° N, 77.8147° E',
      alt: 180,
      speed: 22,
      wind: '8.4 knots NW',
      description: 'Cinematic drone flight circling the famous hanging pillar and massive stone Nandi bull. Sculptured pillars cast long structural shadows during late golden hour.',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-001.jpg'
    },
    gooty: {
      name: 'Gooty Fort Hilltop',
      sub: '15th Century Fortress',
      coords: '15.1187° N, 77.6329° E',
      alt: 310,
      speed: 34,
      wind: '14.2 knots W',
      description: 'High-altitude flight track traversing the rugged stone walls perched on the granite hills of Gooty. Capturing dramatic craggy elevations.',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-100.jpg'
    },
    penukonda: {
      name: 'Penukonda Fort',
      sub: 'Gagan Mahal Palace',
      coords: '14.0845° N, 77.5925° E',
      alt: 215,
      speed: 26,
      wind: '6.1 knots N',
      description: 'Slow-glide flyover above the architectural arches of the royal court of Gagan Mahal, capturing detailed brick vault elevations.',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-200.jpg'
    },
    iskcon: {
      name: 'ISKCON Temple Anantapur',
      sub: 'Radha Parthasarathi Temple',
      coords: '14.6752° N, 77.6094° E',
      alt: 120,
      speed: 18,
      wind: '4.8 knots NE',
      description: 'Stabilized gimbal crawl mapping the gorgeous multi-tiered dome structure representing an ornate horse chariot. Soft morning fog diffusion.',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-300.jpg'
    }
  }

  // Fluctuate telemetry values to simulate live drone mechanics
  useEffect(() => {
    const interval = setInterval(() => {
      const stop = landmarks[activeStop]
      setTelemetry({
        altitude: stop.alt + Math.floor((Math.random() - 0.5) * 4),
        speed: stop.speed + Math.floor((Math.random() - 0.5) * 2),
        battery: Math.max(20, telemetry.battery - (Math.random() > 0.8 ? 1 : 0)),
        signal: 95 + Math.floor((Math.random() - 0.5) * 3)
      })
    }, 1200)
    return () => clearInterval(interval)
  }, [activeStop, telemetry.battery])

  const active = landmarks[activeStop]

  // HUD brackets reveal variants
  const hudVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    show: { 
      scale: 1, 
      opacity: 1, 
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } 
    }
  }

  return (
    <section className="py-32 relative bg-luxury-black-deep overflow-hidden border-b border-white/5">
      {/* Target coordinates grids */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Header */}
        <div className="mb-20 text-center md:text-left">
          <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-luxury-gold block mb-4">
            Cinematic Aerials
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
            Anantapur Drone Odyssey
          </h2>
        </div>

        {/* Fullscreen Showcase layout */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
        >
          
          {/* Telemetry Dashboard Console (8 cols) */}
          <motion.div 
            variants={hudVariants}
            className="lg:col-span-8 p-4 bg-black/90 border border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[480px] shadow-luxury-glow"
          >
            
            {/* Viewfinder Target Lock Corners */}
            <div className="absolute top-6 left-6 w-6 h-[1px] bg-luxury-gold/50" />
            <div className="absolute top-6 left-6 w-[1px] h-6 bg-luxury-gold/50" />
            <div className="absolute top-6 right-6 w-6 h-[1px] bg-luxury-gold/50" />
            <div className="absolute top-6 right-6 w-[1px] h-6 bg-luxury-gold/50" />
            <div className="absolute bottom-6 left-6 w-6 h-[1px] bg-luxury-gold/50" />
            <div className="absolute bottom-6 left-6 w-[1px] h-6 bg-luxury-gold/50" />
            <div className="absolute bottom-6 right-6 w-6 h-[1px] bg-luxury-gold/50" />
            <div className="absolute bottom-6 right-6 w-[1px] h-6 bg-luxury-gold/50" />

            {/* Flight HUD Overlay */}
            <div className="flex justify-between items-start z-10 p-4">
              <div className="flex items-center gap-4 bg-black/75 px-4 py-2 border border-white/5">
                <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping" />
                <span className="text-[10px] font-mono tracking-widest text-neutral-300 uppercase">
                  GIMBAL FEED // LIVE
                </span>
              </div>

              {/* Status Metrics */}
              <div className="flex gap-6 text-[10px] font-mono text-neutral-400">
                <div className="flex flex-col items-end">
                  <span className="text-neutral-600">BATTERY</span>
                  <span className="text-luxury-gold font-bold">{telemetry.battery}%</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-neutral-600">SIGNAL</span>
                  <span className="text-white font-bold">{telemetry.signal} dBm</span>
                </div>
              </div>
            </div>

            {/* Central Video Viewport with target coordinates grid overlay */}
            <div className="relative w-full aspect-video overflow-hidden border border-white/5 bg-neutral-950 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStop}
                  src={active.src}
                  alt={active.name}
                  initial={{ scale: 1.05, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.65 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Center Scope target */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-luxury-gold/30 w-24 h-24 flex items-center justify-center pointer-events-none">
                <div className="w-2 h-2 bg-luxury-gold/60 rounded-full animate-ping" />
                <div className="absolute inset-x-0 h-[1px] bg-luxury-gold/20" />
                <div className="absolute inset-y-0 w-[1px] bg-luxury-gold/20" />
              </div>

              {/* Angle scale ticks */}
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-[9px] font-mono text-neutral-500 flex flex-col gap-4 pointer-events-none">
                <span>+30°</span>
                <span>+15°</span>
                <span className="text-luxury-gold">--- 0°</span>
                <span>-15°</span>
                <span>-30°</span>
              </div>
            </div>

            {/* Bottom HUD Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 p-4 z-10 border-t border-white/5 mt-4">
              <div className="flex gap-8 text-[11px] font-mono text-neutral-300">
                <div>
                  <span className="text-neutral-500 block text-[9px]">ALTITUDE</span>
                  <span className="text-white font-bold text-sm">{telemetry.altitude}m</span> AGL
                </div>
                <div>
                  <span className="text-neutral-500 block text-[9px]">VELOCITY</span>
                  <span className="text-white font-bold text-sm">{telemetry.speed}</span> km/h
                </div>
                <div>
                  <span className="text-neutral-500 block text-[9px]">COORDINATES</span>
                  <span className="text-white font-semibold text-xs tracking-wider">{active.coords}</span>
                </div>
              </div>

              {/* Compass Indicator */}
              <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
                <Compass className="w-4 h-4 text-luxury-gold animate-spin" style={{ animationDuration: '20s' }} />
                <span>WIND: {active.wind}</span>
              </div>
            </div>

          </motion.div>

          {/* Controls & Storytelling Panel (4 cols) */}
          <motion.div 
            variants={hudVariants}
            className="lg:col-span-4 flex flex-col gap-4 justify-between"
          >
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-serif font-bold text-white mb-2 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-luxury-gold" />
                Flight Track stops
              </h3>

              {Object.entries(landmarks).map(([key, stop]) => (
                <button
                  key={key}
                  onClick={() => setActiveStop(key)}
                  className={`p-5 text-left border transition-all duration-300 relative group flex justify-between items-center ${
                    activeStop === key
                      ? 'border-luxury-gold bg-luxury-gold/5'
                      : 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10'
                  }`}
                >
                  <div>
                    <span className="text-[8px] font-sans uppercase tracking-[0.25em] text-neutral-500 block mb-1">
                      {stop.sub}
                    </span>
                    <h4 className={`text-md font-serif font-bold transition-colors ${
                      activeStop === key ? 'text-luxury-gold-light' : 'text-white'
                    }`}>
                      {stop.name}
                    </h4>
                  </div>
                  <Eye className={`w-4 h-4 transition-colors ${
                    activeStop === key ? 'text-luxury-gold' : 'text-neutral-500 group-hover:text-white'
                  }`} />

                  {/* Active highlight side line */}
                  {activeStop === key && (
                    <div className="absolute right-0 top-0 h-full w-[3px] bg-luxury-gold" />
                  )}
                </button>
              ))}
            </div>

            {/* Storytelling Logging Card */}
            <div className="glassmorphism p-6 rounded-none border border-white/5 mt-4">
              <span className="text-[8px] font-sans uppercase tracking-[0.25em] text-luxury-gold block mb-2">
                Flight Logging Story
              </span>
              <p className="text-xs font-sans font-light leading-relaxed text-neutral-400">
                {active.description}
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
