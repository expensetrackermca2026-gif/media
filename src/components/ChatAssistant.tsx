import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [badgeVisible, setBadgeVisible] = useState(true);
  const [messages, setMessages] = useState([
    {
      sender: 'agent',
      text: "Welcome to Sathish Media Production House.\nI am Sathish Media Agent, your virtual creative assistant.\n\nHow can we help elevate your brand, events, media production, or digital presence today?",
      time: 'Just now'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
    setBadgeVisible(false); // remove notification badge on first open
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg = {
      sender: 'user',
      text: inputValue,
      time: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate smart responses about Sathish Media
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "Very interesting! Our production team under Sathish Media specializes in precisely this segment. We would recommend initiating our full-stack Dispatch Project Blueprint form just above, or booking Stage Alpha LED Volume. Would you like a custom callback?";
      
      const lower = inputValue.toLowerCase();
      if (lower.includes('price') || lower.includes('cost') || lower.includes('how much')) {
        replyText = "Our custom brand blueprints start from $5,000 for boutique campaigns up to $80,000+ for large-scale immersive volumetric filmings. You can also explore our Retail Wearables starting from $32.00.";
      } else if (lower.includes('volume') || lower.includes('stage') || lower.includes('studio')) {
        replyText = "Stage Alpha features our 40ft x 15ft curved fine pitch LED wall driven by real-time Unreal Engine 5 rendering, allowing real camera tracking. Booking ranges from $180/hr.";
      } else if (lower.includes('contact') || lower.includes('represent') || lower.includes('email')) {
        replyText = "You can dispatch your complete requirements brief using the 'Dispatch Project Blueprint' form, or send a studio mail and we will respond in 12 standard business hours.";
      } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        replyText = "Hello! I am Sathish Media Agent, your virtual creative assistant. Let me help you explore Sathish Media's services, portfolio exhibits, and custom tactile wear catalog.";
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: replyText,
          time: 'Just now'
        }
      ]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* Floating Messenger Circle Trigger with exact notifications display */}
      <button
        id="floating-messenger-badge-btn"
        onClick={handleOpenToggle}
        className="w-14 h-14 rounded-full bg-[#be941c] hover:bg-[#a57f13] text-black shadow-[0_10px_30px_rgba(190,148,28,0.4)] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 relative cursor-pointer"
        title="Open Studio Live Agent"
      >
        <MessageSquare className="w-6 h-6 fill-black" />
        
        {/* Glowing Red Notification Ring representing "1" */}
        {badgeVisible && (
          <span className="absolute -top-1 -right-1 w-5.5 h-5.5 rounded-full bg-rose-500 border-2 border-bg-primary text-[8px] font-mono font-black text-white flex items-center justify-center shadow-lg animate-bounce">
            1
          </span>
        )}
      </button>

      {/* Slideup conversational window with glassmorphic backing */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="absolute bottom-16 right-0 w-[350px] sm:w-[380px] bg-bg-secondary border border-border-primary shadow-2xl rounded-3xl overflow-hidden flex flex-col z-50 text-left backdrop-blur-xl"
          >
            {/* Header block */}
            <div className="p-5 border-b border-border-primary bg-[#be941c]/5 flex items-center justify-between select-none">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full relative p-[1.5px] bg-gradient-to-tr from-[#be941c] to-amber-500 shadow-md flex items-center justify-center">
                  <img
                    src="/src/assets/images/agent_avatar_1779361321093.png"
                    alt="Sathish Media Agent"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute bottom-0 right-0 border-2 border-bg-secondary animate-pulse" />
                </div>
                <div>
                  <span className="font-sans font-black text-xs text-text-primary block tracking-wider font-bold">SATHISH MEDIA AGENT</span>
                  <span className="font-mono text-[8px] text-emerald-400 tracking-wider font-bold uppercase block">ONLINE • CREATIVE SUPPORT ACTIVE</span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full bg-text-primary/5 hover:bg-text-primary/10 text-text-secondary hover:text-text-primary transition-all cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Scrollable messages area */}
            <div className="flex-1 p-5 space-y-4 max-h-[300px] overflow-y-auto bg-bg-primary/45">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-[12px] font-sans leading-relaxed whitespace-pre-line ${
                      m.sender === 'user'
                        ? 'bg-text-primary text-bg-primary rounded-tr-none font-bold shadow-sm'
                        : 'bg-bg-secondary border border-border-primary text-text-primary/95 rounded-tl-none shadow-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="font-mono text-[8.5px] text-text-secondary/30 mt-1 uppercase tracking-wider">{m.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col items-start">
                  <div className="bg-bg-secondary border border-border-primary px-4.5 py-3 rounded-2xl rounded-tl-none">
                    <span className="font-mono text-[9px] text-text-secondary/50 tracking-widest font-bold animate-pulse">SATHISH MEDIA AGENT RESPONDING...</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Form Input block */}
            <div className="p-4 border-t border-border-primary bg-bg-secondary/80 flex gap-2">
              <input
                type="text"
                placeholder="Ask about Stage Alpha, prices, or uniforms..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 bg-bg-primary border border-border-primary rounded-full px-4.5 py-2.5 text-xs text-text-primary outline-none focus:border-[#be941c]/45 placeholder:text-text-secondary/35 transition-all"
              />
              <button
                onClick={handleSend}
                className="w-9 h-9 rounded-full bg-[#be941c] hover:bg-[#a57f13] text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                title="Send conversation message"
              >
                <Send className="w-3.5 h-3.5 fill-black" />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
