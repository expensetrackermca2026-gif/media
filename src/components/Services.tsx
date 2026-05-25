import React, { useState, useRef, useEffect } from 'react';
import { Compass, Shapes, Film, Camera, Megaphone, Share2, Monitor, Printer, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ServiceItem {
  id: string;
  uniqueId: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  bgImage: string;
  hoverImage?: string; // Floating preview / alternative uploaded portfolio image for transitions
  ringColor: string;
  glowColor: string;
}

interface ServicesProps {
  onSelectService?: (id: string) => void;
}

export default function Services({ onSelectService }: ServicesProps = {}) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Precision mapped service data matching all visual and content specifications
  const SERVICES_DATA: ServiceItem[] = [
    {
      id: 'srv-branding',
      uniqueId: 'SRV-001',
      title: 'Branding',
      tagline: 'IDENTITY SYSTEMS',
      description: 'Luxury identity systems crafted for brands that demand authority.',
      icon: <Compass className="w-5 h-5" />,
      bgImage: '/src/assets/images/artistic_newspaper_illustration_portrait_1779444774344.png', // Artistic branding layout
      hoverImage: '/src/assets/images/safari_jeep_portrait_1779444680943.png', // Secondary lifestyle portrait
      ringColor: 'border-orange-500/35 text-orange-600 bg-orange-500/5',
      glowColor: 'rgba(249,115,22,0.15)'
    },
    {
      id: 'srv-logo',
      uniqueId: 'SRV-002',
      title: 'Designing',
      tagline: 'VISUAL DESIGN SOLUTIONS',
      description: 'Bespoke posters, UI/UX layouts, 3D renders, brand guidelines, and cinematic graphic systems.',
      icon: <Shapes className="w-5 h-5" />,
      bgImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80', // Premium graphic design workspace
      ringColor: 'border-emerald-500/35 text-emerald-600 bg-emerald-500/5',
      glowColor: 'rgba(16,185,129,0.15)'
    },
    {
      id: 'srv-video-photo',
      uniqueId: 'SRV-003',
      title: 'Video Production & Photography',
      tagline: 'CINEMATIC VISUAL CAPTURE',
      description: 'High-end filmmaking, editorial photography, luxury portraits, drone visuals, and emotionally engineered visual narratives.',
      icon: <Film className="w-5 h-5" />,
      bgImage: '/src/assets/images/bharatanatyam_sunset_portrait_1779444727143.png', // Spectacular sunset photography
      hoverImage: '/src/assets/images/krishna_kids_photography_1779444703846.png', // Alternative premium photography setup
      ringColor: 'border-rose-500/35 text-rose-600 bg-rose-500/5',
      glowColor: 'rgba(244,63,94,0.15)'
    },
    {
      id: 'srv-events',
      uniqueId: 'SRV-004',
      title: 'Events',
      tagline: 'LIVE EXPERIENCES',
      description: 'Luxury event coverage, stage productions, wedding storytelling, corporate launches, cultural festivals, and unforgettable celebration visuals.',
      icon: <Sparkles className="w-5 h-5 animate-pulse" />,
      bgImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80', // Grand luxury event setting
      ringColor: 'border-amber-500/40 text-amber-700 bg-amber-500/5',
      glowColor: 'rgba(217,119,6,0.18)'
    },
    {
      id: 'srv-advertising',
      uniqueId: 'SRV-005',
      title: 'Advertising',
      tagline: 'CULTURAL CAMPAIGNS',
      description: 'Disruptive campaigns built for mass cultural attention.',
      icon: <Megaphone className="w-5 h-5" />,
      bgImage: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80', // High-end ad display environment
      ringColor: 'border-indigo-500/35 text-indigo-600 bg-indigo-500/5',
      glowColor: 'rgba(99,102,241,0.15)'
    },
    {
      id: 'srv-social',
      uniqueId: 'SRV-006',
      title: 'Social Media Marketing',
      tagline: 'DIGITAL ECOSYSTEMS',
      description: 'High-conversion digital ecosystems powered by strategic creativity.',
      icon: <Share2 className="w-5 h-5" />,
      bgImage: '/src/assets/images/sathish_media_studio_portrait_1779444751261.png', // Satish Media yellow blazer neon workspace
      ringColor: 'border-purple-500/40 text-[#be941c] bg-purple-500/5',
      glowColor: 'rgba(168,85,247,0.15)'
    },
    {
      id: 'srv-web',
      uniqueId: 'SRV-007',
      title: 'Web & App Designing',
      tagline: 'IMMERSIVE PLATFORMS',
      description: 'Immersive modern websites and application experiences built for premium digital presence.',
      icon: <Monitor className="w-5 h-5" />,
      bgImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80', // Design workspace dashboard UI
      ringColor: 'border-cyan-500/35 text-cyan-600 bg-cyan-500/5',
      glowColor: 'rgba(6,182,212,0.15)'
    },
    {
      id: 'srv-print',
      uniqueId: 'SRV-008',
      title: 'Printing Services',
      tagline: 'LUXURY SURFACE',
      description: 'Luxury print craftsmanship with tactile visual excellence.',
      icon: <Printer className="w-5 h-5" />,
      bgImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80', // High-end print layout papers
      ringColor: 'border-violet-500/35 text-violet-600 bg-violet-500/5',
      glowColor: 'rgba(139,92,246,0.15)'
    }
  ];

  const handleStartProjectClick = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Gentle floating orbs parameters
  const ORBS = [
    { left: '10%', top: '15%', width: '380px', height: '380px', bg: 'bg-orange-200/20' },
    { right: '8%', bottom: '20%', width: '450px', height: '450px', bg: 'bg-purple-200/20' },
    { left: '30%', top: '50%', width: '300px', height: '300px', bg: 'bg-indigo-100/30' },
    { right: '35%', top: '5%', width: '350px', height: '350px', bg: 'bg-amber-100/25' },
  ];

  return (
    <section 
      id="services" 
      className="bg-gradient-to-b from-[#ffffff] via-[#f8f8fa] to-[#eef1f5] py-32 px-6 border-b border-slate-200 relative overflow-hidden text-left scroll-mt-24 theme-transition"
    >
      {/* Light Cinematic grid overlay & background effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        
        {/* Soft light grid overlay */}
        <div 
          className="absolute inset-0 opacity-40 mix-blend-multiply"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.03) 1px, transparent 1px)',
            backgroundSize: '4rem 4rem',
            maskImage: 'radial-gradient(ellipse 65%_55%_at_50%_50%, #000 70%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65%_55%_at_50%_50%, #000 70%, transparent 100%)'
          }}
        />

        {/* Ambient background soft blur circles */}
        {ORBS.map((orb, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full blur-[110px] pointer-events-none ${orb.bg}`}
            style={{
              left: orb.left,
              right: orb.right,
              top: orb.top,
              bottom: orb.bottom,
              width: orb.width,
              height: orb.height,
            }}
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Floating subtle modern particles */}
        <div className="absolute inset-0 opacity-20 overflow-hidden">
          {Array.from({ length: 6 }).map((_, idx) => (
            <motion.div
              key={idx}
              className="absolute w-1.5 h-1.5 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full blur-[1px]"
              style={{
                left: `${15 + idx * 14}%`,
                top: `${20 + idx * 12}%`,
              }}
              animate={{
                y: [0, -70, 0],
                opacity: [0.1, 0.5, 0.1],
              }}
              transition={{
                duration: 6 + idx * 2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: idx * 0.4,
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* ELITE CREATIVE ECOSYSTEM SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-24">
          <div className="max-w-3xl text-left">
            <span className="font-mono text-[9.5px] text-[#be941c] tracking-[0.35em] font-extrabold block uppercase mb-4 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#be941c] animate-spin" />
              ELITE CREATIVE ECOSYSTEM
            </span>
            
            <h2 className="font-sans font-black text-4xl sm:text-6xl text-slate-900 tracking-tight leading-[0.98] uppercase">
              OUR <br />
              <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(244,63,94,0.15)] leading-tight font-extrabold">SERVICES</span>
            </h2>

            {/* Glowing animated line effect */}
            <div className="relative mt-7 mb-4 w-36 h-[3.5px] rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 overflow-hidden shadow-[0_2px_15px_rgba(239,68,68,0.25)]">
              <motion.div 
                className="absolute inset-x-0 h-full bg-white/70"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>

          <div className="max-w-md text-left lg:border-l lg:border-slate-200 lg:pl-8 py-2">
            <p className="font-sans text-slate-600 text-[13.5px] font-normal leading-relaxed tracking-wide">
              Luxury branding, cinematic storytelling, and high-conversion digital experiences engineered for modern brands.
            </p>
          </div>
        </div>

        {/* ELEGANT SERVICE CARD GRID WITH UNEVEN GRID COMPOSITION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES_DATA.map((srv, index) => {
            // Give even elements a dynamic shift visually desktop style to make an elegant, uneven bento layout
            const gridOffsetClass = index % 4 === 1 ? 'lg:translate-y-6' : index % 4 === 3 ? 'lg:translate-y-12' : '';
            return (
              <InteractiveServiceCard 
                 key={srv.id} 
                 service={srv} 
                 extraClass={gridOffsetClass}
                 index={index}
                 isFocused={hoveredCard === srv.id}
                 onHoverState={(hovered) => setHoveredCard(hovered ? srv.id : null)}
                 onProjectClick={() => {
                   if (onSelectService) {
                     onSelectService(srv.id);
                   } else {
                     handleStartProjectClick();
                   }
                 }}
              />
            );
          })}
        </div>

        {/* BOTTOM METRIC RIBBON */}
        <div className="mt-36 pt-12 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-8 text-left select-none">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[8.5px] text-[#be941c] tracking-[0.25em] font-bold block uppercase">AGENCY CAPACITY</span>
            <h4 className="font-sans font-black text-xl text-slate-800 uppercase tracking-tight">CRAFTED WITHOUT COMPROMISE</h4>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div className="flex flex-col text-left">
              <span className="font-sans font-black text-3xl text-[#be941c] bg-gradient-to-r from-[#be941c] to-amber-500 bg-clip-text text-transparent">100%</span>
              <span className="font-mono text-[8px] text-slate-500 tracking-widest uppercase">In-house Execution</span>
            </div>
            
            <div className="flex flex-col text-left">
              <span className="font-sans font-black text-3xl text-orange-500 bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">4K Quality</span>
              <span className="font-mono text-[8px] text-slate-500 tracking-widest uppercase">Standard Broadcast Grade</span>
            </div>

            <div className="flex flex-col text-left">
              <span className="font-sans font-black text-3xl text-purple-600 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">24/7 Support</span>
              <span className="font-mono text-[8px] text-slate-500 tracking-widest uppercase">Dedicated System Nodes</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// Interactive Premium Service Card with Custom Parallax Coordinate Engine and Dual Backdrops
interface CardProps {
  key?: React.Key;
  service: ServiceItem;
  extraClass: string;
  index: number;
  isFocused: boolean;
  onHoverState: (hovered: boolean) => void;
  onProjectClick: () => void;
}

function InteractiveServiceCard({ service, extraClass, index, isFocused, onHoverState, onProjectClick }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hoverImageActive, setHoverImageActive] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // value from -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // value from -0.5 to 0.5
    setCoords({ x, y });
  };

  const handleMouseEnter = () => {
    onHoverState(true);
    setHoverImageActive(true);
  };

  const handleMouseLeave = () => {
    onHoverState(false);
    setHoverImageActive(false);
    setCoords({ x: 0, y: 0 }); // reset coordinates
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onProjectClick}
      className={`relative min-h-[490px] rounded-[32px] overflow-hidden border transition-all duration-500 ease-out flex flex-col justify-between group cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.02)] backdrop-blur-xl ${extraClass} ${
        isFocused 
          ? 'border-white bg-white/82 shadow-[0_20px_50px_rgba(15,23,42,0.08)] -translate-y-3' 
          : 'border-white/40 bg-white/72'
      }`}
    >
      
      {/* 1. PORTFOLIO BACKGROUND IMAGE INTERGATION (Soft, premium, and fully visible) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-[32px]">
        {/* Base service image */}
        <img 
          src={service.bgImage} 
          alt={service.title} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover saturate-[0.95] opacity-55 transition-all duration-700 ease-out"
          style={{
            transform: isFocused 
              ? `scale(1.15) translate(${coords.x * 12}px, ${coords.y * 12}px)` 
              : 'scale(1.0) translate(0px, 0px)'
          }}
        />

        {/* Hover-reveal alternative image (high-fidelity portfolio captures) */}
        {service.hoverImage && (
          <div 
            className="absolute inset-0 transition-opacity duration-700 ease-in-out"
            style={{ opacity: hoverImageActive ? 1 : 0 }}
          >
            <img 
              src={service.hoverImage} 
              alt={`${service.title} Alternate Preview`} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover saturate-[0.95] opacity-65 transition-transform duration-700 ease-out"
              style={{
                transform: isFocused 
                  ? `scale(1.15) translate(${coords.x * 16}px, ${coords.y * 16}px)` 
                  : 'scale(1.05) translate(0px, 0px)'
              }}
            />
          </div>
        )}

        {/* Soft, custom premium white-glass gradient overlays so the image is beautifully visible, yet text is extremely legible */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/55 to-white/95 transition-all duration-500 group-hover:via-white/50 group-hover:to-white/90" />
        
        {/* Prismatic glass light-reflection effect */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
          style={{
            background: isFocused 
              ? `radial-gradient(circle at ${(coords.x + 0.5) * 100}% ${(coords.y + 0.5) * 100}%, rgba(255,255,255,0.7) 0%, transparent 60%)` 
              : 'none'
          }}
        />

        {/* Luxury Light sweep pass */}
        <div className="absolute w-[200%] h-[30%] bg-gradient-to-r from-transparent via-white/35 to-transparent -rotate-45 -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-[1200ms] pointer-events-none" />
      </div>

      {/* 2. CARD HEADER: DETAILED GLASS CIRCULAR BADGES AND COUNTERS */}
      <div className="p-7 relative z-10 flex items-center justify-between pointer-events-none select-none">
        
        {/* Soft elegant icon badge with active neon circle shadow */}
        <div 
          className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-500 z-10 shadow-sm ${service.ringColor} ${
            isFocused ? 'scale-115 shadow-md rotate-[360deg] border-white bg-white/95' : ''
          }`}
          style={{
            boxShadow: isFocused ? `0 8px 16px -4px ${service.glowColor}` : ''
          }}
        >
          {service.icon}
        </div>

        {/* Sophisticated light numbered tracking node */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] text-[#FF4E00] tracking-wider font-extrabold bg-[#FF4E00]/10 px-2 py-0.5 rounded-sm">
            {service.uniqueId}
          </span>
          <span className="font-mono text-[9px] text-slate-400 tracking-widest uppercase font-bold">
            [ 0{index + 1} ]
          </span>
        </div>
      </div>

      {/* 3. CAPTION: TRANSLUCENT WHITE GLASS PANEL WITH LUXURIOUS METRIC ANCHORS */}
      <div 
        className="p-7 relative z-10 select-none text-left flex flex-col justify-end w-full"
        style={{
          transform: isFocused 
            ? `translate(${coords.x * -6}px, ${coords.y * -6}px)` 
            : 'translate(0px, 0px)',
          transition: 'transform 0.2s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      >
        <div className="bg-white/85 backdrop-blur-lg border border-white/50 p-6 rounded-2xl relative overflow-hidden shadow-[0_15px_35px_-8px_rgba(15,23,42,0.06)]">
          {/* Internal diagonal gleam */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.04] via-transparent to-transparent pointer-events-none" />

          {/* Service Tagline */}
          <span className="font-mono text-[9.5px] text-[#be941c] tracking-[0.2em] font-extrabold uppercase mb-1.5 block">
            {service.tagline}
          </span>
          
          {/* Title */}
          <h3 className="font-sans font-black text-xl sm:text-2.2xl text-slate-900 mb-2 leading-tight uppercase transition-all duration-300">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-slate-600 font-sans font-normal text-[12.5px] leading-relaxed mb-6">
            {service.description}
          </p>

          {/* Premium White Glass Button with Animated Accent Line */}
          <div className="relative inline-block mt-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200/60 bg-white/90 text-slate-800 rounded-full transition-all duration-300 shadow-sm group-hover:border-[#be941c]/35 group-hover:text-[#be941c] active:scale-95">
              <span className="font-mono text-[9px] tracking-[0.15em] font-extrabold uppercase">EXPLORE SERVICE</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
            </div>

            {/* Micro accent slide outline bar decoration */}
            <div className="absolute bottom-[-6px] left-0 right-0 h-[2px] bg-gradient-to-r from-orange-400 via-pink-400 to-purple-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
          </div>
        </div>
      </div>

    </div>
  );
}
