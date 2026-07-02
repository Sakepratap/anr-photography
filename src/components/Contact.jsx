import React, { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    session: 'portrait',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulated form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormState({ name: '', email: '', session: 'portrait', message: '' })
    }, 4000)
  }

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-32 relative bg-luxury-black-deep overflow-hidden">
      {/* Subtle light leaks */}
      <div className="absolute top-[20%] left-[-10%] w-[35rem] h-[35rem] bg-luxury-gold/3 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-luxury-bronze/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Header */}
        <div className="text-center mb-24">
          <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-luxury-gold block mb-4">
            Bookings & Inquiries
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
            Let's Create Together
          </h2>
          <div className="w-24 h-[1px] bg-luxury-gold/40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 md:p-12 glassmorphism border border-white/5 relative">
            <div>
              <h3 className="text-3xl font-serif font-bold text-white mb-6">
                Studio ANR
              </h3>
              <p className="text-sm font-sans font-light leading-relaxed text-neutral-400 mb-12">
                Available for private bookings, commercial assignments, and travel commissions worldwide. Get in touch to schedule your design consultation.
              </p>

              {/* Info Items */}
              <div className="flex flex-col gap-8">
                <div className="flex gap-4 items-start">
                  <div className="p-3 border border-white/5 bg-white/5 text-luxury-gold">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-500 block mb-1">
                      Email Address
                    </span>
                    <a href="mailto:inquire@anrphotography.com" className="text-sm font-sans text-neutral-200 hover:text-luxury-gold transition-colors font-medium">
                      inquire@anrphotography.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 border border-white/5 bg-white/5 text-luxury-gold">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-500 block mb-1">
                      Phone Number
                    </span>
                    <a href="tel:+13235550199" className="text-sm font-sans text-neutral-200 hover:text-luxury-gold transition-colors font-medium">
                      +1 (323) 555-0199
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 border border-white/5 bg-white/5 text-luxury-gold">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-500 block mb-1">
                      Studio Location
                    </span>
                    <span className="text-sm font-sans text-neutral-300 leading-relaxed">
                      8420 Melrose Ave, Suite 104<br />West Hollywood, CA 90069
                    </span>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 border border-white/5 bg-white/5 text-luxury-gold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-500 block mb-1">
                      Studio Hours
                    </span>
                    <span className="text-sm font-sans text-neutral-300">
                      Mon - Fri • 10:00 AM - 6:00 PM (By Appt Only)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Accent gold label at bottom */}
            <div className="text-[8px] font-sans uppercase tracking-[0.35em] text-luxury-gold/50 mt-12">
              • Los Angeles • Paris • New York •
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7 p-8 md:p-12 glassmorphism border border-white/5 relative">
            
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                <CheckCircle2 className="w-16 h-16 text-luxury-gold mb-6 animate-bounce" />
                <h4 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
                  Inquiry Received
                </h4>
                <p className="text-sm font-sans font-light leading-relaxed text-neutral-400 max-w-sm">
                  Thank you for reaching out. A booking coordinator will contact you within 24 business hours to discuss details.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 h-full justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white mb-8">
                    Send Booking Request
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        className="px-4 py-3 bg-white/5 border border-white/10 text-white rounded-none focus:outline-none focus:border-luxury-gold transition-colors font-sans text-sm"
                        placeholder="Alexander Carter"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        className="px-4 py-3 bg-white/5 border border-white/10 text-white rounded-none focus:outline-none focus:border-luxury-gold transition-colors font-sans text-sm"
                        placeholder="alexander@domain.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 mb-6">
                    {/* Session Type */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="session" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Session Category
                      </label>
                      <select
                        name="session"
                        id="session"
                        value={formState.session}
                        onChange={handleChange}
                        className="px-4 py-3 bg-luxury-black border border-white/10 text-white rounded-none focus:outline-none focus:border-luxury-gold transition-colors font-sans text-sm cursor-pointer"
                      >
                        <option value="portrait">Cinematic Portraits</option>
                        <option value="fashion">Editorial & Fashion Lookbook</option>
                        <option value="commercial">Commercial Advertising</option>
                        <option value="wedding">Luxury Weddings</option>
                        <option value="other">Bespoke Inquiry</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                        Project Details / Message
                      </label>
                      <textarea
                        name="message"
                        id="message"
                        required
                        rows="5"
                        value={formState.message}
                        onChange={handleChange}
                        className="px-4 py-3 bg-white/5 border border-white/10 text-white rounded-none focus:outline-none focus:border-luxury-gold transition-colors font-sans text-sm resize-none"
                        placeholder="Please describe your vision, desired dates, and locations..."
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-8 bg-luxury-gold hover:bg-white hover:text-luxury-black text-luxury-black font-sans uppercase tracking-[0.2em] text-xs font-bold transition-all duration-300 shadow-luxury-glow hover:shadow-luxury-glow-lg rounded-none"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
