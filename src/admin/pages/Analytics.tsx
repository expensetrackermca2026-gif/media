import { useMemo } from 'react';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { TrendingUp, IndianRupee, ShoppingBag, Users } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const MONTHS = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
const PIE_COLORS = ['#be941c', '#6366f1', '#10b981', '#f43f5e', '#14b8a6'];

const TOOLTIP_STYLE = {
  contentStyle: { background: 'rgba(10,14,26,0.98)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 12, color: '#f1f5f9' },
  itemStyle: { color: '#f1f5f9' },
  labelStyle: { color: '#64748b' },
};

function ChartCard({ title, subtitle, badge, children }: {
  title: string; subtitle: string; badge?: string; children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-white font-semibold">{title}</h3>
          <p className="text-slate-500 text-xs mt-0.5">{subtitle}</p>
        </div>
        {badge && <span className="text-emerald-400 text-xs font-medium bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/15">{badge}</span>}
      </div>
      {children}
    </div>
  );
}

export default function Analytics() {
  const { orders, customers, products, arts } = useAdmin();

  const totalRevenue = useMemo(() => orders.filter((o) => o.status === 'completed').reduce((s, o) => s + o.totalPrice, 0), [orders]);
  const completedOrders = orders.filter((o) => o.status === 'completed').length;

  // Monthly data (simulated with a deterministic seed)
  const monthlyData = useMemo(() => MONTHS.map((month, i) => ({
    month,
    revenue: Math.floor(15000 + Math.sin(i * 0.6) * 7000 + i * 2500),
    orders: Math.floor(4 + Math.sin(i * 0.4) * 2 + i * 0.9),
    customers: Math.floor(1 + i * 0.7 + Math.sin(i * 0.8)),
  })), []);

  // Category breakdown
  const catData = useMemo(() => {
    const map: Record<string, number> = {};
    [...products, ...arts].forEach((item) => { map[item.category] = (map[item.category] ?? 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [products, arts]);

  // Top products by name (simulated revenue)
  const topProducts = useMemo(() => {
    const ordered = [...products].sort((a, b) => b.price - a.price).slice(0, 5);
    return ordered.map((p) => ({ name: p.name.substring(0, 20), revenue: p.price * Math.floor(Math.random() * 5 + 2) }));
  }, [products]);

  const summaryCards = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: IndianRupee, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20', trend: '+18%' },
    { label: 'Completed Orders', value: completedOrders, icon: ShoppingBag, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20', trend: '+12%' },
    { label: 'Total Customers', value: customers.length, icon: Users, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', trend: '+22%' },
    { label: 'Avg Order Value', value: completedOrders > 0 ? `₹${Math.round(totalRevenue / completedOrders).toLocaleString('en-IN')}` : '₹0', icon: TrendingUp, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20', trend: '+5%' },
  ];

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">Analytics</h2>
        <p className="text-slate-500 text-sm">Business performance overview</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map(({ label, value, icon: Icon, color, bg, trend }) => (
          <div key={label} className="rounded-2xl border border-white/8 p-4 flex items-center gap-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <div className={`w-10 h-10 rounded-xl border ${bg} flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div>
              <p className="text-white font-bold text-lg">{value}</p>
              <p className="text-slate-500 text-xs">{label}</p>
              <span className="text-emerald-400 text-[10px] font-medium">{trend} this month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue trend + Orders chart */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartCard title="Monthly Revenue" subtitle="Last 12 months" badge="+18% YoY">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="aRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#be941c" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#be941c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#be941c" strokeWidth={2} fill="url(#aRevGrad)" dot={{ fill: '#be941c', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Orders Per Month" subtitle="Volume of orders placed" badge="+12% MoM">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [v, 'Orders']} />
              <Bar dataKey="orders" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Customer growth + Category pie */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartCard title="Customer Growth" subtitle="New customers per month" badge="+22%">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [v, 'Customers']} />
              <Line type="monotone" dataKey="customers" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Category Distribution" subtitle="Items by category">
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={240}>
              <PieChart>
                <Pie data={catData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                  {catData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip {...TOOLTIP_STYLE} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {catData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                  <span className="text-slate-400 text-xs flex-1 truncate">{d.name}</span>
                  <span className="text-white text-xs font-semibold">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Top products */}
      <ChartCard title="Top Products by Revenue" subtitle="Estimated revenue per product">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={topProducts} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
            <XAxis type="number" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
            <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} width={130} />
            <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
            <Bar dataKey="revenue" fill="#be941c" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
