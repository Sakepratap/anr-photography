import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { MapPin, Film, Calendar, ChevronRight, X, ChevronLeft, Heart } from 'lucide-react'
import Magnetic from './Magnetic'
import SplitText from './SplitText'

export default function SignatureStories() {
  const [selectedStory, setSelectedStory] = useState(null)
  const [activeStep, setActiveStep] = useState(0)

  const desktopContainerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: desktopContainerRef
  })

  // We have 3 stories. On desktop, they fit side-by-side. 
  // Translating from 0 to -55% gives a beautiful horizontal reveal.
  const xTranslate = useTransform(scrollYProgress, [0, 1], ["0%", "-52%"])

  const storiesData = [
    {
      id: 1,
      cover: '/ezgif-184ae461befed86e-jpg/ezgif-frame-200.jpg',
      title: 'A Timeless Wedding',
      location: 'Anantapur, Andhra Pradesh',
      type: 'Heritage Wedding Cinematography',
      desc: 'A celebration of love, family, and unforgettable memories recorded in fine-art details.',
      steps: [
        {
          label: 'Opening Shot',
          src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-001.jpg',
          caption: 'Dawn breaks over the stone carvings of the temple town, setting a majestic stage for the rituals.'
        },
        {
          label: 'Preparation',
          src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-150.jpg',
          caption: 'Intricate silk folds, heavy traditional jewelry, and shared whispers of nervous anticipation.'
        },
        {
          label: 'Main Event',
          src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-100.jpg',
          caption: 'Under the warmth of the sacred fire, vows are sealed for lifetimes as marigold petals rain down.'
        },
        {
          label: 'Emotional Moments',
          src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-080.jpg',
          caption: 'Tears of gratitude and tight embraces from parents as she prepares to step into her new horizon.'
        },
        {
          label: 'Portrait Session',
          src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-140.jpg',
          caption: 'Quiet, cinematic moments away from the crowds, capturing natural intimacy in soft backlight.'
        },
        {
          label: 'Final Memories',
          src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-240.jpg',
          caption: 'A joy-filled sparkler send-off under the starlit sky, ending a day of heritage storytelling.'
        }
      ]
    },
    {
      id: 2,
      cover: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-001.jpg',
      title: 'Heritage Temple Story',
      location: 'Lepakshi Temple Grounds',
      type: 'Bespoke Traditional Film',
      desc: 'Intimate pre-wedding visual documentation amidst timeless sandstone columns and ancient frescos.',
      steps: [
        {
          label: 'Opening Shot',
          src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-001.jpg',
          caption: 'Dawn illuminates the monolithic sandstone pillars, bringing ancient design details to life.'
        },
        {
          label: 'Preparation',
          src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-040.jpg',
          caption: 'Adorning traditional temple attire with gold motifs and adjusting raw handwoven silks.'
        },
        {
          label: 'Main Event',
          src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-080.jpg',
          caption: 'Walking together along the ancient stone corridors, silhouettes framed in arches.'
        },
        {
          label: 'Emotional Moments',
          src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-120.jpg',
          caption: 'Soft glances and quiet laughter echoing in the hollow stone pavilion halls.'
        },
        {
          label: 'Portrait Session',
          src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-180.jpg',
          caption: 'Ethereal portraits captured against the backdrop of historical architectural carvings.'
        },
        {
          label: 'Final Memories',
          src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-220.jpg',
          caption: 'Sun rays piercing through clouds, casting gold outlines on the monumental Nandi sculpture.'
        }
      ]
    },
    {
      id: 3,
      cover: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-001.jpg',
      title: 'Monochrome Editorial',
      location: 'Editorial Studio Room',
      type: 'High-Fashion Portraiture',
      desc: 'Stark shadows, rich textures, and dramatic key lighting capture timeless, bold emotions.',
      steps: [
        {
          label: 'Opening Shot',
          src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-001.jpg',
          caption: 'Dramatic soft shadows drape over the portrait room, isolating form and texture.'
        },
        {
          label: 'Preparation',
          src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-030.jpg',
          caption: 'Applying contrast-ready focus makeup and adjusting structured monochrome designer garments.'
        },
        {
          label: 'Main Event',
          src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-060.jpg',
          caption: 'Deep shadows map contours. The key light isolates expressions in high-contrast brilliance.'
        },
        {
          label: 'Emotional Moments',
          src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-090.jpg',
          caption: 'Raw, unposed captures catching flashes of vulnerability through lens aperture gaps.'
        },
        {
          label: 'Portrait Session',
          src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-120.jpg',
          caption: 'Structured profiles rendered in silver gelatin film tones to immortalize fine details.'
        },
        {
          label: 'Final Memories',
          src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-150.jpg',
          caption: 'Double-exposure profile composites ending the monochromatic film collection.'
        }
      ]
    }
  ]

  const handleNextStep = () => {
    if (!selectedStory) return
    setActiveStep(prev => (prev + 1) % selectedStory.steps.length)
  }

  const handlePrevStep = () => {
    if (!selectedStory) return
    setActiveStep(prev => prev === 0 ? selectedStory.steps.length - 1 : prev - 1)
  }

  return (
    <>
      {/* 1. DESKTOP PINNED HORIZONTAL SCROLL TIMELINE */}
      <section 
        ref={desktopContainerRef} 
        id="signature-stories" 
        className="hidden md:block relative bg-luxury-black-deep border-b border-white/5 h-[280vh]"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
          
          {/* Subtle gold ambient glow */}
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-luxury-gold/5 blur-[130px] rounded-full pointer-events-none" />
          
          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Film className="w-4 h-4 text-luxury-gold" />
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-luxury-gold-light font-semibold">
                Signature Stories
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight uppercase mb-4 flex items-center flex-wrap gap-x-[0.25em]">
              <SplitText text="Every Frame" />
              <span className="gold-gradient-text italic font-serif">Has A Story</span>
            </h2>
            <p className="text-xs sm:text-sm font-sans font-light italic text-neutral-400 tracking-wider">
              Moments fade. Stories remain forever.
            </p>
          </div>

          {/* Horizontal Slide Track */}
          <div className="w-full relative overflow-hidden pl-6 md:pl-24">
            <motion.div 
              style={{ x: xTranslate }} 
              className="flex gap-12 w-[180vw]"
            >
              {storiesData.map((story) => (
                <div
                  key={story.id}
                  onClick={() => {
                    setSelectedStory(story)
                    setActiveStep(0)
                  }}
                  className="w-[30vw] min-w-[360px] shrink-0 glassmorphism border border-white/5 overflow-hidden flex flex-col justify-between group cursor-pointer relative hover:border-luxury-gold/25 transition-all duration-500"
                >
                  {/* Cover Frame */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-white/5">
                    <img 
                      src={story.cover} 
                      alt={story.title} 
                      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 border border-white/10 backdrop-blur-md text-[8px] font-mono text-luxury-gold tracking-widest uppercase">
                      {story.type}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="p-8 text-left flex flex-col grow justify-between">
                    <div>
                      <h4 className="text-xl font-serif font-bold text-white mb-2 leading-tight group-hover:text-luxury-gold transition-colors">
                        {story.title}
                      </h4>
                      <div className="flex items-center gap-1 text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-4">
                        <MapPin className="w-3 h-3 text-luxury-gold/75" />
                        <span>{story.location}</span>
                      </div>
                      <p className="text-[11px] font-sans text-neutral-400 leading-relaxed font-light mb-6">
                        {story.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] font-sans text-luxury-gold uppercase tracking-[0.2em] font-semibold border-t border-white/5 pt-4">
                      <span>Explore Story Flow</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. MOBILE SWIPE-SNAP DISPLAY */}
      <section className="md:hidden py-20 bg-luxury-black-deep relative border-b border-white/5 overflow-hidden">
        <div className="px-6 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Film className="w-4 h-4 text-luxury-gold" />
              <span className="text-[9px] font-sans uppercase tracking-[0.3em] text-luxury-gold-light font-semibold">
                Signature Stories
              </span>
            </div>
            <h2 className="text-3xl font-serif font-bold text-white tracking-tight uppercase flex items-center flex-wrap gap-x-[0.25em]">
              <SplitText text="Every Frame" />
              <span className="gold-gradient-text italic font-serif">Has A Story</span>
            </h2>
          </div>

          <div className="flex overflow-x-auto gap-6 snap-x snap-mandatory scrollbar-none pb-4">
            {storiesData.map((story) => (
              <div
                key={story.id}
                onClick={() => {
                  setSelectedStory(story)
                  setActiveStep(0)
                }}
                className="w-[85vw] shrink-0 snap-center glassmorphism border border-white/5 overflow-hidden flex flex-col justify-between relative"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-white/5">
                  <img src={story.cover} alt={story.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute top-4 left-4 px-2 py-0.5 bg-black/60 border border-white/10 text-[7px] font-mono text-luxury-gold tracking-widest uppercase">
                    {story.type}
                  </div>
                </div>

                <div className="p-6 text-left">
                  <h4 className="text-lg font-serif font-bold text-white mb-2">{story.title}</h4>
                  <p className="text-[10px] font-sans text-neutral-400 mb-4">{story.desc}</p>
                  <div className="text-[8px] font-sans text-luxury-gold uppercase tracking-[0.2em] font-semibold pt-2 border-t border-white/5">
                    Explore Story Flow →
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STORYTELLING FLOW OVERLAY LIGHTBOX */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-md flex flex-col items-center justify-between py-12 px-6"
          >
            {/* Header controls */}
            <div className="w-full max-w-7xl flex items-center justify-between border-b border-white/5 pb-4">
              <div className="text-left">
                <span className="text-[8px] font-mono text-luxury-gold uppercase tracking-widest block mb-0.5">
                  {selectedStory.type}
                </span>
                <h3 className="text-lg md:text-2xl font-serif font-bold text-white uppercase tracking-wider">
                  {selectedStory.title}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedStory(null)}
                className="w-10 h-10 border border-white/10 hover:border-luxury-gold text-neutral-400 hover:text-white rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Active scene projection viewport */}
            <div className="w-full max-w-5xl aspect-[16/9] md:aspect-[21/9] bg-neutral-950 border border-white/5 relative overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  src={selectedStory.steps[activeStep].src}
                  alt={selectedStory.steps[activeStep].label}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              {/* Cinema gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent pointer-events-none" />

              {/* Step indicator tag */}
              <div className="absolute top-6 left-6 px-3 py-1 bg-black/70 border border-white/10 text-[9px] font-mono text-luxury-gold uppercase tracking-widest">
                Scene {activeStep + 1} of {selectedStory.steps.length}: {selectedStory.steps[activeStep].label}
              </div>

              {/* Navigation overlays */}
              <div className="absolute inset-y-0 left-0 w-1/4 flex items-center justify-start pl-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={handlePrevStep}
                  className="w-12 h-12 bg-black/60 border border-white/10 rounded-full flex items-center justify-center text-white hover:border-luxury-gold transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>
              <div className="absolute inset-y-0 right-0 w-1/4 flex items-center justify-end pr-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={handleNextStep}
                  className="w-12 h-12 bg-black/60 border border-white/10 rounded-full flex items-center justify-center text-white hover:border-luxury-gold transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Cinematic subtitle transcript */}
            <div className="w-full max-w-3xl text-center flex flex-col items-center">
              
              <div className="h-12 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-xs sm:text-sm font-sans font-light text-neutral-300 tracking-wide leading-relaxed italic max-w-xl"
                  >
                    "{selectedStory.steps[activeStep].caption}"
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Custom film timeline scrubber dots */}
              <div className="flex gap-2.5 mt-8 items-center justify-center">
                {selectedStory.steps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className="group relative flex items-center justify-center py-2 px-1"
                  >
                    <div className={`h-1 transition-all rounded-full ${
                      idx === activeStep 
                        ? 'w-6 bg-luxury-gold' 
                        : 'w-2 bg-neutral-600 group-hover:bg-neutral-400'
                    }`} />
                  </button>
                ))}
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
