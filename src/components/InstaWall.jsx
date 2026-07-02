import React from 'react'
import { Instagram, Heart, MessageCircle, Play, Music } from 'lucide-react'

export default function InstaWall() {
  const reels = [
    {
      id: 1,
      thumbnail: '/ezgif-1c939b8f7e90d3a4-jpg/ezgif-frame-080.jpg',
      views: '142K',
      likes: '28.4K',
      comments: '342',
      song: 'Golden Hour (Remix) - JVKE',
      title: 'Cinematic Lens Roll'
    },
    {
      id: 2,
      thumbnail: '/ezgif-1f7c7185c54b2afa-jpg/ezgif-frame-001.jpg',
      views: '320K',
      likes: '64.2K',
      comments: '584',
      song: 'Original Audio - ANR Studio',
      title: 'Behind the Scenes: White Suit Session'
    },
    {
      id: 3,
      thumbnail: '/ezgif-184ae461befed86e-jpg/ezgif-frame-100.jpg',
      views: '98K',
      likes: '16.8K',
      comments: '198',
      song: 'Cinema Soundscapes - Hans Zimmer',
      title: 'Ethereal Reflections & Bokeh'
    }
  ]

  return (
    <section className="py-32 relative bg-luxury-black-deep overflow-hidden border-b border-white/5">
      <div className="absolute bottom-[20%] left-[-10%] w-[30rem] h-[30rem] bg-luxury-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-luxury-gold block mb-4">
              Social Presence
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight flex items-center gap-4">
              <Instagram className="w-8 h-8 md:w-12 md:h-12 text-luxury-gold" />
              Live Reels Wall
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 border border-white/10 hover:border-luxury-gold text-[10px] font-sans uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors"
          >
            Follow @anrphotography
          </a>
        </div>

        {/* Reels Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reels.map((reel) => (
            <div
              key={reel.id}
              className="group relative aspect-[9/16] bg-neutral-900 border border-white/5 overflow-hidden shadow-2xl cursor-pointer"
            >
              {/* Thumbnail Image */}
              <img
                src={reel.thumbnail}
                alt={reel.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/10 transition-opacity duration-300" />

              {/* Play Button Overlay (always visible but animations on hover) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-14 h-14 bg-black/60 border border-white/15 rounded-full flex items-center justify-center text-white scale-90 group-hover:scale-100 group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-500 shadow-luxury-glow">
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                </div>
              </div>

              {/* Title & Audio details (bottom) */}
              <div className="absolute bottom-6 inset-x-6 z-10">
                <h4 className="text-md font-serif font-semibold text-white mb-2 tracking-wide line-clamp-1">
                  {reel.title}
                </h4>
                
                {/* Audio song */}
                <div className="flex items-center gap-1.5 text-[9px] font-sans text-neutral-400 mb-4 bg-white/5 px-2.5 py-1 w-fit rounded-full border border-white/5">
                  <Music className="w-3.5 h-3.5 text-luxury-gold" />
                  <span className="line-clamp-1">{reel.song}</span>
                </div>

                {/* Reels Stats Grid */}
                <div className="flex justify-between items-center text-[10px] font-sans text-neutral-500 font-semibold border-t border-white/5 pt-4">
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1 hover:text-white transition-colors">
                      <Heart className="w-3.5 h-3.5 text-red-500" />
                      {reel.likes}
                    </span>
                    <span className="flex items-center gap-1 hover:text-white transition-colors">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {reel.comments}
                    </span>
                  </div>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-500">
                    {reel.views} Views
                  </span>
                </div>
              </div>

              {/* Corners Accents */}
              <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-white/20" />
              <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-white/20" />
              <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-white/20" />
              <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-white/20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
