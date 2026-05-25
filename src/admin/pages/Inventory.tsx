import { useState, useMemo } from 'react';
import { Search, AlertTriangle, CheckCircle2, Package, Palette, Edit2 } from 'lucide-react';
import Modal from '../components/Modal';
import { useAdmin } from '../context/AdminContext';
import type { AdminProduct, AdminArt } from '../types';

type InventoryItem = (AdminProduct | AdminArt) & { itemType: 'Product' | 'Art' };

function StockBar({ quantity, max = 50 }: { quantity: number; max?: number }) {
  const pct = Math.min(100, Math.round((quantity / max) * 100));
  const color = quantity === 0 ? 'bg-red-500' : quantity <= 4 ? 'bg-amber-500' : quantity <= 10 ? 'bg-yellow-400' : 'bg-emerald-500';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-slate-400 w-6 text-right">{quantity}</span>
    </div>
  );
}

export default function Inventory() {
  const { products, arts, updateProduct, updateArt } = useAdmin();
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Product' | 'Art'>('All');
  const [filterStatus, setFilterStatus] = useState<'All' | 'in-stock' | 'out-of-stock' | 'low'>('All');
  const [editItem, setEditItem] = useState<InventoryItem | null>(null);
  const [editQty, setEditQty] = useState(0);
  const [editAvail, setEditAvail] = useState<'in-stock' | 'out-of-stock'>('in-stock');

  const allItems: InventoryItem[] = useMemo(() => [
    ...products.map((p): InventoryItem => ({ ...p, itemType: 'Product' })),
    ...arts.map((a): InventoryItem => ({ ...a, itemType: 'Art' })),
  ], [products, arts]);

  const filtered = useMemo(() => {
    let list = allItems;
    if (filterType !== 'All') list = list.filter((i) => i.itemType === filterType);
    if (filterStatus === 'in-stock') list = list.filter((i) => i.availability === 'in-stock' && i.quantity > 4);
    if (filterStatus === 'out-of-stock') list = list.filter((i) => i.availability === 'out-of-stock' || i.quantity === 0);
    if (filterStatus === 'low') list = list.filter((i) => i.quantity > 0 && i.quantity <= 4);
    if (search) list = list.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()) || i.id.toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [allItems, filterType, filterStatus, search]);

  const stats = useMemo(() => ({
    total: allItems.length,
    inStock: allItems.filter((i) => i.availability === 'in-stock' && i.quantity > 0).length,
    lowStock: allItems.filter((i) => i.quantity > 0 && i.quantity <= 4).length,
    outOfStock: allItems.filter((i) => i.availability === 'out-of-stock' || i.quantity === 0).length,
  }), [allItems]);

  const openEdit = (item: InventoryItem) => {
    setEditItem(item);
    setEditQty(item.quantity);
    setEditAvail(item.availability);
  };

  const saveEdit = () => {
    if (!editItem) return;
    const updates = { quantity: editQty, availability: editAvail };
    if (editItem.itemType === 'Product') updateProduct(editItem.id, updates);
    else updateArt(editItem.id, updates);
    setEditItem(null);
  };

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">Inventory Management</h2>
        <p className="text-slate-500 text-sm">Track and update stock levels</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {[
          { label: 'Total Items', value: stats.total, color: 'text-white', bg: 'bg-white/5 border-white/10' },
          { label: 'In Stock',    value: stats.inStock, color: 'text-emerald-400', bg: 'bg-emerald-500/5 border-emerald-500/15' },
          { label: 'Low Stock',   value: stats.lowStock, color: 'text-amber-400', bg: 'bg-amber-500/5 border-amber-500/15' },
          { label: 'Out of Stock',value: stats.outOfStock, color: 'text-red-400', bg: 'bg-red-500/5 border-red-500/15' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`rounded-2xl border p-4 ${bg}`}>
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-slate-500 text-xs mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex gap-1 overflow-x-auto pb-0.5" style={{ WebkitOverflowScrolling: 'touch' }}>
            {(['All', 'Product', 'Art'] as const).map((t) => (
              <button key={t} onClick={() => setFilterType(t)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all whitespace-nowrap flex-shrink-0 ${filterType === t ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'text-slate-500 border-white/8 hover:text-slate-300'}`}>
                {t === 'Art' ? 'Arts & Stationery' : t}
              </button>
            ))}
          </div>
          <div className="flex gap-1 overflow-x-auto pb-0.5" style={{ WebkitOverflowScrolling: 'touch' }}>
            {(['All', 'in-stock', 'low', 'out-of-stock'] as const).map((s) => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all whitespace-nowrap flex-shrink-0 ${filterStatus === s ? 'bg-white/8 text-white border-white/20' : 'text-slate-500 border-white/8 hover:text-slate-300'}`}>
                {s === 'in-stock' ? 'In Stock' : s === 'out-of-stock' ? 'Out of Stock' : s === 'low' ? 'Low Stock' : 'All Status'}
              </button>
            ))}
          </div>
          <div className="relative sm:ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search inventory..."
              className="pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all w-full sm:w-48" />
          </div>
        </div>
      </div>

      {/* Inventory table */}
      <div className="rounded-2xl border border-white/8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6">
                {['Item', 'ID', 'Type', 'Category', 'Price', 'Stock Level', 'Status', 'Action'].map((h) => (
                  <th key={h} className="text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-12 text-slate-500 text-sm">No items found</td></tr>
              ) : filtered.map((item) => (
                <tr key={item.id} className="border-b border-white/4 hover:bg-white/2 transition-all">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={item.image || 'https://picsum.photos/seed/inv/80/80'} alt={item.name}
                        className="w-9 h-9 rounded-lg object-cover border border-white/8 flex-shrink-0"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/inv/80/80'; }} />
                      <span className="text-white text-sm font-medium">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="font-mono text-xs text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg">{item.id}</span></td>
                  <td className="px-4 py-3">
                    <span className={`flex items-center gap-1 text-xs ${item.itemType === 'Product' ? 'text-blue-400' : 'text-purple-400'}`}>
                      {item.itemType === 'Product' ? <Package className="w-3 h-3" /> : <Palette className="w-3 h-3" />}
                      {item.itemType}
                    </span>
                  </td>
                  <td className="px-4 py-3"><span className="text-slate-400 text-xs">{item.category}</span></td>
                  <td className="px-4 py-3"><span className="text-white text-sm font-semibold">₹{item.price.toLocaleString('en-IN')}</span></td>
                  <td className="px-4 py-3 min-w-[140px]"><StockBar quantity={item.quantity} /></td>
                  <td className="px-4 py-3">
                    {item.quantity === 0 || item.availability === 'out-of-stock' ? (
                      <span className="flex items-center gap-1 text-xs text-red-400"><AlertTriangle className="w-3 h-3" />Out of Stock</span>
                    ) : item.quantity <= 4 ? (
                      <span className="flex items-center gap-1 text-xs text-amber-400"><AlertTriangle className="w-3 h-3" />Low Stock</span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-emerald-400"><CheckCircle2 className="w-3 h-3" />In Stock</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => openEdit(item)} className="flex items-center gap-1 p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 transition-all">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit stock modal */}
      <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Update Stock" subtitle={editItem?.id} size="sm">
        <div className="p-6 space-y-4">
          <div>
            <p className="text-slate-300 text-sm font-semibold mb-1">{editItem?.name}</p>
            <p className="text-slate-500 text-xs">Current stock: {editItem?.quantity} units</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">New Quantity</label>
            <input type="number" value={editQty} onChange={(e) => setEditQty(Number(e.target.value))} min={0}
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Availability</label>
            <select value={editAvail} onChange={(e) => setEditAvail(e.target.value as 'in-stock' | 'out-of-stock')}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0f1421] border border-white/10 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-all">
              <option value="in-stock">In Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setEditItem(null)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all">Cancel</button>
            <button onClick={saveEdit} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">Update Stock</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
