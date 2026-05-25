import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Megaphone, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Eye, 
  X, 
  Sparkles, 
  Target, 
  Layers, 
  FileText, 
  Camera, 
  Share2, 
  TrendingUp, 
  Mail, 
  Search,
  Tv, 
  Compass, 
  Award, 
  BarChart, 
  BookOpen,
  Send,
  Workflow,
  MousePointer,
  Briefcase,
  Grid
} from 'lucide-react';

interface CampaignType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  examples: string[];
  features?: string[];
  mockups: string[];
  stats?: { label: string; value: string }[];
}

const ADVERTISING_SUBCATEGORIES: CampaignType[] = [
  {
    id: 'adv-creative',
    title: 'Content Creative',
    subtitle: 'RETENTION & IDENTITY',
    description: 'Visually engaging creative content designed for branding, engagement, storytelling, and digital growth.',
    image: 'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=800&q=80', // Creative production workspace
    examples: ['Social creatives', 'Brand posts', 'Promotional graphics', 'Reels content'],
    features: ['High-contrast color profiles', 'Custom graphic assets', 'Optimized storytelling grids'],
    mockups: [
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'ENGAGEMENT LIFT', value: '+142%' }, { label: 'CTR RATING', value: '4.8%' }]
  },
  {
    id: 'adv-social-ads',
    title: 'Paid Social Ads',
    subtitle: 'HIGH CONVERSION FUNNELS',
    description: 'High-converting paid campaigns engineered for reach, lead generation, and audience targeting.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80', // Ad dashboard visuals
    examples: ['Instagram ads', 'Facebook ads', 'Carousel campaigns', 'Story promotions'],
    features: ['Precision pixel parameters', 'A/B dynamic split headers', 'Behavioral interest mappings'],
    mockups: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'ROAS GAINED', value: '5.2x' }, { label: 'CPA SAVED', value: '-38%' }]
  },
  {
    id: 'adv-smm',
    title: 'Social Media Management',
    subtitle: 'ECOSYSTEM CONSISTENCY',
    description: 'Complete social media management solutions for consistent branding and audience engagement.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80', // Social media dashboard
    examples: ['Instagram management', 'Facebook page handling', 'Content scheduling', 'Analytics monitoring'],
    features: ['Structured monthly content matrices', 'Voice & tone synchronization', 'Daily interaction loops'],
    mockups: [
      'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'FOLLOWER INDEX', value: '+85K/mo' }, { label: 'REPLY TIMEOUT', value: '<5 Mins' }]
  },
  {
    id: 'adv-influencer',
    title: 'Influencer Marketing',
    subtitle: 'EMOTIONAL SOCIAL PROOF',
    description: 'Strategic influencer collaborations crafted to build trust, visibility, and viral brand awareness.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80', // Influencer shoot
    examples: ['Brand collaborations', 'Product promotions', 'Lifestyle campaigns', 'Creator partnerships'],
    features: ['High-match creator sourcing', 'Script supervision and staging', 'Custom promo codes tracking'],
    mockups: [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'BRAND RECALL', value: '4.5x' }, { label: 'ORGANIC REACH', value: '2.4M+' }]
  },
  {
    id: 'adv-seo',
    title: 'SEO (Search Engine Optimization)',
    subtitle: 'ORGANIC DOMINANCE',
    description: 'Search engine optimization strategies designed to improve visibility, rankings, and organic growth.',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80', // SEO Dashboard
    examples: ['Google ranking', 'Keyword optimization', 'Website SEO', 'Traffic growth'],
    features: ['Speed optimization indexes', 'High-authority backlink lattices', 'Intelligent search analytics'],
    mockups: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'SERP STANDINGS', value: 'Top 3' }, { label: 'ORGANIC TRAFFIC', value: '+350%' }]
  },
  {
    id: 'adv-video',
    title: 'Video Ads',
    subtitle: 'BROADCAST CINEMATICS',
    description: 'Emotion-driven cinematic advertising videos crafted for high-impact audience engagement.',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80', // Video shoot
    examples: ['Product teaser videos', 'YouTube ads', 'Promo campaigns', 'Brand commercials'],
    features: ['Arri/Red cinema format capture', 'Color graded visual depth', 'High-attention hook pacing'],
    mockups: [
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1542204172-e7052809a534?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'RETENTION TIME', value: '85%' }, { label: 'CONVERSION LEVEL', value: '9.2%' }]
  },
  {
    id: 'adv-events',
    title: 'Event Ads',
    subtitle: 'NATIONWIDE CAMPAIGNS',
    description: 'Creative event advertising campaigns designed to maximize audience attraction and excitement.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80', // Event setup
    examples: ['Wedding campaigns', 'Corporate event promotion', 'Concert marketing', 'Festival advertisements'],
    features: ['Ticketing dashboard integrations', 'High impact countdown displays', 'Interactive RSVP platforms'],
    mockups: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'VISITORS TARGET', value: '100%+' }, { label: 'TICKET DEPOSITS', value: '$250K+' }]
  },
  {
    id: 'adv-photo',
    title: 'Photography Advertising',
    subtitle: 'LUXURY RETOUCH SESSIONS',
    description: 'Premium advertising photography crafted for luxury branding and cinematic product storytelling.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80', // Commercial photo setup
    examples: ['Product photography', 'Fashion campaigns', 'Food photography', 'Brand photoshoots'],
    features: ['Sub-micron detail captures', 'Fine studio lighting stages', 'Professional fashion retouching'],
    mockups: [
      'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'SENSORY DEPTH', value: 'Ultimate' }, { label: 'RESOLUTION LEVEL', value: '100MP' }]
  },
  {
    id: 'adv-search-ads',
    title: 'Search Engine Ads',
    subtitle: 'HIGH PERFORMANCE TARGETING',
    description: 'Performance-driven search advertising solutions focused on traffic, conversions, and visibility.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80', // Google Ads setup
    examples: ['Google search ads', 'Display ads', 'Banner campaigns', 'Retargeting ads'],
    features: ['Instant negative bids setup', 'Contextually smart copy templates', 'Precise retargeting parameters'],
    mockups: [
      'https://images.unsplash.com/photo-1502945015378-0e284ca1a5be?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'CONVERSION FLOW', value: '+180%' }, { label: 'AVERAGE CTR', value: '5.9%' }]
  },
  {
    id: 'adv-email',
    title: 'Email Marketing',
    subtitle: 'RETENTION INFRASTRUCTURE',
    description: 'Professional email marketing systems crafted for audience retention and customer conversion.',
    image: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80', // Email campaign dashboard
    examples: ['Newsletter campaigns', 'Product launch emails', 'Promotional emails', 'Offer campaigns'],
    features: ['Automated trigger branches', 'Custom design newsletter layouts', 'Spam filter testing protocols'],
    mockups: [
      'https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80'
    ],
    stats: [{ label: 'OPEN RATE AVG', value: '42%' }, { label: 'CLICK RELIABILITY', value: '6.4%' }]
  }
];

const TRADITIONAL_MEDIA = [
  { 
    title: 'Print Advertising', 
    examples: ['Luxury Newspapers', 'Fine Magazines', 'Visual Pamphlets'],
    desc: 'Deeply physical brand presence featuring rich textures, wide margins, and bespoke imagery.',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Television Advertising', 
    examples: ['National Commercials', 'Cinema Slots', 'Digital TV Channels'],
    desc: 'Rich broadcast visual narratives mapping emotional hook formulas onto millions of target screens.',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Radio Advertising', 
    examples: ['FM Jingles', 'Podcast Native Ads', 'Sonic Brand Assets'],
    desc: 'High-impact voice design paired with custom jingles that trigger extreme retention indices.',
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Outdoor Advertising', 
    examples: ['High-Vis Billboards', 'Neon City Overlays', 'Sensory Dioramas'],
    desc: 'Physically massive city beacons commanding ultimate focus under dynamic conditions.',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Transit Advertising', 
    examples: ['Modern Bus Branding', 'Metro Station Skins', 'Sleek Taxi Displays'],
    desc: 'Mobile canvas grids floating throughout high frequency arterial transit systems.',
    image: 'https://images.unsplash.com/photo-1547841243-eacb14453cd9?auto=format&fit=crop&w=800&q=80' 
  }
];

const DIGITAL_MEDIA = [
  { title: 'Social Media Campaigns', desc: 'Saturating organic reels with customized brand identity profiles.' },
  { title: 'Search Engine Ads', desc: 'Bidding strategies keeping user conversion costs under ultra-efficient levels.' },
  { title: 'Cinematic Video Ads', desc: 'Luxury mini film commercial units triggering immediate brand retention.' },
  { title: 'Influencer Collaborations', desc: 'Curating viral lifestyle narratives and product promotions with high trusted creators.' },
  { title: 'Bespoke Email Systems', desc: 'Nurturing existing customers with automated newsletter and campaign loops.' }
];

interface AdvertisingServicesProps {
  onClose: () => void;
}

export default function AdvertisingServices({ onClose }: AdvertisingServicesProps) {
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignType | null>(null);
  const [estimateStatus, setEstimateStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [estimateForm, setEstimateForm] = useState({
    name: '',
    email: '',
    budget: 'mid',
    serviceType: 'Paid Social Ads',
    campaignScope: 'Targeted demographic search ads coupled with promotional content.'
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
      
      {/* BACKGROUND TEXTURE - LUXURY SOFT GLOW */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-45">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.018) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.018) 1px, transparent 1px)',
            backgroundSize: '4.5rem 4.5rem',
          }}
        />
        <div className="absolute top-[5%] left-[-10%] w-[900px] h-[900px] bg-orange-100/35 rounded-full blur-[150px]" />
        <div className="absolute top-[40%] right-[-15%] w-[800px] h-[800px] bg-pink-100/30 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] left-[5%] w-[700px] h-[700px] bg-purple-100/25 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10">
        
        {/* BACK TO ROOT HEADER ACCORDION */}
        <div className="max-w-7xl mx-auto px-6 pt-24 sm:pt-28 md:pt-32">
          <button
            onClick={onClose}
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-slate-200 bg-white/70 backdrop-blur-md text-slate-800 font-mono text-[9px] font-extrabold tracking-[0.2em] uppercase transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            BACK TO HOMEPAGE
          </button>
        </div>

        {/* CINEMATIC HERO BANNER */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 md:pb-32 text-center select-none">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center px-4.5 py-1.5 rounded-full bg-slate-900 text-white border border-slate-800 mb-8 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ffb703] mr-2 animate-pulse" />
            <span className="font-mono text-[8.5px] tracking-[0.3em] font-black uppercase text-[#ffb703]">
              PREMIUM ADVERTISING PORTAL
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans font-black tracking-tight text-slate-900 max-w-5xl mx-auto uppercase leading-[0.9] select-none"
            style={{ fontSize: 'clamp(2.5rem, 7.5vw, 5.5rem)' }}
          >
            ATTENTION IS THE <br className="hidden md:block" />
            NEW <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent italic font-black">ATTENTION</span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-slate-600 max-w-3xl mx-auto font-sans text-sm sm:text-base md:text-lg font-light leading-relaxed tracking-wide px-4"
          >
            Powerful advertising strategies crafted to build outstanding visibility, high customer engagement, memorable brand identity, and long term market dominance.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4.5 mt-10 w-full sm:w-auto px-4"
          >
            <button
              onClick={() => document.getElementById('ad-catalog-grid')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8.5 py-4 bg-slate-900 hover:bg-slate-800 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 shadow-[0_12px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_45px_rgba(15,23,42,0.25)] cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              EXPLORE ADVERTISING
            </button>
            <button
              onClick={handleStartProject}
              className="w-full sm:w-auto px-7.5 py-4 border border-slate-200 bg-white/80 hover:bg-white text-slate-850 font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 backdrop-blur-md shadow-sm hover:shadow-md cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              LAUNCH CAMPAIGN
            </button>
          </motion.div>

        </section>

        {/* ADVERTISING SERVICES GRID */}
        <section id="ad-catalog-grid" className="max-w-7xl mx-auto px-6 pb-28">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-left">
            <div className="max-w-xl">
              <span className="font-mono text-[9px] text-[#be941c] tracking-[0.25em] font-extrabold block uppercase mb-2">
                MEDIA SOLUTIONS MATRIX
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                ADVERTISING SPECIMENS
              </h2>
            </div>
            <p className="font-sans text-slate-500 text-[13px] font-normal tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
              Premium visual formats carefully tested across millions of impressions. Select any card to unlock the immersive design metrics sheet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ADVERTISING_SUBCATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                onClick={() => setSelectedCampaign(cat)}
                className="group relative h-[440px] rounded-[32px] overflow-hidden border border-slate-150 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.035)] cursor-pointer transition-all duration-500 flex flex-col justify-between p-7 hover:border-slate-350 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:-translate-y-2 select-none"
              >
                {/* Visual Unsplash Image and Zoom handler */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-[32px]">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[0.85] opacity-25 group-hover:opacity-40 group-hover:scale-105 group-hover:saturate-100 transition-all duration-700 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/80 to-white/95" />
                </div>

                <div className="relative z-10 flex justify-between items-center">
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-900 text-white font-mono text-[8px] font-bold tracking-widest uppercase">
                    CAMPAIGN #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-extrabold">2026 ED</span>
                </div>

                {/* Overlaid details button */}
                <div className="relative z-10 text-left bg-white/72 backdrop-blur-md p-5.5 rounded-2.5xl border border-white/40 shadow-sm">
                  <span className="font-mono text-[8px] text-[#FF4E00] font-extrabold uppercase tracking-widest block mb-1">
                    {cat.subtitle}
                  </span>
                  <h3 className="font-sans font-black text-xl text-slate-900 uppercase leading-tight mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed mb-4">
                    {cat.description}
                  </p>
                  
                  <div className="inline-flex items-center gap-1 font-mono text-[9px] font-black tracking-widest uppercase text-slate-950 group-hover:text-orange-500 transition-colors">
                    <span>VIEW CAMPAIGNS</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            ))}
          </div>

        </section>

        {/* TRADITIONAL ADVERTISING SECTION (Showcase items) */}
        <section className="bg-slate-50 py-28 border-y border-slate-150 select-none">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6 text-left">
              <div className="max-w-xl">
                <span className="font-mono text-[9px] text-purple-600 tracking-[0.25em] font-extrabold block uppercase mb-2">
                  TACTILE Brand Slabs & Billboards
                </span>
                <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                  TRADITIONAL ADVERTISING
                </h2>
              </div>
              <p className="font-sans text-slate-500 text-[12.5px] tracking-wide max-w-sm md:border-l md:border-slate-200 md:pl-5">
                Chasing timeless physical parameters. From luxury print press to national television, we map precision narratives onto physical mediums.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {TRADITIONAL_MEDIA.map((tm, idx) => (
                <div 
                  key={idx}
                  className="group bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between min-h-[300px] hover:border-slate-400 hover:shadow-lg transition-all duration-500 text-left"
                >
                  <div className="space-y-4">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-slate-100">
                      <img 
                        src={tm.image} 
                        alt={tm.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover saturate-[0.80] opacity-40 group-hover:opacity-75 transition-opacity" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                    </div>

                    <h3 className="font-sans font-black text-base text-slate-900 uppercase leading-none">{tm.title}</h3>
                    <p className="text-[11px] leading-relaxed text-slate-500 font-light">{tm.desc}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex gap-1.5 flex-wrap">
                    {tm.examples.map((ex, eIdx) => (
                      <span key={eIdx} className="px-2 py-0.5 rounded bg-slate-100 text-[8.5px] font-mono font-bold text-slate-650">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* DIGITAL ADVERTISING MATRIX SHOWCASE */}
        <section className="max-w-7xl mx-auto px-6 py-28 text-left select-none">
          <div className="bg-[#0e1015] rounded-[36px] p-8 sm:p-14 relative overflow-hidden border border-zinc-900">
            {/* Holographic glowing grids */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-purple-500/10 opacity-30 pointer-events-none" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 items-center">
              
              <div className="lg:col-span-5 space-y-6">
                <span className="font-mono text-[9px] text-[#ffd03a] font-extrabold tracking-[0.25em] uppercase block">
                  FAST DIGITAL DOMINANCE
                </span>
                <h2 className="font-sans font-black text-3xl sm:text-5.5xl text-white tracking-tight leading-none uppercase">
                  DIGITAL <br />
                  ADVERTISING
                </h2>
                <p className="text-[12.5px] text-zinc-400 leading-relaxed font-light">
                  Sathish Media configures highly targeted campaign lattices backed by real-time KPI analytical boards and custom photographic creative layouts.
                </p>

                <div className="pt-4 border-t border-zinc-900 space-y-3.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-mono text-zinc-500">OPTIMIZATION RATING</span>
                    <span className="font-bold text-white">99.7%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="font-mono text-zinc-500">DEMOGRAPHIC PRECISION</span>
                    <span className="font-bold text-white">SUB-METRO Mapped</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-4">
                  {DIGITAL_MEDIA.map((dm, idx) => (
                    <div 
                      key={idx}
                      className="bg-zinc-950/80 border border-zinc-900/60 p-5 rounded-2.5xl flex items-center gap-5 hover:border-zinc-700 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl bg-orange-500/10 text-orange-400 font-mono text-xs font-black flex items-center justify-center">
                        0{idx + 1}
                      </div>
                      <div>
                        <h4 className="font-sans font-black text-sm text-white uppercase tracking-tight">{dm.title}</h4>
                        <p className="text-[11.5px] text-zinc-400 font-sans leading-relaxed mt-0.5">{dm.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* DYNAMIC COST ESTIMATE CALCULATOR */}
        <section className="max-w-4xl mx-auto px-6 py-12 text-left">
          
          <div className="bg-white rounded-[32px] border border-slate-200 shadow-2xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1.5 bg-[#FF4E00] text-white text-[8px] font-mono tracking-widest font-black uppercase rounded-bl-xl">
              CAMPAIGN METRICS ENGINE
            </div>

            <div className="mb-8 text-center sm:text-left select-none">
              <span className="font-mono text-[9px] text-orange-500 font-extrabold tracking-widest block uppercase mb-1">
                DEMOGRAPHIC PLANNER
              </span>
              <h3 className="font-sans font-black text-2.5xl sm:text-3.5xl text-slate-900 uppercase leading-none">
                CAMPAIGN ESTIMATOR
              </h3>
              <p className="text-[11px] text-slate-500 mt-2 font-sans font-light">
                Fill the target campaign boundaries. Our lead marketer organizes a complete analytical demographic mock schema in 1 business hour.
              </p>
            </div>

            {estimateStatus === 'sent' ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-7 text-center flex flex-col items-center gap-2 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <span className="font-mono text-[9.5px] font-extrabold tracking-widest text-[#065f46] uppercase">CAMPAIGN INITIATED</span>
                <p className="text-[12.5px] text-[#065f46] max-w-sm mt-1 leading-relaxed">
                  Campaign guidelines have been saved cleanly in the Sathish Media ad controller database. A custom metric schedule is winging its way to your inbox.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">YOUR NAME</label>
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
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">YOUR STRATEGIC EMAIL</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g. brand@corporate.com"
                      value={estimateForm.email}
                      onChange={(e) => setEstimateForm({...estimateForm, email: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">ESTIMATED LAUNCH BUDGET</label>
                    <select
                      value={estimateForm.budget}
                      onChange={(e) => setEstimateForm({...estimateForm, budget: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      <option value="startup">Initial Campaign Test ($1,500 - $3,000)</option>
                      <option value="mid">Scaling Market Traction ($3,000 - $8,000)</option>
                      <option value="enterprise">Full Regional Domination ($10,000+)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">PREFFERIVE VEHICLE</label>
                    <select
                      value={estimateForm.serviceType}
                      onChange={(e) => setEstimateForm({...estimateForm, serviceType: e.target.value})}
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors cursor-pointer"
                    >
                      {ADVERTISING_SUBCATEGORIES.map((sc) => (
                        <option key={sc.id} value={sc.title}>{sc.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[8.5px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">PROMO OVERVIEW / TARGET FOCUS</label>
                  <textarea
                    rows={2.5}
                    value={estimateForm.campaignScope}
                    onChange={(e) => setEstimateForm({...estimateForm, campaignScope: e.target.value})}
                    className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-950 text-xs transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={estimateStatus === 'submitting'}
                  className="w-full py-3.5 px-4 bg-slate-900 border border-slate-800 text-white rounded-xl font-mono text-[9px] font-extrabold tracking-widest uppercase transition-all duration-300 hover:bg-slate-800 focus:outline-none cursor-pointer flex justify-center items-center gap-2"
                >
                  {estimateStatus === 'submitting' ? (
                    'PROCESSING METRICS...'
                  ) : (
                    <>
                      <span>TRANSMIT CAMPAIGN PARAMETERS</span>
                      <Send className="w-3 h-3 animate-pulse" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </section>

        {/* BOTTOM CALL TO ACTION FOR ADVERTISING */}
        <section className="max-w-7xl mx-auto px-6 py-28 relative text-center select-none">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 via-pink-400/10 to-purple-500/10 blur-[130px] rounded-full opacity-40 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <div className="max-w-3xl mx-auto relative z-10 space-y-7">
            <span className="font-mono text-[9px] text-[#be941c] tracking-[0.3em] font-extrabold uppercase block">
              COORDINATE WITH SATHISH MEDIA
            </span>
            <h2 className="font-sans font-black text-2.5xl sm:text-5xl text-slate-900 leading-[1.05] tracking-tight uppercase">
              “GREAT BRANDS ARE BUILT THROUGH POWERFUL VISIBILITY.”
            </h2>
            <p className="font-sans font-light text-slate-500 text-sm sm:text-base leading-relaxed px-4">
              We translate attention models directly into organic followers, and secure lifetime customer values. Let’s launch an unforgettable campaign today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4.5 pt-4">
              <button
                onClick={handleStartProject}
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 text-white rounded-full font-sans text-[11px] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-slate-800 shadow-md hover:shadow-xl cursor-pointer"
              >
                START ADVERTISING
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

      {/* DETAILED INTERACTIVE SHIFTING MODAL - PORTFOLIO SHOWROOM */}
      <AnimatePresence>
        {selectedCampaign && (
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
              
              {/* Abs Close Button */}
              <button 
                onClick={() => setSelectedCampaign(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[8px] text-orange-500 font-extrabold tracking-widest block uppercase mb-1">{selectedCampaign.subtitle}</span>
                  <h3 className="font-sans font-black text-2.5xl text-slate-900 uppercase tracking-tight leading-none mb-3">
                    {selectedCampaign.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-light">
                    {selectedCampaign.description}
                  </p>
                </div>

                {/* Performance spec tags */}
                {selectedCampaign.stats && (
                  <div className="grid grid-cols-2 gap-4">
                    {selectedCampaign.stats.map((st, sidx) => (
                      <div key={sidx} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
                        <span className="font-mono text-[8px] text-slate-400 block uppercase">{st.label}</span>
                        <span className="font-sans font-black text-xl text-slate-800">{st.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Feature checklist */}
                {selectedCampaign.features && (
                  <div className="space-y-2 border-t border-slate-100 pt-5">
                    <span className="font-mono text-[8.5px] text-slate-400 block uppercase">CAMPAIGN INCLUSIONS</span>
                    <div className="space-y-2">
                      {selectedCampaign.features.map((f, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-700">
                          <Check className="w-4 h-4 text-[#FF4E00] shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2.5">
                  <span className="font-mono text-[8.5px] text-slate-400 block uppercase">INDUSTRY EXAMPLES</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedCampaign.examples.map((ex, eidx) => (
                      <span key={eidx} className="px-3.5 py-1 rounded bg-[#0e1015] text-[#ffd03a] font-mono text-[9px] font-bold uppercase tracking-wide">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Dual mockup showcase */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <span className="font-mono text-[8.5px] text-slate-400 block uppercase">LIVE COMPOSITION PREVIEWS</span>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedCampaign.mockups.map((m, mIdx) => (
                      <div key={mIdx} className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-slate-200">
                        <img 
                          src={m} 
                          alt="Campaign Layout Teaser" 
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
                      setSelectedCampaign(null);
                      handleStartProject();
                    }}
                    className="flex-1 py-3.5 bg-slate-900 text-white rounded-full font-mono text-[9px] font-extrabold tracking-widest uppercase hover:bg-slate-800 text-center cursor-pointer"
                  >
                    LAUNCH THIS CAMPAIGN
                  </button>
                  <button 
                    onClick={() => setSelectedCampaign(null)}
                    className="px-6 py-3.5 border border-slate-200 text-slate-800 rounded-full font-mono text-[9px] font-extrabold tracking-widest uppercase hover:bg-slate-100 text-center cursor-pointer"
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
