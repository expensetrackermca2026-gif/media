import { useState } from 'react';
import { AdminProvider, useAdmin } from './context/AdminContext';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import ToastContainer from './components/ToastContainer';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Services from './pages/Services';
import Arts from './pages/Arts';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import WhatsApp from './pages/WhatsApp';
import Analytics from './pages/Analytics';
import Inventory from './pages/Inventory';
import Settings from './pages/Settings';
import type { AdminPage } from './types';

function AdminPanel() {
  const { isAuthenticated, theme } = useAdmin();
  const [page, setPage] = useState<AdminPage>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (!isAuthenticated) return <Login />;

  const renderPage = () => {
    switch (page) {
      case 'dashboard':  return <Dashboard />;
      case 'products':   return <Products />;
      case 'services':   return <Services />;
      case 'arts':       return <Arts />;
      case 'orders':     return <Orders />;
      case 'customers':  return <Customers />;
      case 'whatsapp':   return <WhatsApp />;
      case 'analytics':  return <Analytics />;
      case 'inventory':  return <Inventory />;
      case 'settings':   return <Settings />;
      default:           return <Dashboard />;
    }
  };

  return (
    <div
      data-admin-theme={theme}
      className="admin-root flex overflow-hidden"
      style={{ height: '100dvh', minHeight: '100vh' }}
    >
      {/* Mobile backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar — fixed overlay on mobile, static in flow on desktop */}
      <div
        className={[
          'fixed inset-y-0 left-0 z-50 flex-shrink-0',
          'lg:static lg:inset-auto lg:z-auto',
          'transition-transform duration-300 ease-out will-change-transform',
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
      >
        <Sidebar
          page={page}
          onNavigate={(p) => { setPage(p); setMobileSidebarOpen(false); }}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          page={page}
          onMenuToggle={() => setMobileSidebarOpen((o) => !o)}
        />
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          {renderPage()}
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}

export default function AdminApp() {
  return (
    <AdminProvider>
      <AdminPanel />
    </AdminProvider>
  );
}
