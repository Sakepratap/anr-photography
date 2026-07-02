import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Maximize2, Search, Cpu, Play } from 'lucide-react'

function PortfolioCard({ item, categories, onClick }) {
  const [currentSrc, setCurrentSrc] = useState(item.src)
  const [isHovered, setIsHovered] = useState(false)
  const animInterval = useRef(null)

  useEffect(() => {
    if (isHovered) {
      let frame = 1
      const startFrame = item.sequenceStart || 1
      const endFrame = item.sequenceEnd || 90
      const step = 3

      animInterval.current = setInterval(() => {
        frame = frame + step
        if (frame > (endFrame - startFrame)) {
          frame = 1
        }
        const frameIdx = startFrame + frame
        const frameNum = String(frameIdx).padStart(3, '0')
        setCurrentSrc(`/${item.dirName}/ezgif-frame-${frameNum}.jpg`)
      }, 70)
    } else {
      if (animInterval.current) {
        clearInterval(animInterval.current)
      }
      setCurrentSrc(item.src)
    }

    return () => {
      if (animInterval.current) {
        clearInterval(animInterval.current)
      }
    }
  }, [isHovered, item])

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className={`break-inside-avoid mb-8 group relative ${item.aspect} bg-neutral-900 border border-white/5 overflow-hidden cursor-pointer shadow-lg`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <img
        src={currentSrc}
        alt={item.title}
        className="w-full h-full object-cover transition-all duration-500 group-hover:blur-[1px]"
      />

      <div className="absolute top-4 right-4 z-10 p-2 bg-black/60 border border-white/10 rounded-full text-white opacity-60 group-hover:opacity-100 group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all">
        <Play className="w-3 h-3 fill-current translate-x-0.5" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6" />

      <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
        <span className="text-[8px] font-sans uppercase tracking-[0.25em] text-luxury-gold mb-1">
          {categories.find(c => c.id === item.category)?.name}
        </span>
        <h4 className="text-lg font-serif font-bold text-white mb-2 leading-tight">
          {item.title}
        </h4>
        <p className="text-[11px] font-sans text-neutral-400 line-clamp-2 mb-4 font-light leading-relaxed">
          {item.description}
        </p>
        <div className="flex items-center justify-between text-[9px] font-sans text-neutral-500 font-light border-t border-white/10 pt-4">
          <span>{item.specs}</span>
          <Maximize2 className="w-3.5 h-3.5 text-luxury-gold/80" />
        </div>
      </div>

      <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [searchStatus, setSearchStatus] = useState('')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  
  // Infinite scroll states
  const [visibleCount, setVisibleCount] = useState(6)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const loadMoreRef = useRef(null)

  const categories = [
    { id: 'all', name: 'All Collections' },
    { id: 'fashion', name: 'Editorial & Fashion' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'fineart', name: 'Fine Art' }
  ]

  const items = [
    {
      id: 1,
      title: 'The Director',
      category: 'fashion',
      dirName: 'ezgif-1f7c7185c54b2afa-jpg',
      src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-001.jpg',
      sequenceStart: 1,
      sequenceEnd: 90,
      aspect: 'aspect-[4/5]',
      specs: '85mm • f/1.4 • 1/250s • ISO 100',
      description: 'Studio portrait of photographer aiming the DSLR lens, showcasing high-key portraiture style.'
    },
    {
      id: 2,
      title: 'Precision Optics I',
      category: 'commercial',
      dirName: 'ezgif-1c939b8f7e90d3a4-jpg',
      src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-001.jpg',
      sequenceStart: 1,
      sequenceEnd: 90,
      aspect: 'aspect-[16/9]',
      specs: '50mm Macro • f/2.8 • 1/160s • ISO 200',
      description: 'Commercial studio product shot of a DSLR camera lens detailing the physical mechanisms.'
    },
    {
      id: 3,
      title: 'Atmospheric Lens Flare',
      category: 'fineart',
      dirName: 'ezgif-184ae461befed86e-jpg',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-001.jpg',
      sequenceStart: 1,
      sequenceEnd: 90,
      aspect: 'aspect-[1/1]',
      specs: '35mm • f/1.2 • 1/8000s • ISO 50',
      description: 'Abstract visual art capturing geometric frames and golden dust particles floating in bright lens rays.'
    },
    {
      id: 4,
      title: 'The Cinematic Aim',
      category: 'fashion',
      dirName: 'ezgif-1f7c7185c54b2afa-jpg',
      src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-060.jpg',
      sequenceStart: 60,
      sequenceEnd: 150,
      aspect: 'aspect-[3/4]',
      specs: '85mm • f/1.4 • 1/200s • ISO 160',
      description: 'Focus pull shot showing depth of field from camera lens to photographer profile.'
    },
    {
      id: 5,
      title: 'Orbit Capture',
      category: 'commercial',
      dirName: 'ezgif-1c939b8f7e90d3a4-jpg',
      src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-080.jpg',
      sequenceStart: 80,
      sequenceEnd: 170,
      aspect: 'aspect-[16/10]',
      specs: '100mm Macro • f/4.0 • 1/200s • ISO 100',
      description: 'Rotational macro shoot of DSLR camera body suspension.'
    },
    {
      id: 6,
      title: 'Photon Dance',
      category: 'fineart',
      dirName: 'ezgif-184ae461befed86e-jpg',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-100.jpg',
      sequenceStart: 100,
      sequenceEnd: 190,
      aspect: 'aspect-[4/3]',
      specs: '50mm • f/1.8 • 1/500s • ISO 400',
      description: 'Ethereal composition of light reflections refracting through optical glass prisms.'
    },
    {
      id: 7,
      title: 'Studio Silhouette',
      category: 'fashion',
      dirName: 'ezgif-1f7c7185c54b2afa-jpg',
      src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-150.jpg',
      sequenceStart: 150,
      sequenceEnd: 240,
      aspect: 'aspect-[9/16]',
      specs: '135mm • f/2.0 • 1/400s • ISO 125',
      description: 'Editorial fashion portrait featuring white studio blazer lighting details.'
    },
    {
      id: 8,
      title: 'Optics Orbit II',
      category: 'commercial',
      dirName: 'ezgif-1c939b8f7e90d3a4-jpg',
      src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-180.jpg',
      sequenceStart: 180,
      sequenceEnd: 270,
      aspect: 'aspect-[5/4]',
      specs: '90mm • f/5.6 • 1/125s • ISO 100',
      description: 'High-end corporate commercial campaign capturing optical precision mechanics.'
    },
    {
      id: 9,
      title: 'Celestial Gold',
      category: 'fineart',
      dirName: 'ezgif-184ae461befed86e-jpg',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-200.jpg',
      sequenceStart: 200,
      sequenceEnd: 290,
      aspect: 'aspect-[1/1]',
      specs: '24mm • f/8.0 • 1/1000s • ISO 200',
      description: 'Stardust textures and bokeh circles creating a luxury dark luxury design layout.'
    }
  ]

  // Filter & Search logic
  const getFilteredItems = () => {
    let result = items

    if (filter !== 'all') {
      result = result.filter(item => item.category === filter)
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase()
      result = result.filter(item => {
        const matchesCamera = (q.includes('camera') || q.includes('lens') || q.includes('optics') || q.includes('macro') || q.includes('body')) && item.category === 'commercial'
        const matchesPhotographer = (q.includes('director') || q.includes('suit') || q.includes('blazer') || q.includes('photographer') || q.includes('aim') || q.includes('man')) && item.category === 'fashion'
        const matchesLight = (q.includes('light') || q.includes('flare') || q.includes('prism') || q.includes('particle') || q.includes('bokeh') || q.includes('gold')) && item.category === 'fineart'
        
        const matchesText = item.title.toLowerCase().includes(q) || 
                            item.description.toLowerCase().includes(q) ||
                            item.specs.toLowerCase().includes(q)
        
        return matchesCamera || matchesPhotographer || matchesLight || matchesText
      })
    }

    return result
  }

  const filteredItems = getFilteredItems()
  const displayItems = filteredItems.slice(0, visibleCount)

  // 1. Intersection Observer for Infinite Scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isLoadingMore && visibleCount < filteredItems.length) {
          setIsLoadingMore(true)
          
          // Simulate loading telemetry latency
          setTimeout(() => {
            setVisibleCount((prev) => Math.min(prev + 3, filteredItems.length))
            setIsLoadingMore(false)
          }, 1200)
        }
      },
      { rootMargin: '100px' }
    )

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current)
    }

    return () => observer.disconnect()
  }, [isLoadingMore, visibleCount, filteredItems.length])

  // Reset infinite scroll count when filter or query changes
  useEffect(() => {
    setVisibleCount(6)
  }, [filter, searchQuery])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setIsSearching(true)
    setSearchStatus('Compiling semantic matches...')

    const statuses = [
      'Scanning pixel coefficients...',
      'Matching depth parameters...',
      'Displaying matching collections...'
    ]
    let statusIdx = 0

    const timer = setInterval(() => {
      if (statusIdx < statuses.length) {
        setSearchStatus(statuses[statusIdx])
        statusIdx++
      } else {
        clearInterval(timer)
        setIsSearching(false)
      }
    }, 400)
  }

  const handlePrev = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === 0 ? displayItems.length - 1 : prev - 1))
  }

  const handleNext = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === displayItems.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="portfolio" className="py-32 bg-luxury-black relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div>
            <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-luxury-gold block mb-4">
              Featured Gallery
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
              Selected Collections
            </h2>
          </div>

          {/* AI Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative w-full lg:max-w-md flex items-center">
            <Search className="absolute left-4 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder='Search gallery with AI (e.g. "macro lens", "light flare")...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-16 py-3.5 bg-neutral-900/60 border border-white/10 text-white rounded-none focus:outline-none focus:border-luxury-gold transition-colors font-sans text-xs tracking-wide placeholder-neutral-500 backdrop-blur-md"
            />
            <button
              type="submit"
              className="absolute right-2 px-3 py-1.5 bg-luxury-gold text-luxury-black text-[9px] font-sans font-bold uppercase tracking-wider hover:bg-white transition-colors"
            >
              Analyze
            </button>
          </form>
        </div>

        {/* Filters bar */}
        <div className="flex justify-between items-center border-b border-white/5 pb-6 mb-12">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-sans transition-all duration-300 ${
                  filter === cat.id
                    ? 'text-luxury-gold border-b-2 border-luxury-gold font-bold'
                    : 'text-neutral-400 hover:text-white border-b-2 border-transparent'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* AI Status */}
          <AnimatePresence>
            {isSearching && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-[10px] font-mono text-luxury-gold"
              >
                <Cpu className="w-3.5 h-3.5 animate-spin" />
                <span>{searchStatus}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Gallery Viewport */}
        <div className="relative">
          {/* AI Scanning overlay */}
          <AnimatePresence>
            {isSearching && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 pointer-events-none bg-luxury-gold/5 flex flex-col justify-between"
              >
                <motion.div
                  className="w-full h-[2px] bg-gradient-to-r from-transparent via-luxury-gold to-transparent shadow-[0_0_15px_#D4AF37]"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  style={{ position: 'absolute' }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Masonry Layout */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
            <AnimatePresence mode="popLayout">
              {displayItems.map((item, idx) => (
                <PortfolioCard
                  key={item.id}
                  item={item}
                  categories={categories}
                  onClick={() => setLightboxIndex(idx)}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Target for Infinite Scroll Intersect */}
          {visibleCount < filteredItems.length && (
            <div ref={loadMoreRef} className="w-full py-12 flex justify-center">
              <AnimatePresence>
                {isLoadingMore && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="glassmorphism py-4 px-8 border border-white/5 flex items-center gap-3"
                  >
                    <div className="w-4.5 h-4.5 border-2 border-luxury-gold/20 border-t-luxury-gold rounded-full animate-spin" />
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                      Syncing database coordinates...
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* End of results label */}
          {visibleCount >= filteredItems.length && filteredItems.length > 0 && (
            <div className="w-full py-8 text-center text-[8px] font-sans uppercase tracking-[0.25em] text-neutral-600">
              — All Visual Collections Compiled —
            </div>
          )}

          {/* Empty fallback */}
          {displayItems.length === 0 && !isSearching && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-neutral-900/10 border border-white/5 flex flex-col items-center gap-4"
            >
              <Cpu className="w-10 h-10 text-neutral-700" />
              <div>
                <span className="text-xs font-sans uppercase tracking-[0.25em] text-neutral-500 block mb-1">
                  No matches compiled
                </span>
                <p className="text-[10px] font-sans text-neutral-600 max-w-xs">
                  Try searching other keywords like "lens", "light", "director" or clear the search.
                </p>
              </div>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 border border-white/10 text-[9px] font-sans uppercase tracking-[0.15em] hover:border-luxury-gold transition-colors text-neutral-400 hover:text-white"
                >
                  Reset AI Engine
                </button>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && displayItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/98 backdrop-blur-md flex flex-col justify-between p-6 md:p-10 select-none"
            onClick={() => setLightboxIndex(null)}
          >
            <div className="flex justify-between items-center w-full z-10">
              <div className="flex flex-col">
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-luxury-gold">
                  ANR Photography Portfolio
                </span>
                <span className="font-serif text-lg font-bold text-white mt-1">
                  {displayItems[lightboxIndex].title}
                </span>
              </div>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-3 bg-white/5 hover:bg-luxury-gold hover:text-luxury-black transition-colors rounded-full text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center max-h-[70vh] md:max-h-[80vh] my-4">
              <button
                onClick={handlePrev}
                className="absolute left-0 md:left-4 p-4 bg-black/50 border border-white/5 hover:border-luxury-gold/50 hover:bg-luxury-gold/10 hover:text-luxury-gold transition-all text-white z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.div
                key={displayItems[lightboxIndex].id}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-full max-h-full object-contain shadow-2xl border border-white/5"
              >
                <img
                  src={displayItems[lightboxIndex].src}
                  alt={displayItems[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] md:max-h-[78vh] object-contain"
                />
              </motion.div>

              <button
                onClick={handleNext}
                className="absolute right-0 md:right-4 p-4 bg-black/50 border border-white/5 hover:border-luxury-gold/50 hover:bg-luxury-gold/10 hover:text-luxury-gold transition-all text-white z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white/5 pt-6 w-full z-10">
              <p className="text-xs font-sans text-neutral-400 text-center md:text-left max-w-xl font-light">
                {displayItems[lightboxIndex].description}
              </p>
              <div className="px-5 py-2 border border-luxury-gold/20 bg-luxury-gold/5 rounded-full text-xs font-sans text-luxury-gold font-semibold tracking-wider">
                {displayItems[lightboxIndex].specs}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
