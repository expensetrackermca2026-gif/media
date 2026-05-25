import { Film, ArrowUpRight, Github, Sparkles } from 'lucide-react';
import { CLIENT_LOGOS } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { title: 'HOME', target: '#hero' },
    { title: 'SERVICES', target: '#services' },
    { title: 'PRODUCTS', target: '#products' },
    { title: 'PORTFOLIO', target: '#portfolio' },
    { title: 'REVIEWS', target: '#reviews' },
    { title: 'CONTACT', target: '#contact' }
  ];

  const socialLinks = [
    { name: 'INSTAGRAM', url: 'https://www.instagram.com/sathishmedia?igsh=ZGo2Y2h0Zjh5azJx', icon: <ArrowUpRight className="w-3.5 h-3.5 text-[#be941c]" /> },
    { name: 'LINKEDIN', url: 'https://www.linkedin.com/in/sathishrajanm?utm_source=share_via&utm_content=profile&utm_medium=member_android', icon: <ArrowUpRight className="w-3.5 h-3.5 text-[#be941c]" /> },
    { name: 'YOUTUBE', url: 'https://youtube.com/@sathishmedia?si=qZbj140beodCdEj8', icon: <ArrowUpRight className="w-3.5 h-3.5 text-[#be941c]" /> },
    { name: 'WHATSAPP', url: 'https://wa.me/918762097098', icon: <ArrowUpRight className="w-3.5 h-3.5 text-[#be941c]" /> }
  ];

  return (
    <footer className="bg-bg-primary border-t border-border-primary px-6 pt-24 pb-12 relative overflow-hidden text-left select-none theme-transition">
      
      {/* Immersive Client Logo Reel banner */}
      <div className="max-w-7xl mx-auto border-b border-border-primary pb-16">
        <span className="font-mono text-[9px] text-text-secondary/50 font-bold block tracking-widest text-center uppercase mb-10">
          DELIVERED CINEMATIC EXCELLENCE FOR THE WORLD'S BEST
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 opacity-65 hover:opacity-95 transition-opacity duration-500">
          {CLIENT_LOGOS.map((name) => (
            <span
              key={name}
              className="font-sans font-black tracking-widest text-text-primary/80 text-base sm:text-lg select-none hover:text-[#be941c] transition-colors cursor-default"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mt-16 pb-16 border-b border-border-primary">
        
        {/* Logo and Tagline Col */}
        <div className="md:col-span-4 flex flex-col justify-between items-start gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF4E00]/20 via-[#ec4899]/30 to-[#8b5cf6]/20 border border-border-primary flex items-center justify-center">
              <Film className="w-4 h-4 text-text-primary" />
            </div>
            <div>
              <span className="font-mono text-[7px] text-[#be941c] font-bold block tracking-widest uppercase">PRODUCTION HOUSE</span>
              <span className="font-sans font-black tracking-widest text-text-primary text-base block mt-0.5 animate-pulse-slow">SATHISH MEDIA</span>
            </div>
          </div>
          
          <p className="text-text-secondary text-xs leading-relaxed font-sans font-light max-w-sm">
            Crafting striking visual languages for international brands. Combining bleeding-edge physical cameras and LED Volumes with fully integrated React and Tailwind framework code.
          </p>

          <div className="flex items-center gap-3 bg-bg-secondary border border-border-primary p-2 rounded-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#be941c]" />
            <span className="font-mono text-[8.5px] text-text-secondary tracking-wider font-bold">AWARDS COMMENDED AGENCY 2026</span>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-mono text-[9px] text-[#be941c] tracking-widest font-bold uppercase">
            STUDIO SITEMAP
          </h4>
          <ul className="space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.title}>
                <a
                  href={link.target}
                  className="font-sans text-xs text-text-secondary hover:text-[#be941c] flex items-center gap-1 transition-all duration-350 font-medium"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Studio Contacts info */}
        <div className="md:col-span-4 space-y-6 flex flex-col justify-between items-stretch">
          <div className="space-y-4">
            <h4 className="font-mono text-[9px] text-[#be941c] tracking-widest font-bold uppercase">
              REPRESENTATION CORNER
            </h4>
            <div className="space-y-2 text-xs font-sans">
              <p className="text-text-secondary font-light leading-relaxed">
                358/403, 1st Floor,<br />
                TVK Road, Ammapet,<br />
                Salem – 636003, Tamil Nadu, India.
              </p>
              <p className="text-text-secondary/70 font-mono tracking-wider mt-1.5 text-[10.5px]">
                Phone: <a href="tel:+918762097098" className="font-bold hover:text-[#be941c] transition-colors">+91 87620 97098</a>
              </p>
              <a href="mailto:sathishmedia4u@gmail.com" className="text-[#be941c] hover:text-[#a57f13] transition-colors font-mono tracking-wider font-semibold block mt-1">
                sathishmedia4u@gmail.com
              </a>
            </div>
          </div>

          {/* Social rails */}
          <div className="flex flex-wrap items-center gap-4">
            {socialLinks.map((soc) => (
              <a
                key={soc.name}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-wider text-text-secondary hover:text-[#be941c] transition-all duration-200"
              >
                <span>{soc.name}</span>
                {soc.icon}
              </a>
            ))}
          </div>

        </div>

      </div>

      {/* Extreme Bottom credentials and scroll back */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between mt-12 gap-6">
        <div className="text-center sm:text-left">
          <span className="font-mono text-[9px] text-text-secondary/40 tracking-widest">
            © 2026 SATHISH MEDIA PRODUCTIONS LTD. ALL RIGHTS RESERVED SECURELY.
          </span>
        </div>
        
        <button
          onClick={scrollToTop}
          className="px-4.5 py-2 bg-bg-secondary hover:bg-text-primary/5 border border-border-primary rounded-full font-mono text-[9px] tracking-widest font-semibold text-text-secondary hover:text-[#be941c] transition-all duration-300 cursor-pointer"
        >
          SCROLL TO TOP ▲
        </button>
      </div>

    </footer>
  );
}
