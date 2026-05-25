import {
  LayoutDashboard, Package, Briefcase, Palette, ShoppingBag,
  Users, MessageCircle, BarChart2, Archive, Settings, LogOut,
  Clapperboard, ChevronLeft, ChevronRight,
} from 'lucide-react';
import type { AdminPage } from '../types';
import { useAdmin } from '../context/AdminContext';

interface Props {
  page: AdminPage;
  onNavigate: (p: AdminPage) => void;
  collapsed: boolean;
  onToggle: () => void;
}

const NAV_ITEMS: { id: AdminPage; label: string; icon: React.ElementType; badge?: string }[] = [
  { id: 'dashboard',  label: 'Dashboard',         icon: LayoutDashboard },
  { id: 'products',   label: 'Products',           icon: Package },
  { id: 'services',   label: 'Services',           icon: Briefcase },
  { id: 'arts',       label: 'Arts & Stationery',  icon: Palette },
  { id: 'orders',     label: 'Orders',             icon: ShoppingBag },
  { id: 'customers',  label: 'Customers',          icon: Users },
  { id: 'whatsapp',   label: 'WhatsApp Orders',    icon: MessageCircle },
  { id: 'analytics',  label: 'Analytics',          icon: BarChart2 },
  { id: 'inventory',  label: 'Inventory',          icon: Archive },
  { id: 'settings',   label: 'Settings',           icon: Settings },
];

export default function Sidebar({ page, onNavigate, collapsed, onToggle }: Props) {
  const { logout, orders } = useAdmin();
  const pendingCount = orders.filter((o) => o.status === 'pending').length;

  return (
    <aside
      className="relative flex flex-col h-full transition-all duration-300"
      style={{
        width: collapsed ? 64 : 260,
        minWidth: collapsed ? 64 : 260,
        background: 'rgba(8,12,22,0.98)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Toggle button — desktop only */}
      <button
        onClick={onToggle}
        className="hidden lg:flex absolute -right-3 top-20 z-10 w-6 h-6 rounded-full bg-amber-500 text-white items-center justify-center shadow-lg shadow-amber-500/30 hover:bg-amber-400 transition-colors"
      >
        {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/5 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center flex-shrink-0 shadow-lg shadow-amber-500/20">
          <Clapperboard className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-white font-bold text-sm leading-tight whitespace-nowrap">Sathish Media</p>
            <p className="text-amber-500/70 text-[10px] font-mono uppercase tracking-widest whitespace-nowrap">Admin Panel</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto overflow-x-hidden">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = page === id;
          const showBadge = id === 'orders' && pendingCount > 0;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              title={collapsed ? label : undefined}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all group relative
                ${isActive
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'}
              `}
            >
              <div className={`flex-shrink-0 ${isActive ? 'text-amber-400' : 'text-slate-500 group-hover:text-white'}`}>
                <Icon className="w-4.5 h-4.5" style={{ width: 18, height: 18 }} />
              </div>
              {!collapsed && (
                <span className="font-medium whitespace-nowrap flex-1 text-left">{label}</span>
              )}
              {!collapsed && showBadge && (
                <span className="text-[10px] font-bold bg-amber-500 text-white rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                  {pendingCount}
                </span>
              )}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-amber-500 rounded-r-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-2 py-3 border-t border-white/5">
        <button
          onClick={logout}
          title={collapsed ? 'Logout' : undefined}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-red-400 hover:bg-red-500/5 transition-all border border-transparent hover:border-red-500/10"
        >
          <LogOut className="w-4.5 h-4.5 flex-shrink-0" style={{ width: 18, height: 18 }} />
          {!collapsed && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
