import type {
  AdminProduct, AdminService, AdminArt, AdminOrder,
  AdminCustomer, OrderStatus,
} from "../admin/types";

export interface StoreData {
  products: AdminProduct[];
  services: AdminService[];
  arts: AdminArt[];
  orders: AdminOrder[];
  customers: AdminCustomer[];
}

export interface CheckoutPayload {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  items: { itemId: string; itemName: string; quantity: number; price: number }[];
  totalPrice: number;
}

async function req<T>(url: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(body.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  // ── Store ──────────────────────────────────────────────────────────────────
  getStore: () => req<StoreData>("/api/data"),

  // ── Products ───────────────────────────────────────────────────────────────
  createProduct: (p: Omit<AdminProduct, "id" | "createdAt">) =>
    req<AdminProduct>("/api/products", { method: "POST", body: JSON.stringify(p) }),

  updateProduct: (id: string, p: Partial<AdminProduct>) =>
    req<AdminProduct>(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(p) }),

  deleteProduct: (id: string) =>
    req<{ success: boolean }>(`/api/products/${id}`, { method: "DELETE" }),

  // ── Services ───────────────────────────────────────────────────────────────
  createService: (s: Omit<AdminService, "id" | "createdAt">) =>
    req<AdminService>("/api/services", { method: "POST", body: JSON.stringify(s) }),

  updateService: (id: string, s: Partial<AdminService>) =>
    req<AdminService>(`/api/services/${id}`, { method: "PUT", body: JSON.stringify(s) }),

  deleteService: (id: string) =>
    req<{ success: boolean }>(`/api/services/${id}`, { method: "DELETE" }),

  // ── Arts ───────────────────────────────────────────────────────────────────
  createArt: (a: Omit<AdminArt, "id" | "createdAt">) =>
    req<AdminArt>("/api/arts", { method: "POST", body: JSON.stringify(a) }),

  updateArt: (id: string, a: Partial<AdminArt>) =>
    req<AdminArt>(`/api/arts/${id}`, { method: "PUT", body: JSON.stringify(a) }),

  deleteArt: (id: string) =>
    req<{ success: boolean }>(`/api/arts/${id}`, { method: "DELETE" }),

  // ── Orders ─────────────────────────────────────────────────────────────────
  createOrder: (o: Omit<AdminOrder, "id" | "createdAt">) =>
    req<AdminOrder>("/api/orders", { method: "POST", body: JSON.stringify(o) }),

  updateOrderStatus: (id: string, status: OrderStatus) =>
    req<{ success: boolean }>(`/api/orders/${id}/status`, { method: "PUT", body: JSON.stringify({ status }) }),

  deleteOrder: (id: string) =>
    req<{ success: boolean }>(`/api/orders/${id}`, { method: "DELETE" }),

  // ── Customers ──────────────────────────────────────────────────────────────
  createCustomer: (c: Omit<AdminCustomer, "id" | "joinedAt">) =>
    req<AdminCustomer>("/api/customers", { method: "POST", body: JSON.stringify(c) }),

  updateCustomer: (id: string, c: Partial<AdminCustomer>) =>
    req<AdminCustomer>(`/api/customers/${id}`, { method: "PUT", body: JSON.stringify(c) }),

  deleteCustomer: (id: string) =>
    req<{ success: boolean }>(`/api/customers/${id}`, { method: "DELETE" }),

  // ── User Checkout ──────────────────────────────────────────────────────────
  checkout: (payload: CheckoutPayload) =>
    req<{ orderId: string; success: boolean }>("/api/orders/checkout", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
