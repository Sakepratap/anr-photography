import React from 'react'
import { Camera, ArrowUp, Instagram, Twitter, Linkedin, Aperture } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-luxury-black-deep border-t border-white/5 py-16 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-luxury-gold" />
            <span className="font-serif text-md font-bold tracking-widest text-white">
              ANR <span className="text-luxury-gold">STUDIO</span>
            </span>
          </div>
          <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-500">
            Luxury Fine Art Photography © 2026. All rights reserved.
          </p>
        </div>

        {/* Social Accounts */}
        <div className="flex items-center gap-6">
          <a href="#" className="p-3 border border-white/5 bg-white/5 text-neutral-400 hover:text-luxury-gold hover:border-luxury-gold/30 hover:bg-luxury-gold/5 transition-all duration-300">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="#" className="p-3 border border-white/5 bg-white/5 text-neutral-400 hover:text-luxury-gold hover:border-luxury-gold/30 hover:bg-luxury-gold/5 transition-all duration-300">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="#" className="p-3 border border-white/5 bg-white/5 text-neutral-400 hover:text-luxury-gold hover:border-luxury-gold/30 hover:bg-luxury-gold/5 transition-all duration-300">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="#" className="p-3 border border-white/5 bg-white/5 text-neutral-400 hover:text-luxury-gold hover:border-luxury-gold/30 hover:bg-luxury-gold/5 transition-all duration-300">
            <Aperture className="w-4 h-4" />
          </a>
        </div>

        {/* Scroll Back Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-5 py-3 border border-white/10 hover:border-luxury-gold text-[10px] uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-all bg-transparent font-medium"
        >
          Top <ArrowUp className="w-3 h-3 text-luxury-gold" />
        </button>
      </div>
    </footer>
  )
}
