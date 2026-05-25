import { useState, useMemo } from 'react';
import { Plus, Search, Edit2, Trash2, Briefcase } from 'lucide-react';
import Modal, { ConfirmModal } from '../components/Modal';
import ImageUpload from '../components/ImageUpload';
import { useAdmin } from '../context/AdminContext';
import type { AdminService } from '../types';

const EMPTY: Omit<AdminService, 'id' | 'createdAt'> = { name: '', description: '', price: 0, image: '' };

function ServiceForm({ value, onChange }: {
  value: Omit<AdminService, 'id' | 'createdAt'>;
  onChange: (v: Omit<AdminService, 'id' | 'createdAt'>) => void;
}) {
  const f = <K extends keyof typeof value>(key: K, val: (typeof value)[K]) => onChange({ ...value, [key]: val });
  return (
    <div className="p-6 space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">Service Name *</label>
        <input value={value.name} onChange={(e) => f('name', e.target.value)} placeholder="e.g. Wedding Photography"
          className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all" />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">Starting Price (₹) *</label>
        <input type="number" value={value.price || ''} onChange={(e) => f('price', Number(e.target.value))} placeholder="0"
          className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all" />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">Description *</label>
        <textarea value={value.description} onChange={(e) => f('description', e.target.value)} rows={4} placeholder="Describe what's included in this service..."
          className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all resize-none" />
      </div>
      <ImageUpload value={value.image} onChange={(url) => f('image', url)} label="Cover Image" />
    </div>
  );
}

export default function Services() {
  const { services, addService, updateService, deleteService } = useAdmin();
  const [search, setSearch] = useState('');
  const [form, setForm] = useState<Omit<AdminService, 'id' | 'createdAt'>>(EMPTY);
  const [editId, setEditId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!search) return services;
    return services.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase()));
  }, [services, search]);

  const openEdit = (s: AdminService) => {
    setForm({ name: s.name, description: s.description, price: s.price, image: s.image });
    setEditId(s.id); setEditOpen(true);
  };

  return (
    <div className="p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Services</h2>
          <p className="text-slate-500 text-sm">{services.length} active services</p>
        </div>
        <div className="sm:ml-auto flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search services..."
              className="pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all w-48" />
          </div>
          <button onClick={() => { setForm(EMPTY); setAddOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all shadow-lg shadow-amber-500/20">
            <Plus className="w-4 h-4" /> Add Service
          </button>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((s) => (
          <div key={s.id} className="rounded-2xl border border-white/8 overflow-hidden hover:border-white/15 transition-all group"
            style={{ background: 'rgba(255,255,255,0.02)' }}>
            <div className="relative h-44 overflow-hidden">
              <img src={s.image || 'https://picsum.photos/seed/srv/400/300'} alt={s.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/srv/400/300'; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-transparent to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="font-mono text-xs text-amber-400 bg-[#080c14]/80 border border-amber-500/20 px-2.5 py-1 rounded-lg backdrop-blur-sm">{s.id}</span>
              </div>
              <div className="absolute top-3 right-3 flex gap-2">
                <button onClick={() => openEdit(s)} className="w-8 h-8 rounded-lg bg-[#080c14]/80 border border-white/10 text-slate-400 hover:text-amber-400 hover:border-amber-500/30 flex items-center justify-center backdrop-blur-sm transition-all">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => setDeleteId(s.id)} className="w-8 h-8 rounded-lg bg-[#080c14]/80 border border-white/10 text-slate-400 hover:text-red-400 hover:border-red-500/30 flex items-center justify-center backdrop-blur-sm transition-all">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-white font-semibold text-sm">{s.name}</h3>
                  <p className="text-slate-500 text-xs mt-1 line-clamp-2">{s.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                <span className="text-amber-400 font-bold text-base">₹{s.price.toLocaleString('en-IN')}</span>
                <span className="text-slate-600 text-xs">Starting from</span>
              </div>
            </div>
          </div>
        ))}

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="col-span-3 text-center py-16">
            <Briefcase className="w-10 h-10 text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">No services found</p>
          </div>
        )}
      </div>

      {/* Add Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add New Service" size="md">
        <ServiceForm value={form} onChange={setForm} />
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={() => setAddOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all">Cancel</button>
          <button onClick={() => { if (!form.name || !form.price) return; addService(form); setForm(EMPTY); setAddOpen(false); }}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">Add Service</button>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Service" subtitle={editId ?? ''} size="md">
        <ServiceForm value={form} onChange={setForm} />
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={() => setEditOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all">Cancel</button>
          <button onClick={() => { if (!editId) return; updateService(editId, form); setEditOpen(false); setEditId(null); }}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">Save Changes</button>
        </div>
      </Modal>

      <ConfirmModal open={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteService(deleteId)}
        title="Delete Service" message="This service will be permanently removed." confirmLabel="Delete" danger />
    </div>
  );
}
