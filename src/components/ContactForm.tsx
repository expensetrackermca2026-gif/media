import React, { useState } from 'react';
import { Mail, Phone, MapPin, Check, Send, Instagram, Linkedin, Youtube, MessageSquare, ExternalLink, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Cinematic Production',
    brief: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-white/90 px-6 relative overflow-hidden scroll-mt-24 text-left border-t border-slate-100 theme-transition">
      
      {/* Visual Ambient Flourishes */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[-10%] w-[600px] h-[600px] bg-slate-100 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[650px] h-[650px] bg-amber-50/60 rounded-full blur-[140px]" />
        <div className="absolute top-[40%] left-[20%] w-[400px] h-[400px] bg-sky-50 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Header Section */}
        <div className="text-center md:text-left mb-16 select-none max-w-3xl">
          <span className="font-mono text-[9px] text-[#FF4E05] tracking-[0.3em] font-extrabold block uppercase mb-3">
            SECURE YOUR MEDIA PARTNERSHIP // 2026 EDITION
          </span>
          <h2 className="font-sans font-black text-3.5xl sm:text-5xl lg:text-5.5xl text-slate-900 tracking-tight leading-none uppercase">
            LET'S SHAPE <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent italic">SOMETHING LEGENDARY</span>
          </h2>
          <p className="mt-4 text-slate-500 font-sans font-light text-sm sm:text-base leading-relaxed max-w-2xl">
            Have a project blueprint, brand campaign, or grand celebration in mind? Connect with Sathish Media Art & Events. Our premium production unit takes you from initial script concept to viral 4K execution.
          </p>
        </div>

        {/* 3-Column Layout: Left (Details Card), Center (Interactive Form), Right (Maps Canvas & Live Contact) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* COLUMN 1: Real Contact Info Cards (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="bg-white/80 backdrop-blur-md border border-slate-100 p-6 rounded-[24px] shadow-[0_15px_40px_rgba(0,0,0,0.015)] space-y-4">
                <span className="font-mono text-[8px] text-slate-400 font-bold tracking-widest block uppercase border-b border-slate-100 pb-2">
                  HEADQUARTERS OFFICE
                </span>
                
                {/* Business Name */}
                <div className="space-y-1">
                  <span className="font-sans font-black text-lg text-slate-900 tracking-tight uppercase block leading-none">
                    SATHISH MEDIA ART & EVENTS
                  </span>
                  <span className="font-mono text-[7px] text-[#FF4E05] tracking-widest uppercase font-bold block">
                    REGISTERED PRODUCTION HOUSE
                  </span>
                </div>

                {/* Real Address Card */}
                <div className="flex gap-3 pt-2">
                  <div className="w-8.5 h-8.5 rounded-lg border border-slate-100 bg-slate-50/50 flex items-center justify-center text-slate-500 shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-slate-705" />
                  </div>
                  <div>
                    <span className="font-mono text-[7px] text-slate-400 font-bold tracking-wider block uppercase leading-none mb-1">PHYSICAL COORDINATES</span>
                    <p className="font-sans text-[11.5px] font-normal leading-relaxed text-slate-700">
                      358/403, 1st Floor,<br />
                      TVK Road, Ammapet,<br />
                      Salem – 636003,<br />
                      Tamil Nadu, India
                    </p>
                  </div>
                </div>

                {/* Real Phone Card */}
                <div className="flex gap-3 pt-1">
                  <div className="w-8.5 h-8.5 rounded-lg border border-slate-100 bg-slate-50/50 flex items-center justify-center text-slate-500 shrink-0">
                    <Phone className="w-3.5 h-3.5 text-slate-705" />
                  </div>
                  <div>
                    <span className="font-mono text-[7px] text-slate-400 font-bold tracking-wider block uppercase leading-none mb-1">DIRECT TRANSMISSION LINE</span>
                    <a 
                      href="tel:+918762097098"
                      className="font-sans font-bold text-[12.5px] text-slate-900 hover:text-[#FF4E05] transition-colors block"
                    >
                      +91 87620 97098
                    </a>
                  </div>
                </div>

                {/* Real Email Card */}
                <div className="flex gap-3 pt-1">
                  <div className="w-8.5 h-8.5 rounded-lg border border-slate-100 bg-slate-50/50 flex items-center justify-center text-slate-500 shrink-0">
                    <Mail className="w-3.5 h-3.5 text-slate-710" />
                  </div>
                  <div>
                    <span className="font-mono text-[7px] text-slate-400 font-bold tracking-wider block uppercase leading-none mb-1">MAIL PIXEL COORDINATES</span>
                    <a 
                      href="mailto:sathishmedia4u@gmail.com"
                      className="font-sans font-bold text-[12.5px] text-slate-900 hover:text-[#FF4E05] transition-colors block break-all"
                    >
                      sathishmedia4u@gmail.com
                    </a>
                  </div>
                </div>

              </div>

              {/* Dedicated Premium Socials Card with High Contrast */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-[24px] text-white shadow-xl space-y-4">
                <span className="font-mono text-[8px] text-slate-400 font-bold tracking-widest block uppercase border-b border-slate-800 pb-2">
                  SOCIAL ALG-CHANNELS
                </span>

                <div className="grid grid-cols-2 gap-2.5">
                  
                  {/* Instagram Button */}
                  <a 
                    href="https://www.instagram.com/sathishmedia?igsh=ZGo2Y2h0Zjh5azJx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.05] hover:bg-white/[0.08] hover:border-pink-500/35 transition-all group select-none"
                  >
                    <Instagram className="w-3.5 h-3.5 text-pink-500 group-hover:scale-110 transition-transform" />
                    <span className="font-sans text-[10.5px] font-bold text-slate-200 group-hover:text-pink-400 transition-colors">INSTAGRAM</span>
                  </a>

                  {/* LinkedIn Button */}
                  <a 
                    href="https://www.linkedin.com/in/sathishrajanm?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.05] hover:bg-white/[0.08] hover:border-blue-400/35 transition-all group select-none"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-blue-400 group-hover:scale-110 transition-transform" />
                    <span className="font-sans text-[10.5px] font-bold text-slate-200 group-hover:text-blue-300 transition-colors">LINKEDIN</span>
                  </a>

                  {/* YouTube Button */}
                  <a 
                    href="https://youtube.com/@sathishmedia?si=qZbj140beodCdEj8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.05] hover:bg-white/[0.08] hover:border-red-500/35 transition-all group select-none"
                  >
                    <Youtube className="w-3.5 h-3.5 text-red-500 group-hover:scale-110 transition-transform" />
                    <span className="font-sans text-[10.5px] font-bold text-slate-200 group-hover:text-red-400 transition-colors">YOUTUBE</span>
                  </a>

                  {/* WhatsApp Quick Button */}
                  <a 
                    href="https://wa.me/918762097098"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all group select-none"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                    <span className="font-sans text-[10.5px] font-bold text-emerald-300">WHATSAPP</span>
                  </a>

                </div>
              </div>
            </div>

            {/* Quick Helper Interactive CTA Banner */}
            <div className="bg-gradient-to-br from-orange-500 to-pink-600 p-[1.5px] rounded-[24px] shadow-md">
              <div className="bg-white rounded-[22.5px] p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[8px] text-[#FF4E05] block font-bold uppercase tracking-wider">HAVE QUESTIONS?</span>
                  <p className="font-sans text-[11.5px] font-black text-slate-900 mt-0.5">CHAT INSTANTLY WITH US</p>
                </div>
                <a 
                  href="https://wa.me/918762097098"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center transition-all shadow-md shrink-0 active:scale-95 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400 text-sm" />
                </a>
              </div>
            </div>

          </div>

          {/* COLUMN 2: Elegant Interactive Blueprint Dispatch Form (lg:col-span-5) */}
          <div className="lg:col-span-4 bg-white border border-slate-150 rounded-[32px] p-7 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.025)] flex flex-col justify-between">
            {submitted ? (
              <div className="my-auto py-12 text-center flex flex-col items-center animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mb-5 animate-pulse">
                  <Check className="w-5 h-5" />
                </div>
                <span className="font-mono text-[8px] text-[#FF4E05] tracking-[0.2em] font-extrabold uppercase mb-1">
                  DISPATCH SECURED SUCCESSFULLY
                </span>
                <h3 className="font-sans font-black text-lg text-slate-900 uppercase">
                  TRANSMITTED TO LEDGER
                </h3>
                <p className="text-slate-500 font-sans text-xs mt-3 leading-relaxed max-w-xs mx-auto mb-7">
                  Greetings {formData.name || 'Creative Partner'}! Your requirements have been logged at TVK Road headquarters. We will connect shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-650 hover:bg-slate-50 hover:text-slate-900 font-mono text-[8.5px] tracking-wider uppercase transition-colors"
                >
                  DISPATCH ANOTHER REF
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                
                <div className="border-b border-slate-100 pb-3 mb-1.5 flex justify-between items-center">
                  <span className="font-mono text-[8.5px] text-slate-400 font-bold tracking-[0.2em] uppercase">
                    DISPATCH PROJECT BRIEFCASE
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 border border-emerald-100 text-[6.5px] font-mono font-bold tracking-widest uppercase">
                    ONLINE DISPATCH
                  </span>
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[7.5px] text-slate-450 tracking-wider font-extrabold block uppercase">YOUR NAME OR ENTERPRISE</label>
                  <input 
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Anand Kumar Production Staff"
                    className="w-full bg-slate-50/50 border border-slate-150 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-950 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[7.5px] text-slate-450 tracking-wider font-extrabold block uppercase">COORDINATE MAIL ADDRESS</label>
                  <input 
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="e.g. creative@partner.net"
                    className="w-full bg-slate-50/50 border border-slate-150 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-950 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[7.5px] text-slate-450 tracking-wider font-extrabold block uppercase">WHATSAPP COMMUNICATOR</label>
                  <input 
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="e.g. +91 XXXXX XXXXX"
                    className="w-full bg-slate-50/50 border border-slate-150 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-950 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[7.5px] text-slate-450 tracking-wider font-extrabold block uppercase">DESIRED DECK DIRECTION</label>
                  <select 
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-slate-50/50 border border-slate-150 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none cursor-pointer transition-colors"
                  >
                    <option value="Cinematic Production">Cinematic Video Production</option>
                    <option value="Social Content Reels">Social Media Reels Pack</option>
                    <option value="Advertisement Campaign">Advertisement Commercial Ads</option>
                    <option value="Grand Event Highlights">Event & Launch Coverage</option>
                    <option value="Pre Wedding Highlight">Celebrative Wedding highlights</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[7.5px] text-slate-450 tracking-wider font-extrabold block uppercase">BRIEF OUTLINE PARAMETRICS</label>
                  <textarea 
                    required
                    rows={2.5}
                    value={formData.brief}
                    onChange={(e) => setFormData({...formData, brief: e.target.value})}
                    placeholder="Enter basic brief, desired release dates, event venue coordinates..."
                    className="w-full bg-slate-50/50 border border-slate-150 rounded-xl p-3.5 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-950 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-slate-950 hover:bg-slate-800 text-white rounded-xl font-mono text-[8.5px] font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {loading ? 'DISPATCHING INTERNALS...' : 'INITIATE PROJECT BLUEPRINT'}
                  <Send className="w-3 h-3 text-pink-400" />
                </button>

              </form>
            )}
          </div>

          {/* COLUMN 3: Real Google Maps Interactive Frame (lg:col-span-4) */}
          <div className="lg:col-span-4 bg-white border border-slate-150 rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.025)] p-5.5 flex flex-col justify-between">
            <div className="space-y-4 h-full flex flex-col">
              <div className="flex justify-between items-center select-none">
                <span className="font-mono text-[8.5px] text-[#FF4E05] tracking-widest block uppercase font-bold">
                  AMMAPET HEADQUARTERS MAP
                </span>
                <span className="font-sans font-black text-[9.5px] text-slate-400 uppercase tracking-widest">
                  SALEM, TN
                </span>
              </div>

              {/* Real Responsive styled Google Maps Iframe */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-100 flex-grow min-h-[220px] shadow-sm group">
                <iframe 
                  title="Sathish Media Art & Events Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.8711462002306!2d78.1751173!3d11.6625841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf1d0442e97dd%3A0xf63a76352ff13e0c!2sAmmapet%2C%20Salem%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1716462550111!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(0.1) contrast(1.02)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 transition-all duration-700 group-hover:scale-102"
                />
              </div>

              <div className="pt-2 select-none">
                <span className="font-mono text-[7px] text-slate-400 block tracking-widest uppercase">MAP COMPASS COORDINATES</span>
                <div className="flex justify-between items-center mt-1">
                  <span className="font-sans font-bold text-[11.5px] text-slate-700">11.6626° N, 78.1751° E</span>
                  <a 
                    href="https://maps.google.com/?q=Ammapet,+Salem,+Tamil+Nadu" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[8px] font-black tracking-widest uppercase text-slate-900 hover:text-[#FF4E05] transition-colors"
                  >
                    <span>OPEN MAPS</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
