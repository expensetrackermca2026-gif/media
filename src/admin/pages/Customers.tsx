import { useState, useMemo } from 'react';
import { Plus, Search, Eye, Trash2, Users, MessageCircle, Mail, Phone } from 'lucide-react';
import Modal, { ConfirmModal } from '../components/Modal';
import { useAdmin } from '../context/AdminContext';
import type { AdminCustomer } from '../types';

const EMPTY: Omit<AdminCustomer, 'id' | 'joinedAt'> = {
  name: '', phone: '', email: '', orderIds: [], totalPurchase: 0,
};

export default function Customers() {
  const { customers, orders, addCustomer, deleteCustomer } = useAdmin();
  const [search, setSearch] = useState('');
  const [viewCustomer, setViewCustomer] = useState<AdminCustomer | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<AdminCustomer, 'id' | 'joinedAt'>>(EMPTY);
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;

  const filtered = useMemo(() => {
    if (!search) return customers;
    return customers.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase())
    );
  }, [customers, search]);

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));

  const getCustomerOrders = (c: AdminCustomer) => orders.filter((o) => c.orderIds.includes(o.id));

  const sendWhatsApp = (c: AdminCustomer) => {
    const msg = encodeURIComponent(`Hello ${c.name}! Thank you for choosing Sathish Media Production House. How can we assist you today?`);
    window.open(`https://wa.me/91${c.phone}?text=${msg}`, '_blank');
  };

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Customers</h2>
          <p className="text-slate-500 text-sm">{customers.length} registered customers</p>
        </div>
        <div className="sm:ml-auto flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search customers..."
              className="pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all w-48" />
          </div>
          <button onClick={() => { setForm(EMPTY); setAddOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all shadow-lg shadow-amber-500/20">
            <Plus className="w-4 h-4" /> Add Customer
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-white/8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6">
                {['Customer', 'ID', 'Phone', 'Email', 'Orders', 'Total Spent', 'Joined', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={8}>
                  <div className="text-center py-12">
                    <Users className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                    <p className="text-slate-500 text-sm">No customers found</p>
                  </div>
                </td></tr>
              ) : paginated.map((c) => (
                <tr key={c.id} className="border-b border-white/4 hover:bg-white/2 transition-all">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-indigo-400 font-bold text-sm">{c.name.charAt(0)}</span>
                      </div>
                      <span className="text-white text-sm font-medium">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="font-mono text-xs text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg">{c.id}</span></td>
                  <td className="px-4 py-3"><span className="text-slate-400 text-sm font-mono">{c.phone}</span></td>
                  <td className="px-4 py-3"><span className="text-slate-400 text-sm">{c.email || '—'}</span></td>
                  <td className="px-4 py-3"><span className="text-slate-300 text-sm">{c.orderIds.length}</span></td>
                  <td className="px-4 py-3"><span className="text-white font-semibold text-sm">₹{c.totalPurchase.toLocaleString('en-IN')}</span></td>
                  <td className="px-4 py-3 whitespace-nowrap"><span className="text-slate-400 text-xs">{new Date(c.joinedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setViewCustomer(c)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"><Eye className="w-3.5 h-3.5" /></button>
                      <button onClick={() => sendWhatsApp(c)} className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all"><MessageCircle className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteId(c.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-white/6">
            <span className="text-xs text-slate-500">Showing {Math.min((page-1)*PER_PAGE+1, filtered.length)}–{Math.min(page*PER_PAGE, filtered.length)} of {filtered.length}</span>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => setPage(n)}
                  className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${n === page ? 'bg-amber-500 text-white' : 'text-slate-400 hover:bg-white/5'}`}>{n}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Customer detail modal */}
      <Modal open={!!viewCustomer} onClose={() => setViewCustomer(null)} title="Customer Profile" subtitle={viewCustomer?.id} size="md">
        {viewCustomer && (
          <div className="p-6 space-y-4">
            {/* Profile */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 flex items-center justify-center">
                <span className="text-indigo-400 font-bold text-xl">{viewCustomer.name.charAt(0)}</span>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">{viewCustomer.name}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-slate-400 text-xs"><Phone className="w-3 h-3" />{viewCustomer.phone}</span>
                  {viewCustomer.email && <span className="flex items-center gap-1 text-slate-400 text-xs"><Mail className="w-3 h-3" />{viewCustomer.email}</span>}
                </div>
              </div>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/3 border border-white/6 text-center">
                <p className="text-white font-bold">{viewCustomer.orderIds.length}</p>
                <p className="text-slate-500 text-xs mt-0.5">Total Orders</p>
              </div>
              <div className="p-3 rounded-xl bg-white/3 border border-white/6 text-center">
                <p className="text-amber-400 font-bold text-sm">₹{viewCustomer.totalPurchase.toLocaleString('en-IN')}</p>
                <p className="text-slate-500 text-xs mt-0.5">Total Spent</p>
              </div>
              <div className="p-3 rounded-xl bg-white/3 border border-white/6 text-center">
                <p className="text-white font-bold text-sm">{new Date(viewCustomer.joinedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</p>
                <p className="text-slate-500 text-xs mt-0.5">Joined</p>
              </div>
            </div>
            {/* Order history */}
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">Purchase History</p>
              {getCustomerOrders(viewCustomer).length === 0 ? (
                <p className="text-slate-600 text-sm text-center py-4">No orders found</p>
              ) : (
                <div className="space-y-2">
                  {getCustomerOrders(viewCustomer).map((o) => (
                    <div key={o.id} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/6">
                      <div>
                        <span className="font-mono text-xs text-amber-400">{o.id}</span>
                        <p className="text-slate-400 text-xs mt-0.5">{new Date(o.createdAt).toLocaleDateString('en-IN')}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white text-sm font-semibold">₹{o.totalPrice.toLocaleString('en-IN')}</p>
                        <span className={`text-[10px] capitalize ${o.status === 'completed' ? 'text-emerald-400' : o.status === 'pending' ? 'text-amber-400' : o.status === 'confirmed' ? 'text-blue-400' : 'text-red-400'}`}>{o.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* Contact button */}
            <button onClick={() => { sendWhatsApp(viewCustomer); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold hover:bg-emerald-500/15 transition-all">
              <MessageCircle className="w-4 h-4" />
              Send WhatsApp Message
            </button>
          </div>
        )}
      </Modal>

      {/* Add Customer Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Customer" size="sm">
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name *</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Customer name"
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Phone Number *</label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="10-digit number"
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="customer@email.com"
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all" />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setAddOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all">Cancel</button>
            <button onClick={() => { if (!form.name || !form.phone) return; addCustomer(form); setForm(EMPTY); setAddOpen(false); }}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">Add</button>
          </div>
        </div>
      </Modal>

      <ConfirmModal open={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteCustomer(deleteId)}
        title="Remove Customer" message="This customer record will be permanently deleted." confirmLabel="Remove" danger />
    </div>
  );
}
