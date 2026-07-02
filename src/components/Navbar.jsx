import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Camera } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Track scroll position to change background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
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
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled 
            ? 'py-4 bg-luxury-black-deep/80 backdrop-blur-md border-b border-white/5 shadow-luxury-glow'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <Camera className="w-6 h-6 text-luxury-gold transition-transform duration-500 group-hover:rotate-12" />
            <span className="font-serif text-lg md:text-xl font-bold tracking-[0.25em] text-white transition-colors duration-300 group-hover:text-luxury-gold">
              ANR <span className="text-luxury-gold/80 font-light">PHOTOGRAPHY</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative font-sans text-xs uppercase tracking-[0.2em] text-neutral-300 hover:text-white transition-colors duration-300 py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-luxury-black bg-luxury-gold hover:bg-white transition-all duration-300 font-semibold shadow-luxury-glow hover:shadow-luxury-glow-lg rounded-none"
            >
              Book Session
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-luxury-gold transition-colors duration-300 focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-45 bg-black/90 backdrop-blur-lg md:hidden flex justify-end"
          >
            <motion.div
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="w-full max-w-sm h-full bg-luxury-black-deep/95 border-l border-white/5 flex flex-col justify-center p-12 relative"
            >
              {/* Close Button Inside Drawer */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-8 right-8 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-8 h-8" />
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
                    className="w-full text-center px-6 py-4 text-sm uppercase tracking-[0.2em] text-luxury-black bg-luxury-gold font-bold block"
                  >
                    Book Session
                  </a>
                </motion.div>
              </div>

              {/* Logo / Footer in Mobile Menu */}
              <div className="absolute bottom-12 left-12 flex items-center gap-2">
                <Camera className="w-5 h-5 text-luxury-gold" />
                <span className="font-serif text-sm font-semibold tracking-wider text-white">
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
