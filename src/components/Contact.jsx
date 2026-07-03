import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle2 } from 'lucide-react'
import Magnetic from './Magnetic'

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'wedding',
    eventDate: '',
    location: '',
    budget: '100K - 250K INR',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [whatsappLink, setWhatsappLink] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // Formulate prefilled text dispatch for WhatsApp integration
    const formattedText = `Hi ANR Studio, I would like to book a session:
• Name: ${formState.name}
• Phone: ${formState.phone}
• Email: ${formState.email}
• Event Type: ${formState.eventType}
• Event Date: ${formState.eventDate || 'Not Selected'}
• Location: ${formState.location || 'Not Selected'}
• Budget Range: ${formState.budget}
• Details: ${formState.message}`

    const encodedText = encodeURIComponent(formattedText)
    // Prefilled link to WhatsApp API using ANR contact number
    const waUrl = `https://wa.me/919440285609?text=${encodedText}`
    setWhatsappLink(waUrl)
    setSubmitted(true)
    
    // Auto redirect after submission
    window.open(waUrl, '_blank')
  }

  const handleWhatsAppDirect = () => {
    // Direct chat trigger without full form details
    const formattedText = `Hi ANR Studio, I would like to inquire about booking a session.`
    const encodedText = encodeURIComponent(formattedText)
    window.open(`https://wa.me/919440285609?text=${encodedText}`, '_blank')
  }

  const resetForm = () => {
    setSubmitted(false)
    setFormState({ 
      name: '', 
      phone: '', 
      email: '', 
      eventType: 'wedding', 
      eventDate: '', 
      location: '', 
      budget: '100K - 250K INR', 
      message: '' 
    })
  }

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    })
  }

  const selectBudget = (val) => {
    setFormState({
      ...formState,
      budget: val
    })
  }

  return (
    <section id="contact" className="py-24 relative bg-luxury-black-deep overflow-hidden border-t border-white/5 flex items-center min-h-screen">
      
      {/* Visual background lights */}
      <div className="absolute top-[20%] left-[-10%] w-[35rem] h-[35rem] bg-luxury-gold/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-luxury-gold/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative w-full">
        
        {/* Section Header */}
        <div className="text-left mb-16">
          <div className="flex items-center gap-2 mb-4">
            <Mail className="w-4 h-4 text-luxury-gold" />
            <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-luxury-gold-light font-semibold">
              Exhibition Consultation
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight uppercase mb-4 leading-tight">
            Let's Create <span className="gold-gradient-text italic font-serif">Something Timeless</span>
          </h2>
          <p className="text-xs sm:text-sm font-sans font-light text-neutral-400 tracking-wider">
            Tell us your story. We'll turn it into memories.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Left Column: Contact details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 md:p-12 glassmorphism border border-white/5 relative">
            <div>
              <h3 className="text-3xl font-serif font-bold text-white mb-6 uppercase tracking-wider">
                ANR Studio
              </h3>
              <p className="text-xs font-sans font-light leading-relaxed text-neutral-400 mb-12">
                Available for private commissions, luxury wedding documentation, and commercial photography assignments across Andhra Pradesh and worldwide.
              </p>

              {/* Info Items */}
              <div className="flex flex-col gap-8">
                <div className="flex gap-4 items-start">
                  <div className="p-3 border border-white/5 bg-white/5 text-luxury-gold rounded-none">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-neutral-500 block mb-1">
                      Email Address
                    </span>
                    <a href="mailto:inquire@anrphotography.com" className="text-xs font-sans text-neutral-200 hover:text-luxury-gold transition-colors font-medium">
                      inquire@anrphotography.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 border border-white/5 bg-white/5 text-luxury-gold rounded-none">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-neutral-500 block mb-1">
                      Phone Call
                    </span>
                    <a href="tel:+919440285609" className="text-xs font-sans text-neutral-200 hover:text-luxury-gold transition-colors font-medium">
                      +91 94402 85609
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 border border-white/5 bg-white/5 text-luxury-gold rounded-none">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-neutral-500 block mb-1">
                      Studio HQ
                    </span>
                    <span className="text-xs font-sans text-neutral-300 leading-relaxed font-light">
                      Subhash Road, Opp. Head Post Office,<br />Anantapur, Andhra Pradesh 515001
                    </span>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 border border-white/5 bg-white/5 text-luxury-gold rounded-none">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-neutral-500 block mb-1">
                      Consultation Slot
                    </span>
                    <span className="text-xs font-sans text-neutral-300 font-light">
                      By Appointment Only • 10:00 AM - 08:00 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Accent tag */}
            <div className="text-[8px] font-mono uppercase tracking-[0.35em] text-luxury-gold/50 mt-12">
              • LEPAKSHI • GOOTY • ANANTAPUR •
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7 p-8 md:p-12 glassmorphism border border-white/5 relative">
            
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center py-20 text-center"
                >
                  <CheckCircle2 className="w-12 h-12 text-luxury-gold mb-6 animate-bounce" />
                  <h4 className="text-2xl font-serif font-bold text-white mb-4 uppercase tracking-wider">
                    Booking Compiled
                  </h4>
                  <p className="text-xs font-sans font-light leading-relaxed text-neutral-400 max-w-sm mb-10">
                    Your request details have been formatted. We have launched WhatsApp to instantly dispatch your booking configuration to an ANR coordinator.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-sans uppercase tracking-[0.2em] text-[10px] font-bold transition-all shadow-lg flex items-center justify-center gap-2 rounded-none"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Open WhatsApp Chat
                    </a>
                    <button
                      onClick={resetForm}
                      className="px-6 py-3.5 border border-white/10 hover:border-luxury-gold text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400 hover:text-white bg-transparent transition-colors rounded-none font-bold"
                    >
                      New Request
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
                  
                  <h3 className="text-xl font-serif font-bold text-white mb-8 uppercase tracking-wider border-b border-white/5 pb-4">
                    Private Consultation
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="flex flex-col gap-1 border-b border-white/10 py-2 focus-within:border-luxury-gold transition-colors">
                      <label htmlFor="name" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        className="bg-transparent text-white font-sans text-xs focus:outline-none py-1 placeholder-neutral-750"
                        placeholder="Karan Verma"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="flex flex-col gap-1 border-b border-white/10 py-2 focus-within:border-luxury-gold transition-colors">
                      <label htmlFor="phone" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Your Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formState.phone}
                        onChange={handleChange}
                        className="bg-transparent text-white font-sans text-xs focus:outline-none py-1 placeholder-neutral-750"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="flex flex-col gap-1 border-b border-white/10 py-2 focus-within:border-luxury-gold transition-colors">
                      <label htmlFor="email" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Your Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        className="bg-transparent text-white font-sans text-xs focus:outline-none py-1 placeholder-neutral-750"
                        placeholder="karan@domain.com"
                      />
                    </div>

                    {/* Event Type */}
                    <div className="flex flex-col gap-1 border-b border-white/10 py-2 focus-within:border-luxury-gold transition-colors">
                      <label htmlFor="eventType" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Event Category
                      </label>
                      <select
                        name="eventType"
                        id="eventType"
                        value={formState.eventType}
                        onChange={handleChange}
                        className="bg-transparent text-white font-sans text-xs focus:outline-none py-1 cursor-pointer border-none"
                      >
                        <option value="wedding" className="bg-luxury-black">Wedding Photography</option>
                        <option value="cinematic-films" className="bg-luxury-black">Cinematic Wedding Film</option>
                        <option value="pre-wedding" className="bg-luxury-black">Pre-Wedding Story</option>
                        <option value="drone-stories" className="bg-luxury-black">Drone Cinematography</option>
                        <option value="couple-portraits" className="bg-luxury-black">Couple Portraits</option>
                        <option value="commercial" className="bg-luxury-black">Commercial Campaign</option>
                        <option value="product" className="bg-luxury-black">Product Photography</option>
                        <option value="fashion" className="bg-luxury-black">Fashion Photography</option>
                        <option value="event" className="bg-luxury-black">Event Coverage</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Event Date */}
                    <div className="flex flex-col gap-1 border-b border-white/10 py-2 focus-within:border-luxury-gold transition-colors">
                      <label htmlFor="eventDate" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Event Date
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        id="eventDate"
                        required
                        value={formState.eventDate}
                        onChange={handleChange}
                        className="bg-transparent text-white font-sans text-xs focus:outline-none py-1 cursor-pointer"
                        style={{ colorScheme: 'dark' }}
                      />
                    </div>

                    {/* Location */}
                    <div className="flex flex-col gap-1 border-b border-white/10 py-2 focus-within:border-luxury-gold transition-colors">
                      <label htmlFor="location" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        id="location"
                        required
                        value={formState.location}
                        onChange={handleChange}
                        className="bg-transparent text-white font-sans text-xs focus:outline-none py-1 placeholder-neutral-750"
                        placeholder="Anantapur, AP"
                      />
                    </div>
                  </div>

                  {/* Budget Selector */}
                  <div className="flex flex-col gap-2 my-2">
                    <label className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                      Budget Range
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        '50K - 100K INR',
                        '100K - 250K INR',
                        '250K+ INR'
                      ].map((seg) => (
                        <button
                          key={seg}
                          type="button"
                          onClick={() => selectBudget(seg)}
                          className={`py-2 text-[9px] font-sans uppercase tracking-wider border-b transition-all ${
                            formState.budget === seg
                              ? 'border-luxury-gold text-luxury-gold font-bold shadow-sm'
                              : 'border-white/5 text-neutral-500 hover:text-white'
                          }`}
                        >
                          {seg}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message details */}
                  <div className="flex flex-col gap-1 border-b border-white/10 py-2 focus-within:border-luxury-gold transition-colors">
                    <label htmlFor="message" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                      Your Story
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      required
                      rows="2"
                      value={formState.message}
                      onChange={handleChange}
                      className="bg-transparent text-white font-sans text-xs focus:outline-none py-1 resize-none leading-relaxed placeholder-neutral-750"
                      placeholder="Share your creative vision or planning references..."
                    />
                  </div>

                  {/* Buttons group */}
                  <div className="flex flex-row gap-8 mt-6">
                    
                    {/* Submit Book Your Session */}
                    <Magnetic>
                      <button
                        type="submit"
                        className="group relative text-[10px] font-sans uppercase tracking-[0.25em] font-bold text-white py-2"
                      >
                        <span>Book Your Session</span>
                        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-gold origin-left scale-x-100 group-hover:scale-x-75 transition-transform duration-300" />
                      </button>
                    </Magnetic>

                    {/* Secondary WhatsApp Us */}
                    <Magnetic>
                      <button
                        type="button"
                        onClick={handleWhatsAppDirect}
                        className="group relative text-[10px] font-sans uppercase tracking-[0.25em] font-bold text-neutral-400 hover:text-white py-2"
                      >
                        <span>WhatsApp Us</span>
                        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10 group-hover:bg-luxury-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                      </button>
                    </Magnetic>

                  </div>

                </form>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  )
}
