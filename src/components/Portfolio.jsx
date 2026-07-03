import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Maximize2, Compass, Play, Eye } from 'lucide-react'
import Magnetic from './Magnetic'
import SplitText from './SplitText'

export default function Portfolio() {
  const [filter, setFilter] = useState('all')
  const [activeStoryIdx, setActiveStoryIdx] = useState(0)
  const [activeSceneIdxMap, setActiveSceneIdxMap] = useState({}) // track active scene per story ID
  const [lightboxData, setLightboxData] = useState(null) // { story, activeScene }
  
  const categories = [
    { id: 'all', name: 'All Exhibitions' },
    { id: 'weddings', name: 'Weddings' },
    { id: 'pre-weddings', name: 'Pre-Weddings' },
    { id: 'cinematic-films', name: 'Cinematic Films' },
    { id: 'drone-stories', name: 'Drone Stories' },
    { id: 'couple-portraits', name: 'Couple Portraits' },
    { id: 'commercial', name: 'Commercial Work' }
  ]

  // Immersive curated storytelling items
  const stories = [
    {
      id: 1,
      category: 'weddings',
      title: 'The Palace Legacy at Lepakshi',
      client: 'Siddharth & Shreya',
      location: 'Lepakshi Heritage Temple, AP',
      desc: 'A grand heritage wedding documented amidst the majestic 16th-century stone carvings, intricate mandapam pillars, and traditional gold-threaded silk silhouettes.',
      scenes: [
        { title: 'The Royal Veil', src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-200.jpg', specs: '85mm • f/1.4 • 1/250s • ISO 100' },
        { title: 'Mandapam Fire', src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-100.jpg', specs: '50mm • f/1.2 • 1/160s • ISO 200' },
        { title: 'The Grand Entrance', src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-050.jpg', specs: '35mm • f/1.8 • 1/200s • ISO 400' }
      ]
    },
    {
      id: 2,
      category: 'pre-weddings',
      title: 'Ethereal Hilltop Sunset',
      client: 'Rohan & Meera',
      location: 'Gooty Fort Ruins',
      desc: 'Cinematic pre-wedding silhouettes captured at sunset on the historic hill fort ruins, framing shared smiles against golden flares.',
      scenes: [
        { title: 'Dusk Silhouette', src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-150.jpg', specs: '35mm • f/1.2 • 1/8000s • ISO 50' },
        { title: 'Golden Apertures', src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-080.jpg', specs: '50mm • f/1.4 • 1/4000s • ISO 100' },
        { title: 'The Silhouette Walk', src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-060.jpg', specs: '85mm • f/2.0 • 1/1000s • ISO 160' }
      ]
    },
    {
      id: 3,
      category: 'drone-stories',
      title: 'Horizons of Anantapur',
      client: 'ANR Drone Chronicles',
      location: 'Regional Skylines, India',
      desc: 'Aerial fine-art visual topography documenting regional landscapes, stone lakes, and ancient structures via custom drone flight patterns.',
      scenes: [
        { title: 'Skyline Rise', src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-280.jpg', specs: '24mm • f/4.0 • 1/800s • ISO 100' },
        { title: 'Refraction Lake', src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-120.jpg', specs: '28mm • f/5.6 • 1/500s • ISO 100' },
        { title: 'Fort Outline', src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-015.jpg', specs: '24mm • f/4.0 • 1/1000s • ISO 100' }
      ]
    },
    {
      id: 4,
      category: 'commercial',
      title: 'Optics & Shadow-Play',
      client: 'Zeiss & Sony Campaign',
      location: 'ANR Studio headquarters',
      desc: 'High-contrast commercial lookbook capturing camera chassis geometries, lens flare reflections, and dynamic studio shadows.',
      scenes: [
        { title: 'Lens Mechanisms', src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-010.jpg', specs: '50mm Macro • f/2.8 • 1/160s • ISO 200' },
        { title: 'Chassis Orbit', src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-190.jpg', specs: '100mm Macro • f/4.0 • 1/200s • ISO 100' },
        { title: 'White Blazer Silhouette', src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-140.jpg', specs: '85mm • f/1.4 • 1/250s • ISO 100' }
      ]
    },
    {
      id: 5,
      category: 'couple-portraits',
      title: 'Fashion-Forward Coupling',
      client: 'Karan & Pooja',
      location: 'ANR Creative Gardens',
      desc: 'Modern, high-fashion portraits captured at twilight utilizing external strobe setups and long-exposure lens flare trails.',
      scenes: [
        { title: 'Sunset Glare', src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-070.jpg', specs: '85mm • f/1.8 • 1/500s • ISO 100' },
        { title: 'Walk of Light', src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-160.jpg', specs: '50mm • f/1.2 • 1/800s • ISO 100' },
        { title: 'The Reflection', src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-210.jpg', specs: '35mm • f/2.0 • 1/250s • ISO 100' }
      ]
    },
    {
      id: 6,
      category: 'cinematic-films',
      title: 'Fine-Art Motion Frame pulls',
      client: 'ANR Cine Collections',
      location: 'Lepakshi & Fort Hills',
      desc: 'Curated 16:9 cinematic crop stills representing core transitions, visual focus locks, and character emotions from ANR wedding films.',
      scenes: [
        { title: 'Focus Lock Pull', src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-050.jpg', specs: '85mm Cine • T/1.5 • 1/50s • ISO 400' },
        { title: 'Wide Landscape Ascent', src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-110.jpg', specs: '24mm Cine • T/2.8 • 1/50s • ISO 200' },
        { title: 'Camera Check Stagger', src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-005.jpg', specs: '50mm Cine • T/1.5 • 1/50s • ISO 320' }
      ]
    }
  ]

  const filteredStories = filter === 'all' 
    ? stories 
    : stories.filter(s => s.category === filter)

  // Lightbox keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxData) return
      if (e.key === 'Escape') setLightboxData(null)
      if (e.key === 'ArrowRight') handleLightboxNext()
      if (e.key === 'ArrowLeft') handleLightboxPrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxData])

  const handleLightboxNext = () => {
    if (!lightboxData) return
    const nextIdx = (lightboxData.sceneIdx + 1) % lightboxData.story.scenes.length
    setLightboxData({
      ...lightboxData,
      sceneIdx: nextIdx
    })
  }

  const handleLightboxPrev = () => {
    if (!lightboxData) return
    const prevIdx = lightboxData.sceneIdx === 0 
      ? lightboxData.story.scenes.length - 1 
      : lightboxData.sceneIdx - 1
    setLightboxData({
      ...lightboxData,
      sceneIdx: prevIdx
    })
  }

  return (
    <section id="portfolio" className="min-h-screen py-24 bg-luxury-black relative border-b border-white/5 overflow-hidden flex flex-col justify-start">
      
      {/* Immersive background highlights */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-luxury-gold/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 relative grow flex flex-col">
        
        {/* Category Selector Navigation (Floating Luxury Pill) */}
        <div className="flex flex-col items-center mb-20">
          <div className="flex items-center gap-2 mb-4">
            <Compass className="w-4 h-4 text-luxury-gold animate-spin-slow" />
            <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-luxury-gold-light font-semibold">
              Fine-Art Galleries
            </span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight uppercase mb-8 flex items-center flex-wrap gap-x-[0.25em]">
            <SplitText text="The Exhibition" />
            <span className="gold-gradient-text italic font-serif">Hall</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-3 p-1.5 glassmorphism border border-white/5 rounded-full max-w-4xl backdrop-blur-xl">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-5 py-2.5 text-[9px] font-sans uppercase tracking-[0.2em] font-semibold transition-all rounded-full ${
                  filter === cat.id 
                    ? 'bg-luxury-gold text-luxury-black shadow-luxury-glow'
                    : 'text-neutral-400 hover:text-white bg-transparent'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Curator Stories vertical layout - Large photography pieces */}
        <div className="flex flex-col gap-32">
          {filteredStories.map((story, storyIdx) => {
            const currentSceneIdx = activeSceneIdxMap[story.id] || 0
            const activeScene = story.scenes[currentSceneIdx]

            return (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[70vh]"
              >
                
                {/* Left Side: Curated story narrative columns (4 cols) */}
                <div className="lg:col-span-5 text-left flex flex-col items-start justify-center order-2 lg:order-1">
                  <span className="text-[8px] font-mono text-luxury-gold uppercase tracking-[0.35em] mb-4 block font-semibold">
                    EXHIBIT 0{story.id} // {story.category.toUpperCase().replace('-', ' ')}
                  </span>
                  
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight uppercase leading-tight mb-4 group-hover:text-luxury-gold transition-colors">
                    {story.title}
                  </h3>
                  
                  <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-6">
                    CLIENT: <span className="text-white font-sans">{story.client}</span> • LOCATION: <span className="text-white font-sans">{story.location}</span>
                  </div>

                  <p className="text-xs sm:text-sm font-sans font-light text-neutral-400 leading-relaxed mb-8 max-w-md">
                    {story.desc}
                  </p>

                  {/* Scene Navigation Timeline steps (Wipe swapping image on click) */}
                  <div className="flex flex-col gap-3 w-full mb-8">
                    <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block border-b border-white/5 pb-2">
                      Visual Narrative Steps
                    </span>
                    {story.scenes.map((scene, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveSceneIdxMap(prev => ({
                            ...prev,
                            [story.id]: idx
                          }))
                        }}
                        className="flex items-center justify-between text-left group w-full transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`text-[9px] font-mono ${
                            currentSceneIdx === idx ? 'text-luxury-gold font-bold' : 'text-neutral-500'
                          }`}>
                            0{idx + 1}
                          </span>
                          <span className={`text-[11px] font-sans uppercase tracking-[0.15em] ${
                            currentSceneIdx === idx ? 'text-white font-semibold pl-1' : 'text-neutral-400 group-hover:text-white'
                          } transition-all`}>
                            {scene.title}
                          </span>
                        </div>
                        <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
                          {scene.specs.split(' • ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Open in Lightbox button */}
                  <Magnetic>
                    <button
                      onClick={() => setLightboxData({ story, sceneIdx: currentSceneIdx })}
                      className="flex items-center gap-2.5 px-6 py-3 border border-white/10 hover:border-luxury-gold text-[10px] font-sans uppercase tracking-[0.2em] text-neutral-400 hover:text-white bg-transparent transition-all rounded-none font-bold shadow-sm"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Enter Exhibition
                    </button>
                  </Magnetic>
                </div>

                {/* Right Side: Large edge-to-edge frame showcasing the photography piece (7 cols) */}
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <div 
                    onClick={() => setLightboxData({ story, sceneIdx: currentSceneIdx })}
                    className="relative aspect-[16/10] bg-neutral-950 overflow-hidden cursor-pointer group glassmorphism border border-white/5"
                  >
                    
                    {/* Parallax Image Render */}
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeScene.src}
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.8, ease: 'easeInOut' }}
                        src={activeScene.src}
                        alt={activeScene.title}
                        className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </AnimatePresence>

                    {/* Ambient light gradient layer */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 opacity-60 group-hover:opacity-80 transition-opacity" />

                    {/* Frame detail metadata */}
                    <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between z-10 text-[9px] font-mono text-neutral-400 uppercase tracking-widest pointer-events-none">
                      <span>{activeScene.title}</span>
                      <span className="text-luxury-gold">{activeScene.specs}</span>
                    </div>

                    {/* Corner decorators to look like a gallery art piece */}
                    <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-white/25 group-hover:border-luxury-gold/50 transition-colors" />
                    <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-white/25 group-hover:border-luxury-gold/50 transition-colors" />
                  </div>
                </div>

              </motion.div>
            )
          })}
        </div>

      </div>

      {/* curate Fullscreen Lightbox Experience */}
      <AnimatePresence>
        {lightboxData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/98 flex flex-col justify-between p-6 md:p-12 backdrop-blur-md"
          >
            
            {/* Lightbox Header */}
            <div className="flex items-center justify-between w-full text-white">
              <div className="text-left font-mono">
                <span className="text-[9px] text-luxury-gold uppercase tracking-[0.25em] block">
                  ANR EXHIBITION // STORYBOOK
                </span>
                <span className="text-xs uppercase tracking-widest text-neutral-300">
                  {lightboxData.story.title}
                </span>
              </div>
              
              {/* Close Button */}
              <button 
                onClick={() => setLightboxData(null)}
                className="p-3 border border-white/10 hover:border-luxury-gold text-neutral-400 hover:text-white bg-black/40 transition-all rounded-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Immersive Image Canvas */}
            <div className="grow w-full flex items-center justify-center relative my-8">
              
              {/* Left Arrow */}
              <button
                onClick={handleLightboxPrev}
                className="absolute left-4 z-10 p-4 border border-white/5 hover:border-luxury-gold bg-black/50 text-neutral-400 hover:text-white transition-all rounded-none"
                aria-label="Previous scene"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="w-full max-w-5xl aspect-[16/10] overflow-hidden bg-neutral-900 border border-white/5 flex items-center justify-center relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={lightboxData.story.scenes[lightboxData.sceneIdx].src}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.5 }}
                    src={lightboxData.story.scenes[lightboxData.sceneIdx].src}
                    alt={lightboxData.story.scenes[lightboxData.sceneIdx].title}
                    className="w-full h-full object-contain"
                  />
                </AnimatePresence>

                {/* Specs overlay */}
                <div className="absolute bottom-4 left-6 px-3 py-1.5 bg-black/75 border border-white/5 font-mono text-[9px] text-luxury-gold tracking-widest uppercase">
                  {lightboxData.story.scenes[lightboxData.sceneIdx].specs}
                </div>
              </div>

              {/* Right Arrow */}
              <button
                onClick={handleLightboxNext}
                className="absolute right-4 z-10 p-4 border border-white/5 hover:border-luxury-gold bg-black/50 text-neutral-400 hover:text-white transition-all rounded-none"
                aria-label="Next scene"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            </div>

            {/* Lightbox Footer Details */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 font-mono text-[9px] text-neutral-500 uppercase tracking-widest border-t border-white/5 pt-4">
              <div>
                SCENE: <span className="text-white">{lightboxData.story.scenes[lightboxData.sceneIdx].title}</span> [ {lightboxData.sceneIdx + 1} / {lightboxData.story.scenes.length} ]
              </div>
              <div className="text-neutral-500">
                USE ARROW KEYS FOR CINEMATIC NAVIGATION • CLICK ESC TO LEAVE
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  )
}
