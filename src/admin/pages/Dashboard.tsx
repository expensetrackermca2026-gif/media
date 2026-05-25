import { useMemo } from 'react';
import {
  ShoppingBag, IndianRupee, Package, Briefcase, Users, Palette,
  TrendingUp, TrendingDown, AlertTriangle, Clock, CheckCircle2, XCircle,
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart, Legend,
} from 'recharts';
import { useAdmin } from '../context/AdminContext';

const MONTHS = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];

const STATUS_CONFIG = {
  pending:   { color: 'text-amber-400',  bg: 'bg-amber-500/10',  label: 'Pending',   icon: Clock },
  confirmed: { color: 'text-blue-400',   bg: 'bg-blue-500/10',   label: 'Confirmed', icon: CheckCircle2 },
  completed: { color: 'text-emerald-400',bg: 'bg-emerald-500/10',label: 'Completed', icon: CheckCircle2 },
  cancelled: { color: 'text-red-400',    bg: 'bg-red-500/10',    label: 'Cancelled', icon: XCircle },
};

function StatCard({ title, value, subtitle, icon: Icon, color, trend }: {
  title: string; value: string | number; subtitle: string;
  icon: React.ElementType; color: string; trend?: { value: number; up: boolean };
}) {
  return (
    <div className="rounded-2xl border border-white/8 p-5 flex flex-col gap-4 hover:border-white/15 transition-all group"
      style={{ background: 'rgba(255,255,255,0.03)' }}>
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-medium ${trend.up ? 'text-emerald-400' : 'text-red-400'}`}>
            {trend.up ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {Math.abs(trend.value)}%
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-slate-400 text-xs mt-0.5">{title}</p>
        <p className="text-slate-600 text-[11px] mt-1">{subtitle}</p>
      </div>
    </div>
  );
}

const chartTooltipStyle = {
  contentStyle: { background: 'rgba(10,14,26,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 12 },
  labelStyle: { color: '#94a3b8' },
  itemStyle: { color: '#f1f5f9' },
};

export default function Dashboard() {
  const { products, services, arts, orders, customers } = useAdmin();

  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status === 'completed').reduce((s, o) => s + o.totalPrice, 0),
    [orders]
  );

  const lowStock = useMemo(() => [
    ...products.filter((p) => p.quantity <= 4).map((p) => ({ ...p, type: 'Product' })),
    ...arts.filter((a) => a.quantity <= 4).map((a) => ({ ...a, type: 'Art' })),
  ], [products, arts]);

  const recentOrders = useMemo(() => [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6), [orders]);

  // Generate realistic monthly chart data
  const chartData = useMemo(() => MONTHS.map((month, i) => ({
    month,
    revenue: Math.floor(18000 + Math.sin(i * 0.7) * 8000 + i * 2200 + Math.random() * 3000),
    orders: Math.floor(5 + Math.sin(i * 0.5) * 3 + i * 0.8 + Math.random() * 2),
    customers: Math.floor(2 + i * 0.6 + Math.random() * 2),
  })), []);

  const fmtCurrency = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <div className="p-6 space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Total Revenue" value={fmtCurrency(totalRevenue)} subtitle="From completed orders"
          icon={IndianRupee} color="bg-amber-500" trend={{ value: 18, up: true }} />
        <StatCard title="Total Orders" value={orders.length} subtitle={`${orders.filter(o=>o.status==='pending').length} pending`}
          icon={ShoppingBag} color="bg-indigo-500" trend={{ value: 12, up: true }} />
        <StatCard title="Total Products" value={products.length} subtitle={`${products.filter(p=>p.availability==='in-stock').length} in stock`}
          icon={Package} color="bg-teal-500" trend={{ value: 5, up: true }} />
        <StatCard title="Total Services" value={services.length} subtitle="Active offerings"
          icon={Briefcase} color="bg-violet-500" trend={{ value: 8, up: true }} />
        <StatCard title="Customers" value={customers.length} subtitle="Registered"
          icon={Users} color="bg-emerald-500" trend={{ value: 22, up: true }} />
        <StatCard title="Arts & Stationery" value={arts.length} subtitle={`${arts.filter(a=>a.availability==='in-stock').length} available`}
          icon={Palette} color="bg-rose-500" trend={{ value: 3, up: false }} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Revenue chart */}
        <div className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-semibold">Revenue Trend</h3>
              <p className="text-slate-500 text-xs mt-0.5">Last 12 months</p>
            </div>
            <span className="text-emerald-400 text-xs font-medium bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/15">+18% YoY</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#be941c" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#be941c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip {...chartTooltipStyle} formatter={(v: number) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#be941c" strokeWidth={2} fill="url(#revGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Orders chart */}
        <div className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-semibold">Monthly Orders</h3>
              <p className="text-slate-500 text-xs mt-0.5">Orders per month</p>
            </div>
            <span className="text-blue-400 text-xs font-medium bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/15">+12% MoM</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...chartTooltipStyle} formatter={(v: number) => [v, 'Orders']} />
              <Bar dataKey="orders" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row: Recent orders + Low stock */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Recent orders */}
        <div className="xl:col-span-2 rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Recent Orders</h3>
            <span className="text-slate-500 text-xs">{orders.length} total</span>
          </div>
          <div className="space-y-2">
            {recentOrders.map((order) => {
              const cfg = STATUS_CONFIG[order.status];
              const Icon = cfg.icon;
              return (
                <div key={order.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-all">
                  <div className={`w-8 h-8 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${cfg.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white text-sm font-medium">{order.customerName}</span>
                      <span className="text-slate-600 text-xs font-mono">{order.id}</span>
                    </div>
                    <p className="text-slate-500 text-xs truncate">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white text-sm font-semibold">₹{order.totalPrice.toLocaleString('en-IN')}</p>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                      {cfg.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Low stock alerts */}
        <div className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h3 className="text-white font-semibold">Low Stock Alerts</h3>
            {lowStock.length > 0 && (
              <span className="ml-auto text-[10px] font-bold bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/15">
                {lowStock.length} items
              </span>
            )}
          </div>
          {lowStock.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <p className="text-slate-400 text-sm">All items are well-stocked</p>
            </div>
          ) : (
            <div className="space-y-2">
              {lowStock.slice(0, 8).map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium truncate">{item.name}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[10px] text-slate-500 font-mono">{item.id}</span>
                      <span className="text-[10px] text-slate-600">·</span>
                      <span className="text-[10px] text-amber-500/70">{(item as any).type}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    {item.quantity === 0 ? (
                      <span className="text-[10px] font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">Out</span>
                    ) : (
                      <span className="text-[10px] font-bold text-amber-400">{item.quantity} left</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
