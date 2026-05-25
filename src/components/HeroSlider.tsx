import React, { useState, useEffect, useRef } from 'react';
import { Instagram, Twitter, Youtube, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sliderData, Slide } from '../data/sliderData';
import SlideContent from './SlideContent';

interface HeroSliderProps {
  onPlayShowreel?: () => void;
  onExploreGear?: () => void;
}

export default function HeroSlider({ onPlayShowreel, onExploreGear }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const SLIDE_DURATION = 3000; // Auto-play countdown length (3000ms as specified)

  // Pre-load all high-resolution portfolio slide images to prevent sudden screen flickers or load delays
  useEffect(() => {
    sliderData.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  // Autoplay intervals
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      handleNext();
    }, SLIDE_DURATION);

    return () => clearInterval(interval);
  }, [isPaused, currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + sliderData.length) % sliderData.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % sliderData.length);
  };

  const handleSelectDot = (idx: number) => {
    setCurrentIndex(idx);
  };

  // Touch Swipe gestures for native mobile support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    // Minimum swipe threshold of 50px
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext(); // Swipe left -> next slide
      } else {
        handlePrev(); // Swipe right -> prev slide
      }
    }
    touchStartX.current = null;
  };

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentSlide: Slide = sliderData[currentIndex];

  return (
    <section 
      id="hero" 
      className="relative min-h-[95vh] lg:min-h-screen bg-white flex flex-col justify-between items-center overflow-hidden pt-36 pb-12 px-6 text-center border-b border-slate-200/80 theme-transition group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. CINEMATIC BACKGROUND COMPONENT WITH ZOOM ENGINE */}
      <div className="absolute inset-0 z-0 select-none overflow-hidden pointer-events-none">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.0 }}
            animate={{ 
              opacity: 1, 
              scale: 1.03,
              transition: { duration: 8.0, ease: 'easeInOut' }
            }}
            exit={{ 
              opacity: 0, 
              scale: 1.01,
              transition: { duration: 0.8 }
            }}
            className="absolute inset-0 w-full h-full"
          >
            <img 
              src={currentSlide.image} 
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover saturate-[1.0] brightness-[0.92]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Soft cinematic translucent overlay as requested */}
        <div 
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.15), rgba(0, 0, 0, 0.15))'
          }}
        />
      </div>

      {/* 2. DYNAMIC GRID MESH LINES OVERLAY - Tinted for ambient contrast */}
      <div 
        className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none z-10"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '3.5rem 3.5rem',
          maskImage: 'radial-gradient(ellipse 65%_55%_at_50%_50%, #000 70%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 65%_55%_at_50%_50%, #000 70%, transparent 100%)'
        }}
      />

      {/* Cinematic accent ambient color node for luxury deep lighting behind text */}
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-amber-500/10 via-pink-500/5 to-purple-600/10 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* 3. ARROW TRIGGERS (Floating Glassmorphism controls, high contrast on backgrounds) */}
      <button 
        onClick={handlePrev}
        className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full border border-white/20 bg-black/25 backdrop-blur-md opacity-0 group-hover:opacity-100 scale-90 hover:scale-100 md:flex hidden items-center justify-center text-white hover:bg-black/45 hover:border-white/40 transition-all cursor-pointer shadow-2xl active:scale-95"
        aria-label="Previous Slide Override"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button 
        onClick={handleNext}
        className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full border border-white/20 bg-black/25 backdrop-blur-md opacity-0 group-hover:opacity-100 scale-90 hover:scale-100 md:flex hidden items-center justify-center text-white hover:bg-black/45 hover:border-white/40 transition-all cursor-pointer shadow-2xl active:scale-95"
        aria-label="Next Slide Override"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* 4. MAIN SLIDE CONTENT PANEL - Floating directly on top */}
      <div className="w-full max-w-5xl z-10 my-auto flex items-center justify-center relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            className="w-full"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <SlideContent
              title={currentSlide.title}
              subtitle={currentSlide.subtitle}
              tag={currentSlide.tag}
              onExploreClick={scrollToServices}
              onStartProjectClick={scrollToContact}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 5. BOTTOM CONTROL INDICATORS & DATA COUNTERS */}
      <div className="w-full max-w-4xl z-20 px-4 mt-8">
        <div className="grid grid-cols-4 gap-4">
          {sliderData.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => handleSelectDot(idx)}
              className="group flex-grow py-1.5 focus:outline-none cursor-pointer text-left"
              title={`Jump to slide ${idx + 1}`}
            >
              <div className="h-[3px] w-full bg-white/20 group-hover:bg-white/40 transition-colors overflow-hidden rounded-full">
                <motion.div 
                  className="h-full bg-gradient-to-r from-orange-400 via-pink-400 to-purple-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ 
                    width: currentIndex === idx ? '100%' : '0%' 
                  }}
                  transition={{ 
                    duration: currentIndex === idx ? SLIDE_DURATION / 1000 : 0.2, 
                    ease: 'linear' 
                  }}
                />
              </div>
            </button>
          ))}
        </div>
        <div className="flex justify-between mt-2.5 px-1 select-none text-[#f8fafc]">
          <span className="font-mono text-[7px] text-white/50 tracking-[0.15em] drop-shadow-sm uppercase">
            CINEMATIC AUTOPLAY ACTIVE
          </span>
          <span className="font-mono text-[8px] text-white/70 tracking-[0.15em] font-extrabold drop-shadow-sm">
            {String(currentIndex + 1).padStart(2, '0')} / {String(sliderData.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* 6. CENTER MOUSE SCROLL DOWN ANCHOR */}
      <div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-1.5 cursor-pointer text-white/60 hover:text-white transition-colors select-none" 
        onClick={scrollToServices}
      >
        <span className="font-mono text-[7.5px] tracking-[0.2em] uppercase font-bold drop-shadow-sm">SCROLL TO WORK</span>
        <div className="w-4 h-6 border border-white/30 rounded-full flex justify-center p-1 opacity-60 backdrop-blur-sm bg-black/5">
          <motion.div 
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-1 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full"
          />
        </div>
      </div>

      {/* 7. LEFT VERTICAL SOCIAL NETWORKS RAIL - Tinted pure-white/faded white style for full visibility */}
      <div className="hidden lg:flex flex-col items-center gap-6 absolute left-10 top-1/2 -translate-y-1/2 z-20 text-white/60">
        <a href="#instagram" className="hover:text-[#ffd03a] hover:scale-110 active:scale-95 transition-all" title="Instagram Portal Link">
          <Instagram className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
        </a>
        <a href="#twitter" className="hover:text-[#ffd03a] hover:scale-110 active:scale-95 transition-all" title="Twitter Portal Link">
          <Twitter className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
        </a>
        <a href="#youtube" className="hover:text-[#ffd03a] hover:scale-110 active:scale-95 transition-all" title="YouTube Portal Link">
          <Youtube className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
        </a>
        <div className="w-[1px] h-20 bg-white/20 mt-2" />
      </div>

    </section>
  );
}
