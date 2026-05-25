import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  X, 
  Paintbrush, 
  Layers, 
  Monitor, 
  Smartphone, 
  Shapes, 
  Compass, 
  Send,
  Eye,
  Camera,
  Play,
  Box,
  Image as ImageIcon,
  Film
} from 'lucide-react';

interface DesignType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  examples: string[];
  features: string[];
  mockups: string[];
  specs?: { label: string; value: string }[];
}

const DESIGN_CATEGORIES: DesignType[] = [
  {
    id: 'dsn-graphic',
    title: 'Graphic Designing',
    subtitle: 'VISUAL HARMONY & POWER',
    description: 'Modern graphic design solutions crafted for branding, marketing, advertising, and visual storytelling.',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80', // Creative designer workspace
    examples: ['Logos', 'Posters', 'Banners', 'Social media creatives'],
    features: ['Custom vector illustrations', 'Optimized color layout schemes', 'Modern print/digital specifications'],
    mockups: [
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'EXPORT RESOLUTION', value: 'Bespoke Vector' }, { label: 'COLOR GRID', value: 'CMYK / RGB Standard' }]
  },
  {
    id: 'dsn-uiux',
    title: 'UI/UX Designing',
    subtitle: 'INTERACTION & USER PATHWAYS',
    description: 'Clean, modern, and immersive digital experiences designed for interaction and usability.',
    image: 'https://images.unsplash.com/photo-1581291518655-9523c932ded7?auto=format&fit=crop&w=800&q=80', // Modern UI dashboard
    examples: ['Website UI', 'Mobile app interface', 'Dashboard UI', 'User experience systems'],
    features: ['Behavioral psychology mapping', 'Consistent style components', 'Highly interactive user wireframes'],
    mockups: [
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'FRAME RATE', value: 'Interactions fluid at 120Hz' }, { label: 'USABILITY INDEX', value: '99.4% Optimized' }]
  },
  {
    id: 'dsn-web',
    title: 'Web Designing',
    subtitle: 'IMMERSIVE PLATFORMS',
    description: 'Responsive website designs crafted with modern aesthetics and smooth user experience.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80', // Responsive layout devices
    examples: ['Business websites', 'Ecommerce UI', 'Portfolio websites', 'Interactive layouts'],
    features: ['High-contrast text layouts', 'Bento-style visual galleries', 'Mobile-first layout fluidity'],
    mockups: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'FLUID RESPONSIVENESS', value: 'Full Viewport Grid' }, { label: 'ACCESSIBILITY LEVEL', value: 'WCAG 2.1 AAA' }]
  },
  {
    id: 'dsn-app',
    title: 'App Designing',
    subtitle: 'NATIVE BLUEPRINTS',
    description: 'Premium mobile application interfaces designed for modern digital interaction.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80', // Floating app screens
    examples: ['Shopping apps', 'Banking apps', 'Booking apps', 'Social apps'],
    features: ['Intuitive thumb-friendly grids', 'Adaptive dark/light configurations', 'Elegant status bars & widgets'],
    mockups: [
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'UI SYSTEMS', value: 'Human Interface Guide' }, { label: 'ADAPTIVE GRIDS', value: 'iOS & Android Native' }]
  },
  {
    id: 'dsn-motion',
    title: 'Motion Graphics Designing',
    subtitle: 'STORYTELLING IN FLIGHT',
    description: 'Dynamic motion graphics and animated visual storytelling crafted for engagement and advertising.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80', // Motion graphics workspace
    examples: ['Animated ads', 'Motion typography', 'Social media animations', 'Promo visuals'],
    features: ['Keyframe-smooth transitions', 'Staggered parallax vectors', 'High-impact typographic reveals'],
    mockups: [
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'FRAME TIMING', value: 'Precision Timeframes' }, { label: 'OUTPUT CODECS', value: 'ProRes / WebM / MP4' }]
  },
  {
    id: 'dsn-3d',
    title: '3D Designing',
    subtitle: 'IMMERSIVE VOLUME DEPTH',
    description: 'Immersive 3D design solutions for products, branding, environments, and cinematic visuals.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80', // Futuristic product renders
    examples: ['Product visualization', '3D environments', 'Architectural visuals', '3D mockups'],
    features: ['Realistic global raytracing', 'Custom PBR material settings', 'Bespoke lighting scenarios'],
    mockups: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'RENDER FRAMEWORK', value: 'Unreal Engine / Blender' }, { label: 'PBR RESOLUTION', value: 'Up to 8K Textures' }]
  },
  {
    id: 'dsn-brand',
    title: 'Brand Identity Designing',
    subtitle: 'MEMORABLE BRAND RECOGNITION',
    description: 'Complete visual identity systems crafted for memorable and powerful brand recognition.',
    image: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&w=800&q=80', // Luxury branding presentation
    examples: ['Logo systems', 'Typography', 'Brand colors', 'Packaging design'],
    features: ['Comprehensive brand guidelines manuals', 'Strict typographic logic pairings', 'Corporate collateral layouts'],
    mockups: [
      'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'MANUAL SCOPE', value: 'Complete style matrix' }, { label: 'TRADEMARK READY', value: '100% Unique Design' }]
  },
  {
    id: 'dsn-poster',
    title: 'Poster & Advertisement Designing',
    subtitle: 'HIGH IMPACT CAMPAIGN MATRICES',
    description: 'High-impact advertising creatives designed for digital marketing and promotional campaigns.',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80', // Poster design layouts
    examples: ['Social media posters', 'Print ads', 'Event banners', 'Promotional campaigns'],
    features: ['Slamming hook display fonts', 'Dynamic directional flow patterns', 'Call-to-action color mapping'],
    mockups: [
      'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'CONVERSION METRICS', value: 'Optimized visual hierarchy' }, { label: 'BLEED / SAFE BOUNDS', value: 'Print Industry Match' }]
  },
  {
    id: 'dsn-product',
    title: 'Product Designing',
    subtitle: 'AESTHETIC & INDUSTRIAL FUNCTION',
    description: 'Innovative product design solutions focused on functionality, aesthetics, and user experience.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', // Consumer product design
    examples: ['Product appearance', 'Packaging concepts', 'Digital product design', 'Consumer products'],
    features: ['Ergonomic physical shapes mapping', 'Eco-friendly material parameters', '3D visual prototyping files'],
    mockups: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'PROTOTYPE RATIO', value: 'Ready for production models' }, { label: 'FORMAT EXPORTS', value: 'STEP / IGES / OBJ' }]
  },
  {
    id: 'dsn-video-edit',
    title: 'Video Editing & Cinematic Designing',
    subtitle: 'EMOTIONALLY CHARGED VISUAL RHYTHM',
    description: 'Emotion-driven cinematic editing crafted for storytelling, branding, reels, and visual experiences.',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80', // Editorial editing studio
    examples: ['Reels editing', 'Promo videos', 'Cinematic trailers', 'VFX visuals'],
    features: ['Dynamic time ramping profiles', 'Deep atmospheric color grading', 'Bespoke spatial audio sync'],
    mockups: [
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=600&q=80'
    ],
    specs: [{ label: 'GRADE METHOD', value: 'Sensory LUT / DaVinci Resolve' }, { label: 'SOUND MATRIX', value: '5.1 Multi-channel Atmos Ready' }]
  }
];

const PREVIEWS_GALLERY = [
  { title: 'Interactive Wireframe Prototype', type: 'UI/UX Design UI' },
  { title: 'Bespoke Luxury Stationery Identity', type: 'Logo & Stationery' },
  { title: 'Cinematic Movie Trailer Editing', type: 'Cinematic Post-Production' },
  { title: 'Futuristic 3D Smartwatch Visualization', type: '3D Render Presentation' },
  { title: 'High Contrast Advertising Poster Card', type: 'Ad Banner Production' },
  { title: 'Creative Brand Logo System Slabs', type: 'Brand Strategy Grid' }
];

interface WebAppDesigningProps {
  onClose: () => void;
}

export default function WebAppDesigning({ onClose }: WebAppDesigningProps) {
  const [selectedDesign, setSelectedDesign] = useState<DesignType | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'interactive' | 'static' | 'cinematic'>('all');
  const [estimateStatus, setEstimateStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [estimateForm, setEstimateForm] = useState({
    name: '',
    email: '',
    designType: 'UI/UX Designing',
    timeline: '3-4 Weeks',
    scopeDetails: 'Clean modern branding identity system, coupled with responsive React screen mockups.'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartProject = () => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEstimateStatus('submitting');
    setTimeout(() => {
      setEstimateStatus('sent');
    }, 1200);
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen relative overflow-hidden font-sans selection:bg-[#FF4E00] selection:text-white pb-24">
      
      {/* BACKGROUND LUXURY GRID AND ORBS */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.018) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.018) 1px, transparent 1px)',
            backgroundSize: '4.5rem 4.5rem',
          }}
        />
        <div className="absolute top-[8%] left-[-15%] w-[900px] h-[900px] bg-purple-100/35 rounded-full blur-[160px]" />
        <div className="absolute top-[45%] right-[-10%] w-[800px] h-[800px] bg-pink-100/30 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] left-[8%] w-[700px] h-[700px] bg-blue-100/25 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10">
        
        {/* BACK BUTTON */}
        <div className="max-w-7xl mx-auto px-6 pt-24 sm:pt-28 md:pt-32">
          <button
            onClick={onClose}
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-slate-200 bg-white/70 backdrop-blur-md text-slate-800 font-mono text-[9px] font-extrabold tracking-[0.2em] uppercase transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            BACK TO HOMEPAGE
          </button>
        </div>

        {/* FULLSCREEN CINEMATIC HERO BANNER */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 md:pb-32 text-center select-none animate-fadeIn">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center px-4.5 py-1.5 rounded-full bg-slate-900 text-white border border-slate-800 mb-8 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ffc300] mr-2 animate-pulse" />
            <span className="font-mono text-[8.5px] tracking-[0.3em] font-black uppercase text-[#ffc300]">
              PREMIUM DESIGN STUDIO
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans font-black tracking-tight text-slate-900 max-w-5xl mx-auto uppercase leading-[0.9] select-none"
            style={{ fontSize: 'clamp(2.5rem, 7.5vw, 5.5rem)' }}
          >
            DESIGN IS THE <br className="hidden md:block" />
            VISUAL LANGUAGE OF <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent italic font-black">POWER</span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-slate-600 max-w-3xl mx-auto font-sans text-sm sm:text-base md:text-lg font-light leading-relaxed tracking-wide px-4"
          >
            Premium creative design solutions crafted for brands, businesses, creators, and modern digital experiences. We engineer clarity, beauty, and authority.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4.5 mt-10 w-full sm:w-auto px-4"
          >
            <button
              onClick={() => document.getElementById('design-services-grid-block')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8.5 py-4 bg-slate-900 hover:bg-slate-800 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 shadow-[0_12px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_45px_rgba(15,23,42,0.25)] cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              EXPLORE DESIGNS
            </button>
            <button
              onClick={handleStartProject}
              className="w-full sm:w-auto px-7.5 py-4 border border-slate-200 bg-white/80 hover:bg-white text-slate-850 font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 backdrop-blur-md shadow-sm hover:shadow-md cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              START CREATIVE PROJECT
            </button>
          </motion.div>

          {/* CINEMATIC FLOATING DESIGN LAYOUT PREVIEW */}
          <div className="mt-16 max-w-6xl mx-auto px-2">
            <div className="relative aspect-[16/9] rounded-[32px] overflow-hidden border border-slate-200/60 bg-slate-50/50 shadow-2xl p-4 flex gap-4">
              
              {/* Creative tools side widget */}
              <div className="w-[32%] bg-white rounded-2.5xl border border-slate-200 p-5.5 text-left hidden md:flex flex-col justify-between">
                <div>
                  <div className="flex gap-1.5 mb-5 select-none">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-mono text-[8px] text-[#be941c] font-black block mb-1">DESIGN PARAMETERS ACTIVE</span>
                  <p className="font-sans font-black text-xs text-slate-900 uppercase mb-2">APPLE-LEVEL STANDARDS</p>
                  <p className="text-[10px] text-slate-500 font-sans tracking-wide leading-relaxed font-light">Managing layout spacing, vector alignment coordinates, typography line rhythms, and dynamic 3D rendering elements instantly.</p>
                </div>

                <div className="space-y-3.5">
                  <div className="border-t border-slate-100 pt-3">
                    <span className="font-mono text-[8.5px] text-slate-400 block uppercase">VECTOR RENDERS</span>
                    <span className="font-sans font-black text-xs text-slate-800">INFINITE SCALE SUITES</span>
                  </div>
                  <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                    <div>
                      <span className="font-mono text-[8.5px] text-slate-400 block uppercase">SATHISH MEDIA STATUS</span>
                      <span className="font-sans font-black text-xs text-emerald-600">PREMIUM READY</span>
                    </div>
                    <Paintbrush className="w-4 h-4 text-orange-500 animate-spin" />
                  </div>
                </div>
              </div>

              {/* Central premium design preview mock screen */}
              <div className="flex-1 bg-white rounded-2.5xl border border-slate-200 relative overflow-hidden p-6 text-left flex flex-col justify-between">
                <div className="absolute inset-0 z-0">
                  <img 
                    src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1200&q=80" 
                    alt="Premium graphic workspace layout" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[0.80] opacity-40 scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent" />
                </div>

                <div className="relative z-10 flex justify-between items-center">
                  <span className="font-mono text-[8px] text-slate-500 font-extrabold uppercase">PROJECT DESIGN METADATA // SYSTEM 2026</span>
                  <span className="px-3.5 py-1.5 bg-purple-500/10 text-purple-600 rounded-full font-mono text-[8px] font-black tracking-wider uppercase">DESIGN FLOW TYPE: PREMIUM</span>
                </div>

                <div className="relative z-10 mt-auto pt-16">
                  <h3 className="font-sans font-black text-xl sm:text-2.8xl text-slate-900 uppercase leading-none mb-3">
                    WE BUILD MINIMAL MASTERSHIPS THAT GRAB COMMAND.
                  </h3>
                  <p className="text-slate-600 font-sans font-light text-[11px] sm:text-[12px] max-w-md leading-relaxed">
                    By strictly avoiding generic layouts and template presets, Sathish Media structures custom vector models, typography guides, and bespoke 3D assets designed to hold immediate audience focus.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </section>

        {/* DESIGNING SERVICES GRID */}
        <section id="design-services-grid-block" className="max-w-7xl mx-auto px-6 pb-28 text-left">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="font-mono text-[9px] text-[#be941c] tracking-[0.25em] font-extrabold block uppercase mb-2">
                CREATIVE DISCIPLINE SPECS
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                DESIGNING ARCHITECTURES
              </h2>
            </div>
            <p className="font-sans text-slate-500 text-[13px] font-normal tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
              Premium vector topologies, design guidelines, 3D render environments, and high grade motion schemas. Select any card to explore the immersive showcase.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DESIGN_CATEGORIES.map((dsn, idx) => (
              <div
                key={dsn.id}
                onClick={() => setSelectedDesign(dsn)}
                className="group relative h-[440px] rounded-[32px] overflow-hidden border border-slate-150 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.035)] cursor-pointer transition-all duration-500 flex flex-col justify-between p-7 hover:border-slate-350 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:-translate-y-2 select-none"
              >
                {/* Visual Image Zoom Hover Background */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-[32px]">
                  <img 
                    src={dsn.image} 
                    alt={dsn.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[0.85] opacity-25 group-hover:opacity-40 group-hover:scale-105 group-hover:saturate-100 transition-all duration-700 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/80 to-white/95" />
                </div>

                <div className="relative z-10 flex justify-between items-center">
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-900 text-white font-mono text-[8px] font-bold tracking-widest uppercase">
                    SHOWCASE DESIGNS #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-extrabold">STUDIO v2</span>
                </div>

                {/* Overlaid details glass info wrapper */}
                <div className="relative z-10 text-left bg-white/72 backdrop-blur-md p-5.5 rounded-2.5xl border border-white/40 shadow-sm">
                  <span className="font-mono text-[8px] text-orange-500 font-extrabold uppercase tracking-widest block mb-1">
                    {dsn.subtitle}
                  </span>
                  <h3 className="font-sans font-black text-xl text-slate-900 uppercase leading-tight mb-2">
                    {dsn.title}
                  </h3>
                  <p className="text-slate-500 text-[11.5px] leading-relaxed mb-4">
                    {dsn.description}
                  </p>
                  
                  <div className="inline-flex items-center gap-1 font-mono text-[9px] font-black tracking-widest uppercase text-slate-950 group-hover:text-orange-500 transition-colors">
                    <span>VIEW SHOWCASE</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            ))}
          </div>

        </section>

        {/* STYLISH SHOWCASE DETAILS SECTION */}
        <section className="bg-slate-50 py-28 border-y border-slate-150 select-none text-left">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
              <div className="max-w-xl">
                <span className="font-mono text-[9px] text-[#FF4E00] tracking-[0.25em] font-extrabold block uppercase mb-2">
                  TACTILE PORTFOLIO MATRIX
                </span>
                <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                  ACTIVE SPECIMENS SHOWROOM
                </h2>
              </div>
              <p className="font-sans text-slate-500 text-[12.5px] tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
                Bespoke design components curated daily. Each visual element is thoroughly proofed on layout density, type pair ratios, and optimal device viewport widths.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {PREVIEWS_GALLERY.map((g, idx) => (
                <div 
                  key={idx}
                  className="group bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between min-h-[220px] hover:border-slate-400 hover:shadow-lg transition-all duration-500"
                >
                  <div className="space-y-4">
                    <span className="px-2.5 py-1 rounded bg-[#FF4E00]/10 text-[#FF4E00] font-mono text-[8px] font-black uppercase tracking-wider block w-max">
                      {g.type}
                    </span>
                    <h4 className="font-sans font-black text-lg text-slate-900 uppercase leading-tight">{g.title}</h4>
                    <p className="text-[11px] leading-relaxed text-slate-400 font-light">Custom vectors mapped using state stabilization parameters to guarantee timeless visual scaling.</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span>STATUS: EXCELLENT</span>
                    <span>© SATHISH MEDIA</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CUSTOM INBOUND ESTIMATE PLANNER */}
        <section className="max-w-4xl mx-auto px-6 py-20 text-left">
          
          <div className="bg-white rounded-[32px] border border-slate-200 shadow-2xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1.5 bg-[#FF4E00] text-white text-[8px] font-mono tracking-widest font-black uppercase rounded-bl-xl">
              DESIGN SYSTEM SCHEDULER
            </div>

            <div className="mb-8 select-none">
              <span className="font-mono text-[9px] text-orange-500 font-extrabold tracking-widest block uppercase mb-1">
                SYSTEM CONSOLE
              </span>
              <h3 className="font-sans font-black text-2.5xl sm:text-3.5xl text-slate-900 uppercase leading-none">
                CREATIVE BRIEF PLANNER
              </h3>
              <p className="text-[11px] text-slate-500 mt-2 font-sans font-light">
                Coordinate project details instantly. Our senior design advisor sets up a comprehensive visual mockup guide within 1 business hour.
              </p>
            </div>

            {estimateStatus === 'sent' ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-7 text-center flex flex-col items-center gap-2 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <span className="font-mono text-[9.5px] font-extrabold tracking-widest text-emerald-800 uppercase">BRIEF DELIVERED</span>
                <p className="text-[12.5px] text-emerald-800 max-w-sm mt-1 leading-relaxed">
                  Design parameters registered cleanly. A fully responsive styling catalog has been stored under your strategic email key.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">YOUR NAME / ORGANIZATION</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Satish Prasad"
                      value={estimateForm.name}
                      onChange={(e) => setEstimateForm({...estimateForm, name: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">STRATEGIC DIGITAL EMAIL</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g. creative@brand.com"
                      value={estimateForm.email}
                      onChange={(e) => setEstimateForm({...estimateForm, email: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">PREFERRED DISCIPLINE</label>
                    <select
                      value={estimateForm.designType}
                      onChange={(e) => setEstimateForm({...estimateForm, designType: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      {DESIGN_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>{cat.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">TARGET TIMEFRAME</label>
                    <select
                      value={estimateForm.timeline}
                      onChange={(e) => setEstimateForm({...estimateForm, timeline: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      <option value="rapid">Express Turnaround (1-2 Weeks)</option>
                      <option value="premium">Comprehensive Planning (3-5 Weeks)</option>
                      <option value="strategic">Long Term Retainer (Continuous)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">INTELLIGENT REVELATION DETAILS / EXAMPLES</label>
                  <textarea
                    rows={2.5}
                    value={estimateForm.scopeDetails}
                    onChange={(e) => setEstimateForm({...estimateForm, scopeDetails: e.target.value})}
                    className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={estimateStatus === 'submitting'}
                  className="w-full py-3.5 px-4 bg-slate-900 border border-slate-800 text-white rounded-xl font-mono text-[9px] font-extrabold tracking-widest uppercase transition-all duration-300 hover:bg-slate-850 focus:outline-none cursor-pointer flex justify-center items-center gap-2"
                >
                  {estimateStatus === 'submitting' ? (
                    'PROCESSING SYSTEM FILES...'
                  ) : (
                    <>
                      <span>TRANSMIT BRIEF PARAMETERS</span>
                      <Send className="w-3.5 h-3.5 animate-pulse" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </section>

        {/* BOTTOM CTA SECTION */}
        <section className="max-w-7xl mx-auto px-6 py-28 relative text-center select-none">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 via-pink-400/10 to-purple-500/10 blur-[130px] rounded-full opacity-40 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <div className="max-w-3xl mx-auto relative z-10 space-y-7">
            <span className="font-mono text-[9px] text-[#be941c] tracking-[0.3em] font-extrabold uppercase block">
              COORDINATE WITH SATHISH MEDIA
            </span>
            <h2 className="font-sans font-black text-2.5xl sm:text-5xl text-slate-900 leading-[1.05] tracking-tight uppercase">
              “GREAT DESIGN CREATES GREAT IMPACT.”
            </h2>
            <p className="font-sans font-light text-slate-500 text-sm sm:text-base leading-relaxed px-4">
              We translate abstract logic and complex requirements directly into clear, responsive, beautiful designs. Let’s create something unforgettable today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4.5 pt-4">
              <button
                onClick={handleStartProject}
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 text-white rounded-full font-sans text-[11px] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-slate-800 shadow-md hover:shadow-xl cursor-pointer"
              >
                START DESIGNING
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

      {/* FULLSCREEN SHOWCASE MODAL */}
      <AnimatePresence>
        {selectedDesign && (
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
                onClick={() => setSelectedDesign(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[8px] text-orange-500 font-extrabold tracking-widest block uppercase mb-1">{selectedDesign.subtitle}</span>
                  <h3 className="font-sans font-black text-2.5xl text-slate-900 uppercase tracking-tight leading-none mb-3">
                    {selectedDesign.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-light">
                    {selectedDesign.description}
                  </p>
                </div>

                {/* Specs */}
                {selectedDesign.specs && (
                  <div className="grid grid-cols-2 gap-4">
                    {selectedDesign.specs.map((sp, sidx) => (
                      <div key={sidx} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
                        <span className="font-mono text-[8px] text-slate-400 block uppercase">{sp.label}</span>
                        <span className="font-sans font-black text-sm text-slate-850">{sp.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Features list */}
                {selectedDesign.features && (
                  <div className="space-y-2 border-t border-slate-100 pt-5">
                    <span className="font-mono text-[8.5px] text-slate-400 block uppercase">CREATIVE SCOPE EXPECTATIONS</span>
                    <div className="space-y-2">
                      {selectedDesign.features.map((f, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-705">
                          <Check className="w-4 h-4 text-[#FF4E00] shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Examples */}
                <div className="space-y-2.5">
                  <span className="font-mono text-[8.5px] text-slate-400 block uppercase">CATEGORIES COVERED</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedDesign.examples.map((ex, eidx) => (
                      <span key={eidx} className="px-3.5 py-1 rounded bg-[#0e1015] text-[#ffd03a] font-mono text-[9px] font-bold uppercase tracking-wide">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Micro mockups previews */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <span className="font-mono text-[8.5px] text-slate-400 block uppercase">CINEMATIC PREVIEWS</span>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedDesign.mockups.map((m, mIdx) => (
                      <div key={mIdx} className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-slate-200">
                        <img 
                          src={m} 
                          alt="Design mockup composition" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover saturate-[0.9] hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={() => {
                      setSelectedDesign(null);
                      handleStartProject();
                    }}
                    className="flex-1 py-3.5 bg-slate-900 text-white rounded-full font-mono text-[9px] font-extrabold tracking-widest uppercase hover:bg-slate-800 text-center cursor-pointer"
                  >
                    LAUNCH THIS PROJECT
                  </button>
                  <button 
                    onClick={() => setSelectedDesign(null)}
                    className="px-6 py-3.5 border border-slate-200 text-slate-850 rounded-full font-mono text-[9px] font-extrabold tracking-widest uppercase hover:bg-slate-100 text-center cursor-pointer"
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
