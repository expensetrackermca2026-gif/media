import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import type {
  AdminContextType, AdminProduct, AdminService, AdminArt,
  AdminOrder, AdminCustomer, AdminUser, OrderStatus, Toast,
} from '../types';
import { api } from '../../lib/api';
import { getSocket } from '../../lib/socket';

const ADMIN_CREDS = { email: 'admin@sathishmedia.com', password: 'Admin@2024' };
const AUTH_KEY = 'smp_admin_auth';
const THEME_KEY = 'smp_admin_theme';

function loadAuth(): AdminUser | null {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); } catch { return null; }
}

const AdminContext = createContext<AdminContextType | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'light' ? 'light' : 'dark';
  });
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [services, setServices] = useState<AdminService[]>([]);
  const [arts, setArts] = useState<AdminArt[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // ── Bootstrap ──────────────────────────────────────────────────────────────
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const auth = loadAuth();
    if (auth) { setIsAuthenticated(true); setAdminUser(auth); }

    // Load full store from server
    api.getStore().then((data) => {
      setProducts(data.products);
      setServices(data.services);
      setArts(data.arts);
      setOrders(data.orders);
      setCustomers(data.customers);
    }).catch(console.error);

    // Socket: receive live broadcasts from server
    const socket = getSocket();

    const onInit = (data: { products: AdminProduct[]; services: AdminService[]; arts: AdminArt[]; orders: AdminOrder[]; customers: AdminCustomer[] }) => {
      setProducts(data.products);
      setServices(data.services);
      setArts(data.arts);
      setOrders(data.orders);
      setCustomers(data.customers);
    };

    const onUpdate = ({ type, data }: { type: string; data: unknown }) => {
      if (type === 'products') setProducts(data as AdminProduct[]);
      if (type === 'services') setServices(data as AdminService[]);
      if (type === 'arts') setArts(data as AdminArt[]);
      if (type === 'orders') setOrders(data as AdminOrder[]);
      if (type === 'customers') setCustomers(data as AdminCustomer[]);
    };

    const onNewOrder = (order: AdminOrder) => {
      // Flash a toast for live order notifications
      addToastRef.current(`🛒 New order ${order.id} from ${order.customerName}!`, 'info');
    };

    socket.on('store:init', onInit);
    socket.on('store:update', onUpdate);
    socket.on('order:new', onNewOrder);

    return () => {
      socket.off('store:init', onInit);
      socket.off('store:update', onUpdate);
      socket.off('order:new', onNewOrder);
    };
  }, []);

  // ── Toasts ─────────────────────────────────────────────────────────────────
  const addToast = useCallback((message: string, type: Toast['type']) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  // Stable ref so socket callback can call addToast without stale closure
  const addToastRef = useRef(addToast);
  useEffect(() => { addToastRef.current = addToast; }, [addToast]);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Auth ───────────────────────────────────────────────────────────────────
  const login = useCallback((email: string, password: string): boolean => {
    if (email === ADMIN_CREDS.email && password === ADMIN_CREDS.password) {
      const user: AdminUser = { email, name: 'Sathish Admin', role: 'Super Admin' };
      setIsAuthenticated(true);
      setAdminUser(user);
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setAdminUser(null);
    localStorage.removeItem(AUTH_KEY);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(THEME_KEY, next);
      return next;
    });
  }, []);

  // ── Products ───────────────────────────────────────────────────────────────
  const addProduct = useCallback((p: Omit<AdminProduct, 'id' | 'createdAt'>) => {
    api.createProduct(p)
      .then((item) => {
        setProducts((prev) => [item, ...prev]);
        addToastRef.current('Product added successfully!', 'success');
      })
      .catch(() => addToastRef.current('Failed to add product.', 'error'));
  }, []);

  const updateProduct = useCallback((id: string, p: Partial<AdminProduct>) => {
    // Optimistic update
    setProducts((prev) => prev.map((x) => x.id === id ? { ...x, ...p } : x));
    api.updateProduct(id, p)
      .then(() => addToastRef.current('Product updated!', 'success'))
      .catch(() => addToastRef.current('Failed to update product.', 'error'));
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((x) => x.id !== id));
    api.deleteProduct(id)
      .then(() => addToastRef.current('Product deleted.', 'info'))
      .catch(() => addToastRef.current('Failed to delete product.', 'error'));
  }, []);

  // ── Services ───────────────────────────────────────────────────────────────
  const addService = useCallback((s: Omit<AdminService, 'id' | 'createdAt'>) => {
    api.createService(s)
      .then((item) => {
        setServices((prev) => [item, ...prev]);
        addToastRef.current('Service added successfully!', 'success');
      })
      .catch(() => addToastRef.current('Failed to add service.', 'error'));
  }, []);

  const updateService = useCallback((id: string, s: Partial<AdminService>) => {
    setServices((prev) => prev.map((x) => x.id === id ? { ...x, ...s } : x));
    api.updateService(id, s)
      .then(() => addToastRef.current('Service updated!', 'success'))
      .catch(() => addToastRef.current('Failed to update service.', 'error'));
  }, []);

  const deleteService = useCallback((id: string) => {
    setServices((prev) => prev.filter((x) => x.id !== id));
    api.deleteService(id)
      .then(() => addToastRef.current('Service deleted.', 'info'))
      .catch(() => addToastRef.current('Failed to delete service.', 'error'));
  }, []);

  // ── Arts ───────────────────────────────────────────────────────────────────
  const addArt = useCallback((a: Omit<AdminArt, 'id' | 'createdAt'>) => {
    api.createArt(a)
      .then((item) => {
        setArts((prev) => [item, ...prev]);
        addToastRef.current('Art item added!', 'success');
      })
      .catch(() => addToastRef.current('Failed to add art item.', 'error'));
  }, []);

  const updateArt = useCallback((id: string, a: Partial<AdminArt>) => {
    setArts((prev) => prev.map((x) => x.id === id ? { ...x, ...a } : x));
    api.updateArt(id, a)
      .then(() => addToastRef.current('Art item updated!', 'success'))
      .catch(() => addToastRef.current('Failed to update art item.', 'error'));
  }, []);

  const deleteArt = useCallback((id: string) => {
    setArts((prev) => prev.filter((x) => x.id !== id));
    api.deleteArt(id)
      .then(() => addToastRef.current('Art item deleted.', 'info'))
      .catch(() => addToastRef.current('Failed to delete art item.', 'error'));
  }, []);

  // ── Orders ─────────────────────────────────────────────────────────────────
  const addOrder = useCallback((o: Omit<AdminOrder, 'id' | 'createdAt'>) => {
    api.createOrder(o)
      .then((item) => {
        setOrders((prev) => [item, ...prev]);
        addToastRef.current('Order created!', 'success');
      })
      .catch(() => addToastRef.current('Failed to create order.', 'error'));
  }, []);

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((x) => x.id === id ? { ...x, status } : x));
    api.updateOrderStatus(id, status)
      .then(() => addToastRef.current(`Order status → ${status}.`, 'success'))
      .catch(() => addToastRef.current('Failed to update status.', 'error'));
  }, []);

  const deleteOrder = useCallback((id: string) => {
    setOrders((prev) => prev.filter((x) => x.id !== id));
    api.deleteOrder(id)
      .then(() => addToastRef.current('Order removed.', 'info'))
      .catch(() => addToastRef.current('Failed to delete order.', 'error'));
  }, []);

  // ── Customers ──────────────────────────────────────────────────────────────
  const addCustomer = useCallback((c: Omit<AdminCustomer, 'id' | 'joinedAt'>) => {
    api.createCustomer(c)
      .then((item) => {
        setCustomers((prev) => [item, ...prev]);
        addToastRef.current('Customer added!', 'success');
      })
      .catch(() => addToastRef.current('Failed to add customer.', 'error'));
  }, []);

  const updateCustomer = useCallback((id: string, c: Partial<AdminCustomer>) => {
    setCustomers((prev) => prev.map((x) => x.id === id ? { ...x, ...c } : x));
    api.updateCustomer(id, c)
      .then(() => addToastRef.current('Customer updated!', 'success'))
      .catch(() => addToastRef.current('Failed to update customer.', 'error'));
  }, []);

  const deleteCustomer = useCallback((id: string) => {
    setCustomers((prev) => prev.filter((x) => x.id !== id));
    api.deleteCustomer(id)
      .then(() => addToastRef.current('Customer removed.', 'info'))
      .catch(() => addToastRef.current('Failed to delete customer.', 'error'));
  }, []);

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated, adminUser, login, logout,
        theme, toggleTheme,
        products, addProduct, updateProduct, deleteProduct,
        services, addService, updateService, deleteService,
        arts, addArt, updateArt, deleteArt,
        orders, addOrder, updateOrderStatus, deleteOrder,
        customers, addCustomer, updateCustomer, deleteCustomer,
        toasts, addToast, removeToast,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin(): AdminContextType {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}
