import React, { useState } from 'react';
import { Heart, Sparkles, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_EXHIBITS } from '../data';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({});

  const filters = ['ALL', 'BRANDING', 'PHOTOGRAPHY', 'VIDEO PRODUCTION', 'ADVERTISING'];

  const filteredExhibits = activeFilter === 'ALL'
    ? BRAND_EXHIBITS
    : BRAND_EXHIBITS.filter(item => item.category === activeFilter);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="portfolio" className="py-24 bg-bg-primary px-6 border-b border-border-primary relative scroll-mt-24 text-left theme-transition">
      
      {/* Mesh lines layout backing */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg-secondary/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Heading section matches Image 3 exactly */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          
          <div>
            <span className="font-mono text-[9px] text-[#be941c] tracking-[0.25em] font-extrabold block uppercase mb-4">
              METICULOUS CASEWORK
            </span>
            <h2 className="font-sans font-black text-3xl sm:text-5xl lg:text-[54px] text-text-primary tracking-tight leading-[1.05] uppercase">
              BRAND <span className="bg-gradient-to-r from-rose-500 via-indigo-400 to-indigo-500 bg-clip-text text-transparent filter drop-shadow-[0_2px_10px_rgba(168,85,247,0.15)]">EXHIBITS & CLIPS</span>
            </h2>
          </div>

          {/* Capsule Categories filters matches style */}
          <div className="flex flex-wrap gap-2 lg:mb-1">
            {filters.map((category) => (
              <button
                id={`portfolio-filter-${category.replace(/\s+/g, '-').toLowerCase()}`}
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 font-mono text-[9px] font-bold tracking-[0.15em] uppercase rounded-full border transition-all duration-350 cursor-pointer ${
                  activeFilter === category
                    ? 'bg-[#be941c] text-black border-[#be941c]'
                    : 'bg-transparent text-text-secondary border-border-primary hover:border-text-secondary hover:text-text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>

        {/* Dynamic Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredExhibits.map((item, i) => (
              <motion.div
                id={`exhibit-card-${item.id}`}
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group relative rounded-2xl bg-bg-secondary border border-border-primary overflow-hidden shadow-2xl facet-zoom flex flex-col aspect-[4/5]"
              >
                {/* Immersive overlay matching theme */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent z-10 pointer-events-none" />

                {/* Cybernetic apparel campaign has custom color warm filters in the screenshot */}
                <div className={`absolute inset-0 z-0 transition-transform duration-700 ease-out group-hover:scale-105 ${
                  item.id === 'case-01' ? 'saturate-125 hue-rotate-5' : ''
                }`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                  />
                </div>

                {/* Category Floats Badge top left */}
                <div className="absolute top-5 left-5 z-20">
                  <span className="font-mono text-[8px] font-extrabold tracking-[0.2em] text-white bg-black/55 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/5 uppercase">
                    {item.colorLabel}
                  </span>
                </div>

                {/* Bottom details */}
                <div className="mt-auto p-7 relative z-20 text-left">
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <Sparkles className="w-3 h-3 text-[#be941c]" />
                    <span className="font-mono text-[9px] text-[#be941c] font-bold tracking-[0.15em] uppercase">
                      {item.client}
                    </span>
                  </div>

                  <h3 className="font-sans font-black text-lg sm:text-xl text-white tracking-wide leading-tight group-hover:text-[#be941c] transition-colors max-w-[85%]">
                    {item.title}
                  </h3>
                </div>

                {/* Floats Interactive Heart outline indicator on bottom right exactly like Image 3 */}
                <button
                  id={`like-exhibit-${item.id}`}
                  onClick={(e) => toggleLike(item.id, e)}
                  className="absolute bottom-7 right-7 z-25 p-3 rounded-full border border-white/10 bg-black/60 hover:bg-[#FF4E00]/10 hover:border-[#FF4E00]/30 transition-all duration-300 group cursor-pointer active:scale-90"
                  title="Bookmark Showcase"
                >
                  <Heart
                    className={`w-4.5 h-4.5 transition-colors ${
                      likedItems[item.id]
                        ? 'fill-rose-500 text-rose-500 animate-ping-once'
                        : 'text-white/60 group-hover:text-[#FF4E00]'
                    }`}
                  />
                </button>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Agency awards visual representation inside case studies footer */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between border-t border-border-primary pt-10 gap-6">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-[#be941c]" />
            <span className="font-sans text-xs text-text-secondary font-bold tracking-wide">METICULOUS VERIFICATION COMMISSIONED BY BRAND LEADERS</span>
          </div>
          <span className="font-mono text-[9px] text-[#be941c] tracking-[0.15em] font-extrabold">Awwwards Creative Index: 9.87</span>
        </div>

      </div>
    </section>
  );
}
