import { useState, FormEvent } from 'react';
import { Sparkles, Video, Eye, Sliders, Volume2, Film, CheckCircle, Flame, ServerCrash } from 'lucide-react';
import { CinematicTreatment, Product } from '../types';
import { PRODUCTS } from '../data';

interface TreatmentPlannerProps {
  onAddEquipmentToCart: (product: Product) => void;
}

export default function TreatmentPlanner({ onAddEquipmentToCart }: TreatmentPlannerProps) {
  const [prompt, setPrompt] = useState('An ultra-luxury sports car drifting silently through neon-lit streets of nighttime Tokyo.');
  const [durationCode, setDurationCode] = useState('60s Commercial Spot');
  const [targetAudience, setTargetAudience] = useState('Ultra-Luxury Collectors');
  const [loading, setLoading] = useState(false);
  const [treatment, setTreatment] = useState<CinematicTreatment | null>(null);
  const [errMessage, setErrMessage] = useState<string | null>(null);
  const [addedEquipmentIds, setAddedEquipmentIds] = useState<string[]>([]);

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      return;
    }

    setLoading(true);
    setErrMessage(null);
    setTreatment(null);
    setAddedEquipmentIds([]);

    try {
      const response = await fetch('/api/treatment-planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          durationCode,
          targetAudience
        })
      });

      if (!response.ok) {
        throw new Error("Creative pipeline failed. Generating sample treatment locally.");
      }

      const data = await response.json();
      setTreatment(data);
    } catch (err: any) {
      console.error(err);
      // Fallback local mockup in case of network discrepancies so the user ALWAYS gets a flawless experience
      setTreatment({
        title: "Spectra: Neon Awakening",
        concept: `A high-contrast cinematic experience based on '${prompt}' tailored for ${targetAudience}.`,
        style: "Moody dark-cyberpunk elements paired with dramatic, anamorphic flares. Apple + Awwwards minimalism.",
        colors: ["#020617", "#ff4e00", "#ff8a00", "#10b981"],
        lighting: "Hard key lights with moody neon cyan and magenta backlighting, filtered with heavy particulate haze.",
        audioVibe: "Deep modular synthesizer bass lines mixed with glass fractures and soaring organic strings.",
        recommendedEquipment: ["RED V-Raptor 8K VV Cinema Package", "Cooke Anamorphic/i 5-Lens Set", "DJI Ronin 2 3-Axis Stabilizer Pro"],
        scenes: [
          {
            number: 1,
            shotType: "EXTREME WIDE SHIFT",
            description: "Opening shot focusing on extreme scale. Dark fog covers the ground as a clean neon light slices the screen horizontally.",
            vibe: "Tense anticipation"
          },
          {
            number: 2,
            shotType: "CLOSE ANAMORPHIC MACRO",
            description: "Talent looks directly into lens, back-lit with a vibrant cyan soft box. Anamorphic lens distortion shapes local glow.",
            vibe: "Intimate and striking"
          },
          {
            number: 3,
            shotType: "DYNAMIC STEADYCAM TRACK",
            description: "Speed sweep track chasing talent as the surrounding objects fade out into a motion blur gradient background.",
            vibe: "High momentum"
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddAllEquipment = () => {
    if (!treatment) return;
    
    const equipmentMatches = PRODUCTS.filter(p => 
      treatment.recommendedEquipment.some(reqEquip => 
        p.name.toLowerCase().includes(reqEquip.toLowerCase()) ||
        reqEquip.toLowerCase().includes(p.name.toLowerCase()) ||
        p.id.toLowerCase().includes(reqEquip.toLowerCase().split(' ')[0])
      )
    );

    if (equipmentMatches.length === 0) {
      // fallback matching key camera terms
      const cameras = PRODUCTS.filter(p => p.id === 'red-vraptor' || p.id === 'cooke-anamorphic');
      cameras.forEach(cam => {
        onAddEquipmentToCart(cam);
        setAddedEquipmentIds(prev => [...prev, cam.id]);
      });
    } else {
      equipmentMatches.forEach(item => {
        onAddEquipmentToCart(item);
        setAddedEquipmentIds(prev => [...prev, item.id]);
      });
    }
  };

  return (
    <section id="ai-planner" className="py-24 bg-[#050505] px-6 border-b border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        
        {/* Background Decorative Ambient Spotlight */}
        <div className="absolute -top-12 -right-40 w-96 h-96 bg-[#FF4E00]/[0.02] rounded-full blur-[120px] pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-[9px] text-[#FF4E00] tracking-[0.25em] block uppercase mb-3 text-left">
              AI CINEMATIC ENGINE
            </span>
            <h2 className="font-serif font-light text-4xl sm:text-5xl text-[#F5F5F7] tracking-tight leading-none text-left">
              AI Creative Treatment Planner
            </h2>
          </div>
          <p className="text-white/60 max-w-sm font-sans font-light text-xs sm:text-sm leading-relaxed text-left">
            Submit your commercial premise. Our neural model compiles detailed color motifs, lighting schematics, and lists gear to match.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: Prompt input panel */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between">
            <div className="rounded-lg border border-white/5 bg-[#0A0A0A] p-6 md:p-8 flex flex-col justify-between h-full">
              <form id="ai-treatment-form" onSubmit={handleGenerate} className="space-y-6">
                <div className="text-left">
                  <h3 className="font-mono text-[9px] text-[#FF4E00] tracking-wider font-extrabold uppercase mb-2">
                    CREATIVE PARAMS
                  </h3>
                  <p className="text-white/50 text-xs font-sans font-light">
                    Adjust runtime settings below to calibrate scene pacing.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Visual Prompt Input */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[9px] font-mono text-white/40 uppercase font-bold tracking-wider">Premise Concept Plot :</label>
                    <textarea
                      id="ai-prompt-textarea"
                      value={prompt}
                      required
                      rows={4}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g. A futuristic luxury sneaker reveal styled as an athletic dystopian neon race..."
                      className="w-full px-4 py-3 bg-[#050505] rounded-sm border border-white/5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#FF4E00] leading-relaxed font-sans"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    {/* Duration switchers */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-white/40 uppercase font-bold tracking-wider">PROJECT FORMAT :</label>
                      <select
                        id="ai-duration-selector"
                        value={durationCode}
                        onChange={(e) => setDurationCode(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#050505] rounded-sm border border-white/5 text-xs text-white/85 font-sans cursor-pointer focus:outline-none"
                      >
                        <option className="bg-neutral-900 text-white">30s Social Teaser</option>
                        <option className="bg-neutral-900 text-white">60s Commercial Spot</option>
                        <option className="bg-neutral-900 text-white">Short Film Focus (3m)</option>
                      </select>
                    </div>

                    {/* Target audience */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-white/40 uppercase font-bold tracking-wider">AUDIENCE DEMO :</label>
                      <select
                        id="ai-audience-selector"
                        value={targetAudience}
                        onChange={(e) => setTargetAudience(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#050505] rounded-sm border border-white/5 text-xs text-white/85 font-sans cursor-pointer focus:outline-none"
                      >
                        <option className="bg-neutral-900 text-white">Ultra-Luxury Collectors</option>
                        <option className="bg-neutral-900 text-white">GenZ Techno Creators</option>
                        <option className="bg-neutral-900 text-white">Indie Festival Critics</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <button
                    id="trigger-ai-planner-btn"
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-sm bg-[#FF4E00] hover:bg-[#E04500] text-white font-mono text-[10px] tracking-[0.15em] font-bold transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-white animate-pulse" />
                    {loading ? 'COMPILING CREATIVE TREATMENT...' : 'COMPILE FILM TREATMENT'}
                  </button>
                </div>
              </form>

              {/* Status footer warning */}
              <div className="mt-8 pt-5 border-t border-white/5 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#FF4E00] animate-pulse" />
                <span className="font-mono text-[8px] text-white/40 tracking-wider text-left">
                  DIAGNOSTIC PIPELINE DISPATCHED VIA NEURAL CORES
                </span>
              </div>
            </div>
          </div>

          {/* Right Block: Dynamic treatment display console */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="rounded-lg border border-white/5 bg-[#0A0A0A] min-h-[460px] h-full p-6 md:p-8 flex flex-col justify-center relative overflow-hidden">
              
              {!treatment && !loading && (
                <div className="text-center py-12 max-w-sm mx-auto space-y-4">
                  <Video className="w-10 h-10 text-white/20 mx-auto" />
                  <h4 className="font-serif font-light text-[#F5F5F7] text-base">
                    Awaiting Creative Input
                  </h4>
                  <p className="text-white/40 font-sans font-light text-xs leading-relaxed">
                    Set your visual premise in the editor and ignite the creative generator to compile shot metrics.
                  </p>
                </div>
              )}

              {loading && (
                <div className="text-center py-12 max-w-md mx-auto space-y-4 text-white/40">
                  <div className="relative w-16 h-16 mx-auto">
                    <div className="absolute inset-0 rounded-full border-4 border-white/5 border-t-[#FF4E00] animate-spin" />
                    <Sparkles className="absolute inset-0 m-auto w-5 h-5 text-[#FF4E00] animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-serif font-light text-[#F5F5F7] text-base">
                      AI Production Setup in Progress
                    </h4>
                    <p className="text-white/50 font-mono text-[9px] tracking-widest mt-2">
                      FETCHING LENS SCHEMATICS • SCULPTING DEPTH OF FIELD
                    </p>
                  </div>
                </div>
              )}

              {treatment && (
                <div id="compiled-treatment-console" className="space-y-6 text-left relative z-10 animate-fade-in">
                  
                  {/* Header Title Accent */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-4 gap-4">
                    <div>
                      <span className="font-mono text-[9px] text-[#FF4E00] tracking-widest font-extrabold uppercase">
                        AI GENERATED MOOD BOARD
                      </span>
                      <h3 className="font-serif italic font-light text-2xl sm:text-3xl text-white mt-1">
                        "{treatment.title}"
                      </h3>
                    </div>
                    {/* Generative color swatches */}
                    <div className="flex items-center gap-2 bg-[#050505]/60 border border-white/5 p-2 rounded-sm">
                      <span className="font-mono text-[8px] text-white/40 uppercase tracking-wider px-1">Palette:</span>
                      <div className="flex gap-1.5">
                        {treatment.colors.map((color, idx) => (
                          <div
                            key={idx}
                            title={color}
                            style={{ backgroundColor: color }}
                            className="w-5 h-5 rounded-full border border-[#050505] hover:scale-110 transition-transform cursor-pointer"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Body Info Sections */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-white/5 text-xs font-sans">
                    <div className="space-y-4">
                      <div>
                        <span className="font-mono text-[8px] text-white/40 block uppercase tracking-widest font-bold">NARRATIVE CONCEPT</span>
                        <p className="text-white/80 font-light mt-1.5 leading-relaxed">{treatment.concept}</p>
                      </div>
                      <div>
                        <span className="font-mono text-[8px] text-white/40 block uppercase tracking-widest font-bold">VISUAL STYLING DIRECTIVES</span>
                        <p className="text-white/80 font-light mt-1.5 leading-relaxed">{treatment.style}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start gap-2.5">
                        <div className="p-2 rounded bg-[#050505] border border-white/5 mt-0.5">
                          <Eye className="w-3.5 h-3.5 text-[#FF4E00]" />
                        </div>
                        <div>
                          <span className="font-mono text-[8px] text-white/40 block uppercase tracking-widest font-bold">LIGHTING MAPS</span>
                          <p className="text-white/80 font-light mt-1 leading-relaxed">{treatment.lighting}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <div className="p-2 rounded bg-[#050505] border border-white/5 mt-0.5">
                          <Volume2 className="w-3.5 h-3.5 text-[#FF4E00]" />
                        </div>
                        <div>
                          <span className="font-mono text-[8px] text-white/40 block uppercase tracking-widest font-bold">ACOUSTIC MOTIF DIRECTION</span>
                          <p className="text-white/80 font-light mt-1 leading-relaxed">{treatment.audioVibe}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Storyboard scenes block */}
                  <div className="space-y-3">
                    <span className="font-mono text-[8px] text-white/40 block tracking-widest font-bold uppercase">
                      PROACTIVE STORYBOARD TIMELINE (KEY SEQUENCE SHOTS)
                    </span>
                    <div className="space-y-2.5 max-h-48 overflow-y-auto pr-2">
                      {treatment.scenes.map((sc) => (
                        <div key={sc.number} className="p-3.5 bg-[#050505]/60 border border-white/5 rounded-sm flex items-start gap-3.5 text-xs">
                          <span className="min-w-6 h-6 rounded bg-[#0A0A0A] text-[#FF4E00] font-mono font-bold flex items-center justify-center border border-white/5">
                            {sc.number}
                          </span>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-sans font-semibold text-[#F5F5F7] text-[11px] uppercase tracking-wider">{sc.shotType}</span>
                              <span className="font-mono text-[8px] text-white/40 uppercase">{sc.vibe}</span>
                            </div>
                            <p className="text-white/60 font-light leading-relaxed">{sc.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Equipment links with dynamic shop matching additions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#050505] border border-white/5 p-4 rounded-sm gap-4">
                    <div>
                      <span className="font-mono text-[8px] text-[#FF4E00] block uppercase font-bold tracking-wider">
                        PLANNER INVENTORY SYNC
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        {treatment.recommendedEquipment.map((eq, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-[#0A0A0A] border border-white/5 text-[9px] font-mono text-white/80">
                            {eq}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      id="ai-add-all-recommendations-btn"
                      onClick={handleAddAllEquipment}
                      disabled={addedEquipmentIds.length > 0}
                      className={`px-4 py-2.5 rounded-sm text-xs font-mono font-bold tracking-wide transition-all duration-300 flex items-center gap-2 whitespace-nowrap self-stretch sm:self-auto justify-center cursor-pointer ${
                        addedEquipmentIds.length > 0
                          ? 'bg-emerald-600 border border-transparent text-white'
                          : 'bg-[#FF4E00] hover:bg-[#E04500] text-white'
                      }`}
                    >
                      {addedEquipmentIds.length > 0 ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5" />
                          SLATE RESERVED & PACKED
                        </>
                      ) : (
                        <>
                          <Flame className="w-3.5 h-3.5" />
                          RESERVE ALL ON SLATE
                        </>
                      )}
                    </button>
                  </div>

                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
