import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

interface SlideContentProps {
  title: string;
  subtitle: string;
  tag: string;
  onExploreClick: () => void;
  onStartProjectClick: () => void;
}

export default function SlideContent({
  title,
  subtitle,
  tag,
  onExploreClick,
  onStartProjectClick,
}: SlideContentProps) {
  // Stagger container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  // Blur reveal and fade up transitions
  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30, 
      filter: 'blur(10px)' 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { 
        type: 'spring',
        stiffness: 100,
        damping: 20,
        duration: 0.8 
      } 
    },
  };

  // Helper to render title with beautiful high-end gradient highlight
  const renderFormattedTitle = (text: string) => {
    if (text.includes("CREATIVITY WITHOUT LIMITS.")) {
      return (
        <span className="font-heading">
          “<span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent italic font-black">CREATIVITY</span> WITHOUT LIMITS.”
        </span>
      );
    }
    if (text.includes("PREMIUM BRAND STORYTELLING.")) {
      return (
        <span className="font-heading">
          “PREMIUM BRAND <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent font-black font-extrabold">STORYTELLING</span>.”
        </span>
      );
    }
    if (text.includes("LUXURY LIFESTYLE EXPERIENCES.")) {
      return (
        <span className="font-heading">
          “LUXURY LIFESTYLE <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent font-black font-extrabold">EXPERIENCES</span>.”
        </span>
      );
    }
    if (text.includes("CINEMATIC CULTURAL CAPTURES.")) {
      return (
        <span className="font-heading">
          “CINEMATIC <span className="bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent font-black font-extrabold">CULTURAL</span> CAPTURES.”
        </span>
      );
    }
    return text;
  };

  return (
    <div className="flex flex-col items-center w-full text-center max-w-5xl mx-auto relative z-10 px-4 md:px-0">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex flex-col items-center w-full"
      >
        {/* Dynamic Category Tag Capsule - Dark translucent premium overlay */}
        <motion.div 
          variants={itemVariants}
          className="inline-flex items-center justify-center px-4.5 py-1.5 rounded-full bg-black/40 border border-white/10 backdrop-blur-md mb-6 shadow-lg"
        >
          <span className="font-mono text-[9px] text-[#ffd03a] tracking-[0.3em] font-extrabold uppercase drop-shadow-sm">
            {tag}
          </span>
        </motion.div>

        {/* Floating Cinematic Headline Quote with responsive clamp style */}
        <motion.h1 
          variants={itemVariants}
          style={{
            fontSize: 'clamp(2.2rem, 7vw, 5.8rem)',
            textShadow: '0 8px 32px rgba(0, 0, 0, 0.45), 0 2px 10px rgba(0, 0, 0, 0.3)',
            letterSpacing: '-2px',
            lineHeight: '0.98',
          }}
          className="font-sans font-extrabold text-white max-w-5xl uppercase px-2 select-none"
        >
          {renderFormattedTitle(title)}
        </motion.h1>

        {/* Subtitle floating elegant typography on top of background */}
        <motion.p 
          variants={itemVariants}
          style={{
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.55), 0 1px 3px rgba(0, 0, 0, 0.35)'
          }}
          className="mt-6 text-white/90 max-w-2xl font-sans text-xs sm:text-sm md:text-base font-medium leading-relaxed tracking-wide px-4"
        >
          {subtitle}
        </motion.p>

        {/* Dynamic Premium White Theme Hero Control Buttons - Floating */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4.5 mt-8 w-full sm:w-auto px-4"
        >
          {/* Explore Button: White glass button with backdrop blur */}
          <button
            id="hero-explore-services-btn"
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_30px_rgba(255,255,255,0.15)] cursor-pointer text-center transform hover:-translate-y-0.5"
          >
            EXPLORE SERVICES ↓
          </button>

          {/* Start Project Button: Elegant gradient glow button */}
          <button
            id="hero-start-project-btn"
            onClick={onStartProjectClick}
            className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 hover:brightness-110 active:scale-95 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_8px_30px_rgba(239,68,68,0.35)] hover:shadow-[0_12px_40px_rgba(239,68,68,0.55)] transform hover:-translate-y-0.5"
          >
            <span className="w-5 h-5 rounded-full bg-white/25 flex items-center justify-center p-1.5 transition-transform group-hover:scale-110">
              <Play className="w-2.5 h-2.5 text-white fill-white translate-x-[1px]" />
            </span>
            START YOUR PROJECT
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}

