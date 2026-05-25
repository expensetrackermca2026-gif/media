import { Product, Service, ShowreelItem, StudioRoom } from './types';

export interface BrandExhibit {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  colorLabel?: string;
  rating?: number;
}

export const SERVICES: Service[] = [
  // ELITE CAPABILITIES
  {
    id: 'branding',
    uniqueId: 'SRV-001',
    title: 'Branding',
    description: 'We craft visual identities that command attention, defining your space in the market with laser precision and ultimate brand authority.',
    iconName: 'Compass',
    tagline: 'IDENTITY STRATEGY',
    features: ['Logo & guidelines', 'Brand positioning', 'Typography assets', 'Sartorial identity decks'],
    bannerImage: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'logo-design',
    uniqueId: 'SRV-002',
    title: 'Logo Designing',
    description: 'Precision vector emblems designed with geometry, artistic intelligence, and visual storytelling that stands the test of absolute time.',
    iconName: 'Shapes',
    tagline: 'VISUAL SIGNATURE',
    features: ['Vector construction', 'Abstract emblem sets', 'Responsive styling variations', 'Brand symbol mastering'],
    bannerImage: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'video-production',
    uniqueId: 'SRV-003',
    title: 'Video Production',
    description: 'Heavyweight high-fidelity cinema, drone captures, award-winning color grading, and broadcast-grade premium post production cycles.',
    iconName: 'Film',
    tagline: '4K CINEMATIC',
    features: ['Feature cinematics', 'Arri/RED camera integration', 'Unreal virtual systems', 'Stellar commercial packages'],
    bannerImage: 'https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'photography',
    uniqueId: 'SRV-004',
    title: 'Photography',
    description: 'Editorial-level studio and lifestyle captures. Pure physical light manipulation, ultra-sharp anamorphic lenses, and raw human emotion.',
    iconName: 'Camera',
    tagline: 'STUDIO CAPTURE',
    features: ['Product advertising flats', 'High-fashion editorial looks', 'Architectural lighting focus', 'Pre-calibrated film grades'],
    bannerImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80'
  },

  // HYPERORGANIC REACH - MARKETING SERVICES
  {
    id: 'advertising',
    uniqueId: 'SRV-005',
    title: 'Advertising',
    description: 'Disruptive physical and digital campaigns that capture human hearts, change cultural minds, and drive astronomical commercial yield.',
    iconName: 'Megaphone',
    tagline: 'MARKET CONQUEST',
    features: ['Campaign concepts', 'Out-Of-Home strategy', 'Conversion graphics', 'Paid pipeline optimization'],
    bannerImage: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'social-media',
    uniqueId: 'SRV-006',
    title: 'Social Media Marketing',
    description: 'Viral organic strategies, elite daily content production, active community leadership, and hyper-targeted engagement algorithms.',
    iconName: 'Share2',
    tagline: 'HYPERORGANIC REACH',
    features: ['Daily content loops', 'Audience growth hacking', 'Dynamic reels & stories', 'Influencer collaborations'],
    bannerImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'web-designing',
    uniqueId: 'SRV-007',
    title: 'Web Designing',
    description: 'Award-winning interactive portals, premium high-performance web systems, and rich sensory digital platforms tailored to perfection.',
    iconName: 'Monitor',
    tagline: 'INTERACTION HUB',
    features: ['Responsive Next.js designs', 'Bespoke UI animations', 'Awwwards-quality layouts', 'Instant mobile acceleration'],
    bannerImage: 'https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'printing-services',
    uniqueId: 'SRV-008',
    title: 'Printing Services',
    description: 'Heavyweight tactile screencrafts, custom high-micron dimensional finishes, unique conceptual packaging, and custom elite wearables.',
    iconName: 'Printer',
    tagline: 'HARDWARE CRAFT',
    features: ['Letterpress card stocks', 'Embossed gold foilstamps', 'Sustainable premium materials', 'UV dimensional prints'],
    bannerImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80'
  }
];

export const BRAND_EXHIBITS: BrandExhibit[] = [
  {
    id: 'case-01',
    title: 'CYBERNETIC APPAREL CAMPAIGN',
    client: 'HyperWear Co.',
    category: 'BRANDING',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    colorLabel: 'Branding',
    rating: 5
  },
  {
    id: 'case-02',
    title: 'ELEGANCE COSMETICS LAUNCH',
    client: 'Maison de Caprice',
    category: 'PHOTOGRAPHY',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
    colorLabel: 'Photography',
    rating: 5
  },
  {
    id: 'case-03',
    title: 'OVERLORD BRAND IDENTITY RESTRUCTURE',
    client: 'Overlord Technologies',
    category: 'ADVERTISING',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
    colorLabel: 'Advertising',
    rating: 5
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'gift-album-royal',
    uniqueId: 'PRD-001',
    name: 'Sathish Royal Leather Wedding Album',
    category: 'gift',
    subCategory: 'PHOTO ALBUMS',
    price: 8499,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
    description: 'Bespoke, lay-flat heavy flush mound wedding album. Hand-bound in Italian full-grain leather with personalized hot-stamped gold foil custom title.',
    specs: ['350gsm archival matte premium papers', '180° true lay-flat seamless spreads', 'Waterproof & fingerprint resistant coating', 'Available in premium leather presentations'],
    rating: 5,
    popular: true
  },
  {
    id: 'gift-acrylic-mount',
    uniqueId: 'PRD-002',
    name: 'Premium Frameless Acrylic Glass Gift',
    category: 'gift',
    subCategory: 'FRAME GIFTS',
    price: 3999,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-high gloss frameless crystal acrylic desktop display. Laser-polished diamond edges with high-contrast metallic backed photo printing.',
    specs: ['8mm thick architectural graded acrylic', 'UV cured high-fidelity direct ink printing', 'Solid brass heavy support studs', 'Polished glass-like visual transparency'],
    rating: 5,
    popular: true
  },
  {
    id: 'gift-ceramic-mug',
    uniqueId: 'PRD-003',
    name: 'Sathish Signature Personalized Stoneware Mug',
    category: 'gift',
    subCategory: 'CUSTOM MUGS',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
    description: 'Heavy clay stoneware mug featuring satin matte outer texture and beautifully printed high-fidelity artistic typography or custom photo layout.',
    specs: ['Artisanal stone ceramic composition', 'Scratch-resistant high temperature print glazing', 'Comfort double-finger handle design', 'Volume capacity: 380ml'],
    rating: 4,
    popular: false
  },
  {
    id: 'gift-classic-wood',
    uniqueId: 'PRD-004',
    name: 'Handcrafted Teakwood Collage Frame',
    category: 'gift',
    subCategory: 'PHOTO FRAMES',
    price: 4599,
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
    description: 'Artisanal frame constructed with premium aged teakwood. Elegantly fits high contrast prints behind scratch-resistant high-transparency glass.',
    specs: ['Solid genuine plantation teak wood frame', 'Multi-window high density backing sheet', 'Acid-free double-layered cream mat board', 'Heavy duty metal hanging rigs pre-installed'],
    rating: 5,
    popular: false
  },
  {
    id: 'gift-led-lamp',
    uniqueId: 'PRD-005',
    name: 'Aura warm LED Photo Prism Lamp',
    category: 'gift',
    subCategory: 'LED GIFTS',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    description: 'Laser engraved 3D glowing visual lamp with customizable cinematic pictures on acrylic plate. Soft wooden base emits premium golden ambient lighting.',
    specs: ['High brightness warm golden LED beads', 'Sustainable beechwood polished pedestal', 'Safe USB powered low voltage connection', 'Precision laser micro-groove detailing'],
    rating: 5,
    popular: true
  },
  {
    id: 'gift-memory-wooden',
    uniqueId: 'PRD-006',
    name: 'Luxury Wooden Keepsake Memory Box',
    category: 'gift',
    subCategory: 'MEMORY BOXES',
    price: 5999,
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80',
    description: 'Handmade maple wood memory trunk designed to house printed wedding highlights, USB drives, custom letters, and emotional keepsakes.',
    specs: ['Hand-selected dark maple wood structure', 'Magnetic safety latch mechanism', 'Plush velvet internal cushion backing', 'Compartment space dedicated for premium video prints'],
    rating: 5,
    popular: true
  },
  {
    id: 'gift-scrapbook-velvet',
    uniqueId: 'PRD-007',
    name: 'Bespoke Velvet Memory Scrapbook',
    category: 'gift',
    subCategory: 'PHOTO ALBUMS',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-soft velvet wrapped creative diary with thick black pages for handcrafted scrapbooking, tickets, polaroids, and handdrawn memoirs.',
    specs: ['Ultra plush dust-repellent velvet covers', '40 sheets of heavy 250gsm black card sheets', 'Hand-threaded vintage canvas spine bind', 'Includes custom metallic ink pen set'],
    rating: 4,
    popular: false
  }
];

export const STUDIO_ROOMS: StudioRoom[] = [
  {
    id: 'led-volume-stage',
    name: 'Stage Alpha: Mega curved LED Unreal Volume',
    description: 'Full-scale virtual production studio with an immersive 180-degree curved LED wall, dynamic overhead truss lighting, and live tracking sensors.',
    pricePerHour: 14999,
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80',
    specs: ['40ft x 15ft curved fine pitch LED screen', 'Unreal Engine 5 server renders', 'Live camera sync tracking mounts', 'Heated green room & staging lounge'],
    features: ['Dynamic lighting matching engine', 'On-set technical director', 'Dedicated 200W electrical supply panel', 'High-speed 10Gbps fiber pipeline']
  },
  {
    id: 'cyclorama-green',
    name: 'Stage Beta: Infinite Cyclorama Studio',
    description: 'Massive, soundproofed white and green composite cyclorama stage with automated pre-rigged lighting panels and heavy-duty ceiling grid systems.',
    pricePerHour: 7999,
    image: 'https://images.unsplash.com/photo-1622737133809-d95047b9e673?auto=format&fit=crop&w=1200&q=80',
    specs: ['30ft x 25ft white corner cyclorama', 'Fully pre-painted white or green options', 'Pre-rigged 4K-lumen diffuse LED tiles', 'Foley and high-end vocal booth adjacent'],
    features: ['Silent dual air conditioning', 'Heavy loading drive-in dock door', 'Complimentary client hospitality bar', 'Full grid control station DMX']
  }
];

export function formatINR(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
}


export const CLIENT_LOGOS = [
  'MERCEDES-BENZ', 'VOGUE', 'SONY MUSIC', 'RED BULL', 'ADIDAS', 'NETFLIX'
];

export const TESTIMONIALS = [
  {
    quote: "The precision in light rendering, lens depth, and overall premium aesthetic provided for our cosmetics project was unparalleled. Sathish Media commands digital photography with a raw artistic mastery that we failed to find anywhere across three continents.",
    author: "ELENA ROSTOVA",
    role: "Global Creative Director, Maison de Caprice"
  },
  {
    quote: "Securing our market segment was effortless once Sathish Media drafted our brand architecture. Their custom cinematic assets generated a 400% increment in organic conversion under 60 days.",
    author: "MARCUS SHIELD",
    role: "Campaign Director, Overlord Technologies"
  },
  {
    quote: "Sathish Media refuses to blend in. They transformed our entire identity into a high-octane visual spectacle that continues to dominate search and social indexes alike.",
    author: "LEOPOLD VANCE",
    role: "Creative Director, HyperWear Co."
  }
];
