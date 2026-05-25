import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Film, 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  X, 
  Play, 
  Monitor, 
  Instagram, 
  Tv, 
  TrendingUp, 
  Eye, 
  Heart, 
  Share2, 
  MessageCircle, 
  Camera, 
  Sliders, 
  Cpu, 
  Users, 
  BarChart2, 
  PhoneCall, 
  ChevronRight, 
  Award, 
  Layers, 
  ThumbsUp, 
  Zap,
  ChevronLeft,
  Music,
  Send
} from 'lucide-react';

interface ProductionCategory {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  duration: string;
  specs: string[];
  trendingRank: string;
  sampleCampaign: {
    client: string;
    views: string;
    engagement: string;
    description: string;
    colors: string[];
    fonts: string;
    storyboard: string[];
  };
}

const CATEGORIES_DATA: ProductionCategory[] = [
  {
    id: 'prod-cinematic',
    title: 'Cinematic Video Production',
    tagline: 'EPIC STORYTELLING SCREEN',
    description: 'Movie-style storytelling, cinematic brand reels, dramatic compositions, and high-fidelity short films designed to evoke powerful brand emotions.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80',
    icon: <Film className="w-5 h-5 text-orange-500" />,
    duration: '15s - 90s standard',
    specs: ['4K ProRes HDR Capture', 'Anamorphic Lens Layouts', 'Cinema Grade Color Correction'],
    trendingRank: 'RANK #1 TRENDING',
    sampleCampaign: {
      client: 'Vanguard Luxury Wear',
      views: '4.8M views',
      engagement: '9.2% CTR',
      description: 'A moody visual sequence showing a tailor at work under tungsten lighting, transitioning into contemporary urban cinematic portraits.',
      colors: ['#0f172a', '#b45309', '#fffbeb'],
      fonts: 'Playfair Display + Space Grotesk',
      storyboard: [
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-advertisement',
    title: 'Advertisement Video Production',
    tagline: 'CULTURAL DISRUPTOR CAMPAIGN',
    description: 'Commercial video ads, luxury brand promo scripts, and targeted social media product promotions designed for deep audience conversion.',
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80',
    icon: <Tv className="w-5 h-5 text-indigo-500" />,
    duration: '6s - 30s conversion',
    specs: ['Dynamic Typography Overlays', 'High-Impact Sound Design', 'Optimized Aspect Ratio Exports'],
    trendingRank: 'HIGH CONVERSION RATIO',
    sampleCampaign: {
      client: 'Apex Sportswear Inc',
      views: '3.2M views',
      engagement: '7.8% Conversion',
      description: 'An aggressive lifestyle cut showing runners in rain with high-frequency sound effects and ultra-bold glowing font prompts.',
      colors: ['#1e1b4b', '#db2777', '#fdf2f8'],
      fonts: 'Archivo Black + Inter',
      storyboard: [
        'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-wedding',
    title: 'Wedding Video Production',
    tagline: 'EMOTIONAL MEMORY TRAILER',
    description: 'Pre-wedding visual stories, grand wedding highlight films, and emotional micro-reels that preserve the authentic magic of your celebration forever.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    icon: <Sparkles className="w-5 h-5 text-pink-500 animate-pulse" />,
    duration: '3m - 7m Cinematic Wrap',
    specs: ['Dual Operator Gimbal Rigging', 'Warm Sunset Tone Filters', 'Multi-Angle Audio Recorders'],
    trendingRank: 'CELEBRATION SIGNATURE',
    sampleCampaign: {
      client: 'Ananya & Sathish Premium Wedding',
      views: '1.2M views',
      engagement: '18% Love Engagement',
      description: 'Grand classical mandap entrance under cascading flowers, transitioning into candlelit slow dances with original orchestral music overlays.',
      colors: ['#fff7ed', '#ea580c', '#f43f5e'],
      fonts: 'Cormorant Garamond + Inter Light',
      storyboard: [
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-event',
    title: 'Event Video Production',
    tagline: 'ATMOSPHERIC STAGE ELECTRIC',
    description: 'Immersive coverage for college cultural festivals, corporate launches, music concerts, and dynamic product unveilings designed to capture the crowd energy.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    icon: <Sliders className="w-5 h-5 text-purple-500" />,
    duration: '1m Highlight Recap',
    specs: ['Crowd Parallax Gimbals', 'Bass-Boosted Sound Synced Cuts', 'Stage Light Halo Flare Control'],
    trendingRank: 'MASS AUDIENCE SCALE',
    sampleCampaign: {
      client: 'Sudarshan Fest 2026',
      views: '2.5M views',
      engagement: '12.4% Share rate',
      description: 'Fast-paced rhythmic strobe lights edits showing singer dropping the beat, smoke effects, and aerial flyover of 25,000 spectators screaming.',
      colors: ['#0f051d', '#8b5cf6', '#a855f7'],
      fonts: 'Syncopate Bold + DM Sans',
      storyboard: [
        'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-music',
    title: 'Music Video Production',
    tagline: 'NEON EXPRESSION LYRICISM',
    description: 'Highly creative conceptual music videos, neon studio sessions, and animated lyrical visualizers designed to reinforce musical branding.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
    icon: <Music className="w-5 h-5 text-[#FF4E00]" />,
    duration: '2m-4m Full Track Screen',
    specs: ['High FPS Slomo Rhythms', 'Stylized Neon Color Grading', 'Creative Lens Flare Halos'],
    trendingRank: 'ARTISTIC SYNERGY CELL',
    sampleCampaign: {
      client: 'Rudra Beats Record Label',
      views: '5.6M views',
      engagement: '14.2% Likes rate',
      description: 'Abstract visual loops synced to a synthwave bassline, mixing live silhouette studio shots with 3D particles landscapes.',
      colors: ['#040209', '#e02424', '#e2e8f0'],
      fonts: 'Clash Display + Satoshi',
      storyboard: [
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-documentary',
    title: 'Documentary Production',
    tagline: 'MINDFUL HUMAN NARRATIVES',
    description: 'Travel documentaries, human interest profiles, behind-the-scenes diaries, and highly professional corporate origin stories.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    icon: <Users className="w-5 h-5 text-emerald-500" />,
    duration: '5m - 20m Full Story',
    specs: ['Natural Light Calibration', 'Multi-Source Lapel Mics', 'Dynamic Archive Asset Mix'],
    trendingRank: 'HIGH TRUST FACTOR',
    sampleCampaign: {
      client: 'Echo Hills Tea Estates',
      views: '800K views',
      engagement: '22% Completion Rate',
      description: 'Organic landscapes showing the picking of single-origin leaves at dawn, paired with intimate conversations with the workers.',
      colors: ['#062f1a', '#10b981', '#fef3c7'],
      fonts: 'Newsreader Serif + Plus Jakarta',
      storyboard: [
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-youtube',
    title: 'YouTube Video Production',
    tagline: 'CREATOR STUDIO ATTENTION',
    description: 'Premium layouts tailored for tech vlogs, podcasts, structured product tutorials, and multicamera creator productions.',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
    icon: <Camera className="w-5 h-5 text-red-500" />,
    duration: '8m - 15m optimized',
    specs: ['3-Point Softbox Key Lighting', 'Seamless Multi-Cam Cutting', 'High CTR Thumbnail System Templates'],
    trendingRank: 'CREATOR FAVORITE',
    sampleCampaign: {
      client: 'TechVibe YouTube Channel',
      views: '1.9M views',
      engagement: '9.8% Subscriber growth',
      description: 'Crisp neon backlit tech studio desk with close-up macro slide sequences of hardware elements, dynamic dynamic zoom cuts.',
      colors: ['#172554', '#3b82f6', '#f8fafc'],
      fonts: 'Outfit Bold + Inter',
      storyboard: [
        'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-corporate',
    title: 'Corporate Video Production',
    tagline: 'PRESTIGE OFFICE PROFILE',
    description: 'Professional high-end corporate statements, investor decks visual briefs, brand history guidelines, and outstanding team culture films.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
    icon: <Cpu className="w-5 h-5 text-blue-600" />,
    duration: '2m-3m Corporate Spec',
    specs: ['Swiss Minimal Graphics Track', 'Broadcast-Ready Vocal Balance', 'Crisp White Office Compositions'],
    trendingRank: 'BUSINESS AUTHORITY CORE',
    sampleCampaign: {
      client: 'Stellar Tech Holdings',
      views: '500K B2B Direct',
      engagement: '15.6% Inquiry Rate',
      description: 'Cinematic tracking shots of employees collaborating in architectural office spaces, clean infographics presenting data assets.',
      colors: ['#0f172a', '#334155', '#fafafa'],
      fonts: 'SF Pro Text + Inter',
      storyboard: [
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-reel',
    title: 'Social Media Reel Production',
    tagline: 'VERTICAL HIGH SPEED RETENTION',
    description: 'Instagram Reels, high-octane TikTok clips, and fast-paced YouTube Shorts engineered with maximum hook retention systems to optimize viral loops.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80',
    icon: <Instagram className="w-5 h-5 text-rose-600" />,
    duration: '15s - 59s Vertical Frame',
    specs: ['First 3-Second Hook Architecture', 'Automatic Adaptive AI Subtitles', 'Sound Effect Transient Layering'],
    trendingRank: 'MAX ENGAGEMENT DENSITY',
    sampleCampaign: {
      client: 'Sathish Media Organic Growth',
      views: '12.4M viral loop',
      engagement: '28% Save & Share Rate',
      description: 'Split secondary visual grid showing a product close-up, fast jump cuts synced to trending rhythmic audio filters.',
      colors: ['#1e0c24', '#ec4899', '#fdf2f8'],
      fonts: 'Syne Extra Bold + DM Sans',
      storyboard: [
        'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-motion',
    title: 'Motion Graphics Production',
    tagline: 'VECTORS DYNAMIC EXPLAINER',
    description: 'High-end 2D/3D typography animations, isometric explainer overlays, logo identity loops, and visual effects assets to elevate videos.',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    icon: <Layers className="w-5 h-5 text-amber-500" />,
    duration: '30s - 2m Spec',
    specs: ['AfterEffects Custom Vectors', 'Fluid Frame-by-Frame Physics', 'Isometric 3D Element Renders'],
    trendingRank: 'TECH BRANDING PREFERRED',
    sampleCampaign: {
      client: 'Nexus Crypto Wallet',
      views: '1.4M views',
      engagement: '8.4% Signups rate',
      description: 'Abstract visual paths showing cryptographic chains merging into an elegant tactile hardware wallet graphic layout.',
      colors: ['#020617', '#e2e8f0', '#06b6d4'],
      fonts: 'Space Grotesk + Fira Code',
      storyboard: [
        'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-drone',
    title: 'Drone Video Production',
    tagline: 'AERIAL SCALE PARALLAX',
    description: 'Panoramic aerial shots for luxury real estate, grand scale event flyovers, rugged travel campaigns, and majestic landscape vistas.',
    image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80',
    icon: <Zap className="w-5 h-5 text-teal-500 animate-bounce" />,
    duration: 'Flyover Sequences',
    specs: ['4K 60FPS Obstacle Avoidance', 'Cinematic Orbit & Dolly Paths', 'Licensed DGCA Operator Crew'],
    trendingRank: 'CINEMATIC MAJESTY HIGHLIGHT',
    sampleCampaign: {
      client: 'Oasis Riviera Resorts',
      views: '2.1M views',
      engagement: '14.5% Booking Link Clicks',
      description: 'Sunrise tracking shot sweeping low over teal pool waters, then rotating upward to display the ocean coast luxury skyline.',
      colors: ['#0f3443', '#34e89e', '#f0fdfa'],
      fonts: 'Outfit + Inter Light',
      storyboard: [
        'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80'
      ]
    }
  },
  {
    id: 'prod-product',
    title: 'Product Video Production',
    tagline: 'TACTILE VALUE FOCUS',
    description: 'Exquisite cinematic close-ups, cosmetic droplets, high-contrast material details, and elegant unpack experiences engineered for sales.',
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80',
    icon: <Sliders className="w-5 h-5 text-pink-600" />,
    duration: '15s - 45s Tactile Focus',
    specs: ['Laowa Macro 2:1 Lens Rigs', 'Precise High-Density Ring Lighting', 'Flawless Liquid Spray Capture'],
    trendingRank: 'ECOMMERCE CONVERSION KING',
    sampleCampaign: {
      client: 'Sol de France Skincare',
      views: '4.2M views',
      engagement: '24% Added to cart',
      description: 'Slow motion droplet merging on a frosted amber glass bottle, gold hot-stamp title shining as camera rotates.',
      colors: ['#2d1500', '#f59e0b', '#fffaf0'],
      fonts: 'Playfair Display Italic + Inter Regular',
      storyboard: [
        'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=500&q=80'
      ]
    }
  }
];

const METRIC_COUNTERS = [
  { value: '500M+', label: 'ACCUMULATED VIEWS' },
  { value: '1,200+', label: 'COMPLETED PROJECTS' },
  { value: '150+', label: 'VIRAL CAMPAIGNS' },
  { value: '80M+', label: 'ORGANIC REACH' }
];

const TESTIMONIALS_SOCIAl = [
  {
    quote: "Sathish Media engineered our viral cycle. From a single script structure to 12.4M views, their standard is gold-standard editing.",
    client: "Rayan Patel",
    tag: "VP Growth, Vanguard Apparel"
  },
  {
    quote: "Unbelievable tactile depth. Our product lines video achieved a 24% cart rate. They understand exactly how light acts on organic surfaces.",
    client: "Marie Dubois",
    tag: "Creative Officer, Sol France Cosmetics"
  }
];

interface SocialMediaProductionProps {
  onClose: () => void;
}

export default function SocialMediaProduction({ onClose }: SocialMediaProductionProps) {
  const [selectedItem, setSelectedItem] = useState<ProductionCategory | null>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const beforeAfterContainerRef = useRef<HTMLDivElement>(null);
  const [isSliding, setIsSliding] = useState(false);
  const [currentTab, setCurrentTab] = useState<'details' | 'specs' | 'sample'>('details');
  const [inquiryStatus, setInquiryStatus] = useState<'idle' | 'executing' | 'success'>('idle');
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    tier: 'Cinematic Brand Film',
    socialPlatform: 'Instagram Reels / TikTok',
    brief: 'We have a launch event in June 2026. Looking for organic horizontal high-impact documentary and vertical cuts.'
  });

  const handleSliderMove = (clientX: number) => {
    if (!beforeAfterContainerRef.current) return;
    const rect = beforeAfterContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSliding) return;
    handleSliderMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isSliding) return;
    handleSliderMove(e.clientX);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryStatus('executing');
    setTimeout(() => {
      setInquiryStatus('success');
    }, 1200);
  };

  return (
    <div className="bg-white text-slate-850 min-h-screen relative overflow-hidden font-sans selection:bg-[#FF4E00] selection:text-white pb-24">
      
      {/* SOFT CINEMATIC AMBIENT GRADIENTS */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.015) 1px, transparent 1px)',
            backgroundSize: '4.5rem 4.5rem',
          }}
        />
        <div className="absolute top-[5%] left-[-15%] w-[850px] h-[850px] bg-sky-100/40 rounded-full blur-[130px]" />
        <div className="absolute top-[40%] right-[-10%] w-[900px] h-[900px] bg-[#FF4E00]/5 rounded-full blur-[160px]" />
        <div className="absolute bottom-[15%] left-[8%] w-[750px] h-[750px] bg-purple-100/35 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10">

        {/* TOP COMPONENT BACK BUTTON */}
        <div className="max-w-7xl mx-auto px-6 pt-24 sm:pt-28 md:pt-32">
          <button
            onClick={onClose}
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-slate-200 bg-white/85 backdrop-blur-md text-slate-800 font-mono text-[9px] font-extrabold tracking-[0.2em] uppercase transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            BACK TO HOMEPAGE
          </button>
        </div>

        {/* FULLSCREEN CINEMATIC HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 md:pb-32 text-center select-none animate-fadeIn">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-slate-950 text-white border border-slate-800 mb-8 shadow-md"
          >
            <Instagram className="w-3.5 h-3.5 text-pink-500 mr-2 animate-pulse" />
            <span className="font-mono text-[8px] tracking-[0.3em] font-black uppercase text-pink-500">
              SOCIAL VIRAL ENGINE LAUNCHED // 2026 EDITION
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans font-black tracking-tight text-slate-950 max-w-5xl mx-auto uppercase leading-[0.93]"
            style={{ fontSize: 'clamp(2.1rem, 7.5vw, 5.2rem)' }}
          >
            CREATE CONTENT THAT <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent italic font-black">DOMINATES</span> SOCIAL MEDIA.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-slate-600 max-w-3xl mx-auto font-sans text-sm sm:text-base md:text-lg font-light leading-relaxed tracking-wider px-4"
          >
            High-performance social media production engineered for engagement, branding, and viral growth. We craft attention-grabbing visual assets that hook, convert, and scale algorithms.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4.5 mt-10 w-full sm:w-auto px-4"
          >
            <button
              onClick={() => document.getElementById('production-grid-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-9 py-4 bg-slate-900 hover:bg-slate-800 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 shadow-[0_12px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_45px_rgba(236,72,153,0.25)] cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              EXPLORE SERVICES
            </button>
            <button
              onClick={() => document.getElementById('briefcase-consultation-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 py-4 border border-slate-200 bg-white/80 hover:bg-white text-slate-800 font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 backdrop-blur-md shadow-sm hover:shadow-md cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              START YOUR PROJECT
            </button>
          </motion.div>

          {/* FLOATING SOCIAL MINI CARDS HUD OVERLAY ROW */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-16 px-4">
            
            <div className="bg-white/70 backdrop-blur-md border border-slate-200/60 p-4.5 rounded-2xl shadow-sm text-left flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                <TrendingUp className="w-4 h-4 text-[#FF4E00]" />
              </div>
              <div className="select-none">
                <span className="font-mono text-[8px] text-slate-400 block uppercase font-bold tracking-widest">ALGORITHM CORE</span>
                <span className="font-sans font-black text-sm text-slate-900">95% ACCURACY</span>
                <span className="text-[9.5px] text-[#059669] block mt-0.5">+42% Dynamic Spike</span>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-md border border-slate-200/60 p-4.5 rounded-2xl shadow-sm text-left flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center font-bold">
                <Eye className="w-4 h-4 text-pink-600" />
              </div>
              <div className="select-none">
                <span className="font-mono text-[8px] text-slate-400 block uppercase font-bold tracking-widest">REAL-TIME TRAFFIC</span>
                <span className="font-sans font-black text-sm text-slate-900">500M+ VIEWS</span>
                <span className="text-[9.5px] text-indigo-650 block mt-0.5">Audited Global Hits</span>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-md border border-slate-200/60 p-4.5 rounded-2xl shadow-sm text-left flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#805cf6]/10 text-purple-650 flex items-center justify-center font-bold">
                <Share2 className="w-4 h-4 text-purple-600" />
              </div>
              <div className="select-none">
                <span className="font-mono text-[8px] text-slate-400 block uppercase font-bold tracking-widest">SAVED/SHARED STATS</span>
                <span className="font-sans font-black text-sm text-slate-900">12.5% AVERAGE</span>
                <span className="text-[9.5px] text-pink-600 block mt-0.5">Industry Standard: 3%</span>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-md border border-slate-200/60 p-4.5 rounded-2xl shadow-sm text-left flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center font-bold">
                <ThumbsUp className="w-4 h-4 text-sky-600 animate-pulse" />
              </div>
              <div className="select-none">
                <span className="font-mono text-[8px] text-slate-400 block uppercase font-bold tracking-widest">RETENTION ENGAGEMENT</span>
                <span className="font-sans font-black text-sm text-slate-900">45s AVG WATCH</span>
                <span className="text-[9.5px] text-emerald-600 block mt-0.5">Highest Hook Matrix</span>
              </div>
            </div>

          </div>

          {/* INFINITE ROLLING SCROLLING MARQUEE TEXT GRID */}
          <div className="w-full overflow-hidden whitespace-nowrap bg-slate-950 py-4.5 mt-20 rounded-2.5xl rotate-[-1deg] shadow-lg border border-slate-800">
            <div className="inline-block animate-[marquee_25s_linear_infinite] whitespace-nowrap font-mono text-[10.5px] tracking-[0.3em] font-black text-white uppercase">
              VIRAL STORYTELLING • HIGH-OCTANE EDITING • CINEMATIC RENDERING • RETENTION ARCHITECTURE • ANALYTICS CALIBRATED • 4K HDR MASTERING • AUDIO TRANSIENT WORKFLOW • 
              VIRAL STORYTELLING • HIGH-OCTANE EDITING • CINEMATIC RENDERING • RETENTION ARCHITECTURE • ANALYTICS CALIBRATED • 4K HDR MASTERING • AUDIO TRANSIENT WORKFLOW • 
            </div>
          </div>

        </section>

        {/* SERVICES CATEGORIES DECK */}
        <section id="production-grid-section" className="max-w-7xl mx-auto px-6 pb-28 text-left">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 select-none">
            <div className="max-w-xl">
              <span className="font-mono text-[9px] text-[#FF4E00] tracking-[0.25em] font-extrabold block uppercase mb-2">
                ATTENTION OPTIMIZED PACKS
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                PRODUCTION DISCIPLINE CATALOG
              </h2>
            </div>
            <p className="font-sans text-slate-500 text-[13px] font-normal tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
              Premium 4K cameras, multi-operator gimbals, macro product lighting layouts, and vertical hook matrices. Select any package to dissect metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CATEGORIES_DATA.map((srv, idx) => (
              <div
                key={srv.id}
                onClick={() => setSelectedItem(srv)}
                className="group relative h-[460px] rounded-[32px] overflow-hidden border border-slate-150 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.035)] cursor-pointer transition-all duration-500 flex flex-col justify-between p-7 hover:border-slate-350 hover:shadow-[0_22px_60px_rgba(236,72,153,0.09)] hover:-translate-y-2 select-none"
              >
                {/* Image Background zoom hover overlay styling matches rules explicitly */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-[32px]">
                  <img 
                    src={srv.image} 
                    alt={srv.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[0.80] opacity-15 group-hover:opacity-35 group-hover:scale-105 group-hover:saturate-100 transition-all duration-700 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/80 to-white/95" />
                </div>

                <div className="relative z-10 flex justify-between items-center">
                  <span className="px-3 py-1.5 rounded-full bg-slate-900/95 text-white border border-slate-700 font-mono text-[7.5px] font-bold tracking-widest uppercase">
                    PRODUCTION SUITE #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[8.5px] font-mono text-[#be941c] font-black tracking-widest">
                    {srv.trendingRank}
                  </span>
                </div>

                {/* Main Caption Card overlay and styling matching exact parameters */}
                <div className="relative z-10 bg-white/72 backdrop-blur-md p-6 rounded-2.5xl border border-white/50 shadow-sm text-left">
                  <div className="flex justify-between items-start mb-2.5">
                    <span className="font-mono text-[8px] text-indigo-650 font-black tracking-[0.15em] block uppercase">
                      {srv.tagline}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center shrink-0">
                      {srv.icon}
                    </div>
                  </div>
                  
                  <h3 className="font-sans font-black text-lg sm:text-xl text-slate-950 uppercase leading-snug mb-1.5">
                    {srv.title}
                  </h3>
                  <p className="text-slate-550 text-[11px] sm:text-[12px] leading-relaxed mb-4 font-normal">
                    {srv.description}
                  </p>
                  
                  <div className="inline-flex items-center gap-1.5 font-mono text-[8.5px] font-black tracking-widest uppercase text-slate-950 group-hover:text-[#FF4E00] transition-colors">
                    <span>VIEW CASE & DEMO REEL</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>

              </div>
            ))}
          </div>

        </section>

        {/* BEFORE/AFTER GRADING INTERACTIVE DEMO SLIDER */}
        <section className="bg-slate-50 py-24 border-y border-slate-150 select-none text-left">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-xl">
                <span className="font-mono text-[9px] text-[#FF4E00] tracking-[0.25em] font-extrabold block uppercase mb-1">
                  TACTILE RAW LOG CAPTURE VS GRADE
                </span>
                <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-950 tracking-tight leading-none uppercase">
                  CINEMATIC COLOR LAB RESULTS
                </h2>
              </div>
              <p className="font-sans text-slate-500 text-[13px] tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
                Drag the interactive center slider to inspect Sathish Studio color-space transitions from raw camera log into high-contrast luxury grade coordinates.
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              {/* Interactive Before After Canvas */}
              <div 
                ref={beforeAfterContainerRef}
                onMouseMove={handleMouseMove}
                onMouseUp={() => setIsSliding(false)}
                onMouseLeave={() => setIsSliding(false)}
                onTouchMove={handleTouchMove}
                onTouchEnd={() => setIsSliding(false)}
                className="relative aspect-[16/9] w-full max-w-4xl mx-auto rounded-[32px] overflow-hidden border border-slate-200 shadow-2xl cursor-ew-resize select-none"
              >
                
                {/* AFTER: Beautiful highly graded final color render */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80" 
                    alt="After Sathish Color Grade Suite" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[1.2] contract-[1.1] brightness-[0.98]" 
                  />
                  <span className="absolute bottom-6 right-6 px-4 py-2 bg-slate-950 text-white border border-slate-800 font-mono text-[8px] font-black tracking-widest uppercase rounded-full rounded-tr-none z-10">
                    SATHISH CINEMATIC GRADE (REC.709 PRO)
                  </span>
                </div>

                {/* BEFORE: Low contrast flat Log profile */}
                <div 
                  className="absolute inset-0 z-10 overflow-hidden"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80" 
                    alt="Before raw log camera footage" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 brightness-[1.05]"
                    style={{ 
                      width: beforeAfterContainerRef.current?.getBoundingClientRect().width,
                      maxWidth: 'none'
                     }} 
                  />
                  <span className="absolute bottom-6 left-6 px-4 py-2 bg-slate-300 text-slate-800 font-mono text-[8px] font-black tracking-widest uppercase rounded-full rounded-tl-none z-10 w-max">
                    RAW FLAT CAMERA LOG FOOTAGE
                  </span>
                </div>

                {/* SLIDER CONTROLLER HANDLE */}
                <div 
                  className="absolute top-0 bottom-0 z-20 w-1 bg-white"
                  style={{ left: `${sliderPosition}%` }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setIsSliding(true);
                  }}
                  onTouchStart={() => setIsSliding(true)}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-slate-900 border border-slate-300 shadow-lg flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-transform font-bold text-xs select-none">
                    ↔
                  </div>
                </div>

              </div>
              <p className="text-center text-slate-400 font-mono text-[8.5px] mt-6 tracking-widest uppercase">
                *DEMO GRAPHIC: INTERACTIVE COLOR TRANSIENT SLIDER ACTIVE
              </p>
            </div>

          </div>
        </section>

        {/* METRICS SHOWCASE AREA WITH COUNTERS */}
        <section className="max-w-7xl mx-auto px-6 py-24 text-left">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center select-none">
            
            <div className="space-y-6">
              <span className="font-mono text-[9px] text-indigo-650 tracking-widest block uppercase font-black">
                EMPIRICAL GROWTH METRICS
              </span>
              <h3 className="font-sans font-black text-3.5xl sm:text-5xl text-slate-900 uppercase leading-none tracking-tight">
                OUR STATTINGS DO NOT LIE.
              </h3>
              <p className="text-slate-500 font-sans text-sm font-light leading-relaxed">
                By prioritizing custom compositions over templated visuals, we bypass algorithm fatigue. We target the specific triggers of user retention: first-second audio synchronization, typographic mass blocks, and high color parity.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                {METRIC_COUNTERS.map((cnt, ci) => (
                  <div key={ci} className="border-l-2 border-slate-200 pl-4">
                    <span className="font-sans font-black text-2.5xl sm:text-3.5xl text-slate-950 bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent block">
                      {cnt.value}
                    </span>
                    <span className="font-mono text-[8px] text-slate-400 tracking-wider font-extrabold uppercase">
                      {cnt.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials and reviews layout resembling Spotify/Apple grids */}
            <div className="space-y-6 bg-slate-900/95 border border-slate-850 p-8 sm:p-10 rounded-[32px] text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-1 bg-[#FF4E00] text-white text-[7.5px] font-mono tracking-widest font-black uppercase rounded-bl-xl select-none">
                VERIFIED CUSTOMER RECORD
              </div>
              
              <div className="flex gap-1.5 mb-2 select-none">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>

              <span className="font-mono text-[8px] text-[#ffd03a] font-extrabold tracking-widest block uppercase mb-4">PLATINUM SATISFACTION INDEX</span>

              <div className="space-y-8">
                {TESTIMONIALS_SOCIAl.map((t, ti) => (
                  <div key={ti} className="space-y-3.5 font-sans border-b border-slate-800 pb-6.5 last:border-0 last:pb-0">
                    <p className="text-slate-200 text-xs sm:text-[13.5px] font-light italic leading-relaxed tracking-wide">
                      “{t.quote}”
                    </p>
                    <div className="flex items-center gap-2 select-none">
                      <div className="w-6.5 h-6.5 rounded-full bg-slate-800 text-white flex items-center justify-center font-mono text-[8px] font-black border border-slate-700">
                        {t.client.charAt(0)}
                      </div>
                      <div>
                        <span className="font-mono text-[9px] font-black text-[#ffd03a] uppercase block">{t.client}</span>
                        <span className="text-[8.5px] text-slate-400 block font-light leading-none">{t.tag}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </section>

        {/* CUSTOM PRODUCTION INTAKE BRIEFCALENDAR */}
        <section id="briefcase-consultation-section" className="max-w-4xl mx-auto px-6 py-12 text-left">
          
          <div className="bg-white rounded-[32px] border border-slate-200 shadow-2xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1.5 bg-[#FF4E00] text-white text-[8px] font-mono tracking-widest font-black uppercase rounded-bl-xl select-none">
              TRANSMIT LOG IN CODE
            </div>

            <div className="mb-8 select-none">
              <span className="font-mono text-[9px] text-[#FF4E00] font-extrabold tracking-widest block uppercase mb-1">
                VIRAL PRODUCTION DECK UNIT
              </span>
              <h3 className="font-sans font-black text-2.5xl sm:text-3.5xl text-slate-950 uppercase leading-none">
                LET'S CREATE VIRAL CONTENT TOGETHER.
              </h3>
              <p className="text-[11.5px] text-slate-400 mt-2 font-sans font-light leading-relaxed">
                Connect your workspace. Our lead cinematic director will review your metrics and construct an initial 3-second hook structure storyboard for your brand.
              </p>
            </div>

            {inquiryStatus === 'success' ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2.5xl p-7.5 text-center flex flex-col items-center gap-2.5 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner">
                  <Check className="w-5 h-5 animate-bounce" />
                </div>
                <span className="font-mono text-[9.5px] font-extrabold tracking-widest text-[#059669] uppercase">INCOMING BRIEF REGISTERED</span>
                <p className="text-[12.5px] text-[#065f46] max-w-sm mt-1 leading-relaxed font-light">
                  Your details have been registered inside our media scheduler. Look out for an aesthetic storyboard deck sent to your coordinates within 1 hour.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-450 font-mono tracking-wider block mb-1 uppercase">YOUR GORGEOUS INITIAL / FIRM NAME</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Anand Sathish Production Staff"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({...inquiryForm, name: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-450 font-mono tracking-wider block mb-1 uppercase">MAIL PIXEL COORDINATES</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g. director@sathishmedia.com"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({...inquiryForm, email: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-450 font-mono tracking-wider block mb-1 uppercase">DESIRED PRODUCTION FORMAT</label>
                    <select
                      value={inquiryForm.tier}
                      onChange={(e) => setInquiryForm({...inquiryForm, tier: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-201 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      <option value="Cinematic Brand Film">Cinematic Video Production (4K Master)</option>
                      <option value="Commercial Advertisement promo">Advertisement Video Production (Commercial Ads)</option>
                      <option value="Grand Event Coverage highlights">Event Video Production (Live recap/concert)</option>
                      <option value="High Hook Social Reels vertical">Social Media Reel Production (Vertical Shorts pack)</option>
                      <option value="Product Tactical Showcase fluid">Product Video Production (Cosmetics close-ups)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-450 font-mono tracking-wider block mb-1 uppercase">TARGET ALGORITHM SPEEDWAY</label>
                    <select
                      value={inquiryForm.socialPlatform}
                      onChange={(e) => setInquiryForm({...inquiryForm, socialPlatform: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-201 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      <option value="Instagram Reels">Instagram Reels Grid</option>
                      <option value="YouTube Channels Horizontal">YouTube Channels (Long-form + Shorts)</option>
                      <option value="TikTok Viral Loop Matrix">TikTok Viral Loops</option>
                      <option value="B2B High Authority LinkedIn">B2B Authority (LinkedIn Video)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[8.5px] text-slate-450 font-mono tracking-wider block mb-1 uppercase">BRIEF OUTLINE & HOOK PREFERENCES</label>
                  <textarea
                    rows={2.5}
                    value={inquiryForm.brief}
                    onChange={(e) => setInquiryForm({...inquiryForm, brief: e.target.value})}
                    className="w-full p-4 rounded-xl border border-slate-202 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={inquiryStatus === 'executing'}
                  className="w-full py-3.5 px-4 bg-slate-950 text-white rounded-xl font-mono text-[9px] font-extrabold tracking-widest uppercase transition-all duration-300 hover:bg-slate-850 focus:outline-none cursor-pointer flex justify-center items-center gap-2"
                >
                  {inquiryStatus === 'executing' ? (
                    'GRID TRANSMITTING IN PROGRESS...'
                  ) : (
                    <>
                      <span>TRANSMIT BRIEF DIRECTLY</span>
                      <Send className="w-3.5 h-3.5 animate-bounce text-pink-500" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </section>

      </div>

      {/* DETAILED CATEGORY DETAIL PANEL MODAL */}
      <AnimatePresence>
        {selectedItem && (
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
              
              {/* Close icon */}
              <button 
                onClick={() => {
                  setSelectedItem(null);
                  setCurrentTab('details');
                }}
                className="absolute top-6 right-6 p-2 rounded-full border border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[8px] text-[#FF4E00] font-extrabold tracking-widest block uppercase mb-1">{selectedItem.trendingRank}</span>
                  <h3 className="font-sans font-black text-2.5xl text-slate-900 uppercase tracking-tight leading-none mb-3">
                    {selectedItem.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-light">
                    {selectedItem.description}
                  </p>
                </div>

                {/* Tabs Selector for Details or Specs */}
                <div className="flex border-b border-slate-200/60 pb-1.5 gap-4 select-none">
                  {[
                    { id: 'details', label: 'CAMPAIGN INSIGHTS' },
                    { id: 'specs', label: 'HARDWARE SPECS' },
                    { id: 'sample', label: 'SAMPLE STORYBOARD' }
                  ].map((tb) => (
                    <button
                      key={tb.id}
                      onClick={() => setCurrentTab(tb.id as any)}
                      className={`pb-2.5 font-mono text-[8.5px] tracking-widest block font-black border-b-2 cursor-pointer transition-colors ${
                        currentTab === tb.id 
                          ? 'border-[#FF4E00] text-[#FF4E00]'
                          : 'border-transparent text-slate-400 hover:text-slate-800'
                      }`}
                    >
                      {tb.label}
                    </button>
                  ))}
                </div>

                {/* Tab content conditional blocks */}
                {currentTab === 'details' && (
                  <div className="space-y-4 animate-fadeIn text-sm">
                    <div className="bg-slate-50 border border-slate-200 p-5 rounded-2.5xl">
                      <span className="font-mono text-[7px] text-slate-400 block uppercase mb-2">METRIC VALUE AUDIT</span>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-[7.5px] text-slate-400 font-mono block">DELIVERY INTERVAL</span>
                          <span className="text-xs sm:text-sm font-sans font-bold text-slate-850">{selectedItem.duration}</span>
                        </div>
                        <div>
                          <span className="text-[7.5px] text-slate-400 font-mono block">CLIENT TARGETING</span>
                          <span className="text-xs sm:text-sm font-sans font-bold text-slate-850">{selectedItem.sampleCampaign.client}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-mono text-[8px] text-slate-400 block uppercase">VISUAL ATMOSPHERE BOARD</span>
                      <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                        <div>
                          <span className="text-[7.5px] text-slate-400 font-mono block">FONTS EMPLOYED</span>
                          <span className="text-xs font-mono text-slate-800 font-bold">{selectedItem.sampleCampaign.fonts}</span>
                        </div>
                        <div>
                          <span className="text-[7.5px] text-slate-400 font-mono block">SWATCH INDEX</span>
                          <div className="flex gap-1.5 mt-1.5">
                            {selectedItem.sampleCampaign.colors.map((c, ci) => (
                              <span key={ci} className="w-3.5 h-3.5 rounded-full border border-slate-300" style={{ backgroundColor: c }} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {currentTab === 'specs' && (
                  <div className="space-y-3 pt-2 animate-fadeIn">
                    <span className="font-mono text-[8px] text-slate-400 block uppercase">AUTHENTIC EXECUTED SPECIFICS</span>
                    <div className="space-y-2">
                      {selectedItem.specs.map((sp, spi) => (
                        <div key={spi} className="flex items-center gap-2.5 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-150">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span className="font-sans font-medium">{sp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentTab === 'sample' && (
                  <div className="space-y-4 pt-2 animate-fadeIn">
                    <p className="text-xs text-slate-500 font-sans italic leading-relaxed">
                      “{selectedItem.sampleCampaign.description}”
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedItem.sampleCampaign.storyboard.map((st, sti) => (
                        <div key={sti} className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 relative">
                          <img 
                            src={st} 
                            alt="Sample storyboard capturing" 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover saturate-[0.85] hover:scale-105 transition-transform duration-500" 
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Modal footer action */}
                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={() => {
                      setSelectedItem(null);
                      setCurrentTab('details');
                      onClose();
                      setTimeout(() => {
                        const contact = document.getElementById('contact');
                        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
                      }, 150);
                    }}
                    className="flex-1 py-3.5 bg-slate-950 hover:bg-slate-800 text-white rounded-full font-mono text-[9.5px] font-extrabold tracking-widest uppercase text-center cursor-pointer"
                  >
                    DEPLOY THIS WORKFLOW
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedItem(null);
                      setCurrentTab('details');
                    }}
                    className="px-6 py-3.5 border border-slate-200 text-slate-800 rounded-full font-mono text-[9.5px] font-extrabold tracking-widest uppercase hover:bg-slate-50 text-center cursor-pointer"
                  >
                    CLOSE WINDOW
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
