import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0) // -1 for left, 1 for right

  const reviews = [
    {
      id: 1,
      name: "Siddharth & Ananya",
      event: "Palace Wedding",
      location: "Lepakshi Temple Grounds",
      stars: 5,
      quote: "ANR Photography turned our wedding into an editorial film. The way they composed the lighting against the Veerabhadra pillars was sheer artistry. They didn't just document the day—they captured the heartbeat of the moment.",
      specs: "Canon EOS R5 • 85mm f/1.4"
    },
    {
      id: 2,
      name: "Elena Rostova",
      event: "Fashion Campaign",
      location: "Melrose Ave Studio",
      stars: 5,
      quote: "Working with ANR was a masterclass in visual precision. The dedication to light and depth, combined with their custom color grading, gave our brand's campaign a premium editorial style that exceeded all expectations.",
      specs: "Phase One IQ4 • 100mm Macro"
    },
    {
      id: 3,
      name: "Vikram & Pooja",
      event: "Cinematic Pre-Wedding",
      location: "Gooty Fort Cliffs",
      stars: 5,
      quote: "The drone odyssey shots they captured of us at Gooty Fort are spectacular. The integration of high-altitude telemetry coordinates and cinematic color grading makes it feel like an opening scene of a historical movie.",
      specs: "DJI Inspire 3 • 24mm f/2.8"
    }
  ]

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      filter: 'blur(5px)'
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      filter: 'blur(5px)',
      transition: {
        duration: 0.4,
        ease: 'easeIn'
      }
    })
  }

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1))
  }

  const handlePrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))
  }

  const active = reviews[currentIndex]

  return (
    <section id="testimonials" className="py-32 relative bg-luxury-black-deep overflow-hidden border-b border-white/5">
      {/* Ambient Light Leak */}
      <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-luxury-gold/2 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-luxury-gold block mb-4">
            Client Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight uppercase mb-6">
            Words of <span className="gold-gradient-text italic font-serif">Appreciation</span>
          </h2>
          <div className="w-16 h-[1px] bg-luxury-gold/20 mx-auto" />
        </div>

        {/* Testimonial slider shell */}
        <div className="glassmorphism p-10 md:p-16 border border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[380px] shadow-luxury-glow">
          
          {/* Corner Decors */}
          <div className="absolute top-6 left-6 w-3 h-3 border-t border-l border-white/15" />
          <div className="absolute top-6 right-6 w-3 h-3 border-t border-r border-white/15" />
          <div className="absolute bottom-6 left-6 w-3 h-3 border-b border-l border-white/15" />
          <div className="absolute bottom-6 right-6 w-3 h-3 border-b border-r border-white/15" />

          {/* Quote icon watermark */}
          <Quote className="absolute top-10 right-10 w-24 h-24 text-white/2 pointer-events-none" />

          {/* Sliding Content Container */}
          <div className="relative flex-1 flex flex-col justify-center my-6 min-h-[160px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex flex-col gap-6"
              >
                {/* Stars Rating */}
                <div className="flex gap-1 items-center justify-center md:justify-start">
                  {Array.from({ length: active.stars }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-lg md:text-2xl font-serif font-light text-neutral-200 leading-relaxed italic text-center md:text-left">
                  "{active.quote}"
                </p>

                {/* Event details */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-white/5 pt-6 mt-4">
                  <div className="text-center md:text-left">
                    <span className="font-serif text-lg font-bold text-white block">
                      {active.name}
                    </span>
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-luxury-gold mt-1 block">
                      {active.event} • {active.location}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest self-center md:self-end">
                    {active.specs}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-10">
            {/* Index Counter */}
            <div className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">
              REVIEWS: 0{currentIndex + 1} / 0{reviews.length}
            </div>

            {/* Next/Prev Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="p-3 border border-white/5 bg-white/5 hover:border-luxury-gold hover:text-luxury-gold hover:bg-luxury-gold/5 transition-all text-white rounded-none"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 border border-white/5 bg-white/5 hover:border-luxury-gold hover:text-luxury-gold hover:bg-luxury-gold/5 transition-all text-white rounded-none"
                aria-label="Next Review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
