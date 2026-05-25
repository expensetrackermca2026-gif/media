import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  ArrowLeft, 
  Paintbrush, 
  BookOpen, 
  Scissors, 
  Check, 
  Layers, 
  LayoutGrid, 
  Compass, 
  FolderIcon, 
  Printer, 
  Workflow,
  Sparkle,
  ArrowRight,
  Plus,
  ShoppingCart
} from 'lucide-react';

interface ArtsStationeryProps {
  initialView?: 'hub' | 'art' | 'stationery' | 'craft';
  onViewChange?: (view: 'home' | 'printing' | 'designing' | 'advertising' | 'events' | 'branding' | 'social' | 'stationery' | 'art-materials' | 'stationery-materials' | 'craft-materials') => void;
  onClose?: () => void;
  onAddToCart?: (product: any) => void;
}

interface MaterialItem {
  id: string;
  uniqueId: string;
  name: string;
  description: string;
  image: string;
  tag: string;
  price?: number;
}

// FULL SCHEMATIC STATIC DATA
const ART_ITEMS: MaterialItem[] = [
  {
    id: 'art-pencil',
    uniqueId: 'ART-001',
    name: 'Pencil',
    description: 'Premium HB graphite pencil designed for smooth sketching, writing, and creative drafting.',
    image: '/src/assets/images/yellow_pencil_1779693082077.png',
    tag: 'GRAPHITE CORE',
    price: 10
  },
  {
    id: 'art-eraser',
    uniqueId: 'ART-002',
    name: 'Eraser',
    description: 'Soft non-dust eraser for clean corrections and smooth paper finish.',
    image: '/src/assets/images/blue_eraser_1779693102453.png',
    tag: 'ELASTOMER',
    price: 5
  },
  {
    id: 'art-sharpener',
    uniqueId: 'ART-003',
    name: 'Sharpener',
    description: 'Durable precision sharpener with smooth blade rotation for clean pencil tips.',
    image: '/src/assets/images/camlin_sharpener_1779693123365.png',
    tag: 'STEEL ALLOY',
    price: 15
  },
  {
    id: 'art-color-pencils',
    uniqueId: 'ART-004',
    name: 'Color Pencils',
    description: '24-shade vibrant color pencil set for sketching, shading, school projects, and professional artwork.',
    image: '/src/assets/images/color_pencils_cup_1779694087249.png',
    tag: 'VIBRANT SHADES',
    price: 120
  },
  {
    id: 'art-sketch-pens',
    uniqueId: 'ART-005',
    name: 'Sketch Pens',
    description: '24-shade smooth-flow sketch pen collection with bright vibrant ink for creative illustrations.',
    image: '/src/assets/images/camel_sketch_pens_1779694107981.png',
    tag: 'SMOOTH FLOW',
    price: 180
  },
  {
    id: 'art-crayons',
    uniqueId: 'ART-006',
    name: 'Crayons',
    description: 'Non-toxic jumbo wax crayons with rich pigment colors for kids and creative artwork.',
    image: '/src/assets/images/camel_wax_crayons_1779694129023.png',
    tag: 'NON-TOXIC WAX',
    price: 95
  },
  {
    id: 'art-water-colors',
    uniqueId: 'ART-007',
    name: 'Water Colors',
    description: '24-shade watercolor cake palette with smooth blending and rich artistic finish.',
    image: '/src/assets/images/camel_watercolor_cakes_1779694145552.png',
    tag: 'WATERCOLOUR',
    price: 160
  },
  {
    id: 'art-oil-pastels',
    uniqueId: 'ART-008',
    name: 'Oil Pastels',
    description: 'Premium soft oil pastel color set with vibrant shades and smooth texture blending.',
    image: '/src/assets/images/camel_oil_pastels_1779694160116.png',
    tag: 'BUTTERY PASTELS',
    price: 210
  },
  {
    id: 'art-paint-brushes',
    uniqueId: 'ART-009',
    name: 'Paint Brushes',
    description: 'Set of hand-tapered synthetic golden taklon brushes built for high point memory and supreme fluid execution.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
    tag: 'TAKLON SYNTH',
    price: 185
  },
  {
    id: 'art-canvas-board',
    uniqueId: 'ART-010',
    name: 'Canvas Board',
    description: 'Professional textured canvas board ideal for acrylic and oil painting artwork.',
    image: '/src/assets/images/camel_canvas_board_1779694177066.png',
    tag: 'COTTON CANVAS',
    price: 140
  },
  {
    id: 'art-drawing-sheet',
    uniqueId: 'ART-011',
    name: 'Drawing Sheet',
    description: 'Archival hot-pressed heavy watercolor drawing sheets optimized for damp inks and high friction dry media.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80',
    tag: 'CELLULOSE',
    price: 25
  },
  {
    id: 'art-sketch-book',
    uniqueId: 'ART-012',
    name: 'Sketch Book',
    description: 'Premium A4 spiral sketchbook with 270 GSM thick sheets suitable for watercolor, charcoal, markers, and pencil artwork.',
    image: '/src/assets/images/camel_sketchbook_1779695024349.png',
    tag: '270 GSM',
    price: 185
  },
  {
    id: 'art-charcoal',
    uniqueId: 'ART-013',
    name: 'Charcoal Pencil',
    description: 'Professional charcoal pencil set for sketching, shading, portrait drawing, and deep artistic textures.',
    image: '/src/assets/images/camlin_charcoal_pencils_1779695095586.png',
    tag: 'SKETCHING',
    price: 95
  },
  {
    id: 'art-markers',
    uniqueId: 'ART-014',
    name: 'Marker Pens',
    description: 'Fine-tip permanent marker set with smooth bold ink flow ideal for labeling, sketching, and creative projects.',
    image: '/src/assets/images/camlin_markers_1779695044154.png',
    tag: 'FINE POINT',
    price: 110
  },
  {
    id: 'art-poster-colors',
    uniqueId: 'ART-015',
    name: 'Poster Colors',
    description: '12-shade rich poster color paint set with smooth matte finish for school and professional artwork.',
    image: '/src/assets/images/camel_poster_colors_1779695060691.png',
    tag: 'MATTE FINISH',
    price: 240
  },
  {
    id: 'art-glue',
    uniqueId: 'ART-016',
    name: 'Glue / Fevicol',
    description: 'Strong white craft glue ideal for paper art, school projects, handmade crafts, and model making.',
    image: '/src/assets/images/camlin_white_glue_1779695079988.png',
    tag: 'WHITE GLUE',
    price: 45
  },
  {
    id: 'art-scissors',
    uniqueId: 'ART-017',
    name: 'Scissors',
    description: 'Comfort-grip stainless steel scissors designed for safe smooth cutting in school and craft work.',
    image: '/src/assets/images/krafty_scissors_1779695129758.png',
    tag: 'STAINLESS',
    price: 70
  },
  {
    id: 'art-scale',
    uniqueId: 'ART-018',
    name: 'Scale / Ruler',
    description: 'Transparent 30cm precision ruler with clear measurement markings for technical and creative drafting.',
    image: '/src/assets/images/camlin_scale_ruler_1779695113238.png',
    tag: '30CM RULER',
    price: 35
  }
];

const STATIONERY_ITEMS: MaterialItem[] = [
  {
    id: 'stat-notebook',
    uniqueId: 'ART-019',
    name: 'Notebook',
    description: 'Premium spiral-bound hardcover notebook with smooth ruled pages for office notes, journaling, and creative writing.',
    image: '/src/assets/images/black_spiral_notebook_1779700614574.png',
    tag: 'SPIRAL BOUND',
    price: 249
  },
  {
    id: 'stat-pen',
    uniqueId: 'ART-020',
    name: 'Pen',
    description: 'Luxury brass-plated iridium-nib fountain pen that provides supreme tactile ink flow for executive tasks.',
    image: '/src/assets/images/luxury_fountain_pen_1779700747684.png',
    tag: 'IRIDIUM POINT',
    price: 450
  },
  {
    id: 'stat-gel-pen',
    uniqueId: 'ART-021',
    name: 'Gel Pen',
    description: 'Smooth-flow quick dry gel pen engineered for effortless writing, precision notes, and clean ink delivery.',
    image: '/src/assets/images/reynolds_gel_pen_1779700631918.png',
    tag: 'QUICK DRY',
    price: 20
  },
  {
    id: 'stat-ball-pen',
    uniqueId: 'ART-022',
    name: 'Ball Pen',
    description: 'Minimal matte-finish retractable ball pen with ergonomic grip and ultra-smooth writing performance.',
    image: '/src/assets/images/pastel_ball_pens_1779700653650.png',
    tag: 'MINIMAL MATTE',
    price: 45
  },
  {
    id: 'stat-highlighter',
    uniqueId: 'ART-023',
    name: 'Highlighter',
    description: 'Fluorescent highlighter set with vibrant colors for studying, office marking, note organization, and journaling.',
    image: '/src/assets/images/kores_highlighters_1779700669725.png',
    tag: 'VIBRANT PACK',
    price: 149
  },
  {
    id: 'stat-sticky-notes',
    uniqueId: 'ART-024',
    name: 'Sticky Notes',
    description: 'Multi-size adhesive sticky notes designed for reminders, planning, bookmarks, and productivity workflows.',
    image: '/src/assets/images/neon_sticky_notes_1779700684550.png',
    tag: 'NEON PACK',
    price: 99
  },
  {
    id: 'stat-stapler',
    uniqueId: 'ART-025',
    name: 'Stapler',
    description: 'Compact durable desktop stapler with smooth press mechanism ideal for office, school, and documentation work.',
    image: '/src/assets/images/blue_desktop_stapler_1779700699836.png',
    tag: 'DESKTOP STAPLER',
    price: 185
  },
  {
    id: 'stat-staple-pins',
    uniqueId: 'ART-026',
    name: 'Staple Pins',
    description: 'Premium galvanized staple pins engineered for jam-free smooth stapling and long-lasting office performance.',
    image: '/src/assets/images/kangaro_staple_pins_1779700718025.png',
    tag: 'JAM FREE',
    price: 40
  },
  {
    id: 'stat-paper-clips',
    uniqueId: 'ART-027',
    name: 'Paper Clips',
    description: 'Anti-scratch copper wire paper clamps offering a non-marring grasp to protect valuable executive portfolios.',
    image: '/src/assets/images/rose_gold_paperclips_1779700771580.png',
    tag: 'COPPER COATING',
    price: 50
  },
  {
    id: 'stat-folder',
    uniqueId: 'ART-028',
    name: 'File Folder',
    description: 'Minimalist heavy-duty presentation file binders with multi-sleeve archival sheet protection pockets.',
    image: '/src/assets/images/minimal_file_folder_1779700788117.png',
    tag: 'ARCHIVE CLASS',
    price: 120
  },
  {
    id: 'stat-brown-sheet',
    uniqueId: 'ART-029',
    name: 'Brown Sheet',
    description: 'Rolls of natural long-fiber unbleached kraft paper, perfect for studio backdrops or wrapping design models.',
    image: '/src/assets/images/kraft_brown_sheet_1779700809889.png',
    tag: 'LONG FIBER KRAFT',
    price: 30
  },
  {
    id: 'stat-white-paper',
    uniqueId: 'ART-030',
    name: 'White Paper',
    description: 'Loom-faced 120gsm high comfort white letterpress pages perfect for typography and luxury scripts.',
    image: '/src/assets/images/thick_white_paper_1779700826522.png',
    tag: 'COTTON WOVEN',
    price: 180
  },
  {
    id: 'stat-a4',
    uniqueId: 'ART-031',
    name: 'A4 Sheets',
    description: 'High-white copier sheets with treated low-friction coating for jam-free printing configurations.',
    image: '/src/assets/images/a4_copier_sheets_1779700843259.png',
    tag: 'JAM FREE',
    price: 299
  },
  {
    id: 'stat-calculator',
    uniqueId: 'ART-032',
    name: 'Calculator',
    description: 'Aesthetic sand-textured desktop dual-powered scientific calculator with highly tactile key mechanisms.',
    image: '/src/assets/images/cream_calculator_1779700867625.png',
    tag: 'DUAL SOLAR',
    price: 499
  },
  {
    id: 'stat-tape',
    uniqueId: 'ART-033',
    name: 'Tape',
    description: 'High-strength crystal-clear cellulose sealer tape that remains completely invisible upon surface mount.',
    image: '/src/assets/images/clear_sealer_tape_1779700884414.png',
    tag: 'CELLULOSE',
    price: 35
  },
  {
    id: 'stat-punch',
    uniqueId: 'ART-034',
    name: 'Punch Machine',
    description: 'Heavy steel-alloy desktop double hole punches with alignment grids and comfortable push-down handles.',
    image: '/src/assets/images/punch_machine_metal_1779700918566.png',
    tag: 'ALIGNMENT GRID',
    price: 145
  },
  {
    id: 'stat-correction-pen',
    uniqueId: 'ART-035',
    name: 'Correction Pen',
    description: 'Squeeze-controlled precision micro-tip correction fluids for immediate white opaque error masking.',
    image: '/src/assets/images/precision_correction_pen_1779700938014.png',
    tag: 'MICRO TIP',
    price: 45
  },
  {
    id: 'stat-clipboard',
    uniqueId: 'ART-036',
    name: 'Clipboard',
    description: 'High-density raw fiberwood clipboards equipped with a low-profile premium tension steel spring binder.',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80',
    tag: 'FIBERWOOD',
    price: 99
  },
  {
    id: 'stat-id-holder',
    uniqueId: 'ART-037',
    name: 'ID Card Holder',
    description: 'Full-grain saddle stitch genuine leather ID pocket with reinforced safety break-away lanyards.',
    image: 'https://images.unsplash.com/photo-1620013511419-be8c3139369f?auto=format&fit=crop&w=600&q=80',
    tag: 'SADDLE STITCH',
    price: 199
  },
  {
    id: 'stat-organizer',
    uniqueId: 'ART-038',
    name: 'Desk Organizer',
    description: 'Modular magnetic desktop tray system sculpted meticulously in natural wood for clean office grids.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
    tag: 'BAMBOO TRAYS',
    price: 450
  }
];

const CRAFT_ITEMS: MaterialItem[] = [
  {
    id: 'craft-glitter-sheets',
    uniqueId: 'ART-039',
    name: 'Glitter Sheets',
    description: 'Premium sparkling glitter craft sheets designed for DIY decoration, school projects, scrapbooks, and art applications.',
    image: 'https://images.unsplash.com/photo-1572945281861-68b28384e5a9?auto=format&fit=crop&w=600&q=80',
    tag: 'SHED FREE',
    price: 129
  },
  {
    id: 'craft-paper',
    uniqueId: 'ART-040',
    name: 'Craft Paper',
    description: 'Vibrant double-sided folding sheets ideal for dimensional paper origami, miniature architecture, and crafts.',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=600&q=80',
    tag: 'ORIGAMI GRADE',
    price: 49
  },
  {
    id: 'craft-satin-ribbon',
    uniqueId: 'ART-041',
    name: 'Satin Ribbon',
    description: 'Luxury satin ribbon roll with smooth glossy texture ideal for gift wrapping, decoration, crafts, and event styling.',
    image: 'https://images.unsplash.com/photo-1544412933-514a83d2f3c8?auto=format&fit=crop&w=600&q=80',
    tag: 'SILK satin',
    price: 89
  },
  {
    id: 'craft-stickers',
    uniqueId: 'ART-042',
    name: 'Decorative Stickers',
    description: 'Kawaii decorative sticker collection perfect for journaling, scrapbooking, planners, laptops, and stationery customization.',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80',
    tag: 'VINYL ADHESIVE',
    price: 149
  },
  {
    id: 'craft-glue-gun',
    uniqueId: 'ART-043',
    name: 'Hot Glue Gun',
    description: 'Professional quick-heating hot glue gun designed for craft work, DIY fixing, decorations, and school projects.',
    image: 'https://images.unsplash.com/photo-1620393470010-fd99908a8d11?auto=format&fit=crop&w=600&q=80',
    tag: 'ANTI FLUID LEAK',
    price: 399
  },
  {
    id: 'craft-thread',
    uniqueId: 'ART-044',
    name: 'Thread & Needle',
    description: 'Durable stitching thread and premium steel needle kit suitable for tailoring, embroidery, crafting, repairs, and handmade projects.',
    image: 'https://images.unsplash.com/photo-1584263347416-85a696b4dba7?auto=format&fit=crop&w=600&q=80',
    tag: 'BOOK BINDING',
    price: 99
  },
  {
    id: 'craft-clay',
    uniqueId: 'ART-045',
    name: 'Clay',
    description: 'Soft colorful non-toxic creative clay set with shaping tools, ideal for kids crafts, DIY modeling, school activities, and creative artwork.',
    image: 'https://images.unsplash.com/photo-1560419015-7c427e8ae5db?auto=format&fit=crop&w=600&q=80',
    tag: 'AIR SOLIDIFIED',
    price: 199
  },
  {
    id: 'craft-thermocol',
    uniqueId: 'ART-046',
    name: 'Thermocol',
    description: 'Lightweight premium thermocol sheets perfect for craft modeling, architecture projects, school exhibitions, decorations, and DIY artwork.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    tag: 'DENSE STYRENE',
    price: 149
  },
  {
    id: 'craft-cutter',
    uniqueId: 'ART-047',
    name: 'Cutter Knife',
    description: 'Heavy anti-slip steel craft slider utility knife featuring multi-segment snap-off razors.',
    image: 'https://images.unsplash.com/photo-1516216628859-9bccecad13fc?auto=format&fit=crop&w=600&q=80',
    tag: 'SNAP RAZOR',
    price: 55
  }
];

export default function ArtsStationery({ 
  initialView = 'hub', 
  onViewChange, 
  onClose,
  onAddToCart
}: ArtsStationeryProps) {

  // Force scroll to top on mount is standard behavior for separate pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [initialView]);

  const viewPage = (view: 'hub' | 'art' | 'stationery' | 'craft') => {
    if (onViewChange) {
      if (view === 'hub') onViewChange('stationery');
      else if (view === 'art') onViewChange('art-materials');
      else if (view === 'stationery') onViewChange('stationery-materials');
      else if (view === 'craft') onViewChange('craft-materials');
    }
  };

  // ━━━━━━━━━━━━━━━━━━ HUB / MAIN HOMEPAGE VARIETY SHOWCASE ━━━━━━━━━━━━━━━━━━
  if (initialView === 'hub') {
    return (
      <div id="arts-stationery" className="relative py-24 sm:py-32 overflow-hidden bg-white selection:bg-orange-500 selection:text-white">
        
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/30 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-orange-100/20 rounded-full blur-[140px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          
          {/* Breadcrumb strip for navigation context */}
          <div className="flex justify-between items-center pb-6 border-b border-slate-100 mb-16">
            <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-wider text-slate-400 select-none">
              <span className="hover:text-[#FF4E05] transition-colors cursor-pointer" onClick={onClose}>HOME</span>
              <span>/</span>
              <span className="text-[#FF4E05] font-black uppercase">ARTS & STATIONERY</span>
            </div>
            
            {onClose && (
              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200/80 bg-white hover:bg-slate-950 hover:text-white hover:border-slate-950 transition-all font-mono text-[10px] font-bold tracking-wider uppercase cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return</span>
              </button>
            )}
          </div>

          {/* MAIN HEADING REGISTRY */}
          <div className="text-center max-w-4xl mx-auto mb-20">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/5 bg-gradient-to-r border border-orange-500/10 mb-5">
              <Sparkles className="w-3 text-[#FF4E05]" />
              <span className="font-mono text-[9px] text-[#FF4E05] tracking-[0.2em] font-black uppercase">
                CREATIVE MATERIAL COLLECTION
              </span>
            </div>

            <h2 className="font-sans font-black text-4xl sm:text-6xl tracking-tight leading-none uppercase mb-6 text-slate-900">
              ARTS <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-[#FF4E05] bg-clip-text text-transparent italic font-serif normal-case">& Stationery</span>
            </h2>

            <p className="font-sans text-slate-500 font-light text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Professional creative essentials for students, artists, offices, creators, and craft makers. Kept as a sensory archive showcasing structural templates and high-grade layout resources.
            </p>
          </div>

          {/* THREE LARGE DEDICATED showcase cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* 1. ART MATERIALS CARD */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group relative bg-[#FAFAFA] rounded-[32px] border border-slate-100 overflow-hidden flex flex-col justify-between p-8 min-h-[540px] transition-all shadow-md cursor-pointer"
              onClick={() => viewPage('art')}
            >
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80" 
                  alt="Art Materials Workspace" 
                  className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-105 filter brightness-90 saturate-[0.85]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-900/10" />
              </div>

              {/* Tag Pin */}
              <div className="relative z-10 self-start bg-white/90 backdrop-blur-md rounded-xl px-3 py-1.5 text-[10px] font-mono text-slate-900 font-bold border border-white/50">
                🎨 FINE MEDIUMS
              </div>

              <div className="relative z-10 text-left mt-auto">
                <span className="font-mono text-[8px] tracking-widest text-[#FF4E05] font-black block uppercase mb-1">THE VISUAL MASTERCLASS</span>
                <h3 className="font-sans font-black text-2.5xl text-white uppercase tracking-tight leading-none mb-2">
                  ART MATERIALS
                </h3>
                <p className="font-sans text-slate-300 text-xs font-light leading-relaxed mb-6">
                  Archival pigments, carbon drawing tools, and raw cellulose mediums formulated precisely for illustrative depth and lifetime color stability.
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="font-mono text-[9px] text-white/40 tracking-wider">20 SPECIFIED ITEMS</span>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-black text-orange-400 group-hover:gap-3 transition-all">
                    <span>EXPLORE COLLECTION</span>
                    <ArrowRight className="w-4 h-4 text-orange-400" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2. STATIONERY MATERIALS CARD */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group relative bg-[#FAFAFA] rounded-[32px] border border-slate-100 overflow-hidden flex flex-col justify-between p-8 min-h-[540px] transition-all shadow-md cursor-pointer"
              onClick={() => viewPage('stationery')}
            >
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80" 
                  alt="Stationery Materials Workspace" 
                  className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-105 filter brightness-90 saturate-[0.85]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-900/10" />
              </div>

              <div className="relative z-10 self-start bg-white/90 backdrop-blur-md rounded-xl px-3 py-1.5 text-[10px] font-mono text-slate-900 font-bold border border-white/50">
                📚 EXECUTIVE SYSTEMS
              </div>

              <div className="relative z-10 text-left mt-auto">
                <span className="font-mono text-[8px] tracking-widest text-[#FF4E05] font-black block uppercase mb-1">Analog productivity standard</span>
                <h3 className="font-sans font-black text-2.5xl text-white uppercase tracking-tight leading-none mb-2">
                  STATIONERY MATERIALS
                </h3>
                <p className="font-sans text-slate-300 text-xs font-light leading-relaxed mb-6">
                  Cotton-rag letters, Japanese gel writing instruments, and silent modular layouts engineered to elevate active design and cataloging offices.
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="font-mono text-[9px] text-white/40 tracking-wider">20 SPECIFIED ITEMS</span>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-black text-orange-400 group-hover:gap-3 transition-all">
                    <span>EXPLORE COLLECTION</span>
                    <ArrowRight className="w-4 h-4 text-orange-400" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 3. CRAFT MATERIALS CARD */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group relative bg-[#FAFAFA] rounded-[32px] border border-slate-100 overflow-hidden flex flex-col justify-between p-8 min-h-[540px] transition-all shadow-md cursor-pointer"
              onClick={() => viewPage('craft')}
            >
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80" 
                  alt="Craft Materials Workspace" 
                  className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-105 filter brightness-90 saturate-[0.85]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-900/10" />
              </div>

              <div className="relative z-10 self-start bg-white/90 backdrop-blur-md rounded-xl px-3 py-1.5 text-[10px] font-mono text-slate-900 font-bold border border-white/50">
                🧵 DIY CREATION
              </div>

              <div className="relative z-10 text-left mt-auto">
                <span className="font-mono text-[8px] tracking-widest text-[#FF4E05] font-black block uppercase mb-1">maker coordinates lab</span>
                <h3 className="font-sans font-black text-2.5xl text-white uppercase tracking-tight leading-none mb-2">
                  CRAFT MATERIALS
                </h3>
                <p className="font-sans text-slate-300 text-xs font-light leading-relaxed mb-6">
                  Thermoplastic binders, density geometric layouts, and flexible raw textures constructed for mock diorama layouts and craft details.
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="font-mono text-[9px] text-white/40 tracking-wider">10 SPECIFIED ITEMS</span>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-black text-orange-400 group-hover:gap-3 transition-all">
                    <span>EXPLORE COLLECTION</span>
                    <ArrowRight className="w-4 h-4 text-orange-400" />
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Premium Apple-inspired bottom grid of quality trust guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 p-8 rounded-[24px] bg-[#FAFAFA] border border-slate-100 text-left">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-orange-500/5 border border-orange-500/10 flex items-center justify-center text-[#FF4E05] shrink-0">
                <Paintbrush className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-black text-xs uppercase text-slate-900 tracking-wider mb-1">PRO-GRADE VERIFICATION</h4>
                <p className="font-sans text-xs text-slate-500 font-light leading-relaxed">Each item is sourced according to fine art, pH balanced preservation standards required by physical blueprint houses.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-center justify-center text-purple-600 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-black text-xs uppercase text-slate-900 tracking-wider mb-1">TACTILE FLOW ENG</h4>
                <p className="font-sans text-xs text-slate-500 font-light leading-relaxed">Analog tools developed to enable executive writing mechanics, consistent pressure layers, and zero splatter.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-pink-500/5 border border-pink-500/10 flex items-center justify-center text-pink-500 shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-black text-xs uppercase text-slate-900 tracking-wider mb-1">ECO ARCHIVAL STANDARDS</h4>
                <p className="font-sans text-xs text-slate-500 font-light leading-relaxed">Consciously formulated raw materials compliant with sustainable crop extraction, FSC guidelines, and toxic safety.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // Determine current active page view schema
  const isArtPage = initialView === 'art';
  const isStationeryPage = initialView === 'stationery';
  
  const pageTitle = isArtPage 
    ? 'ART MATERIALS' 
    : isStationeryPage 
      ? 'STATIONERY MATERIALS' 
      : 'CRAFT MATERIALS';

  const pageSubheading = isArtPage
    ? 'Professional creative tools crafted for artists, illustrators, students, and creators.'
    : isStationeryPage
      ? 'Curated professional desktop networks, structured envelopes, and luxury instruments compiled for analog action.'
      : 'Specialized dimensional sheets, heat adhesives, and raw modeling clays prepared for prototypes and studio creations.';

  const pageCoverImage = isArtPage
    ? 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1600&q=80'
    : isStationeryPage
      ? 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1600&q=80'
      : 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=80';

  const pageItems = isArtPage 
    ? ART_ITEMS 
    : isStationeryPage 
      ? STATIONERY_ITEMS 
      : CRAFT_ITEMS;

  const pageGradient = isArtPage
    ? 'from-orange-500 via-pink-500 to-amber-500'
    : isStationeryPage
      ? 'from-purple-600 via-indigo-600 to-blue-500'
      : 'from-pink-500 via-rose-500 to-amber-500';

  const accentColor = isArtPage 
    ? '#FF4E05' 
    : isStationeryPage 
      ? '#8b5cf6' 
      : '#ec4899';

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans relative pb-32 selection:bg-orange-500 selection:text-white animate-fadeIn">
      
      {/* ━━━━━━━━━━━━━━━━━━ HERO BANNER HEADER ━━━━━━━━━━━━━━━━━━ */}
      <div className="relative h-[480px] w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Cinematic Cover */}
        <div className="absolute inset-0 z-0">
          <img 
            src={pageCoverImage} 
            alt={pageTitle} 
            className="w-full h-full object-cover filter brightness-50 contrast-125 saturate-75 scale-102"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-slate-950/80 to-slate-950/30" />
        </div>

        {/* Content Inside Hero */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white mt-12 animate-fadeIn">
          
          {/* Breadcrumb back trigger */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all font-mono text-[9px] tracking-[0.15em] uppercase font-bold text-slate-200 select-none mb-6 cursor-pointer" onClick={() => viewPage('hub')}>
            <span>Arts & Stationery Hub</span>
            <span className="text-slate-400">/</span>
            <span className="text-orange-300 font-bold">{pageTitle}</span>
          </div>

          <h1 className="font-sans font-black text-5xl sm:text-7.5xl tracking-normal uppercase leading-none drop-shadow-md mb-6">
            <span className={`bg-gradient-to-r ${pageGradient} bg-clip-text text-transparent`}>
              {pageTitle}
            </span>
          </h1>

          <div className="w-16 h-1 bg-white/40 mx-auto rounded-full mb-6" />

          <p className="font-sans font-light text-[#E2E8F0] text-sm sm:text-[17px] leading-relaxed max-w-2xl mx-auto">
            {pageSubheading}
          </p>
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━ CORE CATALOG STAGE ━━━━━━━━━━━━━━━━━━ */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 sm:-mt-24 relative z-20">
        
        {/* Upper Breadcrumb Navigation bar matches Apple styling */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 rounded-[24px] bg-white border border-slate-100 shadow-xl shadow-slate-100/50 mb-12 gap-4">
          <div className="flex items-center gap-1.5 font-mono text-[9.5px] tracking-wider text-slate-400 select-none">
            <span className="hover:text-slate-900 transition-colors cursor-pointer" onClick={onClose}>SATHISH MEDIA HOME</span>
            <span>/</span>
            <span className="hover:text-slate-900 transition-colors cursor-pointer" onClick={() => viewPage('hub')}>ARTS & STATIONERY</span>
            <span>/</span>
            <span className="text-slate-900 font-black uppercase">{pageTitle}</span>
          </div>

          {/* Quick Hub Navigation Toggles with modern caps */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => viewPage('hub')}
              className="px-4 py-2 text-[10px] font-mono font-bold tracking-wider uppercase border border-slate-200 bg-white hover:border-slate-400 rounded-xl cursor-pointer transition-all active:scale-95 text-slate-700"
            >
              HUB INVENTORY
            </button>
            <button
              onClick={() => viewPage(isArtPage ? 'stationery' : 'art')}
              className="px-4 py-2 text-[10px] font-mono font-bold tracking-wider uppercase border border-slate-200 bg-white hover:border-slate-400 rounded-xl cursor-pointer transition-all active:scale-95 text-slate-700"
            >
              {isArtPage ? 'STATIONERY COLLECTION' : 'ART COLLECTION'}
            </button>
          </div>
        </div>

        {/* ━━━━━━━━━━━━━━━━━━ GRID CATALOG ━━━━━━━━━━━━━━━━━━ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pageItems.map((item, index) => {
            const itemPrice = item.price || 25;
            const productToSubmit = {
              id: item.id,
              uniqueId: item.uniqueId,
              name: item.name,
              category: isArtPage ? 'Art Materials' : isStationeryPage ? 'Stationery Materials' : 'Craft Materials',
              subCategory: item.tag,
              price: itemPrice,
              image: item.image,
              description: item.description,
              rating: 5,
              popular: true
            };

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-slate-200 transition-all text-left flex flex-col justify-between"
              >
                
                {/* Product Media Container - Centered, with Padding & Maintain Aspect Ratio */}
                <div className="h-64 sm:h-72 p-6 relative overflow-hidden bg-white z-0 border-b border-slate-100/60 flex items-center justify-center">
                  <img 
                     src={item.image} 
                     alt={item.name} 
                     className="max-w-[85%] max-h-[85%] object-contain transition-transform duration-700 ease-out group-hover:scale-110 filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.06)]"
                     referrerPolicy="no-referrer"
                  />
                  
                  {/* Visual Glass Tag */}
                  <div className="absolute top-4 left-4 bg-slate-900/5 backdrop-blur-md border border-slate-900/10 rounded-xl px-2.5 py-1 text-[9px] font-mono font-black text-slate-800 tracking-wider shadow-sm uppercase">
                    {item.tag}
                  </div>
                </div>

                {/* Product Text Container */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-sans font-black text-xl sm:text-2xl text-slate-950 uppercase tracking-tight leading-none group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-pink-500 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                        {item.name}
                      </h3>
                      <span className="font-mono text-[9px] text-[#FF4E00] font-black uppercase tracking-widest">
                        {item.uniqueId}
                      </span>
                    </div>

                    <p className="font-sans text-slate-500 font-light text-[12.5px] sm:text-[13px] leading-relaxed mb-5">
                      {item.description}
                    </p>

                    {/* Premium Price Box with glassmorphism + gradient border */}
                    <div className="relative p-[1.5px] rounded-2xl bg-gradient-to-br from-orange-500 via-pink-500 to-rose-500 shadow-[0_4px_15px_rgba(244,114,182,0.06)] overflow-hidden mb-5">
                      <div className="bg-white/95 backdrop-blur-md rounded-[14px] px-4 py-3.5 flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">
                            Available Now
                          </span>
                          <span className="font-sans font-black text-2.5xl text-slate-950 tracking-tight leading-none">
                            ₹{itemPrice}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1 bg-emerald-50 border border-emerald-100/50 rounded-full px-2.5 py-1">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                          </span>
                          <span className="font-mono text-[8px] text-emerald-600 tracking-wide font-black uppercase">
                            In Stock
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Button Design Layout: Outlined Add Item & Gradient Add to Cart with Premium hover glow */}
                    <div className="flex gap-2.5 mt-5">
                      <button
                        onClick={() => {
                          if (onAddToCart) {
                            onAddToCart(productToSubmit);
                          }
                        }}
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-800 text-[10.5px] font-mono font-bold tracking-wider text-slate-800 uppercase transition-all duration-300 active:scale-95 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Item</span>
                      </button>

                      <button
                        onClick={() => {
                          if (onAddToCart) {
                            onAddToCart(productToSubmit);
                          }
                        }}
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-rose-500 hover:brightness-110 text-white font-mono text-[10.5px] font-black tracking-wider uppercase shadow-md shadow-pink-500/10 hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] active:scale-95 transition-all duration-300 relative overflow-hidden cursor-pointer"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                        {/* Shimmer Highlight */}
                        <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
                      </button>
                    </div>
                  </div>

                  {/* Aesthetic Specifications footer */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="font-sans text-[10px] font-medium text-slate-500 uppercase tracking-tight">STUDIO STANDARD</span>
                    </div>
                    <span className="font-mono text-[8.5px] uppercase tracking-wider text-slate-400">
                      SCD SPECIFIED
                    </span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* ━━━━━━━━━━━━━━━━━━ BRAND MOTTO SECTION ━━━━━━━━━━━━━━━━━━ */}
        <div className="mt-20 text-center max-w-xl mx-auto py-12 border-t border-slate-100">
          <Workflow className="w-6 h-6 mx-auto mb-4 text-[#FF4E05]/40" />
          <h4 className="font-sans font-black text-xs uppercase text-slate-950 tracking-widest mb-1.5">SATHISH DIGITAL MEDIA</h4>
          <p className="font-sans text-[11px] text-slate-400 font-light leading-relaxed">
            All catalogs are compiled on behalf of regional creative makers and students. Our goods representation does not constitute a sales offer or transactional portal.
          </p>
          
          <button 
            onClick={() => viewPage('hub')}
            className="mt-6 inline-flex items-center gap-1 px-4 py-2 rounded-full border border-slate-200 hover:border-slate-800 font-mono text-[10px] text-slate-800 font-bold tracking-wider uppercase transition-all whitespace-nowrap active:scale-95 bg-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO STATIONERY OVERVIEW</span>
          </button>
        </div>

      </div>

    </div>
  );
}
