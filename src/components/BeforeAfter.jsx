import React, { useState, useRef, useEffect } from 'react'
import { Sparkles, Eye, Camera, Check } from 'lucide-react'

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50) // Percentage (0-100)
  const [preset, setPreset] = useState('palace') // palace, sunset, monochrome
  const containerRef = useRef(null)
  const isDragging = useRef(false)

  const presets = {
    palace: {
      name: "Palace Gold",
      lut: "Rec.709 Palace Gold v4",
      camera: "Canon EOS R5 • C-Log 3",
      rawStyle: { filter: 'saturate(0.4) contrast(0.65) brightness(1.05) sepia(0.08)' },
      gradeStyle: { filter: 'saturate(1.25) contrast(1.12) sepia(0.15) brightness(0.95)' }
    },
    sunset: {
      name: "Sunset Glow",
      lut: "Portra Warm Sunset v2",
      camera: "Canon EOS R5 • C-Log 3",
      rawStyle: { filter: 'saturate(0.35) contrast(0.6) brightness(1.08) sepia(0.05)' },
      gradeStyle: { filter: 'saturate(1.4) contrast(1.08) brightness(0.95) sepia(0.22) hue-rotate(-12deg)' }
    },
    monochrome: {
      name: "Monochrome Noir",
      lut: "Tri-X 400 Monochrome",
      camera: "Canon EOS R5 • C-Log 3",
      rawStyle: { filter: 'grayscale(0.7) contrast(0.6) brightness(1.05)' },
      gradeStyle: { filter: 'grayscale(1.0) contrast(1.35) brightness(0.88)' }
    }
  }

  const handleMove = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(position)
  }

  const handleTouchMove = (e) => {
    if (!isDragging.current) return
    handleMove(e.touches[0].clientX)
  }

  const handleMouseMove = (e) => {
    if (!isDragging.current) return
    handleMove(e.clientX)
  }

  useEffect(() => {
    const handleMouseUp = () => {
      isDragging.current = false
    }
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('touchend', handleMouseUp)

    return () => {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('touchend', handleMouseUp)
    }
  }, [])

  const active = presets[preset]

  return (
    <section className="py-32 relative bg-luxury-black overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Header with Preset Toggles */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div>
            <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-luxury-gold block mb-4">
              Post-Production Quality
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
              Before / After Showcase
            </h2>
          </div>

          {/* Preset buttons */}
          <div className="flex bg-neutral-900/60 border border-white/5 p-1 rounded-none max-w-fit backdrop-blur-md">
            {Object.entries(presets).map(([key, data]) => (
              <button
                key={key}
                onClick={() => setPreset(key)}
                className={`px-4 py-2 text-[9px] uppercase tracking-widest font-sans transition-all rounded-none ${
                  preset === key
                    ? 'bg-luxury-gold text-luxury-black font-bold'
                    : 'text-neutral-400 hover:text-white hover:bg-white/3'
                }`}
              >
                {data.name}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Comparison Slider */}
        <div 
          ref={containerRef}
          className="relative aspect-[16/9] w-full max-w-5xl mx-auto bg-neutral-900 border border-white/10 select-none overflow-hidden cursor-ew-resize"
          onMouseDown={() => { isDragging.current = true }}
          onTouchStart={() => { isDragging.current = true }}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          {/* AFTER Image (Background) */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-001.jpg" 
              alt="Luxury Color Grade"
              className="w-full h-full object-cover pointer-events-none"
              style={active.gradeStyle}
            />
            {/* After Tag */}
            <div className="absolute bottom-6 right-6 px-4 py-2 bg-black/60 border border-luxury-gold/20 backdrop-blur-md text-[10px] font-sans font-semibold uppercase tracking-widest text-luxury-gold pointer-events-none flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Graded: {active.name}
            </div>
          </div>

          {/* BEFORE Image (Clipped Overlay) */}
          <div 
            className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
            style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
          >
            <img 
              src="/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-001.jpg" 
              alt="RAW Sensor Capture"
              className="w-full h-full object-cover pointer-events-none"
              style={active.rawStyle}
            />
            {/* Before Tag */}
            <div className="absolute bottom-6 left-6 px-4 py-2 bg-black/60 border border-white/10 backdrop-blur-md text-[10px] font-sans font-semibold uppercase tracking-widest text-neutral-400 pointer-events-none flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" />
              Flat RAW Sensor
            </div>
          </div>

          {/* Drag Handle Divider Line */}
          <div 
            className="absolute top-0 bottom-0 w-[1px] bg-luxury-gold/50 shadow-[0_0_10px_#D4AF37] pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Handle Grip Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-luxury-black border border-luxury-gold rounded-full flex items-center justify-center shadow-luxury-glow hover:scale-105 transition-transform pointer-events-none z-10">
              <div className="flex gap-0.5 text-luxury-gold font-light font-sans text-xs">
                <span>&lsaquo;</span>
                <span>&rsaquo;</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sub Telemetry Info */}
        <div className="flex justify-between max-w-5xl mx-auto items-center mt-6 text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
          <span>Camera Profile: {active.camera}</span>
          <span>LUT Workspace: {active.lut}</span>
          <span>Color Space: Rec.709 Wide Gamut</span>
        </div>
      </div>
    </section>
  )
}
