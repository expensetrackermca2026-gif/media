import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Printer, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Check, 
  Send, 
  Eye, 
  Layers, 
  Flame, 
  X, 
  Star, 
  Feather, 
  Crown, 
  Award,
  Heart,
  Grid,
  MapPin,
  Clock,
  Compass
} from 'lucide-react';

interface PrintCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge: string;
  features: string[];
  mockups: string[];
  specs: {
    paper: string;
    texture: string;
    finish: string;
    turnaround: string;
  };
}

const CATEGORIES_DATA: PrintCategory[] = [
  {
    id: 'business-cards',
    title: 'Business Cards',
    subtitle: 'First Impression Masterpieces',
    description: 'Premium matte, glossy, embossed, metallics, foil-stamped, and luxury heavy-weight corporate business cards engineered for modern power players.',
    image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=800&q=80',
    badge: 'LUXURY IDENTITY',
    features: ['350gsm–600gsm luxury cotton stock', 'Precise Spot UV or metallic hot stamping', 'Elegant hand-painted color edges', 'Laser-cut custom architectural contours'],
    mockups: [
      'https://images.unsplash.com/photo-1616628188502-413f2fe46e5e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598257006626-48b0c252070d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1557180295-76eee20ae8aa?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: 'Luxe Imperial Cotton / Soft Touch Black Board',
      texture: 'Ultrafine Smooth / Micro-Embossed Ribbed',
      finish: 'Rose Gold Hot Foil / Premium 3D High-Build Spot UV',
      turnaround: '2–4 Business Days'
    }
  },
  {
    id: 'brochures',
    title: 'Brochures',
    subtitle: 'Architectural Brand Storybooks',
    description: 'Sophisticated marketing brochures designed with elegant custom folds, rich grid hierarchies, and tactile finishes for high-end showcases.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    badge: 'EDITORIAL BRANDING',
    features: ['Tri-fold, Z-fold, or double-gatefold', 'Velvet or absolute-matte anti-scuff lam', 'Heavy-weight linen score & pre-creased folds', 'High-fidelity cinematic color profiling'],
    mockups: [
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586075010921-b0db37b3e157?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616628188467-8fb266109551?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: 'FSC Certified 170gsm Silk Book / 250gsm Cover',
      texture: 'Satin Smooth / Matte Uncoated Tactile',
      finish: 'Biopolymer Aqueous Varnish / Matte Lamination',
      turnaround: '3–5 Business Days'
    }
  },
  {
    id: 'pamphlets',
    title: 'Pamphlets & Flyers',
    subtitle: 'High-Impact Public Campaigners',
    description: 'Attention-grabbing promotional handouts and direct marketing sheets that combine cinematic color fidelity with cost-efficient massive distributions.',
    image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=800&q=80',
    badge: 'CULTURAL OUTREACH',
    features: ['High-volume rapid offset printing', 'Standard A5, A4, and custom narrow cutouts', 'Ecosmart bio-inks that pop under natural light', 'Dual-sided cinematic color saturation'],
    mockups: [
      'https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: '130gsm Standard Gloss Board / 150gsm Matte Card',
      texture: 'Semi-Gloss High Spec / Zero-glare Satin',
      finish: 'Inline Protection Dispersion Coating',
      turnaround: '1–2 Business Days'
    }
  },
  {
    id: 'catalogs',
    title: 'Catalogs',
    subtitle: 'Luxury Showcases & Lookbooks',
    description: 'Bespoke corporate lookbooks and product catalogs crafted with premium threads, thread sewing, pur glue, or layflat dynamic bindings.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    badge: 'PORTFOLIO BOOKS',
    features: ['Luxurious thread-sewn layflat sections', 'Premium PUR bounding for decades of durability', 'Heavy thick cover board (jacket wrap options)', 'Exceptional 8-color deep black ink ranges'],
    mockups: [
      'https://images.unsplash.com/photo-1532154035337-a57470146906?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: 'Premium 150gsm Uncoated Off-white interior / 300gsm textured cover',
      texture: 'Wove finish / Natural Fibered tactile',
      finish: 'Deep Gold Debossing / Premium Soft-Touch Wrap',
      turnaround: '5–8 Business Days'
    }
  },
  {
    id: 'events',
    title: 'Events & Programs',
    subtitle: 'Ceremonies, Gala & Stage Guides',
    description: 'Elegant invitation booklets, wedding ceremonies, custom stage guides, luxury ribbon binds, and luxury programs designed for high-profile gatherings.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    badge: 'CELEBRATIONS',
    features: ['Custom ribbons and wax-sealed bindings', 'Stardream shimmering or iridescent papers', 'Gold thread saddle-stitch sewing', 'Deckled or hand-torn velvet edges'],
    mockups: [
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: 'Premium Iridescent Pearlescent 250gsm / Velveteen Card stock',
      texture: 'Shimmer Sand / Hand-deckled organic paper',
      finish: 'Champagne Gold Foil / Letterpress Deboss',
      turnaround: '3–5 Business Days'
    }
  },
  {
    id: 'restaurant-menus',
    title: 'Restaurant Menus',
    subtitle: 'Culinary Brand Manifestos',
    description: 'Luxury food & wine menu boards, synthetic water-resistant booklets, and premium leather-bound restaurant materials carrying editorial food setups.',
    image: 'https://images.unsplash.com/photo-1546190255-451a91afc548?auto=format&fit=crop&w=800&q=80',
    badge: 'GASTRONOMY',
    features: ['Highly-durable synthetic grease-proof stocks', 'Handcrafted leather, wood, or raw heavy-board backs', 'Ultra-violet matte shields to resist stains', 'Integrated modern QR tags with gorgeous layouts'],
    mockups: [
      'https://images.unsplash.com/photo-1588619658514-419b489dcd87?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590402421685-6545740d1f9a?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: 'Never-tear Synthetic 400μ Waterproof Card / Heavy Kraft Board',
      texture: 'Soft rubbery feel matte / Structured woodgrain',
      finish: 'Anti-Bacterial Matte encapsulation / Double-Stitched perimeter',
      turnaround: '2–4 Business Days'
    }
  },
  {
    id: 'banners',
    title: 'Banners & Flex',
    subtitle: 'Massive Architectural Statements',
    description: 'Grand scale outdoor banners, stage backdrops, event pavilions, corporate fabric displays, and sharpest high-impact advertising flexboards.',
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eae6?auto=format&fit=crop&w=800&q=80',
    badge: 'OUTDOOR DISPLAY',
    features: ['Reinforced wind-resistant mesh or massive matte vinyl', 'High-micron brass metal eyelet grommets every 2 feet', 'Weatherproof UV-stabilized inks that won’t fade', 'Perfect color alignments for large multipart sheets'],
    mockups: [
      'https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: '510gsm High-Tenacity Backlit Flex / 340gsm Premium Blockout Mesh',
      texture: 'Micro-weave reinforced / Super smooth matte',
      finish: 'Heat-Welded double hem edges with grommets',
      turnaround: '1–2 Business Days'
    }
  },
  {
    id: 'magazine-ads',
    title: 'Magazine Ads',
    subtitle: 'Cinematic Editorial Placements',
    description: 'High-end magazine layouts and premium commercial inserts crafted with artistic photography layouts and gorgeous modern display frames.',
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80',
    badge: 'EDITORIAL MEDIA',
    features: ['High-contrast screen densities (200 lpi)', 'Stunning double-spread perfect layout margins', 'Bespoke specialty ink accents (neon or metallic highlights)', 'Pristine reproduction of luxury skin tones and materials'],
    mockups: [
      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1491841573178-8cfd3f3e45ad?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: '150gsm Real Gloss Artpaper / High-Refractive White Woodfree',
      texture: 'Slick High Gloss / Smooth Matte',
      finish: 'Super-calendered heat gloss dry / Scented ink overlays',
      turnaround: '3–6 Business Days'
    }
  },
  {
    id: 'vouchers',
    title: 'Vouchers & Coupons',
    subtitle: 'Premium Loyalty Tokens',
    description: 'Premium gift vouchers, promotional tickets, card coupons, and custom loyalty club passes using secure anti-copy features.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80',
    badge: 'BRAND LOYALTY',
    features: ['Invisible security UV watermark options', 'Sequential holographic numbers or barcoding', 'Smart micro-perforated tear lines', 'Luxury envelope pairings with elegant seals'],
    mockups: [
      'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: '300gsm Premium Linen Uncoated / Shimmering Bronze Card',
      texture: 'Linen Cross-hatch grid / Metallic smooth touch',
      finish: 'Micro-laser numerical engraving / Platinum foil trims',
      turnaround: '2–3 Business Days'
    }
  },
  {
    id: 'invitations',
    title: 'Invitations',
    subtitle: 'Grand Celebration Greetings',
    description: 'Bespoke custom wedding suites, royal envelope seals, corporate event announcements, and invitations that immediately project luxury.',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&w=800&q=80',
    badge: 'LUXURY ENVELOPES',
    features: ['Heavy duplex-pasted double cards (800+ gsm)', 'Deep letterpress indents with gold dust', 'Handicrafted wax stamping with metallic pigment', 'Custom vellum wraps and botanical liners'],
    mockups: [
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510076857175-74d4ba0e4add?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: '100% Cotton Rag Extra Thick / Handmade Organic Herb Infused',
      texture: 'Coarse organic grain / Silky velvet felt',
      finish: 'Ultra-Deep Gold Debossing / Wax Seal & Ribbon Tethers',
      turnaround: '4–7 Business Days'
    }
  },
  {
    id: 'posters',
    title: 'Posters',
    subtitle: 'Cinema & Campaign Landmarks',
    description: 'High-definition artistic, theatrical, promotional, or corporate statement posters that dominate urban walls and studio backdrops with outstanding visual depth.',
    image: 'https://images.unsplash.com/photo-1524334228333-0f6db392f8a1?auto=format&fit=crop&w=800&q=80',
    badge: 'WALL STATEMENTS',
    features: ['8-color high fidelity Giclée prints', 'Archival acid-free museum preservation inks', 'Matte gallery paper preventing window glints', 'Gigantic custom formats with razor-sharp vectors'],
    mockups: [
      'https://images.unsplash.com/photo-1495480137269-ff29bc0a2e5c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: '240gsm Enhanced Matte Fine Art Paper / Metallic Satin Canvas',
      texture: 'Fine-grain art smooth / Classic canvas texture',
      finish: 'UV protective coating / Acid-free longevity coat',
      turnaround: '1–2 Business Days'
    }
  },
  {
    id: 'stickers-labels',
    title: 'Stickers & Labels',
    subtitle: 'Tactile Product Identities',
    description: 'Precision kiss-cut product labels, gold roll tags, waterproof stickers, and luxury packaging stamps crafted with premium material choices.',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    badge: 'PACAKGING LABELS',
    features: ['Scratch-proof, weather-proof outdoor vinyl', 'Specialized luxury food-grade glass bottle adhesives', 'Stunning shiny gold, silver foil or holographic elements', 'Individually sheeted or on heavy industrial cardboard rolls'],
    mockups: [
      'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515688594390-b649af70d282?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1528938102132-4a9276b8e320?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      paper: 'Ultra clear gloss polypropylene / Uncoated estate paper stock',
      texture: 'Estate wine labels textured ribbed / Sleek glass transparency',
      finish: 'Permanent water-resistant shield / High-gloss holographic coat',
      turnaround: '2–3 Business Days'
    }
  }
];

interface PrintingServicesProps {
  onClose: () => void;
}

export default function PrintingServices({ onClose }: PrintingServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<PrintCategory | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'mockups' | 'specs'>('overview');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [quoteRequestStatus, setQuoteRequestStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  
  // Custom Quote Form state
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    email: '',
    quantity: '500',
    paperChoice: 'Standard Spec',
    description: '',
    isExpress: false
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenCategory = (cat: PrintCategory) => {
    setSelectedCategory(cat);
    setActiveTab('overview');
    setQuoteRequestStatus('idle');
    setQuoteForm({
      name: '',
      email: '',
      quantity: '500',
      paperChoice: cat.specs.paper.split('/')[0].trim(),
      description: `Inquiry regarding high-end printing of ${cat.title}.`,
      isExpress: false
    });
  };

  const submitQuoteRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteRequestStatus('sending');
    setTimeout(() => {
      setQuoteRequestStatus('success');
    }, 1500);
  };

  const handleScrollToGrid = () => {
    const el = document.getElementById('printing-catalog-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to customized contact form
  const handleStartProject = () => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen relative overflow-hidden font-sans selection:bg-[#FF4E00] selection:text-white">
      
      {/* Light subtle grid texture background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)',
            backgroundSize: '3rem 3rem',
          }}
        />
        {/* Soft elegant glowing context lights */}
        <div className="absolute top-[10%] left-[-10%] w-[600px] h-[600px] bg-indigo-100/30 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] w-[700px] h-[700px] bg-red-100/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] left-[20%] w-[500px] h-[500px] bg-orange-100/25 rounded-full blur-[110px]" />
      </div>

      <div className="relative z-10">
        
        {/* TOP COMPACT BACK NAVIGATION LINK */}
        <div className="max-w-7xl mx-auto px-6 pt-24 sm:pt-28 md:pt-32">
          <button
            onClick={onClose}
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-slate-200 bg-white/70 backdrop-blur-md text-slate-800 font-mono text-[9px] font-extrabold tracking-[0.2em] uppercase transition-all duration-350 shadow-md hover:shadow-lg active:scale-95 cursor-pointer transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            BACK TO HOMEPAGE
          </button>
        </div>

        {/* 1. LUXURY PAGE HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 md:pb-32 text-center relative">
          
          {/* Dynamic Small Sparkle Capsule Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center px-4.5 py-1.5 rounded-full bg-slate-900 text-white border border-slate-850 mb-7 shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 mr-2 animate-pulse" />
            <span className="font-mono text-[8.5px] text-[#ffd03a] tracking-[0.3em] font-extrabold uppercase">
              TACTILE BRAND EXPERIENCE
            </span>
          </motion.div>

          {/* Hero Headline Quote with clamp fonts */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans font-black tracking-tight text-slate-900 max-w-5xl mx-auto uppercase leading-[0.95] select-none"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.2rem)' }}
          >
             “<span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent italic font-black">PRINT</span> THAT SPEAKS BEFORE YOU DO.”
          </motion.h1>

          {/* Elegant Subtitle with generous spacing */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-slate-600 max-w-2xl mx-auto font-sans text-sm sm:text-base md:text-lg font-light leading-relaxed tracking-wide px-4"
          >
            Premium commercial printing solutions crafted with outstanding material science, high-fidelity color standards, and luxury paper textures for brands, galas, campaigns, and luxury commercial communication.
          </motion.p>

          {/* Responsive Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4.5 mt-10 w-full sm:w-auto px-4"
          >
            <button
              onClick={handleScrollToGrid}
              className="w-full sm:w-auto px-8.5 py-4 bg-slate-900 hover:bg-slate-800 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 shadow-[0_12px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_40px_rgba(15,23,42,0.3)] cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              EXPLORE PRINTING ↓
            </button>
            <button
              onClick={handleStartProject}
              className="w-full sm:w-auto px-7.5 py-4 border border-slate-200 bg-white/80 hover:bg-white text-slate-850 font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] cursor-pointer text-center transform hover:-translate-y-0.5 active:scale-95"
            >
              START YOUR PROJECT
            </button>
          </motion.div>

        </section>

        {/* 2. PRINTING SERVICES catalog GRID */}
        <section id="printing-catalog-grid" className="max-w-7xl mx-auto px-6 pb-32">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="text-left max-w-xl">
              <span className="font-mono text-[9px] text-[#be941c] tracking-[0.25em] font-extrabold block uppercase mb-2">
                MEDIA MASTERCLASS
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-none uppercase">
                12 PREMIUM SPECIFICATIONS
              </h2>
            </div>
            <p className="font-sans text-slate-500 text-[13px] font-normal tracking-wide max-w-sm text-left md:border-l md:border-slate-200 md:pl-5">
              Click any category card to reveal detailed print close-ups, complete premium catalogs, fabric finishes, and request customizable mockups.
            </p>
          </div>

          {/* Sub Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CATEGORIES_DATA.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
                onClick={() => handleOpenCategory(cat)}
                className="group relative min-h-[460px] rounded-[32px] overflow-hidden border border-slate-100 bg-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] cursor-pointer transition-all duration-500 flex flex-col justify-between p-7 hover:border-slate-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.07)] hover:-translate-y-2.5"
              >
                
                {/* Visual Background with Zoom Effect */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-[32px]">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover saturate-[0.8] opacity-25 group-hover:opacity-40 group-hover:scale-110 group-hover:saturate-[1.1] transition-all duration-700 ease-out" 
                  />
                  {/* Subtle white glass gradients to keep text readable */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/80 to-white/98" />
                </div>

                {/* Card Top Block */}
                <div className="relative z-10 flex justify-between items-center select-none">
                  <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center p-1 font-semibold text-[11px] shadow-sm">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <span className="font-mono text-[8.5px] text-[#be941c] tracking-[0.2em] font-extrabold uppercase">
                    {cat.badge}
                  </span>
                </div>

                {/* Card Bottom Block */}
                <div className="relative z-10 text-left mt-auto">
                  <h3 className="font-sans font-black text-2.2xl text-slate-900 leading-tight mb-2 group-hover:text-amber-600 transition-colors uppercase">
                    {cat.title}
                  </h3>
                  <p className="text-slate-600 text-[12px] leading-relaxed mb-6 font-normal font-sans">
                    {cat.description}
                  </p>
                  
                  {/* "View Designs" Button */}
                  <div className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-full border border-slate-200 bg-white/90 text-slate-800 transition-all duration-300 group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white shadow-sm active:scale-95 text-[10px] font-mono tracking-widest font-black uppercase">
                    <span>VIEW DESIGNS</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </section>

        {/* 3. INTERACTIVE INDIVIDUAL SPECIFICATION MODAL DRAWER */}
        <AnimatePresence>
          {selectedCategory && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                className="w-full max-w-5xl bg-white rounded-[32px] overflow-hidden shadow-2xl relative my-8 text-left border border-white"
              >
                
                {/* Cancel Trigger */}
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white transition-colors cursor-pointer"
                  title="Close Modal"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
                  
                  {/* LEFT SPLIT PANEL: IMAGE COMPONENT & GALLERY CAROUSEL */}
                  <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between border-r border-slate-100">
                    
                    <div>
                      <span className="font-mono text-[9px] text-[#be941c] font-black uppercase tracking-[0.25em] block mb-2">
                        {selectedCategory.badge}
                      </span>
                      <h4 className="font-sans font-black text-2.5xl sm:text-3.5xl text-slate-900 uppercase leading-[1.05] mb-5">
                        {selectedCategory.title}
                      </h4>
                      
                      {/* Active category image with scale effect */}
                      <div className="relative aspect-[4/3] rounded-2.2xl overflow-hidden shadow-lg border border-slate-200">
                        <img 
                          src={selectedCategory.image} 
                          alt={selectedCategory.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover saturate-[1.1] cursor-zoom-in hover:scale-105 transition-transform duration-500"
                          onClick={() => setLightboxImage(selectedCategory.image)}
                        />
                        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg text-white font-mono text-[8px] flex items-center gap-1">
                          <Eye className="w-3 h-3" /> CLICK TO EXPAND
                        </div>
                      </div>
                    </div>

                    {/* Miniature samples gallery */}
                    <div className="mt-8">
                      <span className="font-mono text-[8px] text-slate-400 tracking-[0.2em] font-bold uppercase block mb-3">
                        PREMIUM MOCKUP SPECIMENS (CLICK TO PREVIEW)
                      </span>
                      <div className="grid grid-cols-3 gap-3">
                        {selectedCategory.mockups.map((mockUrl, mockIdx) => (
                          <div 
                            key={mockIdx}
                            className="aspect-square rounded-xl overflow-hidden cursor-pointer border border-slate-200 hover:border-slate-400 transition-all bg-white relative group"
                            onClick={() => setLightboxImage(mockUrl)}
                          >
                            <img 
                              src={mockUrl} 
                              alt={`Mockup alternative specimen ${mockIdx}`} 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover saturate-[0.8] group-hover:saturate-100 transition-all" 
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all" />
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* RIGHT SPLIT PANEL: SPECS & INTERACTIVE WORK ESTIMATOR */}
                  <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                    
                    {/* SPEC TABS CONTROLLER (Apple inspired) */}
                    <div>
                      <div className="flex border-b border-slate-100 gap-5 sm:gap-7 pb-2.5">
                        <button
                          onClick={() => setActiveTab('overview')}
                          className={`pb-2.5 font-mono text-[9px] sm:text-[10px] uppercase font-black tracking-widest border-b-2 transition-all cursor-pointer ${
                            activeTab === 'overview'
                              ? 'border-slate-900 text-slate-900'
                              : 'border-transparent text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          Overview
                        </button>
                        <button
                          onClick={() => setActiveTab('mockups')}
                          className={`pb-2.5 font-mono text-[9px] sm:text-[10px] uppercase font-black tracking-widest border-b-2 transition-all cursor-pointer ${
                            activeTab === 'mockups'
                              ? 'border-slate-900 text-slate-900'
                              : 'border-transparent text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          Tactile Previews
                        </button>
                        <button
                          onClick={() => setActiveTab('specs')}
                          className={`pb-2.5 font-mono text-[9px] sm:text-[10px] uppercase font-black tracking-widest border-b-2 transition-all cursor-pointer ${
                            activeTab === 'specs'
                              ? 'border-slate-900 text-slate-900'
                              : 'border-transparent text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          Specs & Times
                        </button>
                      </div>

                      {/* TAB CONTENTS PANELS */}
                      <div className="py-6 min-h-[220px]">
                        
                        {activeTab === 'overview' && (
                          <div className="space-y-4 animate-fadeIn">
                            <span className="font-serif font-light text-slate-800 text-lg leading-relaxed block italic">
                              "{selectedCategory.subtitle}"
                            </span>
                            <p className="font-sans text-[12.5px] text-slate-600 leading-relaxed font-light">
                              {selectedCategory.description}
                            </p>
                            
                            <div className="pt-2">
                              <span className="font-mono text-[8px] text-slate-400 tracking-[0.2em] font-extrabold uppercase block mb-3">
                                INCLUDED PREMIUM FEATURES
                              </span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                                {selectedCategory.features.map((feat, fidx) => (
                                  <div key={fidx} className="flex items-start gap-2 text-[11.5px] text-slate-700">
                                    <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                                    <span>{feat}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {activeTab === 'mockups' && (
                          <div className="space-y-4 animate-fadeIn">
                            <h5 className="font-sans font-extrabold text-[12px] tracking-wide text-slate-900 uppercase">
                              Cinematic Lighting & Texture Specimen Showcase
                            </h5>
                            <p className="text-[12px] text-slate-550 leading-relaxed font-sans font-light">
                              Our luxury print materials are exposed to multi-directional studio lighting to capture real structural depth. View high-resolution specimens of embossed stamps, foil glitters, and granular paper fibers in our full lightbox catalog.
                            </p>
                            <div className="grid grid-cols-2 gap-4 pt-2">
                              <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-xl text-left">
                                <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest block mb-1">LIGHTING ATMOSPHERE</span>
                                <span className="text-[11.5px] font-semibold text-slate-800 block">Editorial / Shadow-chased studio</span>
                              </div>
                              <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-xl text-left">
                                <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest block mb-1">MOCKUP DEPTH</span>
                                <span className="text-[11.5px] font-semibold text-slate-800 block">Exquisite micro focus lens</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeTab === 'specs' && (
                          <div className="space-y-4 animate-fadeIn">
                            <h5 className="font-sans font-extrabold text-[12px] tracking-wide text-slate-900 uppercase">
                              Tactile Quality Blueprint
                            </h5>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3">
                              <div className="py-2.5 px-4 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-[8px] font-mono text-slate-400 block uppercase tracking-widest">STOCK CHOSEN:</span>
                                <span className="text-[11.5px] font-bold text-slate-850 block mt-0.5">{selectedCategory.specs.paper}</span>
                              </div>
                              
                              <div className="py-2.5 px-4 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-[8px] font-mono text-slate-400 block uppercase tracking-widest">STOCK COATINGS:</span>
                                <span className="text-[11.5px] font-bold text-slate-850 block mt-0.5">{selectedCategory.specs.finish}</span>
                              </div>

                              <div className="py-2.5 px-4 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-[8px] font-mono text-slate-400 block uppercase tracking-widest">FIBER TEXTURE:</span>
                                <span className="text-[11.5px] font-bold text-slate-850 block mt-0.5">{selectedCategory.specs.texture}</span>
                              </div>

                              <div className="py-2.5 px-4 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-[8px] font-mono text-slate-400 block uppercase tracking-widest">STUDIO RUNTIME:</span>
                                <span className="text-[11.5px] font-bold text-slate-850 block mt-0.5">{selectedCategory.specs.turnaround}</span>
                              </div>
                            </div>
                          </div>
                        )}

                      </div>
                    </div>

                    {/* REAL-TIME COST ESTIMATOR / SAMPLE DISPATCH FORM */}
                    <div className="border-t border-slate-150 pt-6">
                      
                      {quoteRequestStatus === 'success' ? (
                        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 text-center flex flex-col items-center justify-center gap-2 animate-fadeIn">
                          <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                            <Check className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-[9px] font-extrabold tracking-widest text-[#065f46] uppercase">PROPOSAL SENT SUCCESSFULLY</span>
                          <p className="text-[11.5px] text-[#065f46] max-w-sm mt-1">
                            Sathish Media’s print architecture desk has queued your spec sheet. Our staff will email/dispatch samples in 2 hours.
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={submitQuoteRequest} className="space-y-4">
                          
                          <div className="flex justify-between items-center bg-slate-900 text-white rounded-xl px-4 py-2 select-none">
                            <span className="font-mono text-[8px] tracking-widest uppercase">DIRECT PRINT WORK ESTIMATOR</span>
                            <span className="font-mono text-[8.5px] text-[#ffd03a] font-bold underline cursor-pointer hover:text-white" onClick={() => alert('Custom calculator uses live vector layout variables. Contact sales for precise dynamic volume pricing.')}>VIEW VOLUME CHART</span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            
                            <div>
                              <label className="text-[8px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">VOLUME REQUIRED</label>
                              <select 
                                value={quoteForm.quantity} 
                                onChange={(e) => setQuoteForm({...quoteForm, quantity: e.target.value})}
                                className="w-full text-[11.5px] text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-slate-900"
                              >
                                <option value="100">100 Premium Copies</option>
                                <option value="500">500 Premium Copies</option>
                                <option value="1000">1,000 Premium Copies</option>
                                <option value="2500">2,500 Premium Copies</option>
                                <option value="5000">5,000+ Volume Scale</option>
                              </select>
                            </div>

                            <div>
                              <label className="text-[8px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">PAPER TEXTURE</label>
                              <select 
                                value={quoteForm.paperChoice}
                                onChange={(e) => setQuoteForm({...quoteForm, paperChoice: e.target.value})}
                                className="w-full text-[11.5px] text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-slate-900"
                              >
                                <option value="Standard Spec">Default Luxury Stock</option>
                                <option value="Luxe Cotton 500gsm">Luxe Cotton Stock</option>
                                <option value="Satin Recycled Kraft">Recycled Eco Kraft</option>
                                <option value="Iridescent Sand Shimmer">Shimmer sand pearlescent</option>
                              </select>
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                              <label className="text-[8px] text-slate-400 font-mono tracking-wider block mb-1 uppercase">PRODUCTION ROUTE</label>
                              <div className="flex items-center h-9 bg-slate-50 border border-slate-200 rounded-lg px-2.5 justify-between">
                                <span className="text-[11px] text-slate-700 font-sans">Express 24h</span>
                                <input 
                                  type="checkbox" 
                                  checked={quoteForm.isExpress} 
                                  onChange={(e) => setQuoteForm({...quoteForm, isExpress: e.target.checked})}
                                  className="w-4 h-4 rounded text-slate-900 focus:ring-slate-900 accent-slate-950 cursor-pointer" 
                                />
                              </div>
                            </div>

                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input 
                              type="text" 
                              required
                              placeholder="Full Name / Brand Name"
                              value={quoteForm.name}
                              onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})}
                              className="text-[11.5px] text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 w-full focus:outline-none focus:border-slate-900 placeholder:text-slate-400"
                            />
                            <input 
                              type="email" 
                              required
                              placeholder="Business Email"
                              value={quoteForm.email}
                              onChange={(e) => setQuoteForm({...quoteForm, email: e.target.value})}
                              className="text-[11.5px] text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 w-full focus:outline-none focus:border-slate-900 placeholder:text-slate-400"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={quoteRequestStatus === 'sending'}
                            className="w-full py-3 bg-slate-900 hover:bg-slate-850 disabled:bg-slate-300 text-white font-mono text-[10px] font-black tracking-[0.2em] rounded-xl transition-all duration-300 text-center flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-95 uppercase"
                          >
                            <Send className="w-3.5 h-3.5" />
                            {quoteRequestStatus === 'sending' ? 'QUEUING SPEC SHEET...' : 'DISPATCH FREE CUSTOM PROPOSAL'}
                          </button>

                        </form>
                      )}

                    </div>

                  </div>

                </div>

              </motion.div>

            </div>
          )}
        </AnimatePresence>

        {/* 4. HIGH RESOLUTION FULL SCREEN LIGHTBOX IMAGES GRAPHICS */}
        <AnimatePresence>
          {lightboxImage && (
            <div 
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4 cursor-zoom-out"
              onClick={() => setLightboxImage(null)}
            >
              <button 
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <motion.img 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                src={lightboxImage} 
                alt="Fullscreen Detailed Speicmen" 
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl border border-white/10"
              />
            </div>
          )}
        </AnimatePresence>

        {/* 5. CROWN JEWEL CLIENT EXPERIENCES PROOFS */}
        <section className="bg-slate-50 py-24 px-6 border-y border-slate-100 select-none">
          <div className="max-w-7xl mx-auto">
            
            <span className="font-mono text-[8.5px] text-center text-slate-400 tracking-[0.3em] font-extrabold block uppercase mb-3">
              THE SATHISH MEDIA ASSURANCE
            </span>
            <h3 className="font-sans font-black text-2xl sm:text-4xl text-slate-800 text-center uppercase tracking-tight mb-16">
              WHY ELITE BRANDS CHOOSE SATHISH
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              
              <div className="p-7 rounded-[24px] bg-white border border-slate-100 text-left hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5">
                  <Feather className="w-5 h-5" />
                </div>
                <h4 className="font-sans font-black text-base text-slate-800 uppercase mb-2">ARCHIVAL PAPERS</h4>
                <p className="text-[12px] text-slate-500 leading-relaxed font-sans font-light">
                  Archival stocks ranging up to massive 600gsm counts certified by FSC for climate protection and maximum micro fiber textures.
                </p>
              </div>

              <div className="p-7 rounded-[24px] bg-white border border-slate-100 text-left hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-full bg-rose-500/10 text-rose-600 flex items-center justify-center mb-5">
                  <Flame className="w-5 h-5" />
                </div>
                <h4 className="font-sans font-black text-base text-slate-800 uppercase mb-2">HOT FOIL STAMPING</h4>
                <p className="text-[12px] text-slate-500 leading-relaxed font-sans font-light">
                  Traditional heavy-indent letterpress hot stamps carrying premium copper, gold leaf, platinum, or textured laser gloss.
                </p>
              </div>

              <div className="p-7 rounded-[24px] bg-white border border-slate-100 text-left hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-600 flex items-center justify-center mb-5">
                  <Crown className="w-5 h-5" />
                </div>
                <h4 className="font-sans font-black text-base text-slate-800 uppercase mb-2">VECTOR PRECISION</h4>
                <p className="text-[12px] text-slate-500 leading-relaxed font-sans font-light">
                  Industrial computer plate plotting rendering razor-sharp vectors on labels and cards with absolute millimeter alignments.
                </p>
              </div>

              <div className="p-7 rounded-[24px] bg-white border border-slate-100 text-left hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-5">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-sans font-black text-base text-slate-800 uppercase mb-2">CALENDERED HEATS</h4>
                <p className="text-[12px] text-slate-500 leading-relaxed font-sans font-light">
                  Continuous ink quality auditing tracking absolute density lines preventing print smudges or color fading on banners.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* 6. BOTTOM CTA GRAPHICS SECTION */}
        <section className="relative overflow-hidden py-28 px-6 text-center bg-[#07070a] text-white">
          
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-orange-500/20 via-pink-500/10 to-purple-600/20 blur-[130px] rounded-full" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto">
            
            <span className="font-mono text-[9px] text-amber-400 tracking-[0.3em] font-extrabold uppercase block mb-4">
              LAUNCH YOUR CUSTOM SENSORY CAMPAIGN
            </span>

            <h2 className="font-sans font-extrabold tracking-tight text-3xl sm:text-5xl uppercase leading-none mb-6">
              “EVERY PRINT TELLS A BRAND STORY.”
            </h2>

            <p className="text-white/60 font-sans text-xs sm:text-sm max-w-lg mx-auto leading-relaxed mb-9 font-light">
              Don’t settle for flat sheets. Request specialized copper foil stamps, high-build UV gels, handmade botanical papers, and velvet coatings.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4.5 w-full sm:w-auto px-4">
              <button
                onClick={handleStartProject}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 hover:brightness-110 active:scale-95 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 shadow-2xl hover:shadow-[0_12px_40px_rgba(239,68,68,0.4)] cursor-pointer text-center"
              >
                GET CUSTOM QUOTE
              </button>
              <button
                onClick={handleStartProject}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 text-white font-sans text-[11px] font-extrabold tracking-[0.15em] uppercase rounded-full transition-all duration-350 backdrop-blur-md shadow-2xl cursor-pointer text-center"
              >
                CONTACT SATHISH MEDIA
              </button>
            </div>

          </div>

        </section>

      </div>
    </div>
  );
}
