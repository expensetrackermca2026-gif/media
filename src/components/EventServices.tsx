import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  X, 
  Camera, 
  Film, 
  Music, 
  Award, 
  Users, 
  Calendar, 
  Tv, 
  Zap, 
  Send,
  Sliders,
  Heart
} from 'lucide-react';

interface EventCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  specs?: { label: string; value: string }[];
  gallery: { title: string; image: string; tag: string }[];
}

const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: 'evt-wedding',
    title: 'Wedding Events',
    subtitle: 'ETERNAL VISUAL SYMPHONIES',
    description: 'Luxury wedding productions crafted with cinematic storytelling, emotional photography, elegant visuals, and unforgettable celebrations.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', // Luxury wedding stage
    features: [
      'Wedding coverage',
      'Cinematic wedding films',
      'Stage decoration',
      'Drone shots',
      'Traditional photography'
    ],
    specs: [
      { label: 'VISUAL FORMAT', value: '4K Cinematic HDR' },
      { label: 'SOUND DESIGN', value: 'Dolby Atmospheric Master' }
    ],
    gallery: [
      { title: 'The Royal Canopy', image: 'https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=600&q=80', tag: 'Stage Setup' },
      { title: 'Golden Hour Glimmer', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80', tag: 'Couple Portrait' },
      { title: 'The Cinematic Walkway', image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80', tag: 'Videography' },
      { title: 'Vows in Silence', image: 'https://images.unsplash.com/photo-1520854221256-17451cc35953?auto=format&fit=crop&w=600&q=80', tag: 'Candid Close-Up' }
    ]
  },
  {
    id: 'evt-college',
    title: 'College Events',
    subtitle: 'HIGH ENERGY ANTIGRAVITY SHOWS',
    description: 'Energetic college event productions designed for student engagement, cultural celebrations, and memorable campus experiences.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80', // College culturals crowd
    features: [
      'Symposiums',
      'Cultural events',
      'Graduation ceremonies',
      'Department functions',
      'Fest promotions'
    ],
    specs: [
      { label: 'LIGHTING RIG', value: 'Dynamic Beam 260 Array' },
      { label: 'SOUND CAPACITY', value: 'Dual Line Array 40kW' }
    ],
    gallery: [
      { title: 'Main Stage Rush', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80', tag: 'Main Concert' },
      { title: 'Techno Expo', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80', tag: 'Symposium' },
      { title: 'The Big Crowd', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=600&q=80', tag: 'Culturals' },
      { title: 'Graduation Walk', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80', tag: 'Ceremony' }
    ]
  },
  {
    id: 'evt-corporate',
    title: 'Corporate Events',
    subtitle: 'PRESTIGIOUS BRAND MATRICES',
    description: 'Professional corporate event management focused on premium brand presentation and audience engagement.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80', // Luxury conference setup
    features: [
      'Conferences',
      'Product launches',
      'Corporate branding',
      'Award ceremonies',
      'Business networking'
    ],
    specs: [
      { label: 'LED DISPLAY', value: 'P1.8 Fine Pitch Wall' },
      { label: 'COVERAGE MODULE', value: 'Dual-camera Live Streaming' }
    ],
    gallery: [
      { title: 'Conference Hall', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80', tag: 'Setup Layout' },
      { title: 'VIP Keynote Speech', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80', tag: 'Live Presentation' },
      { title: 'Brand Launch Showcase', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80', tag: 'Visual Reveal' },
      { title: 'Trophy Cabinet Speech', image: 'https://images.unsplash.com/photo-1531058020387-3be344559be6?auto=format&fit=crop&w=600&q=80', tag: 'Awards Event' }
    ]
  },
  {
    id: 'evt-media',
    title: 'Media Production Events',
    subtitle: 'CINEMATIC BACKSTAGE CALIBRATION',
    description: 'High-end media production events crafted for cinematic storytelling and commercial visual excellence.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80', // Media production visuals
    features: [
      'Ad shoots',
      'Film productions',
      'Media launches',
      'Studio productions',
      'Brand campaigns'
    ],
    specs: [
      { label: 'OPTICAL RIG', value: 'RED V-Raptor / ARRI Alexa Mini' },
      { label: 'MONITORING', value: 'True-Color Realtime LUT Stream' }
    ],
    gallery: [
      { title: 'Action Roll Capture', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80', tag: 'Director Track' },
      { title: 'Warm Cinematic Lighting', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80', tag: 'Vibe Lighting' },
      { title: 'Foley & Sound Master', image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=600&q=80', tag: 'Audio Deck' },
      { title: 'VFX Rig Backdrop', image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80', tag: 'Visual Effects' }
    ]
  },
  {
    id: 'evt-photo-video',
    title: 'Photography & Videography',
    subtitle: 'EMOTIONALLY CHARGED FRAME CAPTURE',
    description: 'Premium visual storytelling services engineered through cinematic photography and professional filmmaking.',
    image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=800&q=80', // Camera setup
    features: [
      'Portrait photography',
      'Drone videography',
      'Commercial shoots',
      'Event coverage',
      'Reels production'
    ],
    specs: [
      { label: 'MAX RESOLUTION', value: '8.2K RAW Master Output' },
      { label: 'STABILIZERS', value: 'DJI Ronin 2 Heavy Grid' }
    ],
    gallery: [
      { title: 'Prime Focal Setup', image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=600&q=80', tag: 'Lenses Suite' },
      { title: 'Landscape Drone Path', image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=600&q=80', tag: 'Hover Drone' },
      { title: 'Studio Ambient Portrait', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80', tag: 'Softbox Vibe' },
      { title: 'Active Reels Editing', image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80', tag: 'Speed Suite' }
    ]
  },
  {
    id: 'evt-cultural',
    title: 'Cultural Events',
    subtitle: 'TRADITIONAL MAJESTY & DRAMA',
    description: 'Colorful cultural event experiences designed with artistic direction and emotional visual storytelling.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80', // Festival music performance
    features: [
      'Dance programs',
      'Music festivals',
      'Traditional celebrations',
      'Temple festivals',
      'Art performances'
    ],
    specs: [
      { label: 'ART DIRECTION', value: 'Traditional Ethos Master' },
      { label: 'SPATIAL COVERAGE', value: 'Bespoke Wide Lens Arrays' }
    ],
    gallery: [
      { title: 'Classical Dance Flow', image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80', tag: 'Dance Ritual' },
      { title: 'Grand Festival Lights', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80', tag: 'Music Festival' },
      { title: 'Deep Temple Radiance', image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=600&q=80', tag: 'Symphonious Night' },
      { title: 'Folklore Instrumentals', image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80', tag: 'Traditional Audio' }
    ]
  },
  {
    id: 'evt-birthday',
    title: 'Birthday Events',
    subtitle: 'POETIC CELEBRATIONS & JOY',
    description: 'Creative birthday event experiences designed for joyful celebrations and unforgettable memories.',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80', // Luxury celebration
    features: [
      'Kids birthday',
      'Theme parties',
      'Family celebrations',
      'Surprise events',
      'Stage setup'
    ],
    specs: [
      { label: 'DESIGN VIBE', value: 'Whimsical & Majestic Themes' },
      { label: 'GUEST ENGAGEMENT', value: 'Fully Managed Activity Stations' }
    ],
    gallery: [
      { title: 'The Sparkle Moment', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80', tag: 'Grand Entry' },
      { title: 'Dreamy Balloon Arches', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80', tag: 'Floral / Pastel Design' },
      { title: 'Midnight Surprise Reveal', image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80', tag: 'Ambient Surprise' },
      { title: 'Kids Delight Zone', image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=600&q=80', tag: 'Theme Layout' }
    ]
  },
  {
    id: 'evt-tech',
    title: 'Tech Events',
    subtitle: 'FUTURISTIC BRAND HORIZONS',
    description: 'Modern tech event experiences crafted for innovation, networking, digital engagement, and futuristic branding.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', // Tech conference
    features: [
      'Startup expos',
      'Tech conferences',
      'AI workshops',
      'Product demos',
      'Innovation summits'
    ],
    specs: [
      { label: 'NETWORKING HUD', value: 'Interactive QR Badging Nodes' },
      { label: 'BROADCAST HOOKS', value: 'Youtube Live / LinkedIn API Cast' }
    ],
    gallery: [
      { title: 'Global AI Summit', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80', tag: 'Main Hall' },
      { title: 'Developer Hackathon Room', image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80', tag: 'Workshop' },
      { title: 'Expo Booth Displays', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80', tag: 'Demo Pods' },
      { title: 'Futuristic Glow Lighting', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80', tag: 'Keynote Panel' }
    ]
  }
];

const METADATA_LABELS = [
  { text: 'Aura Master Control', detail: 'Managing luxury color spectra, stage beam alignment ratios, micro-seconds sound delays, and cinematic storytelling captures in synchrony.' },
  { text: 'Precision Logistics', detail: 'Deploying robust backup arrays, calibrated camera lenses, certified drone pilots, and master sound controllers to guarantee flawless celebration flow.' }
];

interface EventServicesProps {
  onClose: () => void;
}

export default function EventServices({ onClose }: EventServicesProps) {
  const [selectedEvent, setSelectedEvent] = useState<EventCategory | null>(null);
  const [plannerStatus, setPlannerStatus] = useState<'idle' | 'processing' | 'confirmed'>('idle');
  const [plannerForm, setPlannerForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding Events',
    guestCount: '200 - 500 Guests',
    notes: 'In search of an ultra-luxurious wedding stage decoration coupled with high-end drone shots and a cinematic 10-minute wedding highlight film.'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBookEventClick = () => {
    onClose();
    setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlannerStatus('processing');
    setTimeout(() => {
      setPlannerStatus('confirmed');
    }, 1400);
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen relative overflow-hidden font-sans selection:bg-[#FF4E00] selection:text-white pb-24">
      
      {/* WHITE LUXURY GRID PATTERNS & GLOW ORBS */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-45">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.015) 1px, transparent 1px)',
            backgroundSize: '5rem 5rem',
          }}
        />
        {/* Apple luxury amber, pink, and majestic violet background blobs */}
        <div className="absolute top-[5%] left-[-10%] w-[850px] h-[850px] bg-amber-100/35 rounded-full blur-[150px]" />
        <div className="absolute top-[38%] right-[-15%] w-[900px] h-[900px] bg-pink-50/40 rounded-full blur-[160px]" />
        <div className="absolute bottom-[15%] left-[5%] w-[800px] h-[800px] bg-purple-100/30 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10">
        
        {/* BACK TO HOME ACTION HEADER */}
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
            className="inline-flex items-center justify-center px-4.5 py-1.5 rounded-full bg-slate-900 text-white border border-slate-800 mb-8 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ffc300] mr-2 animate-pulse" />
            <span className="font-mono text-[8.5px] tracking-[0.3em] font-black uppercase text-[#ffc300]">
              LUXURY EVENT PRODUCTION
            </span>
          </motion.div>

          {/* Cinematic display title with gradients */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans font-black tracking-tight text-slate-900 max-w-5xl mx-auto uppercase leading-[0.92] select-none"
            style={{ fontSize: 'clamp(2.4rem, 7.2vw, 5.2rem)' }}
          >
            WE DON'T JUST ORGANIZE EVENTS. <br className="hidden md:block" />
            WE CREATE <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent italic font-black">EXPERIENCES</span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-slate-600 max-w-3xl mx-auto font-sans text-sm sm:text-base md:text-lg font-light leading-relaxed tracking-wide px-4"
          >
            Luxury event production and cinematic experiences crafted for celebrations, brands, businesses, institutions, and unforgettable moments. Precision engineering of space, light, and sound.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4.5 mt-10 w-full sm:w-auto px-4"
          >
            <button
              onClick={() => document.getElementById('events-services-grid-block')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8.5 py-4 bg-slate-900 hover:bg-slate-800 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 shadow-[0_12px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_45px_rgba(15,23,42,0.25)] cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              EXPLORE EVENTS
            </button>
            <button
              onClick={handleBookEventClick}
              className="w-full sm:w-auto px-7.5 py-4 border border-slate-200 bg-white/80 hover:bg-white text-slate-850 font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 backdrop-blur-md shadow-sm hover:shadow-md cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              BOOK YOUR EVENT
            </button>
          </motion.div>

          {/* CINEMATIC HERO DISPLAY DECK (Simulated Apple Event Workspace) */}
          <div className="mt-16 max-w-6xl mx-auto px-2">
            <div className="relative aspect-[16/9] rounded-[32px] overflow-hidden border border-slate-200/65 bg-slate-50/50 shadow-2xl p-4 flex gap-4">
              
              {/* Left telemetry display sidebar */}
              <div className="w-[33%] bg-white rounded-2.5xl border border-slate-200 p-6 text-left hidden md:flex flex-col justify-between">
                <div>
                  <div className="flex gap-1.5 mb-5 select-none">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  
                  <span className="font-mono text-[8px] text-[#be941c] font-black block mb-1">LOGISTICS METRIC STREAMED</span>
                  <p className="font-sans font-black text-xs text-slate-900 uppercase mb-2">CINEMATIC BENCHMARKS</p>
                  <p className="text-[10px] text-slate-500 font-sans tracking-wide leading-relaxed font-light">
                    Every Sathish Media production involves certified engineers tracking live stage illumination, wide spectrum audio fidelity, drone trajectory coordinates, and multi-cam focal syncing continuously.
                  </p>
                </div>

                <div className="space-y-4">
                  {METADATA_LABELS.map((item, idx) => (
                    <div key={idx} className="border-t border-slate-100 pt-3">
                      <span className="font-mono text-[8.5px] text-slate-400 block uppercase">{item.text}</span>
                      <span className="text-[10px] leading-relaxed text-slate-500 font-sans font-light">{item.detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main premium video banner visual placeholder */}
              <div className="flex-1 bg-white rounded-2.5xl border border-slate-200 relative overflow-hidden p-6 text-left flex flex-col justify-between">
                <div className="absolute inset-0 z-0">
                  <img 
                    src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80" 
                    alt="Luxury event stage production setting" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[0.85] opacity-45 scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                </div>

                <div className="relative z-10 flex justify-between items-center">
                  <span className="font-mono text-[8.5px] text-slate-500 font-extrabold uppercase">SYSTEM EVENT DESIGNS // CELEBRATION NODE</span>
                  <span className="px-3.5 py-1.5 bg-pink-500/10 text-pink-600 rounded-full font-mono text-[8px] font-black tracking-wider uppercase">VIBE STATUS: LUXURY PRESTIGE</span>
                </div>

                <div className="relative z-10 mt-auto pt-16">
                  <h3 className="font-sans font-black text-xl sm:text-2.8xl text-slate-900 uppercase leading-none mb-3">
                    WE CRAFT TIMELESS TACTILITY IN EVERY SINGLE SECOND.
                  </h3>
                  <p className="text-slate-600 font-sans font-light text-[11px] sm:text-[12px] max-w-md leading-relaxed">
                    By strictly avoiding templated stage setups, Sathish Media coordinates bespoke global lights, tailor-crafted acoustic spaces, custom backdrop walls, and top-tier photography designed to create unforgettable, emotional impacts.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </section>

        {/* EVENTS SERVICES GRID */}
        <section id="events-services-grid-block" className="max-w-7xl mx-auto px-6 pb-28 text-left">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 select-none">
            <div className="max-w-xl">
              <span className="font-mono text-[9px] text-orange-500 tracking-[0.25em] font-extrabold block uppercase mb-2">
                SPECTACULAR CELEBRATION BLUEPRINTS
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                EVENTS SERVICES SHOWROOM
              </h2>
            </div>
            <p className="font-sans text-slate-500 text-[13px] font-normal tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
              High-end weddings, college symposiums, professional conferences, cinematic media coverage, and custom birthdays. Click on any card to browse our immersive high-resolution galleries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {EVENT_CATEGORIES.map((evt, idx) => (
              <div
                key={evt.id}
                onClick={() => setSelectedEvent(evt)}
                className="group relative h-[450px] rounded-[32px] overflow-hidden border border-slate-150 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.035)] cursor-pointer transition-all duration-500 flex flex-col justify-between p-7 hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:-translate-y-2 select-none"
              >
                {/* Visual Image Zoom Hover Background */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-[32px]">
                  <img 
                    src={evt.image} 
                    alt={evt.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[0.80] opacity-20 group-hover:opacity-40 group-hover:scale-105 group-hover:saturate-100 transition-all duration-700 ease-out" 
                  />
                  {/* Subtle white-glass blending overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/80 to-white/95" />
                </div>

                <div className="relative z-10 flex justify-between items-center">
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-950 text-white font-mono text-[8px] font-bold tracking-widest uppercase">
                    PRODUCTION CAT #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-extrabold">NODE v1</span>
                </div>

                {/* Overlaid details glass info wrapper */}
                <div className="relative z-10 text-left bg-white/70 backdrop-blur-md p-5.5 rounded-2.5xl border border-white/40 shadow-sm">
                  <span className="font-mono text-[8px] text-[#FF4E00] font-extrabold uppercase tracking-widest block mb-1">
                    {evt.subtitle}
                  </span>
                  <h3 className="font-sans font-black text-xl text-slate-900 uppercase leading-tight mb-2">
                    {evt.title}
                  </h3>
                  <p className="text-slate-500 text-[11.5px] leading-relaxed mb-4">
                    {evt.description}
                  </p>
                  
                  <div className="inline-flex items-center gap-1 font-mono text-[9px] font-black tracking-widest uppercase text-slate-950 group-hover:text-purple-600 transition-colors">
                    <span>VIEW GALLERY</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            ))}
          </div>

        </section>

        {/* TACTILE CINEMATIC GALLERIES EXHIBIT WITH MASONRY STYLE GREET */}
        <section className="bg-slate-50 py-28 border-y border-slate-150 text-left select-none">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
              <div className="max-w-xl">
                <span className="font-mono text-[9px] text-pink-500 tracking-[0.25em] font-extrabold block uppercase mb-2">
                  CINEMATIC EDITORIAL MOMENTS
                </span>
                <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                  ACTIVE EXPERIENCES PORTFOLIO
                </h2>
              </div>
              <p className="font-sans text-slate-500 text-[12.5px] tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
                Bespoke event elements curated daily. Each photograph is captured in multi-channel HDR profiles to guarantee memorable light intensities.
              </p>
            </div>

            {/* Custom Gallery Showcase Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'The Royal Wedding Sabyasachi Stage Decor', tag: 'Wedding Designs', img: 'https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=500&q=80' },
                { title: 'AI Engineering Keynote Lecture Hall', tag: 'Tech Conference', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=500&q=80' },
                { title: 'Cinematic Drone Reel Shoot', tag: 'Media Production', img: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=500&q=80' },
                { title: 'Symposium Cultural Surtal Stage', tag: 'College Cultural', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=500&q=80' }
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
                      <span className="text-[8px] font-mono text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full uppercase font-black tracking-widest inline-block mb-2">
                        {g.tag}
                      </span>
                      <h4 className="font-sans font-black text-sm text-slate-900 uppercase leading-snug">{g.title}</h4>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex justify-between items-center text-[8px] font-mono text-slate-400">
                    <span>STATUS: EXCELLENT BROADCAST</span>
                    <span>© SATHISH MEDIA</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CUSTOM INBOUND PLANNER FORM */}
        <section className="max-w-4xl mx-auto px-6 py-20 text-left">
          
          <div className="bg-white rounded-[32px] border border-slate-200 shadow-2xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1.5 bg-[#FF4E00] text-white text-[8px] font-mono tracking-widest font-black uppercase rounded-bl-xl">
              MANAGED EVENT COORDINATION
            </div>

            <div className="mb-8 select-none">
              <span className="font-mono text-[9px] text-pink-500 font-extrabold tracking-widest block uppercase mb-1">
                SYSTEM CALENDAR CONTROL
              </span>
              <h3 className="font-sans font-black text-2.5xl sm:text-3.5xl text-slate-900 uppercase leading-none">
                LUXURY CELEBRATION PLANNER
              </h3>
              <p className="text-[11px] text-slate-500 mt-2 font-sans font-light">
                Secure your event date instantly. Our designated chief event advisor registers your celebration constraints and outlines a visual mood board suite within 2 business hours.
              </p>
            </div>

            {plannerStatus === 'confirmed' ? (
              <div className="bg-emerald-50 border border-emerald-110 rounded-2.5xl p-7 text-center flex flex-col items-center gap-2.5 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <span className="font-mono text-[9.5px] font-extrabold tracking-widest text-emerald-800 uppercase">CELEBRATION FILED CLEANLY</span>
                <p className="text-[12.5px] text-emerald-805 max-w-sm mt-1 leading-relaxed">
                  Event registered onto the central booking nodes. An interactive scheduling guideline has been beamed over to your digital mailbox.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">YOUR NAME / REPRESENTATIVE</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Anand Satish"
                      value={plannerForm.name}
                      onChange={(e) => setPlannerForm({...plannerForm, name: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">STRATEGIC CELEBRATION MAILBOX</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g. celebration@domain.com"
                      value={plannerForm.email}
                      onChange={(e) => setPlannerForm({...plannerForm, email: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">PHONE CONTACT</label>
                    <input 
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={plannerForm.phone}
                      onChange={(e) => setPlannerForm({...plannerForm, phone: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">EVENT ARCHITECTURE</label>
                    <select
                      value={plannerForm.eventType}
                      onChange={(e) => setPlannerForm({...plannerForm, eventType: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-201 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      {EVENT_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>{cat.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">EXPECTED ARRIVALS</label>
                    <select
                      value={plannerForm.guestCount}
                      onChange={(e) => setPlannerForm({...plannerForm, guestCount: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-201 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      <option value="micro">Intimate (Under 100 Guests)</option>
                      <option value="moderate">Substantial (150 - 450 Guests)</option>
                      <option value="royal">Imperial Gala (Over 500 Guests)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">CHRONOLOGICAL EVENT OVERVIEW & EXPECTATIONS</label>
                  <textarea
                    rows={2.5}
                    value={plannerForm.notes}
                    onChange={(e) => setPlannerForm({...plannerForm, notes: e.target.value})}
                    className="w-full p-4 rounded-xl border border-slate-202 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={plannerStatus === 'processing'}
                  className="w-full py-3.5 px-4 bg-slate-950 text-white rounded-xl font-mono text-[9px] font-extrabold tracking-widest uppercase transition-all duration-300 hover:bg-slate-800 focus:outline-none cursor-pointer flex justify-center items-center gap-2"
                >
                  {plannerStatus === 'processing' ? (
                    'SAVING PLANNER SYSTEM FILES...'
                  ) : (
                    <>
                      <span>SECURE MY EVENT DATE</span>
                      <Send className="w-3.5 h-3.5 animate-pulse" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </section>

        {/* BOTTOM STORY CTA SECTION */}
        <section className="max-w-7xl mx-auto px-6 py-28 relative text-center select-none">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 via-pink-400/10 to-purple-500/10 blur-[130px] rounded-full opacity-40 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <div className="max-w-3xl mx-auto relative z-10 space-y-7">
            <span className="font-mono text-[9px] text-[#be941c] tracking-[0.3em] font-extrabold uppercase block">
              COORDINATE WEDDINGS & CELEBRATIONS
            </span>
            <h2 className="font-sans font-black text-2.5xl sm:text-5xl text-slate-900 leading-[1.05] tracking-tight uppercase">
              “EVERY EVENT DESERVES A CINEMATIC MEMORY.”
            </h2>
            <p className="font-sans font-light text-slate-500 text-sm sm:text-base leading-relaxed px-4">
              We translate raw emotion, stage lighting setups, and grand physical gatherings directly into clean, timeless cinematic masterpieces. Let's draft your luxury showcase together.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4.5 pt-4">
              <button
                onClick={handleBookEventClick}
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 text-white rounded-full font-sans text-[11px] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-slate-800 shadow-md hover:shadow-xl cursor-pointer"
              >
                PLAN YOUR EVENT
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

      {/* FULLSCREEN SHOWCASE MODAL WITH MASONRY THUMBNAILS & REELS */}
      <AnimatePresence>
        {selectedEvent && (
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
              
              {/* Close Modal Box */}
              <button 
                onClick={() => setSelectedEvent(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[8px] text-[#FF4E00] font-extrabold tracking-widest block uppercase mb-1">{selectedEvent.subtitle}</span>
                  <h3 className="font-sans font-black text-2.5xl text-slate-900 uppercase tracking-tight leading-none mb-3">
                    {selectedEvent.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-light">
                    {selectedEvent.description}
                  </p>
                </div>

                {/* Specs Box */}
                {selectedEvent.specs && (
                  <div className="grid grid-cols-2 gap-4">
                    {selectedEvent.specs.map((sp, sidx) => (
                      <div key={sidx} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
                        <span className="font-mono text-[8px] text-slate-400 block uppercase">{sp.label}</span>
                        <span className="font-sans font-black text-xs sm:text-sm text-slate-800">{sp.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Event Features */}
                {selectedEvent.features && (
                  <div className="space-y-2 border-t border-slate-100 pt-5">
                    <span className="font-mono text-[8.5px] text-slate-400 block uppercase">PRODUCTION EXTRAS INCLUDED</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedEvent.features.map((feat, fidx) => (
                        <div key={fidx} className="flex items-center gap-2.5 text-xs text-slate-700">
                          <Check className="w-4 h-4 text-[#FF4E00] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interactive Masonry-Styled Gallery Previews */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <span className="font-mono text-[8.5px] text-slate-400 block uppercase">CINEMATIC DUMMY GALLERIES PREVIEW</span>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedEvent.gallery.map((g, gIdx) => (
                      <div key={gIdx} className="group/item relative rounded-2xl overflow-hidden aspect-[4/3] border border-slate-200 bg-slate-50">
                        <img 
                          src={g.image} 
                          alt={g.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover saturate-[0.85] group-hover/item:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-3.5 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                          <span className="text-[7.5px] font-mono text-purple-400 font-extrabold uppercase">{g.tag}</span>
                          <h5 className="text-[10.5px] font-sans font-bold text-white uppercase mt-0.5">{g.title}</h5>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Action Bar */}
                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={() => {
                      setSelectedEvent(null);
                      handleBookEventClick();
                    }}
                    className="flex-1 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-mono text-[9px] font-extrabold tracking-widest uppercase text-center cursor-pointer"
                  >
                    LAUNCH CELEBRATION DISPATCH
                  </button>
                  <button 
                    onClick={() => setSelectedEvent(null)}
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
