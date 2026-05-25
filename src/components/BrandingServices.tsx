import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  X, 
  Send,
  Fingerprint,
  Award,
  Briefcase,
  Layers,
  Globe,
  Crown,
  ShoppingBag,
  Calendar,
  Users,
  Instagram,
  Heart,
  Palette,
  Compass,
  FileText,
  Volume2
} from 'lucide-react';

interface BrandingType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  examples: string[];
  features: string[];
  colors: string[];
  typography: { fontHead: string; fontBody: string; scale: string };
  mockups: string[];
}

const BRANDING_CATEGORIES: BrandingType[] = [
  {
    id: 'brnd-personal',
    title: 'Personal Branding',
    subtitle: 'THE PLATINUM AUTHORITY',
    description: 'Personal identity systems crafted to build recognition, authority, audience trust, and digital influence.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    examples: ['Influencers', 'Photographers', 'Freelancers', 'CEOs'],
    features: ['Signature monogram layout', 'High-end personal profile guides', 'Custom media kit systems'],
    colors: ['#0f172a', '#e2e8f0', '#d97706'],
    typography: { fontHead: 'Playfair Display', fontBody: 'Inter', scale: 'Classic Serif Elegance' },
    mockups: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-corporate',
    title: 'Corporate Branding',
    subtitle: 'THE PRESTIGE STANDARD',
    description: 'Professional corporate branding solutions designed for business growth, recognition, and market positioning.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    examples: ['Logo Systems', 'Brand Colors', 'Company Voice', 'Vision & Mission Guidelines'],
    features: ['Comprehensive brand guidelines manuals', 'Stationery kit architectures', 'Pitch deck core templates'],
    colors: ['#1e3a8a', '#3b82f6', '#f8fafc'],
    typography: { fontHead: 'SF Pro Display', fontBody: 'Inter', scale: 'Structured Tech Modern' },
    mockups: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-product',
    title: 'Product Branding',
    subtitle: 'AESTHETIC SYNERGY TACTILE',
    description: 'Unique product identity systems crafted to emotionally connect with customers and increase product value.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    examples: ['Cosmetics', 'Electronics', 'Food Products', 'Fashion Products'],
    features: ['Custom physical paper material specs', 'Ergonomic packaging structures', 'Unboxing experience sequences'],
    colors: ['#064e3b', '#6ee7b7', '#fef3c7'],
    typography: { fontHead: 'Satoshi SemiBold', fontBody: 'Satoshi Light', scale: 'Organic Minimal Kraft' },
    mockups: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-service',
    title: 'Service Branding',
    subtitle: 'EMOTIONAL VALUE PROMISE',
    description: 'Premium service branding crafted to communicate professionalism, creativity, and trust.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    examples: ['Media Production', 'Photography Studio', 'Marketing Agency'],
    features: ['Service flow blueprint maps', 'Visual trust pillars layouts', 'Customer touchpoint design schemas'],
    colors: ['#312e81', '#818cf8', '#faf5ff'],
    typography: { fontHead: 'Space Grotesk', fontBody: 'Plus Jakarta Sans', scale: 'Tech-Forward Service Grid' },
    mockups: [
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-digital',
    title: 'Digital Branding',
    subtitle: 'SCREEN VELOCITY COMPONENT',
    description: 'Digital-first branding experiences crafted for online visibility and audience engagement.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    examples: ['Instagram Identity', 'YouTube Art', 'LinkedIn Graphics', 'Digital Campaigns'],
    features: ['Animated logo transitions', 'Dynamic banner style guides', 'Consistent digital templates arrays'],
    colors: ['#111827', '#db2777', '#f472b6'],
    typography: { fontHead: 'Clash Display', fontBody: 'DM Sans', scale: 'Digital Neon Core' },
    mockups: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-luxury',
    title: 'Luxury Branding',
    subtitle: 'EXCLUSIVITY MATRIX',
    description: 'Elegant luxury branding systems crafted with sophistication, exclusivity, and premium aesthetics.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    examples: ['Jewelry Brands', 'Luxury Fashion', 'Premium Automobiles'],
    features: ['Foil-pressed gold vector logo sets', 'Minimal grid spacing manual guidelines', 'Premium packaging specs'],
    colors: ['#1e1b4b', '#b45309', '#fffbeb'],
    typography: { fontHead: 'Cinzel Decorative', fontBody: 'Cormorant Garamond', scale: 'Immersive Editorial Luxury' },
    mockups: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-retail',
    title: 'Retail Branding',
    subtitle: 'TACTILE ARCHITECTURE EXPERIENCES',
    description: 'Retail branding experiences designed to enhance customer interaction and in-store identity.',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80',
    examples: ['Clothing Stores', 'Supermarkets', 'Luxury Showrooms'],
    features: ['Physical signage layout specifications', 'Wayfinding & icon layout grids', 'Fragrance & music system coordination'],
    colors: ['#3f3f46', '#a1a1aa', '#fafafa'],
    typography: { fontHead: 'Inter Medium', fontBody: 'Inter Light', scale: 'Swiss Architectural Grid' },
    mockups: [
      'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-event',
    title: 'Event Branding',
    subtitle: 'EPHEMERAL MOMENT DRUM',
    description: 'Creative event branding systems designed for memorable experiences and audience engagement.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    examples: ['Wedding Events', 'Corporate Events', 'College Culturals'],
    features: ['Interactive dynamic guest badges', 'Event stage backdrops layouts', 'Consistent visual invitation structures'],
    colors: ['#4c1d95', '#a855f7', '#fdf4ff'],
    typography: { fontHead: 'Outfit Bold', fontBody: 'Plus Jakarta Sans', scale: 'Vibrant Celebration Code' },
    mockups: [
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1505232458627-a89c9f91599a?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-employer',
    title: 'Employer Branding',
    subtitle: 'CULTURE SYNERGISM INTEGRATIONS',
    description: 'Employer branding strategies crafted to strengthen workplace culture and professional reputation.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    examples: ['Attract employees', 'Build company reputation', 'Workplace identity'],
    features: ['Internal culture values cards design', 'Modern welcome-kit packaging layouts', 'Consistent career portal visual guides'],
    colors: ['#03341c', '#10b981', '#ecfdf5'],
    typography: { fontHead: 'Cabinet Grotesk', fontBody: 'Satoshi', scale: 'Modern Progressive Workspace' },
    mockups: [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-social',
    title: 'Social Media Branding',
    subtitle: 'CHRONIC VELOCITY SCROLLER',
    description: 'Consistent social media identity systems crafted for engagement and visual recognition.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80',
    examples: ['Feed Design', 'Story Templates', 'Reel Aesthetics', 'Content Identity'],
    features: ['High-performance profile grids layout', 'Consistent highlight covers packs', 'Dynamic custom typography watermarks'],
    colors: ['#180828', '#8b5cf6', '#f5f3ff'],
    typography: { fontHead: 'Archivo Black', fontBody: 'Archivo Regular', scale: 'Bold Direct Attention' },
    mockups: [
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-fashion',
    title: 'Fashion Branding',
    subtitle: 'EDITORIAL SILHOUETTE',
    description: 'Fashion-focused branding experiences crafted with modern style and editorial aesthetics.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
    examples: ['Boutique Branding', 'Streetwear Identity', 'Fashion Campaigns'],
    features: ['Woven neck tag labels specs', 'Exquisite brand catalogs design', 'High-contrast poster composition guidelines'],
    colors: ['#09090b', '#71717a', '#fafafa'],
    typography: { fontHead: 'Playfair Display Italic', fontBody: 'Montserrat Light', scale: 'Avant Garde Mode' },
    mockups: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-food',
    title: 'Food & Restaurant Branding',
    subtitle: 'SENSORY NOURISHMENT AURA',
    description: 'Food branding systems designed to create appetite appeal and memorable customer experiences.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
    examples: ['Menu Design', 'Packaging', 'Café Branding'],
    features: ['Tactile thick menu card stock specs', 'Elegant custom cup wrapping lines', 'Aromatic ambient interior guidelines'],
    colors: ['#451a03', '#f97316', '#fff7ed'],
    typography: { fontHead: 'Oswald Bold', fontBody: 'Quicksand', scale: 'Warm Gastronomy Grid' },
    mockups: [
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-political',
    title: 'Political Branding',
    subtitle: 'REVERBERANT RHETORICS SYSTEM',
    description: 'Strategic political branding crafted to build influence, recognition, and public connection.',
    image: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=80',
    examples: ['Campaign Slogans', 'Election Visuals', 'Public Awareness Campaigns'],
    features: ['High-power campaign guidelines manual', 'Memorable color gradient arrays', 'Impactful banner typographic scales'],
    colors: ['#7f1d1d', '#3b82f6', '#fef2f2'],
    typography: { fontHead: 'Montserrat Black', fontBody: 'Inter Bold', scale: 'Patriotic Solid Display' },
    mockups: [
      'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1531206715517-53f81189d56d?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-ngo',
    title: 'NGO / Community Branding',
    subtitle: 'CONSCIOUSNESS COMPASS CELL',
    description: 'Purpose-driven branding systems crafted for awareness, impact, and social engagement.',
    image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80',
    examples: ['Charity Organizations', 'Social Movements', 'Community Awareness'],
    features: ['Accessible contrast ratios patterns', 'Empathy-driven portrait photo palettes', 'Global public announcement assets'],
    colors: ['#065f46', '#10b981', '#f0fdf4'],
    typography: { fontHead: 'Plus Jakarta Sans Bold', fontBody: 'Plus Jakarta Sans Regular', scale: 'Inclusive Organic Compass' },
    mockups: [
      'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'brnd-entertainment',
    title: 'Entertainment Branding',
    subtitle: 'DRAMATIC CINEMATIC ENGINE',
    description: 'Entertainment branding experiences crafted for artists, studios, creators, and cinematic storytelling.',
    image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=800&q=80',
    examples: ['Production Houses', 'Artist Branding', 'Music Labels'],
    features: ['Signature animated logo title screens', 'ProRes high-contrast title cards', 'Dazzling atmospheric overlay guidance'],
    colors: ['#000000', '#db2777', '#fdf2f8'],
    typography: { fontHead: 'Syncopate Bold', fontBody: 'Space Grotesk Light', scale: 'Wide Cinematic Horizon' },
    mockups: [
      'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=600&q=80'
    ]
  }
];

const METRICS_LIST = [
  { item: 'Unification Spec', explanation: 'Building persistent guidelines manuals that map exact border ratios, typeface grids, and vector scale anchors.' },
  { item: 'Chromatic Fidelity', explanation: 'Providing physical CMYK swatch indexes alongside verified hex values to guarantee flawless color translation.' }
];

interface BrandingServicesProps {
  onClose: () => void;
}

export default function BrandingServices({ onClose }: BrandingServicesProps) {
  const [selectedBrand, setSelectedBrand] = useState<BrandingType | null>(null);
  const [consultStatus, setConsultStatus] = useState<'idle' | 'transmitting' | 'done'>('idle');
  const [consultForm, setConsultForm] = useState({
    name: '',
    email: '',
    phone: '',
    brandType: 'Personal Branding',
    tone: 'Sophisticated & Minimal',
    details: 'Looking to establish a cohesive visual presence across LinkedIn and high-end PDF investor decks.'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBuildBrandClick = () => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultStatus('transmitting');
    setTimeout(() => {
      setConsultStatus('done');
    }, 1300);
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen relative overflow-hidden font-sans selection:bg-[#FF4E00] selection:text-white pb-24">
      
      {/* BACKGROUND DECORATIONS */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-45">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.015) 1px, transparent 1px)',
            backgroundSize: '4.5rem 4.5rem',
          }}
        />
        <div className="absolute top-[8%] right-[-12%] w-[850px] h-[850px] bg-indigo-100/35 rounded-full blur-[140px]" />
        <div className="absolute top-[42%] left-[-10%] w-[900px] h-[900px] bg-rose-50/45 rounded-full blur-[165px]" />
        <div className="absolute bottom-[18%] right-[8%] w-[750px] h-[750px] bg-amber-50/40 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10">
        
        {/* BACK BUTTON TO HOMEPAGE */}
        <div className="max-w-7xl mx-auto px-6 pt-24 sm:pt-28 md:pt-32">
          <button
            onClick={onClose}
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-slate-200 bg-white/85 backdrop-blur-md text-slate-800 font-mono text-[9px] font-extrabold tracking-[0.2em] uppercase transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            BACK TO HOMEPAGE
          </button>
        </div>

        {/* CINEMATIC HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 md:pb-32 text-center select-none animate-fadeIn">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center px-4.5 py-1.5 rounded-full bg-slate-900 text-white border border-slate-800 mb-8 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ffc300] mr-2 animate-pulse" />
            <span className="font-mono text-[8.5px] tracking-[0.3em] font-black uppercase text-[#ffc300]">
              LUXURY BRAND DESIGN INC.
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans font-black tracking-tight text-slate-900 max-w-5xl mx-auto uppercase leading-[0.93] select-none"
            style={{ fontSize: 'clamp(2.3rem, 7.3vw, 5.3rem)' }}
          >
            BRANDS ARE NOT CREATED. <br className="hidden md:block" />
            THEY ARE <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent italic font-black">EXPERIENCED</span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-slate-600 max-w-3xl mx-auto font-sans text-sm sm:text-base md:text-lg font-light leading-relaxed tracking-wide px-4"
          >
            Luxury branding systems crafted to build identity, trust, emotion, visibility, and unforgettable audience connection. We translate values into cinematic identity.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4.5 mt-10 w-full sm:w-auto px-4"
          >
            <button
              onClick={() => document.getElementById('branding-services-grid-block')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8.5 py-4 bg-slate-900 hover:bg-slate-800 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 shadow-[0_12px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_45px_rgba(15,23,42,0.25)] cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              EXPLORE BRANDING
            </button>
            <button
              onClick={handleBuildBrandClick}
              className="w-full sm:w-auto px-7.5 py-4 border border-slate-200 bg-white/80 hover:bg-white text-slate-850 font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 backdrop-blur-md shadow-sm hover:shadow-md cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              BUILD YOUR BRAND
            </button>
          </motion.div>

          {/* SIMULATED APPLE BRAND WORKSPACE HERO DISPLAY */}
          <div className="mt-16 max-w-6xl mx-auto px-2">
            <div className="relative aspect-[16/9] rounded-[32px] overflow-hidden border border-slate-200/65 bg-slate-50/50 shadow-2xl p-4 flex gap-4">
              
              {/* Telemetry sidebar */}
              <div className="w-[32%] bg-white rounded-2.5xl border border-slate-200 p-6 text-left hidden md:flex flex-col justify-between">
                <div>
                  <div className="flex gap-1.5 mb-5 select-none">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  
                  <span className="font-mono text-[8px] text-[#be941c] font-black block mb-1">BRAND MATRIX CONSTANT</span>
                  <p className="font-sans font-black text-xs text-slate-900 uppercase mb-2">IDENTITY ENGINE</p>
                  <p className="text-[10px] text-slate-500 font-sans tracking-wide leading-relaxed font-light">
                    Sathish Media translates abstract client vision into strict color swatches, layout vectors, geometric grid constraints, and type scale harmony manuals automatically.
                  </p>
                </div>

                <div className="space-y-4">
                  {METRICS_LIST.map((m, idx) => (
                    <div key={idx} className="border-t border-slate-100 pt-3">
                      <span className="font-mono text-[8.5px] text-slate-400 block uppercase">{m.item}</span>
                      <span className="text-[10px] leading-relaxed text-slate-500 font-sans font-light">{m.explanation}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main premium work mockup */}
              <div className="flex-1 bg-white rounded-2.5xl border border-slate-200 relative overflow-hidden p-6 text-left flex flex-col justify-between">
                <div className="absolute inset-0 z-0">
                  <img 
                    src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1200&q=80" 
                    alt="Luxury gold monogram project presentation" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[0.80] opacity-40 scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent" />
                </div>

                <div className="relative z-10 flex justify-between items-center">
                  <span className="font-mono text-[8px] text-slate-500 font-extrabold uppercase">PROJECT BRAND MANUAL // IDENTITY CORE</span>
                  <span className="px-3.5 py-1.5 bg-indigo-550/10 text-indigo-600 rounded-full font-mono text-[8.5px] font-black tracking-wider uppercase">VIBE STATUS: MASTERCLASS ACCENT</span>
                </div>

                <div className="relative z-10 mt-auto pt-16">
                  <h3 className="font-sans font-black text-xl sm:text-2.8xl text-slate-900 uppercase leading-none mb-3">
                    WE BUILD RECOGNITION SYSTEMS THAT EMBRACE PRESTIGE.
                  </h3>
                  <p className="text-slate-600 font-sans font-light text-[11px] sm:text-[12px] max-w-md leading-relaxed">
                    By strictly avoiding templated or mock placeholders, we draft high-end, responsive vectors designed to register extreme credibility in every pixel of your digital footprint.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </section>

        {/* BRANDING SERVICES GRID */}
        <section id="branding-services-grid-block" className="max-w-7xl mx-auto px-6 pb-28 text-left">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 select-none">
            <div className="max-w-xl">
              <span className="font-mono text-[9px] text-[#FF4E00] tracking-[0.25em] font-extrabold block uppercase mb-2">
                IDENTITY SPECIFICATION UNIFY
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                BRANDING DISCIPILINE SUITES
              </h2>
            </div>
            <p className="font-sans text-slate-500 text-[13px] font-normal tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
              Personal authority maps, luxury jewelry branding, corporate visual voice, digital scroller grids, and retail layout parameters. Select any suite to view details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BRANDING_CATEGORIES.map((brand, idx) => (
              <div
                key={brand.id}
                onClick={() => setSelectedBrand(brand)}
                className="group relative h-[450px] rounded-[32px] overflow-hidden border border-slate-150 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.035)] cursor-pointer transition-all duration-500 flex flex-col justify-between p-7 hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:-translate-y-2 select-none"
              >
                {/* Visual Image Zoom Background */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-[32px]">
                  <img 
                    src={brand.image} 
                    alt={brand.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[0.85] opacity-20 group-hover:opacity-40 group-hover:scale-105 group-hover:saturate-100 transition-all duration-700 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/80 to-white/95" />
                </div>

                <div className="relative z-10 flex justify-between items-center">
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-900 text-white font-mono text-[8px] font-bold tracking-widest uppercase">
                    BRANDING SUITE #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-extrabold">SYSTEM v4</span>
                </div>

                {/* Info block */}
                <div className="relative z-10 text-left bg-white/70 backdrop-blur-md p-5.5 rounded-2.5xl border border-white/40 shadow-sm">
                  <span className="font-mono text-[8px] text-indigo-600 font-extrabold uppercase tracking-widest block mb-1">
                    {brand.subtitle}
                  </span>
                  <h3 className="font-sans font-black text-xl text-slate-900 uppercase leading-tight mb-2">
                    {brand.title}
                  </h3>
                  <p className="text-slate-500 text-[11.5px] leading-relaxed mb-4">
                    {brand.description}
                  </p>
                  
                  <div className="inline-flex items-center gap-1 font-mono text-[9px] font-black tracking-widest uppercase text-slate-950 group-hover:text-[#FF4E00] transition-colors">
                    <span>VIEW BRANDING DEALS</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            ))}
          </div>

        </section>

        {/* TACTILE BEHANCE PORTFOLIO SHOWROOM */}
        <section className="bg-slate-50 py-28 border-y border-slate-150 text-left select-none">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
              <div className="max-w-xl">
                <span className="font-mono text-[9px] text-[#FF4E00] tracking-[0.25em] font-extrabold block uppercase mb-2">
                  BEHANCE PREMIUM SELECTION
                </span>
                <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                  ACTIVE BLUEPRINTS SPECIMENS
                </h2>
              </div>
              <p className="font-sans text-slate-500 text-[12.5px] tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
                Each corporate trademark asset is tested on responsive dynamic range layouts to secure visibility in heavy digital channels.
              </p>
            </div>

            {/* Showcase grid of 4 dynamic items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'The Royal Sovereign Gold Logo System', tag: 'Luxury Logo Pack', img: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=500&q=80' },
                { title: 'Symmetrical Modern Packaging Boxes', tag: 'Product Cosmetics', img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=500&q=80' },
                { title: 'The Architectural Showroom Signs UI', tag: 'Wayfinding Retail', img: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=500&q=80' },
                { title: 'Aesthetic Clean Instagram Block templates', tag: 'Social Feed Layout', img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=500&q=80' }
              ].map((g, idx) => (
                <div 
                  key={idx}
                  className="group bg-white border border-slate-200 rounded-[28px] overflow-hidden p-5 flex flex-col justify-between min-h-[300px] hover:border-slate-400 hover:shadow-xl transition-all duration-500"
                >
                  <div className="space-y-4">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-100 relative">
                      <img 
                        src={g.img} 
                        alt={g.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover saturate-[0.85] opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
                      />
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-indigo-650 bg-indigo-50 px-2.5 py-1 rounded-full uppercase font-black tracking-widest inline-block mb-1.5">
                        {g.tag}
                      </span>
                      <h4 className="font-sans font-black text-sm text-slate-900 uppercase leading-snug">{g.title}</h4>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex justify-between items-center text-[8px] font-mono text-slate-400">
                    <span>SATHISH DESIGN DIVISION</span>
                    <span>© SATHISH MEDIA</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CUSTOM INBOUND PLANNER */}
        <section className="max-w-4xl mx-auto px-6 py-20 text-left">
          
          <div className="bg-white rounded-[32px] border border-slate-200 shadow-2xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1.5 bg-[#FF4E00] text-white text-[8px] font-mono tracking-widest font-black uppercase rounded-bl-xl">
              GUIDELINES INITIATION CELL
            </div>

            <div className="mb-8 select-none">
              <span className="font-mono text-[9px] text-indigo-600 font-extrabold tracking-widest block uppercase mb-1">
                BRAND SYSTEM REGISTER
              </span>
              <h3 className="font-sans font-black text-2.5xl sm:text-3.5xl text-slate-900 uppercase leading-none">
                LUXURY BRIEF BUILDER
              </h3>
              <p className="text-[11px] text-slate-500 mt-2 font-sans font-light">
                Initiate construction. Our leading identity partner schedules a comprehensive branding spec layout session within 1 business hour.
              </p>
            </div>

            {consultStatus === 'done' ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2.5xl p-7 text-center flex flex-col items-center gap-2.5 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <span className="font-mono text-[9.5px] font-extrabold tracking-widest text-[#059669] uppercase">IDENTITY BRIEF REGISTERED</span>
                <p className="text-[12.5px] text-[#065f46] max-w-sm mt-1 leading-relaxed">
                  All target guidelines compiled into the server queue. We will transmit a personalized styling board layout over to your specified digital coordinates.
                </p>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">YOUR FULL IDENTITY / FIRM NAME</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Anand Sathish"
                      value={consultForm.name}
                      onChange={(e) => setConsultForm({...consultForm, name: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">STRATEGIC COHERENT MAILBOX</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g. brand@corporate.com"
                      value={consultForm.email}
                      onChange={(e) => setConsultForm({...consultForm, email: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">COMMUNICATION DIGITS</label>
                    <input 
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={consultForm.phone}
                      onChange={(e) => setConsultForm({...consultForm, phone: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">TARGET SUITE</label>
                    <select
                      value={consultForm.brandType}
                      onChange={(e) => setConsultForm({...consultForm, brandType: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-201 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      {BRANDING_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>{cat.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">PREFERRED AUDIENCE TONE</label>
                    <select
                      value={consultForm.tone}
                      onChange={(e) => setConsultForm({...consultForm, tone: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-201 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      <option value="minimal">Sophisticated & Minimal</option>
                      <option value="vibrant">Vibrant & High Energy</option>
                      <option value="tradition">Elegant & Heritage Rich</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">SPECIFIC TRADEMARK ARCHITECTURE / GOALS</label>
                  <textarea
                    rows={2.5}
                    value={consultForm.details}
                    onChange={(e) => setConsultForm({...consultForm, details: e.target.value})}
                    className="w-full p-4 rounded-xl border border-slate-202 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={consultStatus === 'transmitting'}
                  className="w-full py-3.5 px-4 bg-slate-950 text-white rounded-xl font-mono text-[9px] font-extrabold tracking-widest uppercase transition-all duration-300 hover:bg-slate-800 focus:outline-none cursor-pointer flex justify-center items-center gap-2"
                >
                  {consultStatus === 'transmitting' ? (
                    'TRANSMITTING IDENTITY SCHEMAS...'
                  ) : (
                    <>
                      <span>INITIATE IDENTITY CONSOLE</span>
                      <Send className="w-3.5 h-3.5 animate-pulse" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </section>

        {/* BOTTOM STORY CTA */}
        <section className="max-w-7xl mx-auto px-6 py-28 relative text-center select-none">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 via-pink-400/10 to-purple-500/10 blur-[130px] rounded-full opacity-40 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <div className="max-w-3xl mx-auto relative z-10 space-y-7">
            <span className="font-mono text-[9px] text-[#be941c] tracking-[0.3em] font-extrabold uppercase block">
              COORDINATE CORPORATE STYLE MATRIX
            </span>
            <h2 className="font-sans font-black text-2.5xl sm:text-5xl text-slate-900 leading-[1.05] tracking-tight uppercase">
              “POWERFUL BRANDS CREATE POWERFUL MEMORIES.”
            </h2>
            <p className="font-sans font-light text-slate-500 text-sm sm:text-base leading-relaxed px-4">
              We translate abstract logic, complex requirements, and dynamic audience values directly into clear, responsive, luxury visual identities. Lets craft your brand board style today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4.5 pt-4">
              <button
                onClick={handleBuildBrandClick}
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 text-white rounded-full font-sans text-[11px] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-slate-800 shadow-md hover:shadow-xl cursor-pointer"
              >
                BUILD YOUR BRAND
              </button>
              <button
                onClick={() => {
                  onClose();
                  setTimeout(() => {
                    const contact = document.getElementById('contact');
                    if (contact) contact.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }}
                className="w-full sm:w-auto px-8 py-3.5 border border-slate-200 bg-white/80 text-slate-800 rounded-full font-sans text-[11px] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-white shadow-sm cursor-pointer"
              >
                CONTACT SATHISH MEDIA
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* FULLSCREEN SHOWCASE MODAL WITH PALETTES & SPECS */}
      <AnimatePresence>
        {selectedBrand && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-white rounded-[32px] max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 relative p-8 text-left"
            >
              
              {/* Close Button */}
              <button 
                onClick={() => setSelectedBrand(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[8px] text-[#FF4E00] font-extrabold tracking-widest block uppercase mb-1">{selectedBrand.subtitle}</span>
                  <h3 className="font-sans font-black text-2.5xl text-slate-900 uppercase tracking-tight leading-none mb-3">
                    {selectedBrand.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-light">
                    {selectedBrand.description}
                  </p>
                </div>

                {/* Typography System Spec */}
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-2.5xl relative">
                  <span className="font-mono text-[8px] text-slate-400 block uppercase mb-2">TYPOGRAPHY GUIDELINE INDEX</span>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[7px] text-slate-400 font-mono block uppercase">PRIMARY HEAD</span>
                      <span className="text-xs sm:text-sm font-sans font-bold text-slate-800">{selectedBrand.typography.fontHead}</span>
                    </div>
                    <div>
                      <span className="text-[7px] text-slate-400 font-mono block uppercase">BODY PAIR</span>
                      <span className="text-xs sm:text-sm font-sans font-light text-slate-600">{selectedBrand.typography.fontBody}</span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-200/60">
                    <span className="text-[7px] text-slate-400 font-mono block uppercase">VISUAL ATMOSPHERE SCALE</span>
                    <span className="text-[11px] font-mono text-indigo-650 font-black uppercase">{selectedBrand.typography.scale}</span>
                  </div>
                </div>

                {/* Swatch color row */}
                <div className="space-y-2">
                  <span className="font-mono text-[8.5px] text-slate-400 block uppercase">CORE CHROMATIC SYSTEM PANTONE</span>
                  <div className="flex gap-3">
                    {selectedBrand.colors.map((color, cix) => (
                      <div key={cix} className="flex items-center gap-2 bg-slate-50 pr-3.5 pl-2 py-1.5 rounded-full border border-slate-200">
                        <span className="w-4 h-4 rounded-full border border-slate-300 shrink-0" style={{ backgroundColor: color }} />
                        <span className="text-[9px] font-mono font-bold text-slate-700">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Service features list */}
                {selectedBrand.features && (
                  <div className="space-y-2 border-t border-slate-100 pt-5">
                    <span className="font-mono text-[8.5px] text-slate-400 block uppercase">SUITE SPECIFICS INCLUDED</span>
                    <div className="space-y-2">
                      {selectedBrand.features.map((feat, fidx) => (
                        <div key={fidx} className="flex items-center gap-2.5 text-xs text-slate-700">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Examples */}
                <div className="space-y-2.5">
                  <span className="font-mono text-[8.5px] text-slate-400 block uppercase">SEGMENTS COVERED</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedBrand.examples.map((ex, eidx) => (
                      <span key={eidx} className="px-3.5 py-1 rounded bg-[#0f172a] text-[#ffd03a] font-mono text-[9px] font-bold uppercase tracking-wide">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Mockups */}
                {selectedBrand.mockups && (
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <span className="font-mono text-[8.5px] text-slate-400 block uppercase">IMMERSIVE BRAND MOCKUPS</span>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedBrand.mockups.map((mockUrl, mix) => (
                        <div key={mix} className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200">
                          <img 
                            src={mockUrl} 
                            alt="Brand portfolio layout detail" 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover saturate-[0.85] hover:scale-105 transition-transform duration-500" 
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Modal footer CTA */}
                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={() => {
                      setSelectedBrand(null);
                      handleBuildBrandClick();
                    }}
                    className="flex-1 py-3.5 bg-slate-900 text-white rounded-full font-mono text-[9.5px] font-extrabold tracking-widest uppercase hover:bg-slate-800 text-center cursor-pointer"
                  >
                    DEPLOY THIS SYSTEM
                  </button>
                  <button 
                    onClick={() => setSelectedBrand(null)}
                    className="px-6 py-3.5 border border-slate-200 text-slate-850 rounded-full font-mono text-[9.5px] font-extrabold tracking-widest uppercase hover:bg-slate-100 text-center cursor-pointer"
                  >
                    CLOSE
                  </button>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
