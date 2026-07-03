import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Instagram, Youtube, Mail, MapPin, Phone, Compass, Calendar } from 'lucide-react'
import Magnetic from './Magnetic'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLinkScroll = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-luxury-black-deep border-t border-white/5 py-24 relative overflow-hidden">
      
      {/* Decorative ambient lights */}
      <div className="absolute bottom-0 left-1/4 w-[350px] h-[350px] bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* 1. Large Cinematic CTA Banner */}
        <div className="text-center mb-20 border-b border-white/5 pb-16 flex flex-col items-center">
          <span className="text-[9px] font-mono text-luxury-gold uppercase tracking-[0.35em] mb-4 block font-semibold">
            Let's Collaborate
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight uppercase mb-8 max-w-3xl leading-tight">
            Ready To Create Something <span className="gold-gradient-text italic font-serif">Extraordinary?</span>
          </h2>
          
          <Magnetic>
            <button
              onClick={() => handleLinkScroll('contact')}
              className="group relative text-[10px] font-sans uppercase tracking-[0.25em] font-bold text-white py-2"
            >
              <span>Book Your Session</span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-gold origin-left scale-x-100 group-hover:scale-x-75 transition-transform duration-300" />
            </button>
          </Magnetic>
        </div>

        {/* 2. Three-Column Grid Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 text-left">
          
          {/* Column 1: Brand details & taglines (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <h3 className="font-serif text-2xl font-bold tracking-widest text-white uppercase">
              ANR <span className="gold-gradient-text font-serif">PHOTOGRAPHY</span>
            </h3>
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block mb-4">
              One Place For All Creative Works
            </span>
            
            <div className="flex flex-col gap-1.5 border-l border-luxury-gold/20 pl-4 py-1 text-[11px] font-sans text-neutral-400 italic">
              <div>Capturing Emotions.</div>
              <div>Preserving Memories.</div>
              <div>Creating Timeless Stories.</div>
            </div>
          </div>

          {/* Column 2: Navigation Links (3 cols) */}
          <div className="md:col-span-3 flex flex-col items-start">
            <h4 className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-6 font-bold border-b border-white/5 pb-2 w-full">
              Navigation
            </h4>
            <div className="flex flex-col gap-3 text-[10px] font-sans uppercase tracking-[0.15em] font-semibold text-neutral-400">
              <button 
                onClick={() => handleLinkScroll('portfolio')} 
                className="hover:text-luxury-gold text-left transition-colors"
              >
                Portfolio
              </button>
              <button 
                onClick={() => handleLinkScroll('signature-stories')} 
                className="hover:text-luxury-gold text-left transition-colors"
              >
                Stories
              </button>
              <button 
                onClick={() => handleLinkScroll('services')} 
                className="hover:text-luxury-gold text-left transition-colors"
              >
                Services
              </button>
              <button 
                onClick={() => handleLinkScroll('about')} 
                className="hover:text-luxury-gold text-left transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => handleLinkScroll('contact')} 
                className="hover:text-luxury-gold text-left transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Column 3: Contact details & Social icons (4 cols) */}
          <div className="md:col-span-4 flex flex-col items-start">
            <h4 className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-6 font-bold border-b border-white/5 pb-2 w-full">
              Studio Connect
            </h4>
            
            <div className="flex flex-col gap-3 font-sans text-[11px] text-neutral-400 font-light mb-6">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-luxury-gold/75" />
                <span>Anantapur, Andhra Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-luxury-gold/75" />
                <a href="tel:+919440285609" className="hover:text-luxury-gold transition-colors">+91 94402 85609</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-luxury-gold/75" />
                <a href="mailto:inquire@anrphotography.com" className="hover:text-luxury-gold transition-colors">inquire@anrphotography.com</a>
              </div>
            </div>

            {/* Social Icons row (text-only luxury links) */}
            <div className="flex items-center gap-6 text-[9px] font-sans uppercase tracking-[0.25em] font-bold text-neutral-400 mt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-luxury-gold transition-colors"
              >
                Instagram
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-luxury-gold transition-colors"
              >
                YouTube
              </a>
              <a 
                href="mailto:inquire@anrphotography.com"
                className="hover:text-luxury-gold transition-colors"
              >
                Inquire
              </a>
            </div>
          </div>

        </div>

        {/* 3. Bottom line Copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/5 pt-8 gap-6">
          <div className="text-left font-mono text-[9px] text-neutral-500 uppercase tracking-widest">
            © {new Date().getFullYear()} ANR Photography. All rights reserved.
          </div>
          
          <div className="font-sans text-[10px] text-neutral-400 font-light tracking-wide italic">
            Crafted with passion and creativity.
          </div>

          {/* Scroll back to Top */}
          <Magnetic>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-5 py-3 border border-white/10 hover:border-luxury-gold text-[9px] uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-all bg-transparent font-bold rounded-none"
            >
              Top <ArrowUp className="w-3.5 h-3.5 text-luxury-gold" />
            </button>
          </Magnetic>
        </div>

      </div>

    </footer>
  )
}
