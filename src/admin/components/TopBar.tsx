import { Sun, Moon, Bell, Menu, Search, ChevronRight } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import type { AdminPage } from '../types';

const PAGE_TITLES: Record<AdminPage, string> = {
  dashboard:  'Dashboard',
  products:   'Products',
  services:   'Services',
  arts:       'Arts & Stationery',
  orders:     'Orders',
  customers:  'Customers',
  whatsapp:   'WhatsApp Orders',
  analytics:  'Analytics',
  inventory:  'Inventory',
  settings:   'Settings',
};

interface Props {
  page: AdminPage;
  onMenuToggle: () => void;
  onSearch?: (q: string) => void;
}

export default function TopBar({ page, onMenuToggle, onSearch }: Props) {
  const { theme, toggleTheme, adminUser, orders } = useAdmin();
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;

  return (
    <header
      className="flex items-center gap-4 px-6 py-3 border-b flex-shrink-0"
      style={{ background: 'rgba(8,12,22,0.95)', borderColor: 'rgba(255,255,255,0.06)', minHeight: 64 }}
    >
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-500">Admin</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-white font-semibold">{PAGE_TITLES[page]}</span>
      </div>

      <div className="flex-1" />

      {/* Search */}
      {onSearch && (
        <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/8 text-slate-400 text-sm w-56">
          <Search className="w-4 h-4 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            onChange={(e) => onSearch(e.target.value)}
            className="bg-transparent outline-none w-full placeholder-slate-600 text-white text-sm"
          />
        </div>
      )}

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="p-2 rounded-xl bg-white/5 border border-white/8 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
      >
        {theme === 'dark' ? <Sun className="w-4.5 h-4.5" style={{ width: 18, height: 18 }} /> : <Moon className="w-4.5 h-4.5" style={{ width: 18, height: 18 }} />}
      </button>

      {/* Notifications */}
      <button className="relative p-2 rounded-xl bg-white/5 border border-white/8 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
        <Bell className="w-4.5 h-4.5" style={{ width: 18, height: 18 }} />
        {pendingOrders > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 text-[9px] font-bold bg-amber-500 text-white rounded-full flex items-center justify-center">
            {pendingOrders > 9 ? '9+' : pendingOrders}
          </span>
        )}
      </button>

      {/* Admin avatar */}
      <div className="flex items-center gap-2.5 pl-2 border-l border-white/8">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-amber-500/20">
          {adminUser?.name?.charAt(0) ?? 'A'}
        </div>
        <div className="hidden sm:block">
          <p className="text-white text-xs font-semibold">{adminUser?.name ?? 'Admin'}</p>
          <p className="text-amber-500/70 text-[10px] font-mono">{adminUser?.role ?? 'Super Admin'}</p>
        </div>
      </div>
    </header>
  );
}
