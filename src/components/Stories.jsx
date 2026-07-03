import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Calendar, MapPin, ChevronRight, ChevronLeft } from 'lucide-react'

export default function Stories() {
  const scrollContainerRef = useRef(null)

  const stories = [
    {
      id: 1,
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-200.jpg',
      tag: 'ROYAL HERITAGE',
      title: 'The Palace Legacy at Lepakshi',
      client: 'Siddharth & Shreya',
      location: 'Lepakshi Temple ruins, AP',
      date: 'Dec 2025',
      desc: 'A grand architectural love story documented amidst the majestic 16th-century stone carvings, intricate pillar mandapams, and traditional gold-threaded silk ensembles.'
    },
    {
      id: 2,
      src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-150.jpg',
      tag: 'CINEMATIC ROMANCE',
      title: 'Sunrise Ethereal Silhouette',
      client: 'Rohan & Meera',
      location: 'Gooty Fort Hilltop',
      date: 'Nov 2025',
      desc: 'Capturing dawn-lit editorial portraits and slow-motion film sequences on the historic fort ruins, high above the clouds of Anantapur.'
    },
    {
      id: 3,
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-100.jpg',
      tag: 'FINE ART PORTRAIT',
      title: 'Urban Dusk Odyssey',
      client: 'Karan & Pooja',
      location: 'Studio & Skylines',
      date: 'Oct 2025',
      desc: 'High-fashion dusk styling, creative lighting rigs, and dynamic long-exposure flares combined to craft a modern, high-contrast wedding storybook.'
    }
  ]

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.75 : scrollLeft + clientWidth * 0.75
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' })
    }
  }

  return (
    <section id="stories" className="py-24 bg-luxury-black-deep relative border-b border-white/5 overflow-hidden">
      {/* Aesthetic grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100px_100px] opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-luxury-gold" />
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-luxury-gold-light font-semibold">
                Cine-Narratives
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight uppercase">
              Featured Wedding <span className="gold-gradient-text italic font-serif">Stories</span>
            </h2>
          </div>
          
          {/* Scroll controllers */}
          <div className="flex gap-3">
            <button 
              onClick={() => scroll('left')}
              className="p-3 border border-white/10 hover:border-luxury-gold text-neutral-400 hover:text-white transition-all bg-black/45 rounded-none"
              aria-label="Scroll left stories"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-3 border border-white/10 hover:border-luxury-gold text-neutral-400 hover:text-white transition-all bg-black/45 rounded-none"
              aria-label="Scroll right stories"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stories Horizontal Shelf Container */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto no-scrollbar pb-10 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none' }}
        >
          {stories.map((story) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="min-w-[85vw] md:min-w-[45vw] lg:min-w-[30vw] snap-start glassmorphism border border-white/5 overflow-hidden flex flex-col justify-between group cursor-pointer relative"
            >
              {/* Image Frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-white/5">
                <img 
                  src={story.src} 
                  alt={story.title} 
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Story tag overlay */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 border border-white/10 backdrop-blur-md text-[8px] font-mono text-luxury-gold tracking-widest uppercase">
                  {story.tag}
                </div>
              </div>

              {/* Story Details Card */}
              <div className="p-8 flex flex-col justify-between grow">
                <div>
                  {/* Client title */}
                  <h4 className="text-xl font-serif font-bold text-white mb-2 leading-tight group-hover:text-luxury-gold transition-colors">
                    {story.client}
                  </h4>
                  
                  {/* Story title */}
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-4">
                    {story.title}
                  </span>
                  
                  {/* Description */}
                  <p className="text-[11px] font-sans text-neutral-400 leading-relaxed font-light mb-6">
                    {story.desc}
                  </p>
                </div>

                {/* Card footer details */}
                <div className="flex items-center justify-between border-t border-white/5 pt-4 text-[9px] font-mono text-neutral-500 uppercase tracking-wider">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-luxury-gold/75" />
                    <span>{story.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-luxury-gold/75" />
                    <span>{story.date}</span>
                  </div>
                </div>
              </div>

              {/* Ambient glass border glows */}
              <div className="absolute inset-0 border border-transparent group-hover:border-luxury-gold/20 transition-all pointer-events-none" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
