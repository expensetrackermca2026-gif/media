export type AdminPage =
  | 'dashboard'
  | 'products'
  | 'services'
  | 'arts'
  | 'orders'
  | 'customers'
  | 'whatsapp'
  | 'analytics'
  | 'inventory'
  | 'settings';

export type OrderStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type StockStatus = 'in-stock' | 'out-of-stock';

export interface AdminProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  quantity: number;
  availability: StockStatus;
  createdAt: string;
}

export interface AdminService {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  createdAt: string;
}

export interface AdminArt {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  quantity: number;
  availability: StockStatus;
  createdAt: string;
}

export interface OrderItem {
  itemId: string;
  itemName: string;
  quantity: number;
  price: number;
}

export interface AdminOrder {
  id: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  createdAt: string;
}

export interface AdminCustomer {
  id: string;
  name: string;
  phone: string;
  email: string;
  orderIds: string[];
  totalPurchase: number;
  joinedAt: string;
}

export interface AdminUser {
  email: string;
  name: string;
  role: string;
}

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface AdminContextType {
  isAuthenticated: boolean;
  adminUser: AdminUser | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  products: AdminProduct[];
  addProduct: (p: Omit<AdminProduct, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, p: Partial<AdminProduct>) => void;
  deleteProduct: (id: string) => void;
  services: AdminService[];
  addService: (s: Omit<AdminService, 'id' | 'createdAt'>) => void;
  updateService: (id: string, s: Partial<AdminService>) => void;
  deleteService: (id: string) => void;
  arts: AdminArt[];
  addArt: (a: Omit<AdminArt, 'id' | 'createdAt'>) => void;
  updateArt: (id: string, a: Partial<AdminArt>) => void;
  deleteArt: (id: string) => void;
  orders: AdminOrder[];
  addOrder: (o: Omit<AdminOrder, 'id' | 'createdAt'>) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  deleteOrder: (id: string) => void;
  customers: AdminCustomer[];
  addCustomer: (c: Omit<AdminCustomer, 'id' | 'joinedAt'>) => void;
  updateCustomer: (id: string, c: Partial<AdminCustomer>) => void;
  deleteCustomer: (id: string) => void;
  toasts: Toast[];
  addToast: (message: string, type: Toast['type']) => void;
  removeToast: (id: number) => void;
}
