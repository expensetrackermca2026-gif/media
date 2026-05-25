import { useState, useMemo } from 'react';
import { Plus, Search, Edit2, Trash2, Package, Tag, ToggleLeft, ToggleRight } from 'lucide-react';
import Modal, { ConfirmModal } from '../components/Modal';
import ImageUpload from '../components/ImageUpload';
import { useAdmin } from '../context/AdminContext';
import type { AdminProduct } from '../types';

const CATEGORIES = ['Photography', 'Videography', 'Lighting', 'Audio', 'Accessories', 'Storage', 'Other'];

const EMPTY: Omit<AdminProduct, 'id' | 'createdAt'> = {
  name: '', description: '', price: 0, category: 'Photography',
  image: '', quantity: 1, availability: 'in-stock',
};

function ProductForm({ value, onChange }: {
  value: Omit<AdminProduct, 'id' | 'createdAt'>;
  onChange: (v: Omit<AdminProduct, 'id' | 'createdAt'>) => void;
}) {
  const f = <K extends keyof typeof value>(key: K, val: (typeof value)[K]) => onChange({ ...value, [key]: val });

  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Product Name *</label>
          <input value={value.name} onChange={(e) => f('name', e.target.value)} placeholder="Enter product name"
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
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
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
          <textarea value={value.description} onChange={(e) => f('description', e.target.value)} rows={3} placeholder="Product description..."
            className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all resize-none" />
        </div>
        <div className="col-span-2">
          <ImageUpload value={value.image} onChange={(url) => f('image', url)} label="Product Image" />
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useAdmin();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [form, setForm] = useState<Omit<AdminProduct, 'id' | 'createdAt'>>(EMPTY);
  const [editId, setEditId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;

  const filtered = useMemo(() => {
    let list = products;
    if (catFilter !== 'All') list = list.filter((p) => p.category === catFilter);
    if (search) list = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [products, search, catFilter]);

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));

  const openEdit = (p: AdminProduct) => {
    setForm({ name: p.name, description: p.description, price: p.price, category: p.category, image: p.image, quantity: p.quantity, availability: p.availability });
    setEditId(p.id); setEditOpen(true);
  };

  const handleAdd = () => {
    if (!form.name || !form.price) return;
    addProduct(form); setForm(EMPTY); setAddOpen(false);
  };

  const handleEdit = () => {
    if (!editId || !form.name) return;
    updateProduct(editId, form); setEditOpen(false); setEditId(null);
  };

  const handleToggleStock = (p: AdminProduct) => {
    updateProduct(p.id, { availability: p.availability === 'in-stock' ? 'out-of-stock' : 'in-stock' });
  };

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Products</h2>
          <p className="text-slate-500 text-sm mt-0.5">{products.length} total products</p>
        </div>
        <div className="sm:ml-auto flex items-center gap-3 flex-wrap">
          {/* Category filter */}
          <select value={catFilter} onChange={(e) => { setCatFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-all">
            <option>All</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search products..."
              className="pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all w-48" />
          </div>
          <button onClick={() => { setForm(EMPTY); setAddOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all shadow-lg shadow-amber-500/20">
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-white/8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6">
                {['Product', 'ID', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-12 text-slate-500 text-sm">No products found</td></tr>
              ) : paginated.map((p) => (
                <tr key={p.id} className="border-b border-white/4 hover:bg-white/2 transition-all">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image || 'https://picsum.photos/seed/ph/80/80'} alt={p.name}
                        className="w-10 h-10 rounded-xl object-cover border border-white/8 flex-shrink-0"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/ph/80/80'; }} />
                      <div>
                        <p className="text-white text-sm font-medium">{p.name}</p>
                        <p className="text-slate-500 text-xs truncate max-w-[160px]">{p.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="font-mono text-xs text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg">{p.id}</span></td>
                  <td className="px-4 py-3"><span className="text-slate-400 text-xs">{p.category}</span></td>
                  <td className="px-4 py-3"><span className="text-white text-sm font-semibold">₹{p.price.toLocaleString('en-IN')}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${p.quantity === 0 ? 'bg-red-500' : p.quantity <= 4 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                      <span className="text-slate-300 text-sm">{p.quantity}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleToggleStock(p)} className="flex items-center gap-1.5">
                      {p.availability === 'in-stock'
                        ? <><ToggleRight className="w-5 h-5 text-emerald-400" /><span className="text-xs text-emerald-400">In Stock</span></>
                        : <><ToggleLeft className="w-5 h-5 text-slate-500" /><span className="text-xs text-slate-500">Out</span></>}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 transition-all"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteId(p.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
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

      {/* Add Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add New Product" subtitle="Fill in product details" size="lg">
        <ProductForm value={form} onChange={setForm} />
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={() => setAddOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all">Cancel</button>
          <button onClick={handleAdd} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">Add Product</button>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Product" subtitle={editId ?? ''} size="lg">
        <ProductForm value={form} onChange={setForm} />
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={() => setEditOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all">Cancel</button>
          <button onClick={handleEdit} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">Save Changes</button>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <ConfirmModal
        open={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteProduct(deleteId)}
        title="Delete Product" message="This product will be permanently removed. This action cannot be undone."
        confirmLabel="Delete" danger
      />
    </div>
  );
}
