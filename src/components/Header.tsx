import { useState, useEffect } from 'react';
import { ShoppingBag, Shield, Film, Menu, X, Sun, Moon, ChevronDown, Printer, Compass, Sparkles, Film as FilmIcon, Megaphone, Crown, Instagram, Paintbrush } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onOpenExportModal: () => void;
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  currentView: 'home' | 'printing' | 'designing' | 'advertising' | 'events' | 'branding' | 'social' | 'stationery' | 'art-materials' | 'stationery-materials' | 'craft-materials';
  onNavigateView: (view: 'home' | 'printing' | 'designing' | 'advertising' | 'events' | 'branding' | 'social' | 'stationery' | 'art-materials' | 'stationery-materials' | 'craft-materials', targetSection?: string) => void;
}

export default function Header({
  cartItemCount,
  onOpenCart,
  onOpenExportModal,
  activeSection,
  theme,
  onToggleTheme,
  currentView,
  onNavigateView
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isStationeryDropdownOpen, setIsStationeryDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    onNavigateView('home', id);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'HOME', target: 'hero' },
    { label: 'ABOUT US', target: 'about' },
    { label: 'SERVICES', target: 'services', hasDropdown: true },
    { label: 'PRODUCTS', target: 'products' },
    { label: 'ARTS & STATIONERY', target: 'arts-stationery', hasStationeryDropdown: true },
    { label: 'PORTFOLIO', target: 'portfolio' },
    { label: 'REVIEWS', target: 'reviews' },
    { label: 'CONTACT', target: 'contact' }
  ];

  return (
    <>
      <header
        id="sathish-media-main-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 theme-transition ${
          isScrolled
            ? 'py-3.5 bg-bg-primary/90 backdrop-blur-md border-b border-border-primary shadow-2xl'
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Stunning Brand Logo matching image */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            {/* Rounded film container with subtle gradient border & glow */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF4E00]/20 via-[#ec4899]/30 to-[#8b5cf6]/20 border border-border-primary flex items-center justify-center relative shadow-[0_0_15px_rgba(236,72,153,0.15)] group-hover:scale-105 transition-all">
              <Film className="w-4 h-4 text-text-primary" />
            </div>
            
            <div className="text-left">
              <span className="font-mono text-[8px] text-[#be941c] font-bold block tracking-[0.25em] uppercase leading-none mb-1">
                PRODUCTION HOUSE
              </span>
              <span className="font-sans font-black tracking-[0.05em] text-text-primary text-base sm:text-lg block leading-none">
                SATHISH MEDIA
              </span>
            </div>
          </div>

          {/* Core Desktop Navigation links matches style perfectly */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-7 flex-nowrap shrink-0">
            {navItems.map((item) => (
              <div
                key={item.target}
                className="relative"
                onMouseEnter={() => {
                  if (item.hasDropdown) setIsServicesDropdownOpen(true);
                  if (item.hasStationeryDropdown) setIsStationeryDropdownOpen(true);
                }}
                onMouseLeave={() => {
                  if (item.hasDropdown) setIsServicesDropdownOpen(false);
                  if (item.hasStationeryDropdown) setIsStationeryDropdownOpen(false);
                }}
              >
                <button
                  id={`nav-link-${item.target}`}
                  onClick={() => scrollToSection(item.target)}
                  className={`font-mono text-[10px] tracking-[0.2em] uppercase transition-all hover:text-text-primary relative py-1.5 cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                    (activeSection === item.target && currentView === 'home') || 
                    (item.hasStationeryDropdown && ['stationery', 'art-materials', 'stationery-materials', 'craft-materials'].includes(currentView))
                      ? 'text-text-primary font-black' 
                      : 'text-text-secondary'
                  }`}
                >
                  {item.label}
                  {(item.hasDropdown || item.hasStationeryDropdown) && (
                    <ChevronDown className={`w-3 h-3 text-text-secondary transition-transform duration-300 ${
                      (item.hasDropdown && isServicesDropdownOpen) || (item.hasStationeryDropdown && isStationeryDropdownOpen) ? 'rotate-180' : ''
                    }`} />
                  )}
                  {activeSection === item.target && currentView === 'home' && (
                    <span className="absolute bottom-[-2px] left-0 w-full h-[1.5px] bg-gradient-to-r from-[#be941c] to-[#FF4E00]" />
                  )}
                  {item.hasDropdown && currentView === 'printing' && (
                    <span className="absolute bottom-[-2px] left-0 w-full h-[1.5px] bg-gradient-to-r from-purple-500 to-pink-500" />
                  )}
                  {item.hasStationeryDropdown && ['stationery', 'art-materials', 'stationery-materials', 'craft-materials'].includes(currentView) && (
                    <span className="absolute bottom-[-2px] left-0 w-full h-[1.5px] bg-gradient-to-r from-orange-500 to-pink-500" />
                  )}
                </button>

                {item.hasDropdown && (
                  <AnimatePresence>
                    {isServicesDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-bg-secondary/95 border border-border-primary rounded-2xl shadow-xl p-4 overflow-hidden z-50 text-left backdrop-blur-md"
                      >
                        <div className="space-y-1.5">
                          <button
                            onClick={() => {
                              onNavigateView('home', 'services');
                              setIsServicesDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold">
                              <Compass className="w-4 h-4" />
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-[#be941c] tracking-widest block uppercase font-bold">GENERAL SERVICES</span>
                              <span className="text-[11.5px] text-text-primary font-bold block mt-0.5 leading-none">Our Design Arsenal</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('designing');
                              setIsServicesDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-yellow-500/10 text-[#be941c] flex items-center justify-center font-bold">
                              <Sparkles className="w-4 h-4 text-orange-500 animate-pulse" />
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-orange-500 tracking-widest block uppercase font-bold">DESIGN STUDIO</span>
                              <span className="text-[11.5px] text-text-primary font-bold block mt-0.5 leading-none group-hover:underline">Designing</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('printing');
                              setIsServicesDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold">
                              <Printer className="w-4 h-4" />
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-purple-500 tracking-widest block uppercase font-bold">PREMIUM PRINTING</span>
                              <span className="text-[11.5px] text-[#be941c] font-black block mt-0.5 leading-none group-hover:underline">Sensory Print Catalog</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('advertising');
                              setIsServicesDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center font-bold">
                              <Megaphone className="w-4 h-4 animate-pulse" />
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-indigo-500 tracking-widest block uppercase font-bold">ADVERTISING</span>
                              <span className="text-[11.5px] text-text-primary font-bold block mt-0.5 leading-none group-hover:underline">Cultural Campaigns</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('events');
                              setIsServicesDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-600 flex items-center justify-center font-bold">
                              <Sparkles className="w-4 h-4 text-pink-500 animate-pulse" />
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-pink-500 tracking-widest block uppercase font-bold">EVENTS</span>
                              <span className="text-[11.5px] text-text-primary font-bold block mt-0.5 leading-none group-hover:underline">Luxury Events</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('branding');
                              setIsServicesDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-[#FF4E00]/10 text-[#FF4E00] flex items-center justify-center font-bold">
                              <Crown className="w-4 h-4 text-[#FF4E00] animate-pulse" />
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-[#FF4E00] tracking-widest block uppercase font-bold">BRANDING</span>
                              <span className="text-[11.5px] text-text-primary font-bold block mt-0.5 leading-none group-hover:underline">Branding Services</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('social');
                              setIsServicesDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-500 flex items-center justify-center font-bold">
                              <Instagram className="w-4 h-4 text-pink-500 animate-pulse" />
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-pink-500 tracking-widest block uppercase font-bold">SOCIAL MEDIA</span>
                              <span className="text-[11.5px] text-text-primary font-bold block mt-0.5 leading-none group-hover:underline">Social Media Production</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('stationery');
                              setIsServicesDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold">
                              <Paintbrush className="w-4 h-4 text-orange-500 animate-pulse" />
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-orange-500 tracking-widest block uppercase font-bold text-left">CREATIVE GOODS</span>
                              <span className="text-[11.5px] text-[#FF4E05] font-black block mt-0.5 leading-none group-hover:underline text-left">Arts & Stationery</span>
                            </div>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {item.hasStationeryDropdown && (
                  <AnimatePresence>
                    {isStationeryDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-bg-secondary/95 border border-border-primary rounded-2xl shadow-xl p-4 overflow-hidden z-50 text-left backdrop-blur-md"
                      >
                        <div className="space-y-1.5">
                          <button
                            onClick={() => {
                              onNavigateView('stationery');
                              setIsStationeryDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold">
                              <Paintbrush className="w-4 h-4 text-orange-500 animate-pulse" />
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-[#be941c] tracking-widest block uppercase font-bold text-left">COLLECTION HUB</span>
                              <span className="text-[11.5px] text-[#FF4E05] font-black block mt-0.5 leading-none group-hover:underline text-left">Arts & Stationery Overview</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('art-materials');
                              setIsStationeryDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-red-400/10 text-red-500 flex items-center justify-center font-bold">
                              <span className="text-sm">🎨</span>
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-red-500 tracking-widest block uppercase font-bold text-left">FINE TOOLS</span>
                              <span className="text-[11.5px] text-text-primary font-bold block mt-0.5 leading-none group-hover:underline text-left">Art Materials Page</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('stationery-materials');
                              setIsStationeryDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center font-bold">
                              <span className="text-sm">📚</span>
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-purple-500 tracking-widest block uppercase font-bold text-left">EXECUTIVE SYSTEMS</span>
                              <span className="text-[11.5px] text-text-primary font-bold block mt-0.5 leading-none group-hover:underline text-left">Stationery Materials Page</span>
                            </div>
                          </button>

                          <button
                            onClick={() => {
                              onNavigateView('craft-materials');
                              setIsStationeryDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-text-primary/5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="w-10 h-8 rounded-lg bg-pink-500/10 text-pink-500 flex items-center justify-center font-bold">
                              <span className="text-sm">🧵</span>
                            </div>
                            <div>
                              <span className="font-mono text-[9px] text-pink-500 tracking-widest block uppercase font-bold text-left">MAKER LAB</span>
                              <span className="text-[11.5px] text-text-primary font-bold block mt-0.5 leading-none group-hover:underline text-left">Craft Materials Page</span>
                            </div>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right Core Action Triggers and Utilities */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            
            {/* Cinematic Minimalist Shopping Basket */}
            <button
              id="shopping-bag-hud-trigger"
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full border border-border-primary bg-bg-secondary hover:bg-bg-primary text-text-secondary hover:text-text-primary transition-all duration-300 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-[#FF4E00] text-[8px] font-mono font-bold flex items-center justify-center border border-[#050505]">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Premium Theme Switcher Toggler with Glassmorphic Button style */}
            <button
              id="theme-switcher-toggle-desktop"
              onClick={onToggleTheme}
              className="p-2.5 rounded-full border border-border-primary bg-bg-secondary hover:bg-bg-primary text-text-secondary hover:text-text-primary transition-all duration-300 cursor-pointer flex items-center justify-center shadow-sm shadow-shadow-primary/5 active:scale-95"
              title={`Switch database layout to ${theme === 'dark' ? 'Light' : 'Dark'} scale`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#ffb703] transition-all transform hover:rotate-45" />
              ) : (
                <Moon className="w-4 h-4 text-[#8338ec] transition-all transform hover:-rotate-12" />
              )}
            </button>

            {/* Static Client Login full visual representation */}
            <button
              id="header-client-login-shortcut"
              className="px-5 py-2 rounded-full bg-text-primary text-bg-primary font-sans text-[10px] tracking-wider font-extrabold hover:opacity-90 active:scale-95 transition-all shadow-[0_5px_15px_var(--shadow-primary)] cursor-pointer"
            >
              CLIENT LOGIN
            </button>
          </div>

          {/* Mobile HUD Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            {/* Mobile Theme Switch Button */}
            <button
              onClick={onToggleTheme}
              className="p-2.5 rounded-full border border-border-primary bg-bg-secondary text-text-secondary"
              title="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[#ffb703]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#8338ec]" />
              )}
            </button>

            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-full border border-border-primary bg-bg-secondary text-text-secondary"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-3.5 h-3.5 rounded-full bg-[#FF4E00] text-[7px] font-mono flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md bg-bg-secondary text-text-secondary hover:text-text-primary border border-border-primary"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Slide-out Mobile Header Tray */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-bg-primary/98 flex flex-col px-8 border-b border-border-primary lg:hidden theme-transition overflow-y-auto">
          <div className="space-y-6 flex flex-col items-start mt-20 mb-8 w-full">
            {navItems.map((item) => (
              <div key={item.target} className="w-full text-left">
                {item.hasDropdown ? (
                  <div className="space-y-2 border-l-2 border-slate-200 pl-4 py-1">
                    <span className="font-mono text-[8px] text-[#be941c] uppercase tracking-widest block font-extrabold">SERVICES</span>
                    <button
                      onClick={() => {
                        scrollToSection('services');
                        setMobileMenuOpen(false);
                      }}
                      className="text-2xl font-sans tracking-widest text-text-secondary hover:text-text-primary font-light text-left block leading-tight py-1 cursor-pointer"
                    >
                      OVERVIEW
                    </button>
                    <button
                      onClick={() => {
                        onNavigateView('printing');
                        setMobileMenuOpen(false);
                      }}
                      className="text-2xl font-sans tracking-widest text-purple-500 hover:text-purple-600 font-normal text-left block leading-tight py-1 cursor-pointer"
                    >
                      PRINTING SERVICES
                    </button>
                    <button
                      onClick={() => {
                        onNavigateView('designing');
                        setMobileMenuOpen(false);
                      }}
                      className="text-2xl font-sans tracking-widest text-[#be941c] hover:text-amber-600 font-normal text-left block leading-tight py-1 cursor-pointer"
                    >
                      DESIGNING SERVICES
                    </button>
                    <button
                      onClick={() => {
                        onNavigateView('advertising');
                        setMobileMenuOpen(false);
                      }}
                      className="text-2xl font-sans tracking-widest text-indigo-500 hover:text-indigo-600 font-normal text-left block leading-tight py-1 cursor-pointer"
                    >
                      ADVERTISING SERVICES
                    </button>
                    <button
                      onClick={() => {
                        onNavigateView('events');
                        setMobileMenuOpen(false);
                      }}
                      className="text-2xl font-sans tracking-widest text-pink-500 hover:text-pink-600 font-normal text-left block leading-tight py-1 cursor-pointer"
                    >
                      EVENT SERVICES
                    </button>
                    <button
                      onClick={() => {
                        onNavigateView('branding');
                        setMobileMenuOpen(false);
                      }}
                      className="text-2xl font-sans tracking-widest text-[#FF4E00] hover:text-[#d04000] font-normal text-left block leading-tight py-1 cursor-pointer"
                    >
                      BRANDING SERVICES
                    </button>
                    <button
                      onClick={() => {
                        onNavigateView('social');
                        setMobileMenuOpen(false);
                      }}
                      className="text-2xl font-sans tracking-widest text-pink-500 hover:text-pink-600 font-normal text-left block leading-tight py-1 cursor-pointer"
                    >
                      SOCIAL MEDIA PRODUCTION
                    </button>
                    <div className="pt-2 border-t border-dashed border-slate-200/40 w-full pl-2">
                      <span className="font-mono text-[9px] text-[#be941c] uppercase tracking-widest block font-extrabold mb-1">ARTS & STATIONERY</span>
                      <button
                        onClick={() => {
                          onNavigateView('stationery');
                          setMobileMenuOpen(false);
                        }}
                        className="text-lg font-sans tracking-widest text-[#FF4E05] hover:text-orange-600 font-normal text-left block leading-tight py-1 cursor-pointer"
                      >
                        OVERVIEW HUB
                      </button>
                      <button
                        onClick={() => {
                          onNavigateView('art-materials');
                          setMobileMenuOpen(false);
                        }}
                        className="text-lg font-sans tracking-widest text-text-secondary hover:text-text-primary font-normal text-left block leading-tight py-1 cursor-pointer"
                      >
                        🎨 ART MATERIALS
                      </button>
                      <button
                        onClick={() => {
                          onNavigateView('stationery-materials');
                          setMobileMenuOpen(false);
                        }}
                        className="text-lg font-sans tracking-widest text-text-secondary hover:text-text-primary font-normal text-left block leading-tight py-1 cursor-pointer"
                      >
                        📚 STATIONERY MATERIALS
                      </button>
                      <button
                        onClick={() => {
                          onNavigateView('craft-materials');
                          setMobileMenuOpen(false);
                        }}
                        className="text-lg font-sans tracking-widest text-text-secondary hover:text-text-primary font-normal text-left block leading-tight py-1 cursor-pointer animate-pulse"
                      >
                        🧵 CRAFT MATERIALS
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => scrollToSection(item.target)}
                    className="text-2xl font-sans tracking-widest text-text-secondary hover:text-text-primary font-light text-left whitespace-nowrap cursor-pointer"
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}

            <div className="pt-8 border-t border-border-primary w-full space-y-4 text-left">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="flex items-center gap-2 text-text-secondary font-mono text-xs tracking-widest"
              >
                <ShoppingBag className="w-4 h-4 text-[#FF4E00]" />
                PRODUCTION SLATE
              </button>
              
              <div className="pt-2 flex flex-col gap-4 w-full">
                {/* Mobile tray theme switch prompt */}
                <button
                  onClick={onToggleTheme}
                  className="flex items-center gap-3 px-6 py-3 rounded-full border border-border-primary bg-bg-secondary text-text-primary font-mono text-xs tracking-widest"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-4 h-4 text-[#ffb703]" />
                      SWITCH TO LIGHT MODE
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-[#8338ec]" />
                      SWITCH TO DARK MODE
                    </>
                  )}
                </button>

                <button className="px-6 py-3 rounded-full bg-text-primary text-bg-primary font-sans text-xs font-bold tracking-widest w-full border border-border-primary">
                  CLIENT LOGIN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
