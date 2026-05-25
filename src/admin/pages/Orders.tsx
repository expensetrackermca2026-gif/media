import { useState, useMemo } from 'react';
import { Search, Eye, Trash2, Clock, CheckCircle2, XCircle, MessageCircle } from 'lucide-react';
import Modal, { ConfirmModal } from '../components/Modal';
import { useAdmin } from '../context/AdminContext';
import type { AdminOrder, OrderStatus } from '../types';

const STATUSES: { value: OrderStatus | 'all'; label: string; color: string }[] = [
  { value: 'all',       label: 'All',       color: 'text-slate-400' },
  { value: 'pending',   label: 'Pending',   color: 'text-amber-400' },
  { value: 'confirmed', label: 'Confirmed', color: 'text-blue-400' },
  { value: 'completed', label: 'Completed', color: 'text-emerald-400' },
  { value: 'cancelled', label: 'Cancelled', color: 'text-red-400' },
];

const STATUS_STYLE: Record<OrderStatus, string> = {
  pending:   'text-amber-400 bg-amber-500/10 border-amber-500/20',
  confirmed: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  completed: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  cancelled: 'text-red-400 bg-red-500/10 border-red-500/20',
};

function buildWhatsAppMsg(order: AdminOrder): string {
  const items = order.items.map((item, i) =>
    `${i + 1}.\nItem: ${item.itemName}\nID: ${item.itemId}\nQty: ${item.quantity}\nPrice: ₹${item.price}`
  ).join('\n\n');
  return encodeURIComponent(
    `🛒 ORDER STATUS UPDATE - SATHISH MEDIA\n\nDear ${order.customerName},\n\nYour order ${order.id} has been updated.\n\nOrder Details:\n\n${items}\n\n━━━━━━━━━━━━━\nTotal: ₹${order.totalPrice.toLocaleString('en-IN')}\n\nThank you,\nSathish Media Production House`
  );
}

function OrderDetail({ order }: { order: AdminOrder }) {
  const { updateOrderStatus } = useAdmin();
  const sendWhatsApp = () => {
    window.open(`https://wa.me/91${order.customerPhone}?text=${buildWhatsAppMsg(order)}`, '_blank');
  };

  return (
    <div className="p-6 space-y-4">
      {/* Customer info */}
      <div className="p-4 rounded-xl bg-white/3 border border-white/8">
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">Customer Details</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[10px] text-slate-500">Name</p>
            <p className="text-white text-sm font-semibold">{order.customerName}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500">Phone</p>
            <p className="text-white text-sm font-mono">{order.customerPhone}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500">Order ID</p>
            <p className="text-amber-400 text-sm font-mono font-bold">{order.id}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500">Date</p>
            <p className="text-white text-sm">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
          </div>
        </div>
      </div>

      {/* Items */}
      <div>
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">Ordered Items</p>
        <div className="space-y-2">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/6">
              <div>
                <p className="text-white text-sm font-medium">{item.itemName}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-amber-400 text-[10px] font-mono">{item.itemId}</span>
                  <span className="text-slate-600 text-xs">× {item.quantity}</span>
                </div>
              </div>
              <span className="text-white font-semibold text-sm">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-3 mt-2 border-t border-white/8">
          <span className="text-slate-400 font-medium text-sm">Total</span>
          <span className="text-white font-bold text-lg">₹{order.totalPrice.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* Status update */}
      <div>
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">Update Status</p>
        <div className="flex flex-wrap gap-2">
          {(['pending', 'confirmed', 'completed', 'cancelled'] as OrderStatus[]).map((s) => (
            <button key={s} onClick={() => updateOrderStatus(order.id, s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all capitalize ${order.status === s ? STATUS_STYLE[s] : 'text-slate-500 border-white/8 hover:border-white/15'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* WhatsApp */}
      <button onClick={sendWhatsApp}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold hover:bg-emerald-500/15 transition-all">
        <MessageCircle className="w-4 h-4" />
        Send WhatsApp Update
      </button>
    </div>
  );
}

export default function Orders() {
  const { orders, deleteOrder } = useAdmin();
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [viewOrder, setViewOrder] = useState<AdminOrder | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;

  const filtered = useMemo(() => {
    let list = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (statusFilter !== 'all') list = list.filter((o) => o.status === statusFilter);
    if (search) list = list.filter((o) => o.customerName.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [orders, statusFilter, search]);

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: orders.length };
    orders.forEach((o) => { c[o.status] = (c[o.status] ?? 0) + 1; });
    return c;
  }, [orders]);

  return (
    <div className="p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Orders</h2>
          <p className="text-slate-500 text-sm">{orders.length} total orders</p>
        </div>
        <div className="sm:ml-auto flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search orders..."
              className="pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all w-48" />
          </div>
        </div>
      </div>

      {/* Status filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {STATUSES.map(({ value, label, color }) => (
          <button key={value} onClick={() => { setStatusFilter(value); setPage(1); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${statusFilter === value ? `${color} bg-white/5 border-white/15` : 'text-slate-500 border-white/8 hover:text-slate-300'}`}>
            {label}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${statusFilter === value ? 'bg-white/10' : 'bg-white/5'}`}>{counts[value] ?? 0}</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-white/8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6">
                {['Order ID', 'Customer', 'Phone', 'Items', 'Total', 'Status', 'Date', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-12 text-slate-500 text-sm">No orders found</td></tr>
              ) : paginated.map((o) => (
                <tr key={o.id} className="border-b border-white/4 hover:bg-white/2 transition-all">
                  <td className="px-4 py-3"><span className="font-mono text-xs text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg">{o.id}</span></td>
                  <td className="px-4 py-3"><span className="text-white text-sm font-medium">{o.customerName}</span></td>
                  <td className="px-4 py-3"><span className="text-slate-400 text-sm font-mono">{o.customerPhone}</span></td>
                  <td className="px-4 py-3"><span className="text-slate-400 text-sm">{o.items.length} item{o.items.length !== 1 ? 's' : ''}</span></td>
                  <td className="px-4 py-3"><span className="text-white font-semibold text-sm">₹{o.totalPrice.toLocaleString('en-IN')}</span></td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-lg border capitalize font-medium ${STATUS_STYLE[o.status]}`}>{o.status}</span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap"><span className="text-slate-400 text-xs">{new Date(o.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setViewOrder(o)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"><Eye className="w-3.5 h-3.5" /></button>
                      <button onClick={() => {
                        window.open(`https://wa.me/91${o.customerPhone}?text=${buildWhatsAppMsg(o)}`, '_blank');
                      }} className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all"><MessageCircle className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteId(o.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 className="w-3.5 h-3.5" /></button>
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

      {/* View Order Modal */}
      <Modal open={!!viewOrder} onClose={() => setViewOrder(null)} title="Order Details" subtitle={viewOrder?.id} size="md">
        {viewOrder && <OrderDetail order={viewOrder} />}
      </Modal>

      <ConfirmModal open={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteOrder(deleteId)}
        title="Delete Order" message="This order will be permanently removed." confirmLabel="Delete" danger />
    </div>
  );
}
