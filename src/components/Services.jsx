import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Sparkles, Film, Heart, Compass, Eye, Shield, Tag, Calendar, ArrowRight } from 'lucide-react'
import Magnetic from './Magnetic'
import SplitText from './SplitText'

export default function Services() {
  const services = [
    {
      id: '01',
      title: 'Wedding Photography',
      subtitle: 'Cinematic Love Stories',
      description: 'Intimate, emotional, and timeless wedding documentation. Capturing fleeting expressions and grand celebrations with a fine-art editorial perspective.',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-200.jpg',
      specs: '85mm Prime • f/1.4 • Portrait'
    },
    {
      id: '02',
      title: 'Cinematic Wedding Films',
      subtitle: 'Luxury Motion & Narrative',
      description: 'Grand, story-driven motion pictures capturing your events. Recorded in raw cinema-log formats and color-graded to match high-end cinematic wedding storybooks.',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-100.jpg',
      specs: '50mm Anamorphic • T/1.5 • 4K Raw'
    },
    {
      id: '03',
      title: 'Pre-Wedding Stories',
      subtitle: 'Citadel & Silhouette Walks',
      description: 'Cinematic pre-wedding campaigns captured during dawn and dusk. Styling visual frames against historical landmarks and sunset flares.',
      src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-150.jpg',
      specs: '35mm Prime • f/1.2 • Golden Hour'
    },
    {
      id: '04',
      title: 'Drone Cinematography',
      subtitle: 'Aerial Telemetry Stills',
      description: 'Ultra-high-definition bird-eye composition documenting regional fortresses, river topography, and epic architectural landscapes.',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-300.jpg',
      specs: '24mm Wide-Angle • f/4.0 • Flight'
    },
    {
      id: '05',
      title: 'Commercial Photography',
      subtitle: 'Corporate & Brand Campaigns',
      description: 'High-contrast studio lookbooks and campaign frames focusing on branding guidelines, shadow mechanics, and editorial styling.',
      src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-001.jpg',
      specs: '100mm Macro • f/5.6 • Corporate'
    },
    {
      id: '06',
      title: 'Product Photography',
      subtitle: 'Optics & Macro Details',
      description: 'Rotational macro and detail studio captures for consumer products, highlighting mechanics, glass reflections, and structural contours.',
      src: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-180.jpg',
      specs: '90mm Macro • f/8.0 • Studio'
    },
    {
      id: '07',
      title: 'Fashion Photography',
      subtitle: 'Haute Couture Campaigns',
      description: 'High-fashion editorial layout frames capturing studio models, creative strobes flare play, and dynamic silhouettes.',
      src: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-150.jpg',
      specs: '85mm Prime • f/1.4 • High-Fashion'
    },
    {
      id: '08',
      title: 'Event Coverage',
      subtitle: 'Grand Concerts & Exhibits',
      description: 'Dynamic event documentation mapping large reception lights, sparks, crowd interactions, and live staging movements.',
      src: '/ezgif-184ae461befed86e-jpg/ezgif-frame-050.jpg',
      specs: '16-35mm Zoom • f/2.8 • Live'
    }
  ]

  const handleInquireScroll = () => {
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="py-24 bg-luxury-black relative border-b border-white/5 overflow-hidden">
      
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:120px_120px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Title */}
        <div className="text-left mb-24">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-luxury-gold" />
            <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-luxury-gold-light font-semibold">
              Exhibition Services
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight uppercase mb-4 flex items-center flex-wrap gap-x-[0.25em]">
            <SplitText text="What We" />
            <span className="gold-gradient-text italic font-serif">Create</span>
          </h2>
          <p className="text-xs sm:text-sm font-sans font-light text-neutral-400 tracking-wider">
            Every project is crafted with creativity, emotion, and cinematic storytelling.
          </p>
        </div>

        {/* Storytelling Horizontal layout list */}
        <div className="flex flex-col gap-16 lg:gap-24">
          {services.map((service, idx) => {
            const isEven = idx % 2 === 0
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                className="group relative border-b border-white/5 pb-16 lg:pb-24"
              >
                
                {/* Spotlight background follow effect simulated with CSS hover card properties */}
                <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-neutral-900/20 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                  
                  {/* Left Column: Metadata & Narrative (Text alternating) */}
                  <div className={`lg:col-span-5 flex flex-col items-start text-left ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}>
                    
                    {/* Outline Service Number */}
                    <span className="text-5xl sm:text-6xl font-serif font-light text-neutral-800 tracking-tight mb-4 select-none group-hover:text-luxury-gold/20 transition-colors">
                      {service.id}
                    </span>

                    {/* Subtitle tag */}
                    <span className="text-[8px] font-mono text-luxury-gold uppercase tracking-[0.3em] mb-2 font-semibold">
                      {service.subtitle}
                    </span>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight uppercase mb-4 group-hover:text-luxury-gold transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[12px] sm:text-xs font-sans font-light text-neutral-400 leading-relaxed mb-6 max-w-sm">
                      {service.description}
                    </p>

                    {/* Specs badge */}
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-6">
                      SPECS: <span className="text-neutral-400">{service.specs}</span>
                    </span>

                    {/* CTA link */}
                    <Magnetic>
                      <button
                        onClick={handleInquireScroll}
                        className="flex items-center gap-1.5 text-[9px] font-sans text-luxury-gold uppercase tracking-[0.2em] font-bold border-b border-luxury-gold/30 pb-1 hover:border-luxury-gold transition-colors"
                      >
                        Inquire for Booking
                        <ArrowRight className="w-3 h-3 translate-y-[0.5px] group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Magnetic>

                  </div>

                  {/* Right Column: Visual Frame Showcase (Alternating) */}
                  <div className={`lg:col-span-7 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}>
                    <div className="relative aspect-[16/9] overflow-hidden bg-neutral-900 border border-white/5 shadow-lg group-hover:border-luxury-gold/15 transition-all duration-700">
                      
                      {/* Image zoom effect */}
                      <img 
                        src={service.src} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                        loading="lazy"
                      />

                      {/* Glassmorphic lighting overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
                      
                      {/* Decorative border frame corners */}
                      <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-white/20 opacity-40 group-hover:opacity-100 group-hover:border-luxury-gold/50 transition-all" />
                      <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-white/20 opacity-40 group-hover:opacity-100 group-hover:border-luxury-gold/50 transition-all" />
                    </div>
                  </div>

                </div>

              </motion.div>
            )
          })}
        </div>

      </div>

    </section>
  )
}
