import { useState, FormEvent } from 'react';
import { Calendar, Clock, CheckCircle, Sparkles, User, Mail, CreditCard, ChevronRight } from 'lucide-react';
import { STUDIO_ROOMS, formatINR } from '../data';

export default function StudioBooking() {
  const [selectedStudioId, setSelectedStudioId] = useState<string>(STUDIO_ROOMS[0].id);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-05-25');
  const [bookingHour, setBookingHour] = useState<number>(10); // 10:00 AM
  const [durationHours, setDurationHours] = useState<number>(4);
  const [submitting, setSubmitting] = useState(false);
  const [bookingSuccessData, setBookingSuccessData] = useState<any | null>(null);

  const activeStudio = STUDIO_ROOMS.find(r => r.id === selectedStudioId) || STUDIO_ROOMS[0];
  const totalPrice = activeStudio.pricePerHour * durationHours;

  const handleBooking = async (e: FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) {
      return;
    }

    setSubmitting(true);
    
    // Simulate API reservation pipeline
    setTimeout(() => {
      setBookingSuccessData({
        studioName: activeStudio.name,
        date: bookingDate,
        hour: `${bookingHour}:00`,
        duration: durationHours,
        total: totalPrice,
        email: clientEmail
      });
      setSubmitting(false);
      // reset forms
      setClientName('');
      setClientEmail('');
    }, 1200);
  };

  const hoursOptions = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

  return (
    <section id="studio" className="py-24 bg-[#050505] px-6 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-[9px] text-[#FF4E00] tracking-[0.25em] block uppercase mb-3 text-left">
              VIRTUAL SPACES
            </span>
            <h2 className="font-serif font-light text-4xl sm:text-5xl text-[#F5F5F7] tracking-tight leading-none text-left">
              Studio Stage Rentals
            </h2>
          </div>
          <p className="text-white/60 max-w-sm font-sans font-light text-xs sm:text-sm leading-relaxed text-left">
            Reserve soundproofed filming volumes. Fully optimized for high-speed tracking camera rigs, Unreal Engine live overlays, and commercial DMX arrays.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: Studio Room cards selector & Details */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STUDIO_ROOMS.map((rm) => {
                const isSelected = rm.id === selectedStudioId;
                return (
                  <button
                    id={`studio-card-btn-${rm.id}`}
                    key={rm.id}
                    onClick={() => { setSelectedStudioId(rm.id); setBookingSuccessData(null); }}
                    className={`text-left rounded-lg p-5 border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-[#0A0A0A] border-[#FF4E00]/40 shadow-lg'
                        : 'bg-[#050505]/40 border-white/5 hover:border-white/10 hover:bg-[#0A0A0A]/50'
                    }`}
                  >
                    <div>
                      <div className="aspect-video w-full rounded-sm overflow-hidden mb-4 border border-white/5">
                        <img 
                          src={rm.image} 
                          alt={rm.name} 
                          className={`w-full h-full object-cover saturate-50 transition-all ${isSelected ? 'saturate-100 scale-102' : ''}`}
                        />
                      </div>
                      <h3 className="font-serif font-light text-white text-base">
                        {rm.name}
                      </h3>
                      <p className="text-white/50 font-sans font-light text-[11px] leading-relaxed mt-2 line-clamp-2">
                        {rm.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/5 mt-5 pt-4">
                      <div>
                        <span className="text-white/40 font-mono text-[8px] uppercase">RATE</span>
                        <span className="font-sans text-sm font-semibold text-white block">{formatINR(rm.pricePerHour)}/hr</span>
                      </div>
                      {isSelected ? (
                        <span className="font-mono text-[9px] font-bold text-[#FF4E00] tracking-wider flex items-center gap-1">
                          SELECTED <CheckCircle className="w-3.5 h-3.5 text-[#FF4E00]" />
                        </span>
                      ) : (
                        <span className="font-mono text-[9px] text-white/40 hover:text-white flex items-center gap-1">
                          SELECT STAGE <ChevronRight className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Specifications Box for active room */}
            <div className="p-6 rounded-lg border border-white/5 bg-[#0A0A0A] backdrop-blur-sm text-left">
              <span className="font-mono text-[9px] text-white/40 block tracking-widest font-extrabold uppercase mb-3 text-left">
                VOLUME HARDWARE CONFIGURATION
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="font-sans text-[11px] text-white/50 uppercase font-medium">Stage Metrics:</span>
                  <ul className="space-y-1">
                    {activeStudio.specs.map((sp, i) => (
                      <li key={i} className="text-xs text-white/80 font-sans font-light flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4E00] inline-block" />
                        {sp}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <span className="font-sans text-[11px] text-white/50 uppercase font-medium">Convenience Features:</span>
                  <ul className="space-y-1">
                    {activeStudio.features.map((fe, i) => (
                      <li key={i} className="text-xs text-white/80 font-sans font-light flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4E00] inline-block" />
                        {fe}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Dynamic Checkout Quote Form */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-lg border border-white/5 bg-[#0A0A0A] p-6 md:p-8 flex flex-col justify-between h-full relative overflow-hidden">
              {/* Warm glow orange overlay background */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#FF4E00]/[0.02] blur-3xl pointer-events-none" />
              
              {!bookingSuccessData ? (
                <form id="studio-reservation-form" onSubmit={handleBooking} className="space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="text-left">
                      <h3 className="font-mono text-[9px] text-[#FF4E00] tracking-wider font-extrabold uppercase mb-2">
                        RESERVATION DISPATCH
                      </h3>
                      <p className="text-white/50 text-xs font-sans font-light">
                        Select hours & dates. Quote rates scale cleanly in real-time.
                      </p>
                    </div>

                    {/* Form Inputs */}
                    <div className="space-y-3 pt-2">
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                          id="booking-client-name"
                          type="text"
                          required
                          placeholder="Creative Representative Name"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-sm bg-[#050505] border border-white/5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#FF4E00] transition-all font-sans"
                        />
                      </div>

                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                          id="booking-client-email"
                          type="email"
                          required
                          placeholder="Contact Email Destination"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-sm bg-[#050505] border border-white/5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#FF4E00] transition-all font-sans"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3 pb-2 text-left">
                        {/* Selector for date */}
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-white/40 uppercase font-bold tracking-wider">Date :</label>
                          <input
                            id="booking-date-picker"
                            type="date"
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="w-full px-3 py-2 bg-[#050505] rounded-sm border border-white/5 text-xs text-white/80 focus:outline-none focus:border-[#FF4E00] font-mono"
                          />
                        </div>

                        {/* Selector for duration hour */}
                        <div className="space-y-1 font-sans">
                          <label className="text-[9px] font-mono text-white/40 uppercase font-bold tracking-wider">Start Hour :</label>
                          <select
                            id="booking-hour-slots"
                            value={bookingHour}
                            onChange={(e) => setBookingHour(parseInt(e.target.value))}
                            className="w-full px-3 py-2 bg-[#050505] rounded-sm border border-white/5 text-xs text-white/80 focus:outline-none focus:border-[#FF4E00] font-mono cursor-pointer"
                          >
                            {hoursOptions.map((hr) => (
                              <option key={hr} value={hr} className="bg-neutral-900 text-white">
                                {hr > 12 ? `${hr - 12}:00 PM` : `${hr}:00 AM`}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Duration selector (+ / - counter) */}
                      <div className="flex items-center justify-between bg-[#050505] p-3 rounded-sm border border-white/5 text-left">
                        <div>
                          <span className="font-mono text-[9px] text-white/40 block uppercase font-bold tracking-wider">Rental Duration</span>
                          <span className="text-[10px] text-white/50 font-sans font-light">Quotes scale hourly</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setDurationHours(Math.max(1, durationHours - 2))}
                            className="w-8 h-8 rounded bg-[#0A0A0A] hover:bg-white/5 text-white font-bold flex items-center justify-center text-xs cursor-pointer"
                          >
                            -2
                          </button>
                          <span className="font-mono text-sm font-bold text-white px-1 relative">
                            {durationHours} {durationHours === 1 ? 'hr' : 'hrs'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDurationHours(durationHours + 2)}
                            className="w-8 h-8 rounded bg-[#0A0A0A] hover:bg-white/5 text-white font-bold flex items-center justify-center text-xs cursor-pointer"
                          >
                            +2
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing break downs and checkout */}
                  <div className="border-t border-white/5 pt-5 mt-6 text-left">
                    <div className="flex items-center justify-between mb-4 font-mono text-[10px]">
                      <span className="text-white/40 uppercase">Hourly Unit Rate</span>
                      <span className="text-white">{formatINR(activeStudio.pricePerHour)} / hour</span>
                    </div>
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <span className="text-white/40 font-mono text-[8px] block uppercase font-bold">ESTIMATED QUOTE</span>
                        <span className="font-sans font-semibold text-2xl text-white">{formatINR(totalPrice)}</span>
                      </div>
                      
                      <button
                        id="submit-studio-booking-btn"
                        type="submit"
                        disabled={submitting}
                        className="px-6 py-3 rounded-sm bg-[#FF4E00] hover:bg-[#E04500] text-white font-mono text-[10px] tracking-wider font-bold transition-all duration-300 disabled:opacity-50 cursor-pointer"
                      >
                        {submitting ? 'RESERVING...' : 'SECURE BOOKING'}
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                /* Success booking message */
                <div id="booking-success-hud" className="text-center py-8 space-y-6 self-center my-auto flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-serif font-light text-xl text-white">
                      Reservation Placed successfully!
                    </h3>
                    <p className="text-white/50 text-xs font-sans font-light mt-3 max-w-sm leading-relaxed">
                      Your schedule block for <span className="text-[#FF4E00] font-semibold">{bookingSuccessData.studioName}</span> has been locked for <span className="text-white font-medium">{bookingSuccessData.date}</span> at <span className="text-white font-medium">{bookingSuccessData.hour}</span> is active and routed.
                    </p>
                    <div className="bg-[#050505]/80 rounded-sm border border-white/5 p-4 mt-5 space-y-2 text-left font-mono text-[10px]">
                      <div className="flex justify-between gap-4">
                        <span className="text-white/40">CLIENT MAIL:</span>
                        <span className="text-[#F5F5F7] text-right">{bookingSuccessData.email}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-white/40">SESSION BLOCK:</span>
                        <span className="text-[#F5F5F7] text-right">{bookingSuccessData.duration} hrs</span>
                      </div>
                      <div className="flex justify-between border-t border-white/5 pt-2 text-xs">
                        <span className="text-[#FF4E00] font-bold">TOTAL PAID:</span>
                        <span className="text-emerald-500 font-bold">{formatINR(bookingSuccessData.total)}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setBookingSuccessData(null)}
                    className="mt-4 px-5 py-2 rounded-sm bg-[#FF4E00] text-white font-mono text-[9px] tracking-widest uppercase font-bold cursor-pointer hover:bg-[#E04500]"
                  >
                    BOOK ANOTHER SESSION
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
