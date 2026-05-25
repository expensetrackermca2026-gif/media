import express from "express";
import { createServer } from "http";
import { Server as SocketServer } from "socket.io";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import * as dotenv from "dotenv";

dotenv.config();

// ─── Types (inline to avoid import issues with TSX) ───────────────────────────
interface AdminProduct {
  id: string; name: string; description: string; price: number;
  category: string; image: string; quantity: number;
  availability: "in-stock" | "out-of-stock"; createdAt: string;
}
interface AdminService {
  id: string; name: string; description: string; price: number;
  image: string; createdAt: string;
}
interface AdminArt {
  id: string; name: string; description: string; price: number;
  category: string; image: string; quantity: number;
  availability: "in-stock" | "out-of-stock"; createdAt: string;
}
interface OrderItem { itemId: string; itemName: string; quantity: number; price: number; }
interface AdminOrder {
  id: string; customerName: string; customerPhone: string;
  customerEmail?: string; items: OrderItem[]; totalPrice: number;
  status: "pending" | "confirmed" | "completed" | "cancelled"; createdAt: string;
}
interface AdminCustomer {
  id: string; name: string; phone: string; email: string;
  orderIds: string[]; totalPurchase: number; joinedAt: string;
}
interface Store {
  products: AdminProduct[]; services: AdminService[]; arts: AdminArt[];
  orders: AdminOrder[]; customers: AdminCustomer[];
}

// ─── Seed Data ────────────────────────────────────────────────────────────────
const SEED: Store = {
  products: [
    { id: "PRD-001", name: "Wedding Photo Album Premium", description: "Luxury hand-crafted photo album with gold embossing.", price: 2500, category: "Photography", image: "https://picsum.photos/seed/prd001/400/300", quantity: 15, availability: "in-stock", createdAt: "2025-01-10T10:00:00Z" },
    { id: "PRD-002", name: "Professional Camera Bag", description: "Water-resistant camera bag with padded compartments.", price: 3800, category: "Accessories", image: "https://picsum.photos/seed/prd002/400/300", quantity: 8, availability: "in-stock", createdAt: "2025-01-12T10:00:00Z" },
    { id: "PRD-003", name: "SD Card 128GB Pro", description: "High-speed 128GB SD card for professional video.", price: 1200, category: "Storage", image: "https://picsum.photos/seed/prd003/400/300", quantity: 25, availability: "in-stock", createdAt: "2025-01-15T10:00:00Z" },
    { id: "PRD-004", name: "LED Ring Light 18\"", description: "18-inch LED ring light with adjustable color temperature.", price: 1800, category: "Lighting", image: "https://picsum.photos/seed/prd004/400/300", quantity: 4, availability: "in-stock", createdAt: "2025-02-01T10:00:00Z" },
    { id: "PRD-005", name: "Carbon Tripod Stand", description: "Lightweight carbon fiber tripod, supports up to 10kg.", price: 2200, category: "Accessories", image: "https://picsum.photos/seed/prd005/400/300", quantity: 12, availability: "in-stock", createdAt: "2025-02-05T10:00:00Z" },
    { id: "PRD-006", name: "Photo Frame Set (3pcs)", description: "Premium wooden photo frames in 4x6, 5x7, and 8x10.", price: 599, category: "Photography", image: "https://picsum.photos/seed/prd006/400/300", quantity: 30, availability: "in-stock", createdAt: "2025-02-10T10:00:00Z" },
    { id: "PRD-007", name: "Green Screen 2x3m", description: "Collapsible chroma key green screen backdrop.", price: 3500, category: "Videography", image: "https://picsum.photos/seed/prd007/400/300", quantity: 3, availability: "in-stock", createdAt: "2025-03-01T10:00:00Z" },
    { id: "PRD-008", name: "Lapel Microphone Wireless", description: "UHF wireless lapel mic system with 50m range.", price: 4500, category: "Audio", image: "https://picsum.photos/seed/prd008/400/300", quantity: 0, availability: "out-of-stock", createdAt: "2025-03-10T10:00:00Z" },
    { id: "PRD-009", name: "HDMI Cable 3m Braided", description: "4K HDMI 2.0 braided cable for cameras to monitors.", price: 450, category: "Accessories", image: "https://picsum.photos/seed/prd009/400/300", quantity: 40, availability: "in-stock", createdAt: "2025-03-15T10:00:00Z" },
    { id: "PRD-010", name: "Lens Filter Kit 77mm", description: "Professional ND filter kit with ND4, ND8, ND16 and UV.", price: 1650, category: "Photography", image: "https://picsum.photos/seed/prd010/400/300", quantity: 2, availability: "in-stock", createdAt: "2025-04-01T10:00:00Z" },
  ],
  services: [
    { id: "SRV-001", name: "Wedding Photography", description: "Complete wedding day coverage with two photographers, edited gallery of 500+ photos, and premium album.", price: 25000, image: "https://picsum.photos/seed/srv001/400/300", createdAt: "2025-01-01T10:00:00Z" },
    { id: "SRV-002", name: "Aerial Drone Shoot", description: "Professional drone footage for events, real estate, and promotions. 4K resolution.", price: 15000, image: "https://picsum.photos/seed/srv002/400/300", createdAt: "2025-01-05T10:00:00Z" },
    { id: "SRV-003", name: "Brand Promotion Video", description: "Full-scale brand promotion video production. Concept to delivery with professional crew.", price: 35000, image: "https://picsum.photos/seed/srv003/400/300", createdAt: "2025-01-10T10:00:00Z" },
    { id: "SRV-004", name: "Advertisement Shoot", description: "Commercial ad shoot for products, fashion, or food. Full post-production included.", price: 45000, image: "https://picsum.photos/seed/srv004/400/300", createdAt: "2025-01-15T10:00:00Z" },
    { id: "SRV-005", name: "Video Editing", description: "Professional video editing with color grading, sound design, and motion graphics.", price: 8000, image: "https://picsum.photos/seed/srv005/400/300", createdAt: "2025-02-01T10:00:00Z" },
    { id: "SRV-006", name: "Corporate Event Coverage", description: "Full-day corporate event coverage with photography and videography.", price: 20000, image: "https://picsum.photos/seed/srv006/400/300", createdAt: "2025-02-10T10:00:00Z" },
    { id: "SRV-007", name: "Product Photography", description: "Studio product photography for e-commerce, catalogs, and marketing.", price: 5000, image: "https://picsum.photos/seed/srv007/400/300", createdAt: "2025-03-01T10:00:00Z" },
    { id: "SRV-008", name: "Social Media Content Pack", description: "Monthly content creation package: 30 posts, reels, stories with scheduling.", price: 12000, image: "https://picsum.photos/seed/srv008/400/300", createdAt: "2025-03-15T10:00:00Z" },
  ],
  arts: [
    { id: "ART-001", name: "Premium Notebook A5", description: "Hardcover A5 notebook with 200 pages, dotted grid.", price: 199, category: "Books", image: "https://picsum.photos/seed/art001/400/300", quantity: 50, availability: "in-stock", createdAt: "2025-01-05T10:00:00Z" },
    { id: "ART-002", name: "Gel Pen Set 12-Pack", description: "Smooth-writing gel pens in 12 vibrant colors. Refillable.", price: 299, category: "Pens", image: "https://picsum.photos/seed/art002/400/300", quantity: 35, availability: "in-stock", createdAt: "2025-01-08T10:00:00Z" },
    { id: "ART-003", name: "Watercolor Set 24 Colors", description: "Professional watercolor cake set with 24 vibrant colors.", price: 599, category: "Art Supplies", image: "https://picsum.photos/seed/art003/400/300", quantity: 20, availability: "in-stock", createdAt: "2025-01-12T10:00:00Z" },
    { id: "ART-004", name: "Sketch Pad A4 100gsm", description: "Professional A4 sketch pad with 50 sheets of 100gsm paper.", price: 349, category: "Art Supplies", image: "https://picsum.photos/seed/art004/400/300", quantity: 28, availability: "in-stock", createdAt: "2025-01-18T10:00:00Z" },
    { id: "ART-005", name: "Hot Glue Gun 40W", description: "Professional 40W hot glue gun with temperature control.", price: 399, category: "Craft Materials", image: "https://picsum.photos/seed/art005/400/300", quantity: 0, availability: "out-of-stock", createdAt: "2025-02-01T10:00:00Z" },
    { id: "ART-006", name: "Craft Scissors Set 5pcs", description: "Set of 5 precision craft scissors for paper crafting.", price: 249, category: "Craft Materials", image: "https://picsum.photos/seed/art006/400/300", quantity: 15, availability: "in-stock", createdAt: "2025-02-05T10:00:00Z" },
    { id: "ART-007", name: "Color Pencils 48 Shades", description: "Artist-grade color pencils in 48 shades, soft core.", price: 449, category: "Art Supplies", image: "https://picsum.photos/seed/art007/400/300", quantity: 22, availability: "in-stock", createdAt: "2025-02-10T10:00:00Z" },
    { id: "ART-008", name: "Sticky Notes Mega Pack", description: "400 sticky notes in 4 sizes and 8 colors. Removable.", price: 149, category: "Office Stationery", image: "https://picsum.photos/seed/art008/400/300", quantity: 60, availability: "in-stock", createdAt: "2025-02-15T10:00:00Z" },
    { id: "ART-009", name: "Permanent Marker Set 24", description: "Dual-tip permanent markers in 24 colors. Alcohol-based.", price: 399, category: "Pens", image: "https://picsum.photos/seed/art009/400/300", quantity: 18, availability: "in-stock", createdAt: "2025-03-01T10:00:00Z" },
    { id: "ART-010", name: "Canvas Roll 10m x 1m", description: "100% cotton primed canvas roll, 380gsm for painting.", price: 1200, category: "Art Supplies", image: "https://picsum.photos/seed/art010/400/300", quantity: 5, availability: "in-stock", createdAt: "2025-03-05T10:00:00Z" },
  ],
  orders: [
    { id: "ORD-001", customerName: "Kumar Raj", customerPhone: "9876543210", customerEmail: "kumar.raj@gmail.com", items: [{ itemId: "PRD-006", itemName: "Photo Frame Set", quantity: 2, price: 599 }, { itemId: "ART-001", itemName: "Premium Notebook A5", quantity: 1, price: 199 }], totalPrice: 1397, status: "completed", createdAt: "2025-05-01T09:30:00Z" },
    { id: "ORD-002", customerName: "Priya Lakshmi", customerPhone: "9988776655", customerEmail: "priya.laks@gmail.com", items: [{ itemId: "PRD-004", itemName: "LED Ring Light 18\"", quantity: 1, price: 1800 }, { itemId: "PRD-003", itemName: "SD Card 128GB Pro", quantity: 2, price: 1200 }], totalPrice: 4200, status: "pending", createdAt: "2025-05-05T14:20:00Z" },
    { id: "ORD-003", customerName: "Ravi Shankar", customerPhone: "9123456789", customerEmail: "ravi.s@gmail.com", items: [{ itemId: "ART-002", itemName: "Gel Pen Set 12-Pack", quantity: 2, price: 299 }], totalPrice: 997, status: "confirmed", createdAt: "2025-05-08T11:00:00Z" },
    { id: "ORD-004", customerName: "Anitha Kumar", customerPhone: "9654321098", customerEmail: "anitha.k@gmail.com", items: [{ itemId: "PRD-001", itemName: "Wedding Photo Album Premium", quantity: 1, price: 2500 }], totalPrice: 2500, status: "pending", createdAt: "2025-05-10T16:45:00Z" },
  ],
  customers: [
    { id: "CUS-001", name: "Kumar Raj", phone: "9876543210", email: "kumar.raj@gmail.com", orderIds: ["ORD-001"], totalPurchase: 1397, joinedAt: "2025-05-01T09:30:00Z" },
    { id: "CUS-002", name: "Priya Lakshmi", phone: "9988776655", email: "priya.laks@gmail.com", orderIds: ["ORD-002"], totalPurchase: 4200, joinedAt: "2025-05-05T14:20:00Z" },
    { id: "CUS-003", name: "Ravi Shankar", phone: "9123456789", email: "ravi.s@gmail.com", orderIds: ["ORD-003"], totalPurchase: 997, joinedAt: "2025-05-08T11:00:00Z" },
    { id: "CUS-004", name: "Anitha Kumar", phone: "9654321098", email: "anitha.k@gmail.com", orderIds: ["ORD-004"], totalPurchase: 2500, joinedAt: "2025-05-10T16:45:00Z" },
  ],
};

// ─── Persistence ──────────────────────────────────────────────────────────────
const STORE_PATH = path.join(process.cwd(), "data", "store.json");

function loadStore(): Store {
  try {
    if (fs.existsSync(STORE_PATH)) {
      return JSON.parse(fs.readFileSync(STORE_PATH, "utf-8")) as Store;
    }
  } catch (e) {
    console.warn("Could not load store.json, using seed data.");
  }
  return JSON.parse(JSON.stringify(SEED)); // deep clone
}

function saveStore() {
  try {
    fs.mkdirSync(path.dirname(STORE_PATH), { recursive: true });
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2));
  } catch (e) {
    console.error("Failed to persist store:", e);
  }
}

let store = loadStore();

// ─── ID generation ────────────────────────────────────────────────────────────
function nextId(prefix: string, items: { id: string }[]): string {
  const nums = items.map((x) => parseInt(x.id.replace(`${prefix}-`, "")) || 0);
  const next = nums.length > 0 ? Math.max(...nums) + 1 : 1;
  return `${prefix}-${String(next).padStart(3, "0")}`;
}

// ─── Express + Socket.io ──────────────────────────────────────────────────────
const app = express();
const httpServer = createServer(app);
const io = new SocketServer(httpServer, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

function broadcast(type: string, data: unknown) {
  io.emit("store:update", { type, data });
}

// ─── Socket.io connection ─────────────────────────────────────────────────────
io.on("connection", (socket) => {
  // Send full store snapshot on connect
  socket.emit("store:init", {
    products: store.products,
    services: store.services,
    arts: store.arts,
    orders: store.orders,
    customers: store.customers,
  });
});

// ─── REST: Full store ─────────────────────────────────────────────────────────
app.get("/api/data", (_req, res) => {
  res.json({
    products: store.products,
    services: store.services,
    arts: store.arts,
    orders: store.orders,
    customers: store.customers,
  });
});

// ─── REST: Products ───────────────────────────────────────────────────────────
app.get("/api/products", (_req, res) => res.json(store.products));

app.post("/api/products", (req, res) => {
  const p: Omit<AdminProduct, "id" | "createdAt"> = req.body;
  const item: AdminProduct = { ...p, id: nextId("PRD", store.products), createdAt: new Date().toISOString() };
  store.products = [item, ...store.products];
  saveStore();
  broadcast("products", store.products);
  res.status(201).json(item);
});

app.put("/api/products/:id", (req, res) => {
  store.products = store.products.map((x) => x.id === req.params.id ? { ...x, ...req.body } : x);
  saveStore();
  broadcast("products", store.products);
  res.json(store.products.find((x) => x.id === req.params.id) ?? {});
});

app.delete("/api/products/:id", (req, res) => {
  store.products = store.products.filter((x) => x.id !== req.params.id);
  saveStore();
  broadcast("products", store.products);
  res.json({ success: true });
});

// ─── REST: Services ───────────────────────────────────────────────────────────
app.get("/api/services", (_req, res) => res.json(store.services));

app.post("/api/services", (req, res) => {
  const s: Omit<AdminService, "id" | "createdAt"> = req.body;
  const item: AdminService = { ...s, id: nextId("SRV", store.services), createdAt: new Date().toISOString() };
  store.services = [item, ...store.services];
  saveStore();
  broadcast("services", store.services);
  res.status(201).json(item);
});

app.put("/api/services/:id", (req, res) => {
  store.services = store.services.map((x) => x.id === req.params.id ? { ...x, ...req.body } : x);
  saveStore();
  broadcast("services", store.services);
  res.json(store.services.find((x) => x.id === req.params.id) ?? {});
});

app.delete("/api/services/:id", (req, res) => {
  store.services = store.services.filter((x) => x.id !== req.params.id);
  saveStore();
  broadcast("services", store.services);
  res.json({ success: true });
});

// ─── REST: Arts ───────────────────────────────────────────────────────────────
app.get("/api/arts", (_req, res) => res.json(store.arts));

app.post("/api/arts", (req, res) => {
  const a: Omit<AdminArt, "id" | "createdAt"> = req.body;
  const item: AdminArt = { ...a, id: nextId("ART", store.arts), createdAt: new Date().toISOString() };
  store.arts = [item, ...store.arts];
  saveStore();
  broadcast("arts", store.arts);
  res.status(201).json(item);
});

app.put("/api/arts/:id", (req, res) => {
  store.arts = store.arts.map((x) => x.id === req.params.id ? { ...x, ...req.body } : x);
  saveStore();
  broadcast("arts", store.arts);
  res.json(store.arts.find((x) => x.id === req.params.id) ?? {});
});

app.delete("/api/arts/:id", (req, res) => {
  store.arts = store.arts.filter((x) => x.id !== req.params.id);
  saveStore();
  broadcast("arts", store.arts);
  res.json({ success: true });
});

// ─── REST: Orders ─────────────────────────────────────────────────────────────
app.get("/api/orders", (_req, res) => res.json(store.orders));

app.post("/api/orders", (req, res) => {
  const o: Omit<AdminOrder, "id" | "createdAt"> = req.body;
  const item: AdminOrder = { ...o, id: nextId("ORD", store.orders), createdAt: new Date().toISOString() };
  store.orders = [item, ...store.orders];
  saveStore();
  broadcast("orders", store.orders);
  res.status(201).json(item);
});

app.put("/api/orders/:id/status", (req, res) => {
  const { status } = req.body;
  store.orders = store.orders.map((x) => x.id === req.params.id ? { ...x, status } : x);
  saveStore();
  broadcast("orders", store.orders);
  res.json({ success: true });
});

app.delete("/api/orders/:id", (req, res) => {
  store.orders = store.orders.filter((x) => x.id !== req.params.id);
  saveStore();
  broadcast("orders", store.orders);
  res.json({ success: true });
});

// ─── REST: User Checkout (creates order + customer) ──────────────────────────
app.post("/api/orders/checkout", (req, res) => {
  const { customerName, customerPhone, customerEmail, items, totalPrice } = req.body;

  if (!customerName || !items?.length || !totalPrice) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const orderId = nextId("ORD", store.orders);
  const order: AdminOrder = {
    id: orderId,
    customerName,
    customerPhone: customerPhone || "",
    customerEmail: customerEmail || "",
    items,
    totalPrice,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  store.orders = [order, ...store.orders];

  // Upsert customer
  const existing = store.customers.find(
    (c) => c.phone === customerPhone || c.email === customerEmail
  );
  if (existing) {
    store.customers = store.customers.map((c) =>
      c.id === existing.id
        ? { ...c, orderIds: [orderId, ...c.orderIds], totalPurchase: c.totalPurchase + totalPrice }
        : c
    );
  } else {
    const customer: AdminCustomer = {
      id: nextId("CUS", store.customers),
      name: customerName,
      phone: customerPhone || "",
      email: customerEmail || "",
      orderIds: [orderId],
      totalPurchase: totalPrice,
      joinedAt: new Date().toISOString(),
    };
    store.customers = [customer, ...store.customers];
  }

  saveStore();

  // Broadcast both orders and customers to admin in real-time
  broadcast("orders", store.orders);
  broadcast("customers", store.customers);

  // Emit dedicated new-order event for admin notification
  io.emit("order:new", order);

  return res.status(201).json({ orderId, success: true });
});

// ─── REST: Customers ──────────────────────────────────────────────────────────
app.get("/api/customers", (_req, res) => res.json(store.customers));

app.post("/api/customers", (req, res) => {
  const c: Omit<AdminCustomer, "id" | "joinedAt"> = req.body;
  const item: AdminCustomer = { ...c, id: nextId("CUS", store.customers), joinedAt: new Date().toISOString() };
  store.customers = [item, ...store.customers];
  saveStore();
  broadcast("customers", store.customers);
  res.status(201).json(item);
});

app.put("/api/customers/:id", (req, res) => {
  store.customers = store.customers.map((x) => x.id === req.params.id ? { ...x, ...req.body } : x);
  saveStore();
  broadcast("customers", store.customers);
  res.json(store.customers.find((x) => x.id === req.params.id) ?? {});
});

app.delete("/api/customers/:id", (req, res) => {
  store.customers = store.customers.filter((x) => x.id !== req.params.id);
  saveStore();
  broadcast("customers", store.customers);
  res.json({ success: true });
});

// ─── Gemini AI ────────────────────────────────────────────────────────────────
const apiKeyForAI = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKeyForAI) {
  ai = new GoogleGenAI({ apiKey: apiKeyForAI, httpOptions: { headers: { "User-Agent": "aistudio-build" } } });
}

app.post("/api/treatment-planner", async (req, res) => {
  try {
    const { prompt, durationCode, targetAudience } = req.body;
    if (!prompt) return res.status(400).json({ error: "Missing creative prompt overview!" });

    if (!ai) {
      return res.json({
        title: "Spectra: The Neon Awakening",
        concept: `A high-contrast cinematic experience based on '${prompt}'.`,
        style: "Moody dark-cyberpunk with dramatic anamorphic flares.",
        colors: ["#020617", "#0ea5e9", "#f43f5e", "#10b981"],
        lighting: "Hard key lights with moody neon cyan and magenta backlighting.",
        audioVibe: "Deep modular synthesizer bass lines mixed with glass fractures.",
        recommendedEquipment: ["RED V-Raptor 8K VV Cinema Package", "Cooke Anamorphic/i 5-Lens Set"],
        scenes: [
          { number: 1, shotType: "EXTREME WIDE SHIFT", description: "Opening shot with neon light slicing the screen.", vibe: "Tense anticipation" },
          { number: 2, shotType: "CLOSE ANAMORPHIC MACRO", description: "Talent looks into lens, back-lit with cyan.", vibe: "Intimate and striking" },
          { number: 3, shotType: "DYNAMIC STEADYCAM TRACK", description: "Speed sweep track with motion blur gradient.", vibe: "High momentum" },
        ],
      });
    }

    const aiPrompt = `Generate a cinematic production treatment for: "${prompt}". Duration: ${durationCode || "60s"}. Audience: ${targetAudience || "premium"}.`;
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: aiPrompt,
      config: {
        systemInstruction: "You are a world-class cinematic director. Write evocative visual breakdowns.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["title", "concept", "style", "colors", "lighting", "audioVibe", "recommendedEquipment", "scenes"],
          properties: {
            title: { type: Type.STRING },
            concept: { type: Type.STRING },
            style: { type: Type.STRING },
            colors: { type: Type.ARRAY, items: { type: Type.STRING } },
            lighting: { type: Type.STRING },
            audioVibe: { type: Type.STRING },
            recommendedEquipment: { type: Type.ARRAY, items: { type: Type.STRING } },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["number", "shotType", "description", "vibe"],
                properties: {
                  number: { type: Type.INTEGER },
                  shotType: { type: Type.STRING },
                  description: { type: Type.STRING },
                  vibe: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    });
    return res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    return res.status(500).json({ error: error.message || "Failed generating concept" });
  }
});

// ─── Admin Auth ───────────────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => res.json({ status: "healthy", apiKeysSet: !!apiKeyForAI }));

app.post("/api/admin/auth", (req, res) => {
  const { email, password } = req.body || {};
  if (email === "admin@sathishmedia.com" && password === "Admin@2024") {
    res.json({ success: true, role: "Super Admin" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

// ─── Vite / Static ────────────────────────────────────────────────────────────
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => res.sendFile(path.join(distPath, "index.html")));
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`\n🎬 Sathish Media Server running on port ${PORT}`);
    console.log(`   Admin: http://localhost:${PORT}/admin`);
    console.log(`   User:  http://localhost:${PORT}/`);
    console.log(`   Store: ${STORE_PATH}\n`);
  });
}

startServer();
