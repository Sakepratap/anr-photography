import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Play, RefreshCw, Cpu, Layers, Upload, ImageIcon, Check } from 'lucide-react'
import Magnetic from './Magnetic'

export default function AIWeddingPreview() {
  const [style, setStyle] = useState('royal')
  const [location, setLocation] = useState('lepakshi')
  const [lighting, setLighting] = useState('golden')
  const [mood, setMood] = useState('cinematic')
  const [status, setStatus] = useState('idle') // idle, compiling, finished
  const [progressLog, setProgressLog] = useState('')
  const [progressVal, setProgressVal] = useState(0)
  
  // Local File Upload states
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedFile(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) {
      setSelectedFile(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  const triggerUploadClick = () => {
    fileInputRef.current.click()
  }

  // Mock compiled image pool mapping
  const getCompiledResult = () => {
    if (style === 'royal' || location === 'lepakshi') {
      return {
        src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-001.jpg',
        title: 'Royal Wedding Render',
        details: '85mm • f/1.4 • 1/250s • ISO 100 • Style: Royal_Gold_Interpolated',
        description: 'Simulated high-end royal portraiture. Face coordinates mapped successfully against golden sandstone architectures.'
      }
    } else if (style === 'traditional') {
      return {
        src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-060.jpg',
        title: 'Traditional Garland Capture',
        details: '50mm • f/1.2 • 1/160s • ISO 400 • Style: Heritage_Warm_Grain',
        description: 'Atmospheric depth of field, warm grain, and analog film color grade tailored for cultural heritage ceremonies.'
      }
    } else if (style === 'destination') {
      return {
        src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-200.jpg',
        title: 'Destination Cliffside Ritual',
        details: '24mm • f/4.0 • 1/500s • ISO 100 • Style: Destination_Seaside_Log',
        description: 'High-altitude panoramic composite. Face vectors blended with structural ocean/mountain telemetry.'
      }
    } else {
      return {
        src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-080.jpg',
        title: 'Cinematic Ballroom Frame',
        details: '135mm • f/1.8 • 1/320s • ISO 64 • Style: Monochromatic_HighContrast',
        description: 'Bespoke high-contrast studio session utilizing physical key lighting and dramatic backlight diffusion.'
      }
    }
  }

  const handleCompile = () => {
    if (!previewUrl) {
      alert("Please upload a portrait image first to run style interpolation.")
      return
    }

    setStatus('compiling')
    setProgressVal(0)
    
    const logs = [
      'Calibrating custom lens properties...',
      'Adapting golden hour ambient light leaks...',
      'Applying heritage analog color grade...',
      'Calibrating depth of field details...',
      'Synthesizing film grain textures...',
      'Rendering editorial frame preview...'
    ]

    let currentLogIdx = 0
    setProgressLog(logs[0])

    const interval = setInterval(() => {
      setProgressVal((prev) => {
        const next = prev + 5
        if (next % 20 === 0 && currentLogIdx < logs.length - 1) {
          currentLogIdx++
          setProgressLog(logs[currentLogIdx])
        }
        if (next >= 100) {
          clearInterval(interval)
          setStatus('finished')
        }
        return next
      })
    }, 150)
  }

  const resetSimulator = () => {
    setStatus('idle')
    setSelectedFile(null)
    setPreviewUrl(null)
  }

  const result = getCompiledResult()

  return (
    <section className="py-32 relative bg-luxury-black border-y border-white/5">
      <div className="absolute top-[10%] right-[10%] w-[35rem] h-[35rem] bg-luxury-gold/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-luxury-gold block mb-4">
            Creative Simulator
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
            Exhibition Frame Simulator
          </h2>
          <p className="text-sm font-sans font-light tracking-[0.08em] text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Select a wedding theme and upload a portrait. Experience how luxury lighting, custom color grades, and fine-art framing styles enhance the composition of your portraits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Inputs Panel (5 cols) */}
          <div className="lg:col-span-5 p-8 md:p-10 glassmorphism flex flex-col justify-between">
            <div className="flex flex-col gap-6">
              <h3 className="text-xl font-serif font-bold text-white mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-luxury-gold" />
                Configure Aesthetics
              </h3>

              {/* Upload UI Box */}
              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                  Upload Portrait Image
                </label>
                
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden" 
                />

                <div 
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={triggerUploadClick}
                  className="border border-dashed border-white/10 hover:border-luxury-gold/40 bg-white/3 hover:bg-luxury-gold/2 transition-all p-6 text-center cursor-pointer flex flex-col items-center justify-center gap-3 relative min-h-[140px]"
                >
                  {previewUrl ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 rounded-full border border-luxury-gold overflow-hidden">
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[10px] font-sans text-luxury-gold flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> Portrait Loaded
                      </span>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-6 h-6 text-neutral-500 group-hover:text-luxury-gold" />
                      <div>
                        <span className="text-[11px] font-sans font-medium text-neutral-300 block">
                          Click or drag face photo
                        </span>
                        <span className="text-[9px] font-sans text-neutral-500 block mt-1">
                          PNG, JPG up to 10MB
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Wedding Style Selector */}
              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                  Wedding Style Template
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'royal', label: 'Royal Wedding' },
                    { id: 'traditional', label: 'Traditional' },
                    { id: 'destination', label: 'Destination' },
                    { id: 'cinematic', label: 'Cinematic Film' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setStyle(item.id)}
                      className={`py-3 text-[10px] font-sans uppercase tracking-wider border transition-all ${
                        style === item.id
                          ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-semibold'
                          : 'border-white/5 bg-white/5 text-neutral-400 hover:text-white hover:border-white/10'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Coordinates */}
              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                  Exhibition Location
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="px-4 py-3 bg-luxury-black border border-white/10 text-white focus:outline-none focus:border-luxury-gold font-sans text-xs cursor-pointer"
                >
                  <option value="lepakshi">Lepakshi Temple Grounds</option>
                  <option value="gooty">Gooty Hills Cliffside</option>
                  <option value="woods">Whispering Pine Woods</option>
                  <option value="ballroom">Grand Ballroom Studio</option>
                </select>
              </div>

              {/* Lighting */}
              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                  Lighting Atmosphere
                </label>
                <select
                  value={lighting}
                  onChange={(e) => setLighting(e.target.value)}
                  className="px-4 py-3 bg-luxury-black border border-white/10 text-white focus:outline-none focus:border-luxury-gold font-sans text-xs cursor-pointer"
                >
                  <option value="golden">Golden Hour Backlight</option>
                  <option value="twilight">Twilight Blue Hour</option>
                  <option value="cinematic">Cinematic Volumetric Spots</option>
                  <option value="candle">Warm Candlelit Glow</option>
                </select>
              </div>

              {/* Mood */}
              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                  Color Grade Preset
                </label>
                <select
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  className="px-4 py-3 bg-luxury-black border border-white/10 text-white focus:outline-none focus:border-luxury-gold font-sans text-xs cursor-pointer"
                >
                  <option value="cinematic">Cinematic Contrast</option>
                  <option value="romantic">Warm Soft Romance</option>
                  <option value="editorial">Desaturated Editorial</option>
                  <option value="classic">Timeless Monochrome</option>
                </select>
              </div>
            </div>

            <div className="flex flex-row justify-start mt-6">
              <Magnetic>
                <button
                  onClick={handleCompile}
                  disabled={status === 'compiling'}
                  className="group relative text-[10px] font-sans uppercase tracking-[0.25em] font-bold text-white py-2"
                >
                  <span>{status === 'compiling' ? 'Rendering Frame...' : 'Render Frame'}</span>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-gold origin-left scale-x-100 group-hover:scale-x-75 transition-transform duration-300" />
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Render Output Console (7 cols) */}
          <div className="lg:col-span-7 p-2 bg-neutral-950 border border-white/5 relative min-h-[400px] flex items-center justify-center overflow-hidden">
            
            <AnimatePresence mode="wait">
              {status === 'idle' && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center p-8 flex flex-col items-center gap-4 w-full h-full justify-center"
                >
                  {previewUrl ? (
                    <div className="relative w-72 h-72 rounded-full border border-white/10 overflow-hidden flex items-center justify-center bg-neutral-900">
                      <img src={previewUrl} alt="Face Upload" className="w-full h-full object-cover opacity-50" />
                      {/* Viewfinder scanner telemetry inside circle */}
                      <div className="absolute inset-4 border border-white/10 rounded-full" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-[9px] font-mono tracking-widest text-neutral-400 bg-black/60 px-3 py-1 border border-white/5 uppercase">
                          Face Loaded
                        </span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Cpu className="w-12 h-12 text-neutral-700 animate-pulse" />
                      <div>
                        <span className="text-xs font-sans uppercase tracking-[0.25em] text-neutral-500 block mb-1">
                          Simulation Engine Awaiting Image
                        </span>
                        <p className="text-[10px] font-sans text-neutral-600 max-w-xs mx-auto">
                          Upload a photo on the left, choose your styles, and click compile to simulate render coordinates.
                        </p>
                      </div>
                    </>
                  )}
                </motion.div>
              )}

              {status === 'compiling' && (
                <motion.div
                  key="compiling"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col items-center justify-center p-12 text-center"
                >
                  {/* Digital Grid Matrix */}
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                  
                  {/* Scanning sweep line */}
                  <motion.div 
                    className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-luxury-gold to-transparent shadow-[0_0_15px_#D4AF37]"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  />

                  <div className="z-10 max-w-xs flex flex-col items-center">
                    {previewUrl && (
                      <div className="w-24 h-24 rounded-full border border-luxury-gold overflow-hidden mb-6 relative">
                        <img src={previewUrl} alt="Scanning" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-luxury-gold/20 animate-pulse" />
                      </div>
                    )}
                    <Layers className="w-8 h-8 text-luxury-gold mb-4 animate-bounce" />
                    
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-luxury-gold mb-2 font-semibold">
                      Neural Engine Compiling Style
                    </span>
                    
                    <p className="text-[11px] font-sans text-neutral-400 mb-6 h-8 flex items-center justify-center">
                      {progressLog}
                    </p>

                    <div className="w-48 h-[2px] bg-neutral-800 relative rounded-full overflow-hidden mb-2">
                      <div className="absolute left-0 top-0 h-full bg-luxury-gold" style={{ width: `${progressVal}%` }} />
                    </div>
                    
                    <span className="text-xs font-sans text-neutral-500">
                      {progressVal}%
                    </span>
                  </div>
                </motion.div>
              )}

              {status === 'finished' && (
                <motion.div
                  key="finished"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col justify-between"
                >
                  {/* Render Image with Scope widescreen look */}
                  <div className="relative aspect-[21/9] w-full overflow-hidden bg-neutral-900 border-b border-white/5">
                    <img
                      src={result.src}
                      alt={result.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                    
                    {/* Telemetry Tag */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-luxury-gold/20 text-[8px] font-sans uppercase tracking-widest text-luxury-gold">
                      Interpolation Complete • {progressVal}% Match Accuracy
                    </div>
                  </div>

                  {/* Render Metadata */}
                  <div className="p-8 flex flex-col justify-between flex-1 gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <h4 className="text-2xl font-serif font-bold text-white">
                          {result.title}
                        </h4>
                        <span className="text-[10px] font-sans text-luxury-gold/85 font-semibold bg-luxury-gold/5 border border-luxury-gold/15 px-3 py-1 rounded-full uppercase tracking-wider">
                          {style} style
                        </span>
                      </div>
                      <p className="text-xs font-sans text-neutral-400 font-light leading-relaxed mb-4">
                        {result.description}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-white/5 pt-4">
                      <span className="text-[10px] font-sans text-neutral-500 font-light">
                        {result.details}
                      </span>
                      <button
                        onClick={resetSimulator}
                        className="flex items-center gap-1.5 px-4 py-2 border border-white/10 hover:border-luxury-gold text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors"
                      >
                        <RefreshCw className="w-3 h-3" />
                        Reset Scanner
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
