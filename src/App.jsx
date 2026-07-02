import React, { Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import ThreeBackground from './components/ThreeBackground'
import Hero from './components/Hero'

// Lazy load down-page sections to minimize initial bundle size and speed up FCP/TTI
const CinematicScroll = lazy(() => import('./components/CinematicScroll'))
const BeforeAfter = lazy(() => import('./components/BeforeAfter'))
const Services = lazy(() => import('./components/Services'))
const AIWeddingPreview = lazy(() => import('./components/AIWeddingPreview'))
const DroneFlight = lazy(() => import('./components/DroneFlight'))
const Portfolio = lazy(() => import('./components/Portfolio'))
const InstaWall = lazy(() => import('./components/InstaWall'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

// Clean luxury glassmorphic loading fallback for lazy sections
function SectionLoader() {
  return (
    <div className="w-full py-20 flex items-center justify-center bg-luxury-black-deep/50">
      <div className="glassmorphism py-6 px-10 border border-white/5 flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-luxury-gold/20 border-t-luxury-gold rounded-full animate-spin" />
        <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-neutral-500">
          Loading Visuals...
        </span>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="relative bg-luxury-black-deep text-white min-h-screen">
      {/* Immersive Three.js background (Golden particles & glass crystals) */}
      <ThreeBackground />
      
      {/* Floating navigation drawer */}
      <Navbar />
      
      {/* Interactive mouse-tracking DSLR camera Hero (Loaded instantly) */}
      <Hero />
      
      {/* Suspense Wrapper for lazy-loaded cinematic sections */}
      <Suspense fallback={<SectionLoader />}>
        {/* Chained Cinematic Scroll Sequence: Assembly, Rotation, and Capture */}
        <CinematicScroll />
        
        {/* Draggable Before/After color grade comparisons */}
        <BeforeAfter />
        
        {/* Services Grid */}
        <Services />
        
        {/* AI Wedding Preview Simulator */}
        <AIWeddingPreview />
        
        {/* Anantapur Drone Odyssey telemetry mapping */}
        <DroneFlight />
        
        {/* Gallery portfolio with AI search and hover video previews */}
        <Portfolio />
        
        {/* Live Reels masonry layout */}
        <InstaWall />
        
        {/* Consultation form */}
        <Contact />
        
        {/* Minimal Footer and Scroll Top */}
        <Footer />
      </Suspense>
    </div>
  )
}
