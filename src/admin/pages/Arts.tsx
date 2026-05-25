import { useState, useMemo } from 'react';
import { Plus, Search, Edit2, Trash2, Palette, ToggleLeft, ToggleRight } from 'lucide-react';
import Modal, { ConfirmModal } from '../components/Modal';
import ImageUpload from '../components/ImageUpload';
import { useAdmin } from '../context/AdminContext';
import type { AdminArt } from '../types';

const CATEGORIES = ['All', 'Pens', 'Books', 'Art Supplies', 'Craft Materials', 'Office Stationery'];
const EMPTY: Omit<AdminArt, 'id' | 'createdAt'> = {
  name: '', description: '', price: 0, category: 'Art Supplies',
  image: '', quantity: 1, availability: 'in-stock',
};

function ArtForm({ value, onChange }: {
  value: Omit<AdminArt, 'id' | 'createdAt'>;
  onChange: (v: Omit<AdminArt, 'id' | 'createdAt'>) => void;
}) {
  const f = <K extends keyof typeof value>(key: K, val: (typeof value)[K]) => onChange({ ...value, [key]: val });
  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Item Name *</label>
          <input value={value.name} onChange={(e) => f('name', e.target.value)} placeholder="Enter item name"
            className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Price (₹) *</label>
          <input type="number" value={value.price || ''} onChange={(e) => f('price', Number(e.target.value))} placeholder="0"
            className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Category</label>
          <select value={value.category} onChange={(e) => f('category', e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-[#0f1421] border border-white/10 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-all">
            {CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Quantity</label>
          <input type="number" value={value.quantity} onChange={(e) => f('quantity', Number(e.target.value))} min={0}
            className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-all" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Availability</label>
          <select value={value.availability} onChange={(e) => f('availability', e.target.value as 'in-stock' | 'out-of-stock')}
            className="w-full px-3 py-2.5 rounded-xl bg-[#0f1421] border border-white/10 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-all">
            <option value="in-stock">In Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Description</label>
          <textarea value={value.description} onChange={(e) => f('description', e.target.value)} rows={3} placeholder="Item description..."
            className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all resize-none" />
        </div>
        <div className="col-span-2">
          <ImageUpload value={value.image} onChange={(url) => f('image', url)} label="Item Image" />
        </div>
      </div>
    </div>
  );
}

const CAT_COLORS: Record<string, string> = {
  'Pens': 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  'Books': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  'Art Supplies': 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  'Craft Materials': 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  'Office Stationery': 'text-teal-400 bg-teal-500/10 border-teal-500/20',
};

export default function Arts() {
  const { arts, addArt, updateArt, deleteArt } = useAdmin();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [form, setForm] = useState<Omit<AdminArt, 'id' | 'createdAt'>>(EMPTY);
  const [editId, setEditId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  const filtered = useMemo(() => {
    let list = arts;
    if (catFilter !== 'All') list = list.filter((a) => a.category === catFilter);
    if (search) list = list.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [arts, search, catFilter]);

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));

  const openEdit = (a: AdminArt) => {
    setForm({ name: a.name, description: a.description, price: a.price, category: a.category, image: a.image, quantity: a.quantity, availability: a.availability });
    setEditId(a.id); setEditOpen(true);
  };

  const handleToggle = (a: AdminArt) => {
    updateArt(a.id, { availability: a.availability === 'in-stock' ? 'out-of-stock' : 'in-stock' });
  };

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Arts & Stationery</h2>
          <p className="text-slate-500 text-sm">{arts.length} total items</p>
        </div>
        <div className="sm:ml-auto flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex gap-1 overflow-x-auto pb-0.5 scrollbar-none" style={{ WebkitOverflowScrolling: 'touch' }}>
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => { setCatFilter(c); setPage(1); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all border whitespace-nowrap flex-shrink-0 ${catFilter === c ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'text-slate-500 border-white/8 hover:text-slate-300'}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search..."
              className="pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all w-40" />
          </div>
          <button onClick={() => { setForm(EMPTY); setAddOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all shadow-lg shadow-amber-500/20">
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-white/8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6">
                {['Item', 'ID', 'Category', 'Price', 'Qty', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={7}>
                  <div className="text-center py-12">
                    <Palette className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                    <p className="text-slate-500 text-sm">No items found</p>
                  </div>
                </td></tr>
              ) : paginated.map((a) => {
                const catColor = CAT_COLORS[a.category] ?? 'text-slate-400 bg-slate-500/10 border-slate-500/20';
                return (
                  <tr key={a.id} className="border-b border-white/4 hover:bg-white/2 transition-all">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={a.image || 'https://picsum.photos/seed/art/80/80'} alt={a.name}
                          className="w-10 h-10 rounded-xl object-cover border border-white/8 flex-shrink-0"
                          onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/art/80/80'; }} />
                        <div>
                          <p className="text-white text-sm font-medium">{a.name}</p>
                          <p className="text-slate-500 text-xs truncate max-w-[160px]">{a.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className="font-mono text-xs text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg">{a.id}</span></td>
                    <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-lg border ${catColor}`}>{a.category}</span></td>
                    <td className="px-4 py-3"><span className="text-white text-sm font-semibold">₹{a.price.toLocaleString('en-IN')}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${a.quantity === 0 ? 'bg-red-500' : a.quantity <= 4 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                        <span className="text-slate-300 text-sm">{a.quantity}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleToggle(a)} className="flex items-center gap-1.5">
                        {a.availability === 'in-stock'
                          ? <><ToggleRight className="w-5 h-5 text-emerald-400" /><span className="text-xs text-emerald-400">In Stock</span></>
                          : <><ToggleLeft className="w-5 h-5 text-slate-500" /><span className="text-xs text-slate-500">Out</span></>}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(a)} className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 transition-all"><Edit2 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setDeleteId(a.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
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

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Art & Stationery Item" size="lg">
        <ArtForm value={form} onChange={setForm} />
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={() => setAddOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all">Cancel</button>
          <button onClick={() => { if (!form.name || !form.price) return; addArt(form); setForm(EMPTY); setAddOpen(false); }}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">Add Item</button>
        </div>
      </Modal>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Item" subtitle={editId ?? ''} size="lg">
        <ArtForm value={form} onChange={setForm} />
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={() => setEditOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all">Cancel</button>
          <button onClick={() => { if (!editId) return; updateArt(editId, form); setEditOpen(false); setEditId(null); }}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">Save Changes</button>
        </div>
      </Modal>

      <ConfirmModal open={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteArt(deleteId)}
        title="Delete Item" message="This item will be permanently removed." confirmLabel="Delete" danger />
    </div>
  );
}
