import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Magnetic from './Magnetic'

export default function StudioMap() {
  const address = 'ANR STUDIO, Subhash Road, Opp. Head Post Office, Anantapur, Andhra Pradesh 515001'

  const handleDirections = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank')
  }

  return (
    <section id="location" className="py-24 bg-luxury-black-deep relative border-b border-white/5 overflow-hidden">
      
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center min-h-[50vh]">
          
          {/* Left Column: Studio Address Details (5 cols) */}
          <div className="lg:col-span-5 text-left flex flex-col items-start justify-center">
            
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-luxury-gold" />
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-luxury-gold-light font-semibold">
                Studio Location
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight uppercase mb-6 leading-tight">
              Anantapur <br />
              <span className="gold-gradient-text italic font-serif">Headquarters</span>
            </h2>

            <p className="text-xs sm:text-sm font-sans font-light tracking-[0.05em] text-neutral-400 leading-relaxed mb-8 max-w-sm">
              We coordinate all regional pre-wedding films, temple documentary schedules, and editorial studio commissions from our central creative headquarters in Andhra Pradesh.
            </p>

            {/* Clean address details */}
            <div className="w-full border-t border-white/5 pt-6 flex flex-col gap-4 mb-8">
              <div className="text-xs text-neutral-300 font-sans font-light leading-relaxed">
                <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">Address</span>
                {address}
              </div>
              
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                <div className="text-xs text-neutral-300 font-sans font-light">
                  <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block mb-0.5">Hours</span>
                  10:00 AM - 08:00 PM
                </div>
                <div className="text-xs text-neutral-300 font-sans font-light">
                  <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block mb-0.5">Phone</span>
                  +91 94402 85609
                </div>
              </div>
            </div>

            {/* Launch Directions Link */}
            <Magnetic>
              <button
                onClick={handleDirections}
                className="group relative text-[10px] font-sans uppercase tracking-[0.25em] font-bold text-white py-2"
              >
                <span>Get Directions</span>
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-gold origin-left scale-x-100 group-hover:scale-x-75 transition-transform duration-300" />
              </button>
            </Magnetic>

          </div>

          {/* Right Column: Premium Luxury Brand Typography Display (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start lg:items-end justify-center text-left lg:text-right border-l lg:border-l-0 lg:border-r border-white/5 pl-6 lg:pl-0 lg:pr-12 py-6">
            
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-[0.15em] uppercase mb-4 leading-tight">
              ANR PHOTOGRAPHY
            </h3>
            
            <p className="text-sm sm:text-md font-sans uppercase tracking-[0.3em] text-luxury-gold mb-6 font-semibold">
              Anantapur, Andhra Pradesh
            </p>
            
            <div className="h-[1px] w-20 bg-luxury-gold/40 mb-6 lg:ml-auto" />
            
            <p className="text-[11px] font-mono uppercase tracking-[0.45em] text-neutral-400">
              Available Worldwide
            </p>

          </div>

        </div>
      </div>

    </section>
  )
}
