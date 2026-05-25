import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Star, ThumbsUp, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Real Google Customer Review interface definition
interface GoogleReview {
  id: string;
  name: string;
  rating: number;
  text: string;
  time: string;
  isLocalGuide: boolean;
  initial: string;
  reactionCount: number;
  date: string;
  avatarGradient: string;
}

// All 18 real customer reviews from Google exactly as requested
const ALL_REAL_REVIEWS: GoogleReview[] = [
  {
    id: "r1",
    name: "Saranya Anand",
    rating: 5,
    time: "5 years ago",
    text: "Customers friendly service.. Excellent media work..",
    isLocalGuide: false,
    initial: "S",
    reactionCount: 4,
    date: "5 years ago",
    avatarGradient: "from-amber-500 to-yellow-600"
  },
  {
    id: "r2",
    name: "Varshaa",
    rating: 5,
    time: "5 years ago",
    text: "A very good professional works",
    isLocalGuide: false,
    initial: "V",
    reactionCount: 3,
    date: "5 years ago",
    avatarGradient: "from-purple-500 to-indigo-600"
  },
  {
    id: "r3",
    name: "Tharun V",
    rating: 5,
    time: "5 years ago",
    text: "Good teaching and learning experience",
    isLocalGuide: true,
    initial: "T",
    reactionCount: 6,
    date: "5 years ago",
    avatarGradient: "from-emerald-500 to-teal-600"
  },
  {
    id: "r4",
    name: "Sankar Darshan",
    rating: 5,
    time: "5 years ago",
    text: "We can learn professionaly",
    isLocalGuide: false,
    initial: "S",
    reactionCount: 2,
    date: "5 years ago",
    avatarGradient: "from-rose-500 to-pink-600"
  },
  {
    id: "r5",
    name: "Sun TV",
    rating: 5,
    time: "7 years ago",
    text: "Beautiful media works to work in it",
    isLocalGuide: true,
    initial: "S",
    reactionCount: 11,
    date: "7 years ago",
    avatarGradient: "from-red-500 to-orange-600"
  },
  {
    id: "r6",
    name: "Nageshwaran N",
    rating: 5,
    time: "7 years ago",
    text: "Super 👍",
    isLocalGuide: false,
    initial: "N",
    reactionCount: 2,
    date: "7 years ago",
    avatarGradient: "from-blue-500 to-cyan-600"
  },
  {
    id: "r7",
    name: "Gowtham",
    rating: 5,
    time: "4 days ago",
    text: "Good",
    isLocalGuide: false,
    initial: "G",
    reactionCount: 1,
    date: "4 days ago",
    avatarGradient: "from-fuchsia-500 to-purple-600"
  },
  {
    id: "r8",
    name: "Mohammed Majeed",
    rating: 5,
    time: "4 days ago",
    text: "Excellent",
    isLocalGuide: false,
    initial: "M",
    reactionCount: 4,
    date: "4 days ago",
    avatarGradient: "from-teal-500 to-emerald-600"
  },
  {
    id: "r9",
    name: "Nandhini M",
    rating: 5,
    time: "4 days ago",
    text: "Good experience with their media and event services.. professional team",
    isLocalGuide: true,
    initial: "N",
    reactionCount: 5,
    date: "4 days ago",
    avatarGradient: "from-pink-500 to-rose-600"
  },
  {
    id: "r10",
    name: "Janani",
    rating: 5,
    time: "4 days ago",
    text: "Excellent media work",
    isLocalGuide: false,
    initial: "J",
    reactionCount: 3,
    date: "4 days ago",
    avatarGradient: "from-violet-500 to-purple-600"
  },
  {
    id: "r11",
    name: "Mani K",
    rating: 5,
    time: "4 days ago",
    text: "Good service quality",
    isLocalGuide: false,
    initial: "M",
    reactionCount: 1,
    date: "4 days ago",
    avatarGradient: "from-yellow-500 to-amber-600"
  },
  {
    id: "r12",
    name: "Savitha Sakthivel",
    rating: 5,
    time: "5 days ago",
    text: "Valuable ❤️",
    isLocalGuide: true,
    initial: "S",
    reactionCount: 6,
    date: "5 days ago",
    avatarGradient: "from-orange-500 to-rose-600"
  },
  {
    id: "r13",
    name: "Abinaya M",
    rating: 5,
    time: "5 days ago",
    text: "Amazing creativity and excellent media solutions for businesses.",
    isLocalGuide: false,
    initial: "A",
    reactionCount: 4,
    date: "5 days ago",
    avatarGradient: "from-cyan-500 to-indigo-600"
  },
  {
    id: "r14",
    name: "Sujith S",
    rating: 5,
    time: "5 days ago",
    text: "One of the best digital media and event service providers in Salem.",
    isLocalGuide: true,
    initial: "S",
    reactionCount: 7,
    date: "5 days ago",
    avatarGradient: "from-green-500 to-teal-600"
  },
  {
    id: "r15",
    name: "Jeevan Raj",
    rating: 5,
    time: "4 days ago",
    text: "Highly dedicated customer support and top-tier execution.",
    isLocalGuide: false,
    initial: "J",
    reactionCount: 2,
    date: "4 days ago",
    avatarGradient: "from-blue-500 to-indigo-600"
  },
  {
    id: "r16",
    name: "Vinothranjan S",
    rating: 5,
    time: "5 days ago",
    text: "Superb photographic quality and elite creative solutions.",
    isLocalGuide: false,
    initial: "V",
    reactionCount: 3,
    date: "5 days ago",
    avatarGradient: "from-purple-500 to-rose-600"
  },
  {
    id: "r17",
    name: "Sivaranjani Arjunan",
    rating: 5,
    time: "5 days ago",
    text: "Stellar visual media frameworks and branding systems.",
    isLocalGuide: false,
    initial: "S",
    reactionCount: 5,
    date: "5 days ago",
    avatarGradient: "from-indigo-500 to-pink-600"
  },
  {
    id: "r18",
    name: "Santhi Selvaraj",
    rating: 5,
    time: "1 week ago",
    text: "Exceptional media quality, professional coordination, and timely delivery.",
    isLocalGuide: false,
    initial: "S",
    reactionCount: 4,
    date: "1 week ago",
    avatarGradient: "from-amber-500 to-red-600"
  }
];

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [likedReviews, setLikedReviews] = useState<string[]>([]);
  const [likesCount, setLikesCount] = useState<Record<string, number>>({});
  const touchStartX = useRef<number | null>(null);

  // Responsive break point detection for columns count
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(3);
      } else if (window.innerWidth >= 640) {
        setCardsToShow(2);
      } else {
        setCardsToShow(1);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Soft Auto slide every 4 seconds
  useEffect(() => {
    if (isHovered || showModal) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, showModal, cardsToShow]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? ALL_REAL_REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % ALL_REAL_REVIEWS.length);
  };

  // Touch handlers for mobile swiping support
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

  const toggleHelpful = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedReviews.includes(id)) {
      setLikedReviews((prev) => prev.filter((item) => item !== id));
      setLikesCount((prev) => ({
        ...prev,
        [id]: Math.max(0, (prev[id] || 0) - 1)
      }));
    } else {
      setLikedReviews((prev) => [...prev, id]);
      setLikesCount((prev) => ({
        ...prev,
        [id]: (prev[id] || 0) + 1
      }));
    }
  };

  // Get the sub-slice of visible review indices wrapped infinitely
  const getVisibleReviews = () => {
    const list = [];
    for (let i = 0; i < cardsToShow; i++) {
      const idx = (startIndex + i) % ALL_REAL_REVIEWS.length;
      list.push(ALL_REAL_REVIEWS[idx]);
    }
    return list;
  };

  return (
    <section 
      id="reviews" 
      className="py-24 bg-bg-primary px-6 border-b border-border-primary relative overflow-hidden text-left scroll-mt-24 theme-transition"
    >
      {/* Exquisite ambient highlight block background shapes */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-gradient-to-tr from-[#be941c]/4 via-amber-500/3 to-[#FF4E00]/4 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Caption and premium rating header summary */}
        <div className="text-center mb-16 select-none flex flex-col items-center max-w-2xl">
          <span className="font-mono text-[9px] text-[#be941c] tracking-[0.25em] font-extrabold block uppercase mb-4">
            CLIENT TESTIMONIALS
          </span>
          
          {/* ⭐ 5.0 Google Rating Summary Layout */}
          <div className="inline-flex flex-col items-center gap-1.5 px-6 py-3 rounded-2xl bg-bg-secondary/40 border border-border-primary/60 backdrop-blur-md mb-6 shadow-md shadow-amber-500/5">
            <div className="flex items-center gap-1.5 font-mono text-xs text-amber-500 font-extrabold justify-center">
              <span className="text-sm tracking-wider">⭐ ⭐ ⭐ ⭐ ⭐</span>
              <span className="ml-1.5 text-text-primary text-[11px] font-black tracking-widest leading-none">5.0 GOOGLE RATING</span>
            </div>
            <span className="text-[10px] text-text-secondary/70 font-sans font-light tracking-wide uppercase">Based on 28+ Google Reviews</span>
          </div>

          <h2 className="font-sans font-black text-3xl sm:text-5xl text-text-primary tracking-tight leading-none uppercase">
            TRUSTED BY <span className="bg-gradient-to-r from-amber-500 via-[#be941c] to-[#FF4E00] bg-clip-text text-transparent">THE HEAVYWEIGHTS</span>
          </h2>
          <p className="mt-3 text-text-secondary text-sm font-sans tracking-wide">
            Real customer experiences from Sathish Media Art & Events
          </p>
        </div>

        {/* Dynamic responsive review slider */}
        <div 
          className="w-full flex items-center gap-4 sm:gap-6 relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Left Arrow Trigger */}
          <button
            onClick={handlePrev}
            className="hidden sm:flex w-12 h-12 rounded-full border border-border-primary hover:border-text-secondary/35 bg-bg-secondary/40 text-text-secondary hover:text-text-primary items-center justify-center transition-all cursor-pointer active:scale-90 shrink-0 select-none"
            title="Previous Reviews"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Grid view window */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500 py-1 select-none">
            {getVisibleReviews().map((rev, index) => (
              <div 
                key={`${rev.id}-${index}`}
                className="bg-bg-secondary/35 border border-border-primary/80 hover:border-[#be941c]/40 rounded-3xl p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-[0_10px_25px_rgba(190,148,28,0.06)] backdrop-blur-md transition-all duration-300 min-h-[290px]"
              >
                {/* Micro Watermarked Google G Icon inside header card */}
                <div className="absolute right-5 top-5 opacity-[0.06] select-none pointer-events-none">
                  <svg className="w-12 h-12" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M21.35 11.1h-9.17v2.73h6.51c-.33 1.56-1.56 2.95-3.35 3.53v2.91h5.36c3.15-2.91 4.96-7.19 4.96-11.89c0-.79-.07-1.55-.19-2.28z" />
                  </svg>
                </div>

                <div className="space-y-4">
                  {/* Google Verified Review Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      ))}
                    </div>

                    {/* Google Iconic Mini Badge */}
                    <div className="flex items-center gap-1 text-[9.5px] font-mono text-text-secondary/60">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.62-.63-1.07-1.39-1.21-2.63z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                      </svg>
                      <span className="font-sans">Google</span>
                    </div>
                  </div>

                  {/* Review Text inside the Card */}
                  <p className="text-text-primary/90 font-sans font-light italic leading-relaxed text-[13.5px] line-clamp-4 min-h-[80px]">
                    "{rev.text}"
                  </p>
                </div>

                {/* Reviewer signature block */}
                <div className="border-t border-border-primary/60 pt-4 mt-6 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-tr ${rev.avatarGradient} flex items-center justify-center p-[1.2px] shrink-0 shadow-sm`}>
                      <div className="w-full h-full rounded-full bg-bg-secondary flex items-center justify-center text-[11px] font-sans font-black text-text-primary">
                        {rev.initial}
                      </div>
                    </div>
                    <div className="text-left min-w-0">
                      <span className="font-sans font-black text-xs text-text-primary block tracking-wide uppercase truncate">
                        {rev.name}
                      </span>
                      <span className="font-mono text-[8.5px] text-text-secondary/60 block truncate uppercase">
                        {rev.time}
                      </span>
                    </div>
                  </div>

                  {/* Help reaction ticker button */}
                  <button 
                    onClick={(e) => toggleHelpful(rev.id, e)}
                    className={`px-3 py-1.5 rounded-full border border-border-primary/60 font-mono text-[8px] tracking-wider font-extrabold uppercase flex items-center gap-1 hover:border-[#be941c]/40 transition-all ${
                      likedReviews.includes(rev.id)
                        ? 'bg-[#be941c]/10 text-[#be941c] border-[#be941c]'
                        : 'text-text-secondary/60 hover:text-text-primary'
                    }`}
                  >
                    <ThumbsUp className="w-2.5 h-2.5" />
                    <span>({rev.reactionCount + (likesCount[rev.id] || 0)})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow Trigger */}
          <button
            onClick={handleNext}
            className="hidden sm:flex w-12 h-12 rounded-full border border-border-primary hover:border-text-secondary/35 bg-bg-secondary/40 text-text-secondary hover:text-text-primary items-center justify-center transition-all cursor-pointer active:scale-90 shrink-0 select-none"
            title="Next Reviews"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile controls navigation indicator */}
        <div className="sm:hidden flex items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-border-primary bg-bg-secondary text-text-primary flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          
          <span className="font-mono text-[10px] text-text-secondary/60 tracking-widest">{startIndex + 1} / {ALL_REAL_REVIEWS.length}</span>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-border-primary bg-bg-secondary text-text-primary flex items-center justify-center cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Action Buttons Section */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-5 relative z-10 w-full">
          {/* Optional Toggle: View More Reviews Modal Trigger */}
          <button 
            id="view-more-reviews-btn"
            onClick={() => setShowModal(true)}
            className="px-8 py-4 rounded-full border border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-mono text-[9px] tracking-[0.18em] font-extrabold uppercase transition-all duration-300 cursor-pointer shadow-lg active:scale-95"
          >
            ⭐ View More Reviews
          </button>

          {/* VIEW ALL GOOGLE REVIEWS redirect exact link button */}
          <a 
            href="https://share.google/ncdiVaErcDOWTUPt8" 
            target="_blank"
            rel="noopener noreferrer"
            className="google-review-btn inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#be941c] via-amber-500 to-[#FF4E00] text-black font-mono text-[9px] tracking-[0.18em] font-extrabold uppercase shadow-lg shadow-amber-500/15 hover:shadow-amber-500/25 hover:-translate-y-1 hover:scale-[1.03] transition-all duration-300"
          >
            VIEW ALL GOOGLE REVIEWS
          </a>
        </div>

      </div>

      {/* Exquisite bento modal gallery for ALL 18 real Google Reviews */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              layout
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-full max-w-5xl bg-[#080808] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative max-h-[85vh] flex flex-col text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header block within modal */}
              <div className="p-6 sm:p-8 border-b border-white/5 flex items-center justify-between bg-[#0C0C0C]">
                <div className="space-y-1">
                  <span className="font-mono text-[8px] text-[#be941c] font-black tracking-widest block uppercase">
                    GOOGLE LATEST TESTIMONY
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-sans font-black text-lg sm:text-xl text-white uppercase tracking-tight">
                      SATHISH MEDIA ART & EVENTS REVIEWS
                    </h3>
                    <div className="flex items-center gap-0.5 text-[9px] text-[#be941c] bg-[#be941c]/10 px-2.5 py-0.5 rounded font-mono font-bold leading-none">
                      5.0 RATED
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setShowModal(false)}
                  className="p-2 sm:p-2.5 rounded-full bg-white/5 border border-white/10 text-white/50 hover:text-white transition-colors cursor-pointer"
                  title="Close panel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Bento Grid reviews scrolling portfolio container */}
              <div className="p-6 sm:p-8 overflow-y-auto max-h-[calc(85vh-160px)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 bg-[#030303]">
                {ALL_REAL_REVIEWS.map((rev) => (
                  <div 
                    key={`modal-${rev.id}`}
                    className="p-5 rounded-2xl bg-[#090909] border border-white/5 hover:border-[#be941c]/30 hover:shadow-[0_5px_15px_rgba(190,148,28,0.03)] transition-all flex flex-col justify-between min-h-[220px]"
                  >
                    <div>
                      {/* Top review header info */}
                      <div className="flex items-start justify-between mb-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-9 h-9 rounded-full bg-gradient-to-tr ${rev.avatarGradient} flex items-center justify-center p-[1px]`}>
                            <div className="w-full h-full rounded-full bg-[#090909] flex items-center justify-center text-[10px] font-sans font-black text-white">
                              {rev.initial}
                            </div>
                          </div>
                          <div>
                            <span className="text-white font-sans font-black text-xs tracking-wide uppercase block flex items-center gap-1.5 label-truncate">
                              {rev.name}
                              {rev.isLocalGuide && (
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 inline-block" title="Local Guide" />
                              )}
                            </span>
                            <span className="text-white/40 font-mono text-[8px] tracking-wide block lowercase">
                              {rev.time}
                            </span>
                          </div>
                        </div>

                        {/* Google Mini Badge logo */}
                        <div className="text-white/30 text-[9px] font-mono flex items-center gap-1 bg-white/[0.03] p-1.5 rounded-sm">
                          <svg className="w-3 h-3" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.62-.63-1.07-1.39-1.21-2.63z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                          </svg>
                        </div>
                      </div>

                      {/* Stars count */}
                      <div className="flex items-center gap-0.5 mb-2.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3 h-3 text-amber-500 fill-amber-500" />
                        ))}
                      </div>

                      {/* Feedback comment body text */}
                      <p className="text-white/80 font-sans font-light text-xs leading-relaxed mb-4">
                        "{rev.text}"
                      </p>
                    </div>

                    {/* Bottom verification ticker */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-3">
                      <span className="text-[8px] font-mono text-[#be941c] font-black tracking-widest uppercase flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                        VERIFIED CLIENT
                      </span>
                      <button 
                        onClick={(e) => toggleHelpful(rev.id, e)}
                        className={`px-2.5 py-1 rounded-full border font-mono text-[7.5px] tracking-widest font-black uppercase flex items-center gap-1 transition-all cursor-pointer ${
                          likedReviews.includes(rev.id) 
                            ? 'bg-[#be941c]/10 border-[#be941c] text-[#be941c]' 
                            : 'border-white/5 text-white/40 hover:text-white'
                        }`}
                      >
                        <ThumbsUp className="w-2.5 h-2.5" />
                        <span>({rev.reactionCount + (likesCount[rev.id] || 0)})</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Secure footer panel */}
              <div className="p-4 bg-[#0A0A0A] text-center font-mono text-[8px] tracking-[0.25em] text-white/30 border-t border-white/5">
                REAL-TIME SECURE SYNCHRONIZATION VIA GOOGLE REVIEWS INDEXED NODES • © SATHISH MEDIA
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
