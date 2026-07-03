import React from 'react'
import { motion } from 'framer-motion'
import { Award, Trophy, Star, ThumbsUp } from 'lucide-react'

export default function Awards() {
  const metrics = [
    {
      id: 1,
      icon: <Trophy className="w-5 h-5 text-luxury-gold" />,
      number: '150+',
      label: 'Grand Celebrations Captured'
    },
    {
      id: 2,
      icon: <Award className="w-5 h-5 text-luxury-gold" />,
      number: '12+',
      label: 'Cine & Portrait Accolades'
    },
    {
      id: 3,
      icon: <ThumbsUp className="w-5 h-5 text-luxury-gold" />,
      number: '99.8%',
      label: 'Client Gratitude Index'
    },
    {
      id: 4,
      icon: <Star className="w-5 h-5 text-luxury-gold" />,
      number: '4.9',
      label: 'Google Studio Rating'
    }
  ]

  const timeline = [
    {
      year: '2025',
      title: 'Cinematography Group of the Year',
      issuer: 'National Photography Conclave, India',
      desc: 'Awarded top honors for cinematic storytelling, composition, and emotional resonance in regional wedding films.'
    },
    {
      year: '2024',
      title: 'Heritage Documentarian of the Year',
      issuer: 'AP Fine-Art Photography Association',
      desc: 'Recognized for fine-art wedding documentation shot against regional landmarks, specifically the Lepakshi architectural portfolio.'
    },
    {
      year: '2023',
      title: 'Best Portrait & Silhouette Guild Award',
      issuer: 'South Creative Photography Guild',
      desc: 'Honored for exceptional technical skill in high-contrast editorial and golden hour portrait silhouette captures.'
    }
  ]

  return (
    <section id="awards" className="py-24 bg-luxury-black relative border-b border-white/5 overflow-hidden">
      
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Award className="w-4 h-4 text-luxury-gold" />
            <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-luxury-gold-light font-semibold">
              Accolades & Legacy
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight uppercase">
            Awards & <span className="gold-gradient-text italic font-serif">Recognition</span>
          </h2>
        </div>

        {/* 1. Client Success Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {metrics.map((metric) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glassmorphism p-8 border border-white/5 text-center flex flex-col items-center gap-3 relative hover:border-luxury-gold/20 transition-colors"
            >
              <div className="p-3 bg-white/5 border border-white/10 rounded-full mb-2">
                {metric.icon}
              </div>
              <span className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight block">
                {metric.number}
              </span>
              <span className="text-[9px] sm:text-[10px] font-sans uppercase tracking-widest text-neutral-400 font-light leading-relaxed">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* 2. Interactive Accolades Timeline */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10" />

          <div className="flex flex-col gap-12">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col md:flex-row w-full items-start md:items-center relative ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-4 md:left-1/2 -translate-x-[5px] md:-translate-x-1.5 w-3 h-3 bg-luxury-gold border-2 border-luxury-black rounded-full z-20" />

                {/* Left/Right Card Spacer */}
                <div className="w-full md:w-1/2 px-8 py-2 text-left">
                  <div className="glassmorphism p-6 border border-white/5 relative hover:border-luxury-gold/10 transition-colors">
                    <span className="text-luxury-gold font-serif text-lg font-bold block mb-2">
                      {item.year}
                    </span>
                    <h4 className="text-md font-serif font-bold text-white mb-1 uppercase tracking-wider">
                      {item.title}
                    </h4>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-4">
                      {item.issuer}
                    </span>
                    <p className="text-[11px] font-sans text-neutral-400 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Empty side spacer */}
                <div className="w-full md:w-1/2 hidden md:block" />
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}
