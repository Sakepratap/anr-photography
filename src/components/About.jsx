import React from 'react'
import { motion } from 'framer-motion'
import { Eye, Shield, Users, Heart } from 'lucide-react'

export default function About() {
  const stats = [
    { value: '500+', label: 'Projects Completed' },
    { value: '1,000+', label: 'Happy Clients' },
    { value: '100,000+', label: 'Memories Captured' },
    { value: '10+', label: 'Creative Services' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section id="about" className="min-h-screen py-24 bg-luxury-black-deep relative border-b border-white/5 overflow-hidden flex items-center">
      
      {/* Decorative background visual lights */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center"
        >
          
          {/* Left Side: Photographer portrait / cinematic studio footage (5 cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-5 relative w-full flex items-center justify-center">
            
            {/* Museum-style luxury portrait frame */}
            <div className="relative group aspect-[3/4] w-full max-w-sm bg-neutral-900 border border-white/5 overflow-hidden shadow-luxury-glow">
              <img 
                src="/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-085.jpg" 
                alt="Lead Photographer focusing details"
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1200ms] ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              {/* Telemetry metadata overlay */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center text-[8px] font-mono text-neutral-400 uppercase tracking-widest bg-black/75 px-4 py-2 border border-white/5 backdrop-blur-sm">
                <span>ARTIST PROFILE</span>
                <span className="text-luxury-gold">ANR // LEAD</span>
              </div>
            </div>

            {/* Premium Gold Frame offsets */}
            <div className="absolute top-0 left-0 lg:-top-4 lg:-left-4 w-12 h-12 border-t border-l border-luxury-gold/40 pointer-events-none" />
            <div className="absolute bottom-0 right-0 lg:-bottom-4 lg:-right-4 w-12 h-12 border-b border-r border-luxury-gold/40 pointer-events-none" />

          </motion.div>

          {/* Right Side: Editorial Storytelling Content (7 cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-7 text-left flex flex-col justify-center">
            
            {/* Section Header */}
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-4 h-4 text-luxury-gold" />
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-luxury-gold-light font-semibold">
                Behind Every Frame
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight uppercase mb-4 leading-tight">
              Photography is <span className="gold-gradient-text italic font-serif">not about cameras</span>
            </h2>
            <p className="text-xs sm:text-sm font-sans font-light italic text-neutral-400 leading-relaxed mb-10 max-w-xl border-l border-luxury-gold/20 pl-4">
              It is about emotions, memories, and stories that last forever.
            </p>

            {/* Immersive Brand Story columns */}
            <div className="flex flex-col gap-6 text-neutral-300 font-sans font-light leading-relaxed text-xs sm:text-sm max-w-xl mb-12">
              <div>
                <span className="text-[10px] font-mono text-luxury-gold uppercase tracking-[0.3em] block mb-1 font-semibold">
                  ANR PHOTOGRAPHY
                </span>
                <span className="text-white font-serif italic text-md block mb-3 font-semibold">
                  One Place For All Creative Works
                </span>
                We don't simply capture photographs. We preserve emotions, document celebrations, and create timeless visual stories.
              </div>
              <div>
                Every wedding, every smile, every glance, every memory deserves to be remembered beautifully.
              </div>
            </div>

            {/* Statistics grid panel */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
              {stats.map((stat, idx) => (
                <div 
                  key={idx} 
                  className="glassmorphism p-5 border border-white/5 text-center flex flex-col gap-1.5 hover:border-luxury-gold/15 transition-all"
                >
                  <span className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight block">
                    {stat.value}
                  </span>
                  <span className="text-[8px] sm:text-[9px] font-sans uppercase tracking-widest text-neutral-400 font-light leading-relaxed">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

          </motion.div>

        </motion.div>

      </div>
    </section>
  )
}
