import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Camera } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState(null)

  // Track scroll position to change scale or shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ]

  const sidebarVariants = {
    closed: {
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const linkVariants = {
    closed: { opacity: 0, x: 20 },
    open: { opacity: 1, x: 0 }
  }

  return (
    <>
      {/* Floating Center-Pill Navigation Container */}
      <div className="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none px-4 mt-4 md:mt-6">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-5xl rounded-full border border-white/10 bg-luxury-black/75 backdrop-blur-xl pointer-events-auto flex justify-between items-center transition-all duration-500 shadow-luxury-glow ${
            scrolled ? 'py-3 px-6 md:px-8 border-luxury-gold/20' : 'py-4 px-6 md:px-10'
          }`}
        >
          {/* Logo Brand Accent */}
          <a href="#home" className="flex items-center gap-2 group shrink-0">
            <Camera className="w-5 h-5 text-luxury-gold transition-transform duration-500 group-hover:rotate-12" />
            <span className="font-serif text-sm md:text-md font-bold tracking-[0.2em] text-white transition-colors duration-300 group-hover:text-luxury-gold">
              ANR <span className="text-luxury-gold/80 font-light text-xs font-sans tracking-[0.15em] ml-0.5">STUDIO</span>
            </span>
          </a>

          {/* Desktop Nav Links with Sliding Hover Pill Indicator */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative font-sans text-[10px] xl:text-xs uppercase tracking-[0.2em] text-neutral-300 hover:text-white transition-colors duration-300 py-1.5 px-2"
              >
                <span className="relative z-10">{link.name}</span>
                
                {/* Framer Motion slide indicator */}
                {hoveredIdx === idx && (
                  <motion.span
                    layoutId="nav-hover-indicator"
                    className="absolute inset-0 bg-white/5 border border-white/5 rounded-full z-0"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* CTA Book Button */}
          <div className="hidden lg:block shrink-0">
            <a
              href="#contact"
              className="px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-luxury-black bg-luxury-gold hover:bg-white transition-all duration-300 font-bold shadow-luxury-glow hover:shadow-luxury-glow-lg rounded-full"
            >
              Book Session
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-luxury-gold transition-colors duration-300 focus:outline-none shrink-0"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-45 bg-black/95 backdrop-blur-lg lg:hidden flex justify-end"
          >
            <motion.div
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="w-full max-w-sm h-full bg-luxury-black-deep border-l border-white/5 flex flex-col justify-center p-12 relative"
            >
              {/* Close Button Inside Drawer */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-8 right-8 text-neutral-400 hover:text-white transition-colors"
                aria-label="Close Menu"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col gap-8">
                {navLinks.map((link) => (
                  <motion.div key={link.name} variants={linkVariants}>
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="font-serif text-3xl tracking-widest text-neutral-300 hover:text-luxury-gold transition-colors duration-300 block"
                    >
                      {link.name}
                    </a>
                  </motion.div>
                ))}
                
                <motion.div variants={linkVariants} className="mt-6">
                  <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-center px-6 py-4 text-xs uppercase tracking-[0.2em] text-luxury-black bg-luxury-gold font-bold block rounded-full"
                  >
                    Book Session
                  </a>
                </motion.div>
              </div>

              {/* Logo / Footer in Mobile Menu */}
              <div className="absolute bottom-12 left-12 flex items-center gap-2">
                <Camera className="w-4 h-4 text-luxury-gold" />
                <span className="font-serif text-xs font-semibold tracking-widest text-white">
                  ANR STUDIO
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
