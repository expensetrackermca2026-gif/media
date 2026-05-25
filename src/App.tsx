import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/HeroSlider';
import Philosophy from './components/Philosophy';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import PrintingServices from './components/PrintingServices';
import WebAppDesigning from './components/WebAppDesigning';
import AdvertisingServices from './components/AdvertisingServices';
import EventServices from './components/EventServices';
import BrandingServices from './components/BrandingServices';
import SocialMediaProduction from './components/SocialMediaProduction';
import Portfolio from './components/Portfolio';
import Products from './components/Products';
import ArtsStationery from './components/ArtsStationery';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import ChatAssistant from './components/ChatAssistant';
import CheckoutDrawer from './components/CheckoutDrawer';
import Footer from './components/Footer';

import { Product, CartItem } from './types';
import { Database, Server, Terminal, X, Copy, Check } from 'lucide-react';
import { useStore } from './hooks/useStore';

export default function App() {
  // Live store from server — admin changes propagate here in real-time via Socket.io
  const { products: adminProducts, connected: liveConnected } = useStore();

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return 'dark'; // Dark theme is default
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.className = 'theme-transition';
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [videoPlayOverride, setVideoPlayOverride] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'printing' | 'designing' | 'advertising' | 'events' | 'branding' | 'social' | 'stationery' | 'art-materials' | 'stationery-materials' | 'craft-materials'>('home');

  const handleNavigateView = (view: 'home' | 'printing' | 'designing' | 'advertising' | 'events' | 'branding' | 'social' | 'stationery' | 'art-materials' | 'stationery-materials' | 'craft-materials', targetSection?: string) => {
    setCurrentView(view);
    if (view === 'home' && targetSection) {
      setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  // Flask & PG Blueprint modal controls
  const [showExportModal, setShowExportModal] = useState(false);
  const [activeTab, setActiveTab ] = useState<'app' | 'models' | 'db'>('app');
  const [copySuccess, setCopySuccess] = useState(false);

  // Recalibrate scroll active section spy
  useEffect(() => {
    const sections = ['hero', 'about', 'services', 'products', 'arts-stationery', 'portfolio', 'reviews', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Shopping cart operations
  const handleAddToCart = (product: Product, days: number = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1, rentalDays: days }
            : item
        );
      }
      return [...prevItems, { product, quantity: 1, rentalDays: days }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleUpdateRentalDays = (productId: string, days: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, rentalDays: days } : item))
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handlePlayHeroReel = () => {
    // Showreel triggers action scrolling directly to portfolio
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const codeBlocks = {
    app: `import os
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, Order

app = Flask(__name__)
CORS(app)

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/media_house")
app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

@app.route("/api/checkout", methods=["POST"])
def place_order():
    data = request.json or {}
    email = data.get("email")
    name = data.get("name")
    items = data.get("items", [])
    total = data.get("total", 0.0)
    
    new_order = Order(
        client_email=email,
        client_name=name,
        items_json=json.dumps(items),
        total_amount=total
    )
    db.session.add(new_order)
    db.session.commit()
    return jsonify({"success": True, "orderId": new_order.id})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)`,
    
    models: `from flask_sqlalchemy import SQLAlchemy
import json

db = SQLAlchemy()

class Order(db.Model):
    __tablename__ = 'orders'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    client_name = db.Column(db.String(255), nullable=False)
    client_email = db.Column(db.String(255), nullable=False)
    items_json = db.Column(db.Text, nullable=False)
    total_amount = db.Column(db.Float, nullable=False)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())`,
    
    db: `-- PostgreSQL Master Script for Sathish Media House E-commerce
CREATE DATABASE media_house;

\\c media_house;

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    client_email VARCHAR(255) NOT NULL,
    items_json TEXT NOT NULL,
    total_amount DOUBLE PRECISION NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
  };

  const handleCopyCode = () => {
    const textToCopy = codeBlocks[activeTab];
    navigator.clipboard.writeText(textToCopy);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const cartItemsCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="bg-bg-primary text-text-primary min-h-screen font-sans selection:bg-[#FF4E00] selection:text-white overflow-x-hidden theme-transition">
      {/* Re-branded Navigation Header */}
      <Header
        cartItemCount={cartItemsCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenExportModal={() => setShowExportModal(true)}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        currentView={currentView}
        onNavigateView={handleNavigateView}
      />

      {/* Primary Page content streams aligned with screenshots */}
      {currentView === 'home' ? (
        <main id="homepage-scroller-view" className="animate-fadeIn">
          <Hero 
            onPlayShowreel={handlePlayHeroReel}
            onExploreGear={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
          />
          
          {/* Core Philosophy Section (Image 8) */}
          <Philosophy />

          {/* About Us Split & Process Timeline page section */}
          <AboutUs />

          {/* High-Micron and Reach Services Section (Images 5 & 7) */}
          <Services onSelectService={(id) => {
            if (id === 'srv-print') {
              handleNavigateView('printing');
            } else if (id === 'srv-logo' || id === 'srv-web') {
              handleNavigateView('designing');
            } else if (id === 'srv-advertising') {
              handleNavigateView('advertising');
            } else if (id === 'srv-events') {
              handleNavigateView('events');
            } else if (id === 'srv-branding') {
              handleNavigateView('branding');
            } else if (id === 'srv-social') {
              handleNavigateView('social');
            } else {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
          }} />

          {/* Brand Wearables & Trinkets Store Section — admin-managed live catalog */}
          <Products
            onAddToCart={handleAddToCart}
            adminProducts={adminProducts}
            liveConnected={liveConnected}
          />

          {/* Customized Artisanal Arts & Stationery Section */}
          <ArtsStationery onViewChange={handleNavigateView} onAddToCart={handleAddToCart} />

          {/* Brand Exhibits and Casework (Image 3) */}
          <Portfolio />

          {/* Heavyweights Validation Slider (Image 2) */}
          <Testimonials />

          {/* Let's Create Extraordinary Blueprint Form (Image 1) */}
          <ContactForm />
        </main>
      ) : currentView === 'printing' ? (
        <main id="printing-services-view" className="animate-fadeIn">
          <PrintingServices onClose={() => handleNavigateView('home')} />
        </main>
      ) : currentView === 'designing' ? (
        <main id="web-app-designing-view" className="animate-fadeIn">
          <WebAppDesigning onClose={() => handleNavigateView('home')} />
        </main>
      ) : currentView === 'advertising' ? (
        <main id="advertising-services-view" className="animate-fadeIn">
          <AdvertisingServices onClose={() => handleNavigateView('home')} />
        </main>
      ) : currentView === 'events' ? (
        <main id="events-services-view" className="animate-fadeIn">
          <EventServices onClose={() => handleNavigateView('home')} />
        </main>
      ) : currentView === 'branding' ? (
        <main id="branding-services-view" className="animate-fadeIn">
          <BrandingServices onClose={() => handleNavigateView('home')} />
        </main>
      ) : currentView === 'social' ? (
        <main id="social-media-production-view" className="animate-fadeIn">
          <SocialMediaProduction onClose={() => handleNavigateView('home')} />
        </main>
      ) : currentView === 'art-materials' ? (
        <main id="art-materials-view" className="animate-fadeIn">
          <ArtsStationery initialView="art" onViewChange={handleNavigateView} onClose={() => handleNavigateView('home')} onAddToCart={handleAddToCart} />
        </main>
      ) : currentView === 'stationery-materials' ? (
        <main id="stationery-materials-view" className="animate-fadeIn">
          <ArtsStationery initialView="stationery" onViewChange={handleNavigateView} onClose={() => handleNavigateView('home')} onAddToCart={handleAddToCart} />
        </main>
      ) : currentView === 'craft-materials' ? (
        <main id="craft-materials-view" className="animate-fadeIn">
          <ArtsStationery initialView="craft" onViewChange={handleNavigateView} onClose={() => handleNavigateView('home')} onAddToCart={handleAddToCart} />
        </main>
      ) : (
        <main id="arts-stationery-view" className="animate-fadeIn">
          <ArtsStationery initialView="hub" onViewChange={handleNavigateView} onClose={() => handleNavigateView('home')} onAddToCart={handleAddToCart} />
        </main>
      )}

      {/* Core Floating Nova Studio Agent Trigger Widget */}
      <ChatAssistant />

      {/* Matte Cinematic Brand Footer */}
      <Footer />

      {/* Checkout sidebag drawer */}
      <CheckoutDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateRentalDays={handleUpdateRentalDays}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Database Hub Flask + CJS Integration Code Explorer */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-primary/90 backdrop-blur-md">
          <div
            id="flask-postgres-inspect-modal"
            className="w-full max-w-3xl bg-bg-secondary border border-border-primary rounded-3xl overflow-hidden shadow-2xl relative"
          >
            <button
              onClick={() => setShowExportModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-bg-primary text-text-secondary hover:text-text-primary border border-border-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-8 text-left">
              <span className="font-mono text-[9px] text-[#be941c] block uppercase font-extrabold tracking-widest mb-2">
                FULL-STACK INTEGRATION EXPORT BLUEPRINT
              </span>
              <h3 className="font-serif font-light text-xl sm:text-2xl text-text-primary">
                Python Flask + PostgreSQL Architecture
              </h3>
              <p className="text-text-secondary text-xs sm:text-sm font-sans font-light mt-2.5 max-w-2xl leading-relaxed">
                We've authored the complete back-end counterpart structure inside the workspace to ensure full production-readiness. Inspect schemas, model states, and api routing bindings ready to copy and export.
              </p>

              {/* Tabs selector */}
              <div className="flex border-b border-border-primary mt-8 gap-3">
                <button
                  onClick={() => setActiveTab('app')}
                  className={`pb-3 font-mono text-[10px] tracking-widest border-b-2 transition-all flex items-center gap-2 px-1 cursor-pointer ${
                    activeTab === 'app'
                      ? 'border-[#be941c] text-[#be941c] font-bold'
                      : 'border-transparent text-text-secondary/50 hover:text-text-primary'
                  }`}
                >
                  <Server className="w-3.5 h-3.5" />
                  FLASK APP.PY
                </button>
                <button
                  onClick={() => setActiveTab('models')}
                  className={`pb-3 font-mono text-[10px] tracking-widest border-b-2 transition-all flex items-center gap-2 px-1 cursor-pointer ${
                    activeTab === 'models'
                      ? 'border-[#be941c] text-[#be941c] font-bold'
                      : 'border-transparent text-text-secondary/50 hover:text-text-primary'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  DATABASE MODELS
                </button>
                <button
                  onClick={() => setActiveTab('db')}
                  className={`pb-3 font-mono text-[10px] tracking-widest border-b-2 transition-all flex items-center gap-2 px-1 cursor-pointer ${
                    activeTab === 'db'
                      ? 'border-[#be941c] text-[#be941c] font-bold'
                      : 'border-transparent text-text-secondary/50 hover:text-text-primary'
                  }`}
                >
                  <Database className="w-3.5 h-3.5" />
                  POSTGRESQL SCHEMAS
                </button>
              </div>

              {/* Code viewer console block */}
              <div className="relative mt-6 rounded-2xl bg-bg-primary border border-border-primary p-5 font-mono text-[10px] leading-relaxed text-text-primary/80 max-h-[290px] overflow-y-auto">
                <button
                  id="copy-blueprint-code-btn"
                  onClick={handleCopyCode}
                  className="absolute top-4 right-4 bg-bg-secondary border border-border-primary rounded-sm p-2 hover:bg-text-primary/5 transition-colors flex items-center gap-1.5 text-text-secondary hover:text-text-primary cursor-pointer"
                  title="Copy Code to Clipboard"
                >
                  {copySuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-[8px] font-bold text-emerald-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[8px] font-bold">COPY CODE</span>
                    </>
                  )}
                </button>

                <pre className="text-left font-mono block whitespace-pre select-all pr-12 text-text-primary">
                  <code>{codeBlocks[activeTab]}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
