import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Users, Star, Target, Film, Clapperboard, Camera, Award, Command, Quote, Sparkles } from 'lucide-react';

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  // Stats values state
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [experience, setExperience] = useState(0);
  const [reach, setReach] = useState(0);

  // Mouse position tracking for luxury parallax effect
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      // Relative offset from center of section (-1 to 1)
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMousePos({ x, y });
    };

    const sectionEl = sectionRef.current;
    if (sectionEl) {
      window.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Intersection Observer to trigger real-time statistics count-up
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.15 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Real-time stats count-up animation loops
  useEffect(() => {
    if (!isInView) return;

    // Count Projects up to 2500
    const projDuration = 1800; // ms
    const projSteps = 50;
    const projStepVal = Math.ceil(2500 / projSteps);
    let currentProj = 0;
    const projTimer = setInterval(() => {
      currentProj += projStepVal;
      if (currentProj >= 2500) {
        setProjects(2500);
        clearInterval(projTimer);
      } else {
        setProjects(currentProj);
      }
    }, projDuration / projSteps);

    // Count Clients up to 2000
    const clientSteps = 50;
    const clientStepVal = Math.ceil(2000 / clientSteps);
    let currentClients = 0;
    const clientTimer = setInterval(() => {
      currentClients += clientStepVal;
      if (currentClients >= 2000) {
        setClients(2000);
        clearInterval(clientTimer);
      } else {
        setClients(currentClients);
      }
    }, projDuration / clientSteps);

    // Count Years up to 25
    let currentExp = 0;
    const expTimer = setInterval(() => {
      currentExp += 1;
      if (currentExp >= 25) {
        setExperience(25);
        clearInterval(expTimer);
      } else {
        setExperience(currentExp);
      }
    }, projDuration / 25);

    // Count Reach up to 10
    let currentReach = 0;
    const reachTimer = setInterval(() => {
      currentReach += 1;
      if (currentReach >= 10) {
        setReach(10);
        clearInterval(reachTimer);
      } else {
        setReach(currentReach);
      }
    }, projDuration / 10);

    return () => {
      clearInterval(projTimer);
      clearInterval(clientTimer);
      clearInterval(expTimer);
      clearInterval(reachTimer);
    };
  }, [isInView]);

  // Statistics cards dictionary
  const statsInfo = [
    {
      value: `${projects.toLocaleString()}+`,
      label: 'PROJECTS COMPLETED',
      icon: <VideoCameraIcon className="w-5 h-5 text-orange-500" />,
      desc: 'Cinematic ad campaigns, state visual features, global launches.',
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]',
      gradientBorder: 'from-orange-500/30 via-pink-500/10 to-transparent'
    },
    {
      value: `${clients.toLocaleString()}+`,
      label: 'HAPPY CLIENTS',
      icon: <Users className="w-5 h-5 text-pink-500" />,
      desc: 'Retained elite brands, enterprise leaders, and corporate setups.',
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(236,72,153,0.25)]',
      gradientBorder: 'from-pink-500/30 via-purple-500/10 to-transparent'
    },
    {
      value: `${experience}+`,
      label: 'YEARS IN PRODUCTION',
      icon: <Award className="w-5 h-5 text-purple-400" />,
      desc: 'Pioneering media excellence across layout, photography, & print standard.',
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]',
      gradientBorder: 'from-purple-500/30 via-orange-500/10 to-transparent'
    },
    {
      value: `${reach}M+`,
      label: 'CAMPAIGN REACH',
      icon: <Target className="w-5 h-5 text-indigo-400" />,
      desc: 'Viral brand impact loops & cross-channel narrative media assets.',
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(79,70,229,0.25)]',
      gradientBorder: 'from-indigo-500/30 via-pink-500/10 to-transparent'
    }
  ];

  // Particle list positions & movement metrics
  const particles = [
    { size: 4, left: '10%', top: '20%', duration: 15, delay: 0 },
    { size: 6, left: '25%', top: '45%', duration: 22, delay: 1 },
    { size: 3, left: '40%', top: '15%', duration: 12, delay: 3 },
    { size: 5, left: '65%', top: '70%', duration: 18, delay: 0.5 },
    { size: 6, left: '80%', top: '30%', duration: 25, delay: 2 },
    { size: 4, left: '15%', top: '75%', duration: 14, delay: 4 },
    { size: 5, left: '50%', top: '85%', duration: 20, delay: 1.5 },
    { size: 3, left: '85%', top: '60%', duration: 16, delay: 5 },
    { size: 7, left: '30%', top: '80%', duration: 28, delay: 2.2 },
    { size: 4, left: '75%', top: '15%', duration: 19, delay: 0.8 }
  ];

  return (
    <section 
      id="philosophy"
      ref={sectionRef}
      className="relative bg-black text-white py-28 px-4 sm:px-6 md:px-8 overflow-hidden scroll-mt-24 select-none border-b border-white/[0.08]"
    >
      
      {/* ━━━━━━━━━━━━━━━━━━ BACKGROUND CINEMATIC LAYER ━━━━━━━━━━━━━━━━━━ */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1920&q=80" 
          alt="Cinematic stage & camera production design" 
          className="w-full h-full object-cover opacity-25 filter brightness-[0.35] contrast-[1.1] scale-105 transition-transform duration-1000"
          style={{
            transform: `scale(1.08) translate(${mousePos.x * -12}px, ${mousePos.y * -12}px)`
          }}
          referrerPolicy="no-referrer"
        />
        {/* Real-time colorized studio light flares overlays */}
        <div 
          className="absolute inset-0 bg-radial-gradient from-orange-500/10 via-transparent to-transparent opacity-65 pointer-events-none transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mousePos.x * 25}px, ${mousePos.y * 25}px)`
          }}
        />
        <div 
          className="absolute inset-0 bg-radial-gradient from-blue-500/5 via-transparent to-transparent opacity-50 pointer-events-none transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mousePos.x * -35}px, ${mousePos.y * -35}px)`
          }}
        />
        
        {/* Soft Glass Reflections & Dark Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/85 to-black pointer-events-none" />
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black via-black/60 to-transparent pointer-events-none hidden lg:block" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black via-black/60 to-transparent pointer-events-none hidden lg:block" />
      </div>

      {/* ━━━━━━━━━━━━━━━━━━ FLOATING LIGHT DUST PARTICLES ━━━━━━━━━━━━━━━━━━ */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {particles.map((p, idx) => (
          <motion.div
            key={idx}
            className="absolute bg-white rounded-full opacity-30 shadow-[0_0_10px_rgba(255,255,255,0.4)]"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.top
            }}
            animate={{
              y: [0, -45, 0],
              x: [0, 25, 0],
              opacity: [0.1, 0.5, 0.1],
              scale: [0.9, 1.25, 0.9]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        
        {/* ━━━━━━━━━━━━━━━━━━ MAIN CONTROLLER GRID ━━━━━━━━━━━━━━━━━━ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center mb-16 sm:mb-24">
          
          {/* LEFT SIDE CONTENT - Media branding focus */}
          <div className="lg:col-span-5 text-left flex flex-col items-start">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/[0.04] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <Film className="w-3.5 h-3.5 text-[#FF4E05]" />
              <span className="font-mono text-[9px] tracking-[0.25em] font-black uppercase text-[#FF4E05]">
                SATHISH DIGITAL MEDIA
              </span>
            </div>

            <h2 className="font-sans font-black text-4.5xl sm:text-6xl tracking-tight leading-[0.98] uppercase mb-6 drop-shadow-md">
              SOME <br />
              <span className="bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-500 bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(236,72,153,0.15)]">
                INTERESTING
              </span> <br />
              FACTS
            </h2>

            {/* Dynamic expanding animated line below heading */}
            <div className="relative w-28 h-[3px] bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 rounded-full mb-8 overflow-hidden">
              <motion.div 
                className="absolute inset-0 bg-white"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <p className="font-sans font-light text-slate-300 text-sm sm:text-[15px] leading-relaxed max-w-md">
              We create cinematic visual experiences that blend storytelling, branding, technology, and creative production. We don’t just capture events; we engineer legendary landmarks.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <div className="flex items-center gap-2 bg-white/[0.02] border border-white/[0.05] rounded-xl px-4 py-2">
                <Clapperboard className="w-4 h-4 text-orange-500" />
                <span className="font-mono text-[8px] sm:text-[9.5px] uppercase tracking-wider text-slate-300">RED CODENAME SETUP</span>
              </div>
              <div className="flex items-center gap-2 bg-white/[0.02] border border-white/[0.05] rounded-xl px-4 py-2">
                <Camera className="w-4 h-4 text-pink-400" />
                <span className="font-mono text-[8px] sm:text-[9.5px] uppercase tracking-wider text-slate-300">8K ANAMORPHIC VOLUME</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE CONTENT - Luxury Stats Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full relative">
            
            {/* Ambient luxury light cone backing the cards */}
            <div className="absolute -inset-10 bg-gradient-to-tr from-[#FF4E05]/[0.02] via-[#EC4899]/[0.02] to-transparent rounded-[50px] blur-3xl pointer-events-none" />

            {statsInfo.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative bg-white/[0.02] backdrop-blur-xl rounded-[28px] border border-white/[0.06] hover:border-white/[0.15] p-8 flex flex-col justify-between aspect-[1.12] transition-all duration-300 overflow-hidden shadow-2xl shadow-black/80 cursor-pointer"
              >
                
                {/* Floating modern glass reflecting highlights */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.015] to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradientBorder} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                {/* Card Icon Header with elegant outer wrap */}
                <div className="flex justify-between items-center mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center transition-transform duration-300 group-hover:rotate-6">
                    {stat.icon}
                  </div>
                  <span className="font-mono text-[9px] text-white/30 tracking-widest font-black uppercase">
                    ID: SDM-0{idx + 1}
                  </span>
                </div>

                {/* Stat Display with Count and Label */}
                <div className="align-bottom mt-auto">
                  <h3 className="font-sans font-black text-4.5xl sm:text-5xl text-white tracking-tight leading-none mb-1.5 transition-all duration-500 bg-gradient-to-r from-[#FF4E05] via-pink-500 to-purple-500 bg-clip-text group-hover:text-transparent">
                    {stat.value}
                  </h3>
                  <h4 className="font-mono text-[9.5px] text-white/70 tracking-widest font-extrabold uppercase leading-tight mb-2">
                    {stat.label}
                  </h4>
                  <p className="font-sans font-light text-slate-400 text-xs sm:text-[12.5px] leading-normal opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-[80px] transition-all duration-500 overflow-hidden">
                    {stat.desc}
                  </p>
                </div>

                {/* Micro corner lines accent */}
                <div className="absolute top-0 right-0 w-3 h-[1px] bg-white/20" />
                <div className="absolute top-0 right-0 h-3 w-[1px] bg-white/20" />
                <div className="absolute bottom-0 left-0 w-3 h-[1px] bg-white/20" />
                <div className="absolute bottom-0 left-0 h-3 w-[1px] bg-white/20" />

                {/* Neon shadow pulse tracker under lay */}
                <div className={`absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none ${stat.glowColor}`} />
              </motion.div>
            ))}
          </div>

        </div>

        {/* ━━━━━━━━━━━━━━━━━━ BOTTOM QUOTE SECTION ━━━━━━━━━━━━━━━━━━ */}
        <div className="relative pt-16 border-t border-white/[0.08] max-w-4xl mx-auto flex flex-col items-center">
          
          <div className="absolute -top-6 bg-black px-4 flex items-center justify-center">
            <Quote className="w-10 h-10 text-[#FF4E05]/45 scale-x-[-1]" />
          </div>

          <p className="font-sans text-xl sm:text-2.5xl leading-relaxed italic text-slate-100 text-center font-extralight max-w-3xl mb-6">
            “Creativity is not just design — it is visual storytelling engineered to leave impact.”
          </p>

          <div className="flex items-center gap-3">
            <span className="w-6 h-[1px] bg-white/40" />
            <h5 className="font-mono text-[#FF4E05] text-[10px] tracking-[0.2em] font-black uppercase">
              SATHISH DIGITAL MEDIA PRODUCTION
            </h5>
            <span className="w-6 h-[1px] bg-white/40" />
          </div>
        </div>

      </div>

    </section>
  );
}

// Inline SVG representation to avoid import complexities
function VideoCameraIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="m22 8-6 4 6 4V8Z"/>
      <rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>
    </svg>
  );
}
