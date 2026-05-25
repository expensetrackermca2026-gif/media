import React, { useState, useEffect, useRef } from 'react';
import { Instagram, Twitter, Youtube, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onPlayShowreel: () => void;
  onExploreGear: () => void;
}

interface Slide {
  category: string;
  quote: string;
  highlight: string;
  subtitle: string;
  image: string;
}

const SLIDES: Slide[] = [
  {
    category: "PREMIUM BRAND STRATEGY",
    quote: "WE BUILD BRANDS THAT DOMINATE INDUSTRIES.",
    highlight: "DOMINATE",
    subtitle: "Corporate Strategy, Premium Visual Guidelines & Identity Design Workspaces",
    image: "/src/assets/images/safari_jeep_portrait_1779444680943.png"
  },
  {
    category: "CULTURAL STORYTELLING",
    quote: "EVERY FRAME TELLS A CULTURAL STORY.",
    highlight: "STORY",
    subtitle: "Traditional Photography, Kids Concepts & Emotional Visual Storytelling",
    image: "/src/assets/images/krishna_kids_photography_1779444703846.png"
  },
  {
    category: "CINEMATIC ARTISTRY",
    quote: "VISUAL EMOTION CREATES LASTING IMPACT.",
    highlight: "EMOTION",
    subtitle: "Cinematic Dance Portraits, Sunset Concepts & Artistic Productions",
    image: "/src/assets/images/bharatanatyam_sunset_portrait_1779444727143.png"
  },
  {
    category: "LUXURY PRODUCTION",
    quote: "DIGITAL PRESENCE IS THE NEW LUXURY.",
    highlight: "LUXURY",
    subtitle: "Social Media Branding, Studio Productions & Content Marketing",
    image: "/src/assets/images/sathish_media_studio_portrait_1779444751261.png"
  },
  {
    category: "CREATIVE EXPERIMENTAL",
    quote: "CREATIVITY WITHOUT LIMITS.",
    highlight: "CREATIVITY",
    subtitle: "Illustration Art, Editorial Concepts & Experimental Branding",
    image: "/src/assets/images/artistic_newspaper_illustration_portrait_1779444774344.png"
  }
];

export default function Hero({ onPlayShowreel, onExploreGear }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const duration = 5000; // Auto slide every 5 seconds as requested
  const stepTime = 50;   // Update every 50ms

  // Preload and cache all custom slider backdrop images for instant flicker-free transitions
  useEffect(() => {
    SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  // Keyboard navigation support (ArrowLeft / ArrowRight)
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

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDES.length);
          return 0;
        }
        return prev + (100 / (duration / stepTime));
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, [isPaused, currentIndex]);

  const handlePrev = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const handleSelect = (idx: number) => {
    setProgress(0);
    setCurrentIndex(idx);
  };

  // Swipe gesture handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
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

  // Helper to dynamically highlight designated brand keywords with signature gradients (Orange -> Pink -> Purple)
  const renderFormattedQuote = (text: string, highlight: string) => {
    if (!highlight) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, index) => 
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={index} className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-500 bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(244,63,94,0.3)] leading-tight font-extrabold uppercase">
          {part}
        </span>
      ) : part
    );
  };

  const currentSlide = SLIDES[currentIndex];

  // Ken Burns scale and zoom animations configuration
  const bgVariants = {
    initial: { opacity: 0, scale: 1.0 },
    animate: { 
      opacity: 0.70, 
      scale: 1.12, 
      transition: { 
        duration: 5.0, // Matches 5.0s slide duration perfectly
        ease: 'linear',
        opacity: { duration: 1.2, ease: 'easeOut' }
      } 
    },
    exit: { opacity: 0, transition: { duration: 0.8, ease: 'easeIn' } }
  };

  const textVariants = {
    initial: { opacity: 0, y: 35, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: 'easeOut', delay: 0.05 } },
    exit: { opacity: 0, y: -25, filter: 'blur(12px)', transition: { duration: 0.5, ease: 'easeIn' } }
  };

  // Generating coordinates for soft moving glow accents / particles
  const PARTICLES = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    size: Math.random() * 5 + 3,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3,
    duration: Math.random() * 8 + 8,
  }));

  return (
    <section 
      id="hero" 
      className="relative min-h-[95vh] lg:min-h-screen bg-white flex flex-col justify-between items-center overflow-hidden pt-36 pb-12 px-6 text-center border-b border-slate-200/80 theme-transition group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Media Slider with Smooth Crossfading and Pristine Light Overlays */}
      <div className="absolute inset-0 z-0 select-none overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentIndex}
            variants={bgVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 w-full h-full animate-[pulse_8s_infinite_alternate]"
          >
            <img 
              src={currentSlide.image} 
              alt={currentSlide.quote} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover saturate-[1.0] brightness-[1.02] filter blur-[2px]"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Soft white screen/gradient overlays as defined in specifications */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.96), rgba(248,250,252,0.92), rgba(255,255,255,0.90))'
          }}
        />
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at center, transparent 30%, rgba(255,255,255,0.7) 100%)'
          }}
        />
      </div>

      {/* Floating Light Glow Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-orange-400/20 blur-[1px]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: ['0px', '-120px', '0px'],
              x: ['0px', `${Math.sin(p.id) * 30}px`, '0px'],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Soft light grid overlay */}
      <div 
        className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none z-0"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.03) 1px, transparent 1px)',
          backgroundSize: '3.5rem 3.5rem',
          maskImage: 'radial-gradient(ellipse 65%_55%_at_50%_50%, #000 70%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 65%_55%_at_50%_50%, #000 70%, transparent 100%)'
        }}
      />

      {/* Deep Blurred Backdrop Ambient Glow Orbs */}
      <div className="absolute top-[35%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-gradient-to-tr from-orange-200/40 via-pink-200/20 to-purple-200/40 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* Manual Left/Right Navigators - Only Visible on Large Screens on container hover */}
      <button 
        onClick={handlePrev}
        className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full border border-slate-200/65 bg-white/75 backdrop-blur-md opacity-0 group-hover:opacity-100 hover:opacity-100 scale-90 hover:scale-100 md:flex hidden items-center justify-center text-slate-800 hover:text-slate-900 hover:bg-white hover:border-slate-300 transition-all cursor-pointer shadow-lg active:scale-95"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button 
        onClick={handleNext}
        className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full border border-slate-200/65 bg-white/75 backdrop-blur-md opacity-0 group-hover:opacity-100 hover:opacity-100 scale-90 hover:scale-100 md:flex hidden items-center justify-center text-slate-800 hover:text-slate-900 hover:bg-white hover:border-slate-300 transition-all cursor-pointer shadow-lg active:scale-95"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Core Dynamic Content Block */}
      <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10 w-full mt-auto mb-auto select-none">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            variants={textVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex flex-col items-center w-full relative px-6 py-12 md:py-16 md:px-12 rounded-[32px] overflow-hidden bg-white/55 backdrop-blur-[24px] border border-white/80 shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-center"
          >
            {/* Elegant Background Glow behind text panel */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent pointer-events-none" />

            {/* Slide Category Capsule */}
            <div className="inline-flex items-center justify-center px-4.5 py-1.5 rounded-full bg-white/70 border border-slate-200/50 backdrop-blur-md mb-7 shadow-sm">
              <span className="font-mono text-[9px] text-[#be941c] tracking-[0.3em] font-extrabold uppercase">
                {currentSlide.category}
              </span>
            </div>

            {/* Huge Cinematic Headline Quote */}
            <h1 className="font-sans font-black text-2xl sm:text-4.5xl md:text-5.5xl lg:text-[64px] leading-[1.1] tracking-tight text-[#0f172a] max-w-4xl font-extrabold uppercase px-4">
              “{renderFormattedQuote(currentSlide.quote, currentSlide.highlight)}”
            </h1>

            {/* Related Subtitle description */}
            <p className="mt-6 text-[#475569] max-w-xl font-sans text-xs sm:text-sm font-normal leading-relaxed tracking-wide px-4">
              {currentSlide.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dynamic CTA buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <button
            id="hero-explore-services-btn"
            onClick={scrollToServices}
            className="w-full sm:w-auto px-8 py-4 bg-white/80 hover:bg-gradient-to-r hover:from-orange-500 hover:to-amber-500 hover:text-white border border-slate-200/80 text-slate-800 font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-300 shadow-[0_8px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_40px_rgba(239,68,68,0.2)] cursor-pointer active:scale-95 text-center transform hover:-translate-y-0.5"
          >
            EXPLORE SERVICES ↓
          </button>

          <button
            id="hero-start-project-btn"
            onClick={scrollToContact}
            className="w-full sm:w-auto px-7 py-4 border border-white bg-white/60 hover:bg-white/95 text-slate-800 font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer active:scale-95 group shadow-[0_8px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_45px_rgba(236,72,153,0.25)] transform hover:-translate-y-0.5"
          >
            <span className="w-5 h-5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center p-1.5 transition-transform group-hover:scale-110 shadow-[0_0_15px_rgba(244,63,94,0.3)]">
              <Play className="w-2.5 h-2.5 text-white fill-white translate-x-[1px]" />
            </span>
            START YOUR PROJECT
          </button>
        </div>

      </div>

      {/* Luxury Timeline Indicators and Selectrons */}
      <div className="w-full max-w-xl px-6 relative z-10 mt-auto mb-8">
        <div className="flex items-center justify-center gap-2 sm:gap-2.5">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className="group flex-1 py-1 focus:outline-none cursor-pointer"
              title={`Go to slide ${idx + 1}`}
            >
              <div className="h-[3px] w-full bg-slate-200/80 group-hover:bg-slate-300/90 transition-colors overflow-hidden rounded-full">
                <div 
                  className="h-full bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 rounded-full transition-all ease-linear"
                  style={{
                    width: idx === currentIndex ? `${progress}%` : idx < currentIndex ? '100%' : '0%',
                    transitionDuration: idx === currentIndex ? '50ms' : '250ms'
                  }}
                />
              </div>
            </button>
          ))}
        </div>
        <div className="flex justify-between mt-2.5 px-1">
          <span className="font-mono text-[7px] text-slate-400 tracking-[0.15em]">
            CINEMATIC ROTATION ACTIVE
          </span>
          <span className="font-mono text-[7.5px] text-slate-500 tracking-[0.15em] font-extrabold">
            {String(currentIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Bottom Center interactive scroll-down mouse element */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 cursor-pointer text-slate-400 hover:text-slate-600 transition-colors" onClick={scrollToServices}>
        <span className="font-mono text-[7.5px] tracking-[0.2em] uppercase font-bold">SCROLL TO WORK</span>
        <div className="w-4 h-6 border border-slate-300 rounded-full flex justify-center p-1 opacity-60">
          <motion.div 
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-1 rounded-full bg-[#be941c]" 
          />
        </div>
      </div>

      {/* Floating Left rail holding Social Icons */}
      <div className="hidden lg:flex flex-col items-center gap-6 absolute left-10 top-1/2 -translate-y-1/2 z-25 text-slate-400">
        <a href="#instagram" className="hover:text-[#be941c] transition-colors" title="Instagram Link">
          <Instagram className="w-4 h-4" />
        </a>
        <a href="#twitter" className="hover:text-[#be941c] transition-colors" title="Twitter Link">
          <Twitter className="w-4 h-4" />
        </a>
        <a href="#youtube" className="hover:text-[#be941c] transition-colors" title="YouTube Link">
          <Youtube className="w-4 h-4" />
        </a>
        <div className="w-[1px] h-20 bg-slate-200 mt-2" />
      </div>

    </section>
  );
}
