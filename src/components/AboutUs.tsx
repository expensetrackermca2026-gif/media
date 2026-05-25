import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Compass, Shapes, Film, Sparkles, CheckCircle2 } from 'lucide-react';

interface SliderImage {
  url: string;
  title: string;
  caption: string;
}

const SLIDER_IMAGES: SliderImage[] = [
  {
    url: 'https://images.unsplash.com/photo-1541462608141-2ff030a64e22?auto=format&fit=crop&w=1200&q=80',
    title: 'Branding Sketches',
    caption: 'Transforming napkin plots into scalable vector assets.'
  },
  {
    url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    title: 'Creative Workspace',
    caption: 'Interlocking design intelligence, strategy, and foley rooms.'
  },
  {
    url: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&w=1200&q=80',
    title: 'Stationery Mockups',
    caption: 'Aesthetic ink-and-substrate textures ready for curation.'
  },
  {
    url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
    title: 'Cinematic Workspaces',
    caption: '4K editing blocks and color-calibrated grade monitors.'
  },
  {
    url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
    title: 'Artistic Visuals',
    caption: 'Subverting digital standards with fine-art analog methodologies.'
  }
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'IDEA & STRATEGY',
    description: 'We outline narrative plots, align target audience parameters, and draft clean blueprinted strategies before single lenses spin or pens draw.',
    badge: 'STAGE: LAUNCH',
    color: 'from-amber-500/20 to-orange-500/10'
  },
  {
    num: '02',
    title: 'DESIGN & CREATE',
    description: 'Our studios build custom vector geometry, interactive prototypes, and modular storyboard assets that speak in world-class brand patterns.',
    badge: 'STAGE: ITERATE',
    color: 'from-pink-500/20 to-rose-500/10'
  },
  {
    num: '03',
    title: 'BUILD & EXECUTE',
    description: 'We power up Red V-Raptor camera rigs, direct high-density sets, and configure premium materials for print execution with pixel accuracy.',
    badge: 'STAGE: MANIFEST',
    color: 'from-indigo-500/20 to-purple-500/10'
  },
  {
    num: '04',
    title: 'DELIVER & GROW',
    description: 'We orchestrate launches, analyze dynamic interaction funnels, and solidify your dominant stance. Absolute market elevation achieved.',
    badge: 'STAGE: DOMINATE',
    color: 'from-emerald-500/20 to-teal-500/10'
  }
];

export default function AboutUs() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);

  useEffect(() => {
    if (sliderPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [sliderPaused]);

  return (
    <section id="about" className="bg-bg-primary border-b border-border-primary text-text-primary scroll-mt-24 theme-transition">
      
      {/* 1. Main Welcome Section */}
      <div className="max-w-7xl mx-auto px-6 py-24 sm:py-28 relative">
        <div className="absolute top-[10%] left-[5%] w-[380px] h-[380px] bg-[#be941c]/[0.02] blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] bg-[#FF4E00]/[0.02] blur-[150px] rounded-full pointer-events-none" />

        {/* Section Header */}
        <div className="mb-14 text-left">
          <span className="font-mono text-[9px] text-[#be941c] tracking-[0.3em] font-extrabold uppercase block mb-3.5">
            AGENCY DISCOVERY
          </span>
          <h2 className="font-sans font-black text-4xl sm:text-5xl tracking-tight leading-none text-text-primary uppercase">
            WHO WE ARE
          </h2>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-[#be941c] to-[#FF4E00] mt-4" />
        </div>

        {/* Split Grid Inspired by the Reference Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* LEFT SIDE: Large creative branding/art image slider */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div 
              className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] xl:aspect-[16/11] rounded-2xl border border-border-primary bg-bg-secondary overflow-hidden shadow-2xl group flex flex-col justify-end"
              onMouseEnter={() => setSliderPaused(true)}
              onMouseLeave={() => setSliderPaused(false)}
            >
              {/* Slides */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
                  transition={{ duration: 0.85, ease: 'easeOut' }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img 
                    src={SLIDER_IMAGES[currentIndex].url} 
                    alt={SLIDER_IMAGES[currentIndex].title}
                    className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700 select-none"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Dynamic Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent pointer-events-none z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/40 via-transparent to-bg-primary/40 pointer-events-none z-10" />

              {/* Slider captions overlay in responsive HUD */}
              <div className="relative p-6 sm:p-8 z-20 text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-primary/80 backdrop-blur-md border border-border-primary mb-3">
                  <Sparkles className="w-3 h-3 text-[#be941c] animate-pulse" />
                  <span className="font-mono text-[8.5px] uppercase font-extrabold tracking-widest text-[#be941c]">
                    {SLIDER_IMAGES[currentIndex].title}
                  </span>
                </div>
                <h4 className="font-sans font-black text-lg sm:text-xl text-text-primary tracking-tight leading-tight uppercase">
                  {SLIDER_IMAGES[currentIndex].caption}
                </h4>
              </div>

              {/* Slider Manual Controllers & Indicators */}
              <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
                {SLIDER_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setSliderPaused(true);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? 'w-5 bg-[#be941c]' : 'w-1.5 bg-text-secondary/40 hover:bg-text-secondary'
                    }`}
                    title={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Sub-slider details rail */}
            <div className="flex justify-between items-center mt-4 px-1 text-[8.5px] font-mono text-text-secondary/60">
              <span className="tracking-[0.15em]">SATHISH MEDIA DIRECT ARCHIVES</span>
              <span>{String(currentIndex + 1).padStart(2, '0')} / {String(SLIDER_IMAGES.length).padStart(2, '0')}</span>
            </div>
          </div>

          {/* RIGHT SIDE: Narrative split information columns */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-bg-secondary rounded-sm border border-border-primary">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-mono text-[9px] text-text-primary/70 font-bold tracking-widest uppercase">
                  ACTIVE STUDIO
                </span>
              </div>

              <h3 className="font-sans font-extrabold text-2xl sm:text-[38px] leading-[1.1] tracking-tight uppercase text-text-primary">
                WELCOME, WE ARE <br />
                <span className="bg-gradient-to-r from-amber-500 via-[#be941c] to-[#FF4E00] bg-clip-text text-transparent">
                  SATHISH MEDIA
                </span>
              </h3>

              {/* Subtle line separator */}
              <div className="w-full h-[1px] bg-border-primary/60" />

              {/* Subtitle segment */}
              <p className="font-sans text-text-primary/95 text-sm sm:text-base font-semibold leading-relaxed">
                "Sathish Media is a full-service creative media production house focused on branding, filmmaking, photography, digital marketing, printing solutions, and immersive visual storytelling."
              </p>

              {/* Paragraphs */}
              <div className="space-y-4 font-sans text-text-secondary text-xs sm:text-sm font-light leading-relaxed">
                <p>
                  We combine cinematic creativity, strategic branding, and modern digital experiences to help businesses stand out with powerful visual identities and unforgettable audience engagement.
                </p>
                <p>
                  From concept development to execution, we craft innovative media experiences that transform ideas into impactful brand stories.
                </p>
              </div>

              {/* Bulleted agency attributes / core highlights */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border-primary/45 font-mono text-[9px] tracking-wide text-text-primary/80 uppercase">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Cinematic Storytelling</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Custom Design Systems</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Immersive Print Studio</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Sublime Brand Activations</span>
                </div>
              </div>

              {/* Discover Project CTA */}
              <div className="pt-6">
                <button
                  onClick={() => {
                    const el = document.getElementById('portfolio');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-3 px-6 py-3 border border-border-primary bg-bg-secondary hover:bg-bg-primary transition-all rounded-full font-sans text-[10px] tracking-widest font-black uppercase text-[#be941c] hover:text-[#FF4E00] group cursor-pointer"
                >
                  DISCOVER COMPLETED PROJECTS
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* 2. Process / Timeline Section */}
      <div id="our-process" className="bg-[#050505] border-t border-border-primary py-24 px-6 relative overflow-hidden">
        {/* Subtle mesh background and glowing indicator */}
        <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] bg-orange-500/[0.015] blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto">
          {/* Section title */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <span className="font-mono text-[9px] text-[#FF4E00] tracking-[0.25em] font-extrabold uppercase block mb-3 text-left">
                INTELLIGENT TIMELINE
              </span>
              <h3 className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight uppercase text-left">
                OUR PROCESS
              </h3>
            </div>
            <p className="text-white/50 max-w-sm font-sans font-light text-xs sm:text-sm leading-relaxed text-left">
              From creative concept scripts to fully scaled delivery nodes, we maintain an uncompromising standard of execution at every milestone.
            </p>
          </div>

          {/* Grid layout of 4 steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group relative bg-[#0A0A0A] hover:bg-[#0E0E0E] rounded-2xl border border-white/5 hover:border-[#be941c]/30 p-8 flex flex-col justify-between text-left aspect-[4/5] sm:aspect-[4/3] md:aspect-[4/5.2] lg:aspect-[4/5.5] xl:aspect-[4/5] overflow-hidden transition-all duration-300"
              >
                {/* Large Background Numbers */}
                <div className="absolute -right-2 -top-6 text-[120px] font-sans font-black text-white/[0.015] font-extrabold group-hover:text-white/[0.03] select-none transition-colors duration-500">
                  {step.num}
                </div>

                {/* Ambient corner highlights on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                {/* step tag */}
                <span className="font-mono text-[8px] text-[#FF4E00] tracking-widest block uppercase font-bold mb-6">
                  {step.badge}
                </span>

                {/* Body elements */}
                <div className="mt-auto space-y-3 relative z-10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-white/40 block">
                      ST.{step.num}
                    </span>
                    <div className="w-6 h-[1px] bg-white/20" />
                  </div>
                  <h4 className="font-sans font-extrabold text-lg text-white tracking-tight uppercase">
                    {step.title}
                  </h4>
                  <p className="text-white/60 font-sans font-light text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Minimal line transition graphic */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#be941c] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
