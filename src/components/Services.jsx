import React from 'react'
import { motion } from 'framer-motion'
import { Camera, Image as ImageIcon, Sparkles, Film, Heart } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: <Camera className="w-8 h-8 text-luxury-gold" />,
      title: 'Cinematic Portraits',
      subtitle: 'Personal & Professional',
      description: 'Striking portraiture crafted with dramatic cinema-grade lighting, tailored composition, and high-fashion aesthetics that reveal your essence.',
      price: 'Starting at $450'
    },
    {
      icon: <Sparkles className="w-8 h-8 text-luxury-gold" />,
      title: 'Editorial & Fashion',
      subtitle: 'Campaigns & Lookbooks',
      description: 'High-end visual concepts designed for brands, designers, and agencies looking to create impactful, storytelling visual campaigns.',
      price: 'Starting at $1,200'
    },
    {
      icon: <Film className="w-8 h-8 text-luxury-gold" />,
      title: 'Commercial & Advertising',
      subtitle: 'Products & Interiors',
      description: 'Sophisticated commercial imagery representing luxury products, architecture, and interior design with clean, high-fidelity visuals.',
      price: 'Custom Quotation'
    },
    {
      icon: <Heart className="w-8 h-8 text-luxury-gold" />,
      title: 'Luxury Weddings',
      subtitle: 'Cinematic Love Stories',
      description: 'Intimate, emotional, and timeless wedding documentation. Capturing fleeting expressions and grand celebrations with an artistic eye.',
      price: 'Starting at $3,500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  }

  return (
    <section id="services" className="py-32 relative bg-luxury-black-deep overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-luxury-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Header */}
        <div className="text-center mb-24">
          <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-luxury-gold block mb-4">
            Our Expertise
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
            Bespoke Creative Services
          </h2>
          <div className="w-24 h-[1px] bg-luxury-gold/40 mx-auto" />
        </div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glassmorphism p-10 md:p-12 relative flex flex-col justify-between group hover:bg-neutral-900/40 transition-all duration-500 gold-border-glow gold-border-glow-hover cursor-default overflow-hidden"
            >
              {/* Subtle gold line on hover */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-luxury-gold transition-all duration-500 group-hover:w-full" />
              
              <div>
                {/* Icon wrapper */}
                <div className="mb-8 p-3 w-fit border border-white/5 bg-white/5 rounded-none group-hover:border-luxury-gold/30 group-hover:bg-luxury-gold/5 transition-all duration-500">
                  {service.icon}
                </div>

                <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-neutral-500 block mb-2">
                  {service.subtitle}
                </span>
                
                <h3 className="text-2xl font-serif font-bold text-white mb-4 group-hover:text-luxury-gold-light transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-sm font-sans font-light leading-relaxed text-neutral-400 mb-8 max-w-md">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-luxury-gold">
                  {service.price}
                </span>
                <span className="text-[10px] font-sans uppercase tracking-[0.15em] text-neutral-500 group-hover:text-white transition-colors duration-300">
                  Learn More &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
