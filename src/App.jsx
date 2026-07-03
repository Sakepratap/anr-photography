import React, { Suspense, lazy, useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'

const Services = lazy(() => import('./components/Services'))
const About = lazy(() => import('./components/About'))
const Portfolio = lazy(() => import('./components/Portfolio'))
const SignatureStories = lazy(() => import('./components/SignatureStories'))
const BeforeAfter = lazy(() => import('./components/BeforeAfter'))
const AIWeddingPreview = lazy(() => import('./components/AIWeddingPreview'))
const DroneFlight = lazy(() => import('./components/DroneFlight'))
const InstaWall = lazy(() => import('./components/InstaWall'))
const Awards = lazy(() => import('./components/Awards'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const StudioMap = lazy(() => import('./components/StudioMap'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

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

function SectionConnector() {
  return (
    <div className="w-full flex items-center justify-center pointer-events-none relative z-10 -my-8">
      <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-luxury-gold/20 to-transparent" />
    </div>
  )
}

export default function App() {
  const [isSiteLoading, setIsSiteLoading] = useState(true)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExponential
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative bg-luxury-black-deep text-white min-h-screen">
      {/* Film Grain overlay */}
      <div className="film-grain" />

      {/* 1. Global Custom viewfinders cursor */}
      <CustomCursor />

      {/* 2. Global Viewport scroll indicator */}
      <ScrollProgress />

      {/* 3. Luxury Preloader Screen */}
      <AnimatePresence mode="wait">
        {isSiteLoading && (
          <LoadingScreen onFinished={() => setIsSiteLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main content elements */}
      {!isSiteLoading && (
        <>
          {/* Floating glassmorphism navigation pill */}
          <Navbar />
          
          {/* Redesigned interactive split layout Cinematic Hero */}
          <Hero />
          
          {/* Suspense Wrapper for lazy-loaded cinematic sections */}
          <Suspense fallback={<SectionLoader />}>
            <SectionConnector />
            {/* Services Section */}
            <Services />

            <SectionConnector />
            {/* About Section */}
            <About />
            
            <SectionConnector />
            {/* Gallery portfolio with AI search, hover previews, and staggered reveals */}
            <Portfolio />

            <SectionConnector />
            {/* Signature Curated Stories (Every Frame Has A Story) */}
            <SignatureStories />
            
            <SectionConnector />
            {/* Draggable Before/After color grade comparisons */}
            <BeforeAfter />

            <SectionConnector />
            {/* AI Wedding Preview Simulator */}
            <AIWeddingPreview />

            <SectionConnector />
            {/* Anantapur Drone Odyssey telemetry mapping */}
            <DroneFlight />

            <SectionConnector />
            {/* Live Reels masonry layout */}
            <InstaWall />

            <SectionConnector />
            {/* Awards & Accolades timeline */}
            <Awards />
            
            <SectionConnector />
            {/* Testimonials Section */}
            <Testimonials />

            <SectionConnector />
            {/* Interactive Location blueprint map */}
            <StudioMap />
            
            <SectionConnector />
            {/* Consultation form */}
            <Contact />
            
            <SectionConnector />
            {/* Minimal Footer and Scroll Top */}
            <Footer />
          </Suspense>
        </>
      )}
    </div>
  )
}
