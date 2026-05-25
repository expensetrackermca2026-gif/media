import { useState, useMemo } from 'react';
import { MessageCircle, Send, Phone, ExternalLink, Copy, Check, Search } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import type { AdminOrder } from '../types';

const WHATSAPP_NUMBER = '918762097098';

function buildOrderMessage(order: AdminOrder): string {
  const items = order.items.map((item, i) =>
    `${i + 1}.\n\nItem: ${item.itemName}\nID: ${item.itemId}\nQty: ${item.quantity}\nPrice: ₹${item.price}`
  ).join('\n\n');
  return `🛒 NEW ORDER - SATHISH MEDIA\n\nCustomer Details:\nName: ${order.customerName}\nPhone: ${order.customerPhone}\n\nSelected Items:\n\n${items}\n\n━━━━━━━━━━━━━━━━━━\n\nTotal Amount: ₹${order.totalPrice.toLocaleString('en-IN')}\n\nThank You,\nSathish Media Production House`;
}

const STATUS_STYLE: Record<string, string> = {
  pending:   'text-amber-400 bg-amber-500/10 border-amber-500/20',
  confirmed: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  completed: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  cancelled: 'text-red-400 bg-red-500/10 border-red-500/20',
};

export default function WhatsApp() {
  const { orders } = useAdmin();
  const [selected, setSelected] = useState<AdminOrder | null>(null);
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);
  const [customMsg, setCustomMsg] = useState('');
  const [msgMode, setMsgMode] = useState<'order' | 'custom'>('order');

  const filtered = useMemo(() => {
    if (!search) return orders;
    return orders.filter((o) =>
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customerPhone.includes(search)
    );
  }, [orders, search]);

  const message = useMemo(() => {
    if (!selected) return '';
    return msgMode === 'order' ? buildOrderMessage(selected) : customMsg;
  }, [selected, msgMode, customMsg]);

  const encodedMsg = encodeURIComponent(message);

  const handleSendToAdmin = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`, '_blank');
  };

  const handleSendToCustomer = () => {
    if (!selected) return;
    window.open(`https://wa.me/91${selected.customerPhone}?text=${encodedMsg}`, '_blank');
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">WhatsApp Orders</h2>
        <p className="text-slate-500 text-sm mt-0.5">Send order notifications via WhatsApp</p>
      </div>

      {/* WhatsApp number card */}
      <div className="flex items-center gap-4 p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
          <MessageCircle className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <p className="text-emerald-400 font-semibold text-sm">Business WhatsApp</p>
          <p className="text-emerald-400/70 font-mono text-xs">+91 {WHATSAPP_NUMBER.replace('91', '')}</p>
        </div>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"
          className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium hover:bg-emerald-500/15 transition-all">
          <ExternalLink className="w-3.5 h-3.5" /> Open Chat
        </a>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Order list */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-white font-semibold text-sm">Select Order</h3>
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all" />
            </div>
          </div>
          <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
            {filtered.map((o) => (
              <button key={o.id} onClick={() => { setSelected(o); setCustomMsg(''); }}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${selected?.id === o.id ? 'border-amber-500/30 bg-amber-500/5' : 'border-white/8 bg-white/2 hover:bg-white/4 hover:border-white/12'}`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white text-sm font-semibold">{o.customerName}</span>
                      <span className="font-mono text-xs text-amber-400">{o.id}</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Phone className="w-3 h-3 text-slate-500" />
                      <span className="text-slate-400 text-xs font-mono">{o.customerPhone}</span>
                    </div>
                    <p className="text-slate-500 text-xs mt-1">{o.items.length} item{o.items.length !== 1 ? 's' : ''} · ₹{o.totalPrice.toLocaleString('en-IN')}</p>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-lg border capitalize flex-shrink-0 ${STATUS_STYLE[o.status]}`}>{o.status}</span>
                </div>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-8">
                <p className="text-slate-500 text-sm">No orders found</p>
              </div>
            )}
          </div>
        </div>

        {/* Message composer */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-semibold text-sm">Message Composer</h3>
            {selected && (
              <div className="flex gap-1">
                {(['order', 'custom'] as const).map((m) => (
                  <button key={m} onClick={() => setMsgMode(m)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${msgMode === m ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'text-slate-500 border-white/8 hover:text-slate-300'}`}>
                    {m === 'order' ? 'Auto' : 'Custom'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {!selected ? (
            <div className="flex flex-col items-center justify-center h-[480px] rounded-2xl border border-dashed border-white/10">
              <MessageCircle className="w-10 h-10 text-slate-700 mb-3" />
              <p className="text-slate-500 text-sm">Select an order to compose a message</p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Customer info bar */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/8">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <span className="text-emerald-400 font-bold text-sm">{selected.customerName.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{selected.customerName}</p>
                  <p className="text-slate-400 text-xs font-mono">+91 {selected.customerPhone}</p>
                </div>
              </div>

              {/* Message preview / editor */}
              {msgMode === 'order' ? (
                <div className="relative rounded-2xl bg-white/2 border border-white/8 p-4 max-h-64 overflow-y-auto">
                  <pre className="text-slate-300 text-xs font-mono whitespace-pre-wrap leading-relaxed">{message}</pre>
                </div>
              ) : (
                <textarea
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  placeholder="Type your custom WhatsApp message..."
                  rows={8}
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-slate-300 text-sm font-mono placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all resize-none"
                />
              )}

              {/* Action buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button onClick={handleCopy}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm hover:bg-white/8 transition-all">
                  {copied ? <><Check className="w-4 h-4 text-emerald-400" /><span className="text-emerald-400">Copied!</span></> : <><Copy className="w-4 h-4" />Copy Message</>}
                </button>
                <button onClick={handleSendToCustomer}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold hover:bg-emerald-500/15 transition-all">
                  <Send className="w-4 h-4" /> Send to Customer
                </button>
              </div>

              <button onClick={handleSendToAdmin}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium hover:bg-amber-500/15 transition-all">
                <MessageCircle className="w-4 h-4" />
                Send to Admin WhatsApp (+91 87620 97098)
              </button>

              <p className="text-center text-slate-600 text-xs">Opens WhatsApp on mobile or WhatsApp Web on desktop</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
