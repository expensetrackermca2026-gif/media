import { useState } from 'react';
import { Star, Heart, ShoppingCart, Plus, Sparkles, Check, Wifi, WifiOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, formatINR } from '../data';
import { Product } from '../types';
import type { AdminProduct } from '../admin/types';

interface ProductsProps {
  onAddToCart: (product: Product, days?: number) => void;
  adminProducts?: AdminProduct[];
  liveConnected?: boolean;
}

function mapAdminToProduct(ap: AdminProduct): Product {
  return {
    id: ap.id,
    uniqueId: ap.id,
    name: ap.name,
    category: 'admin',
    subCategory: ap.category,
    price: ap.price,
    image: ap.image || `https://picsum.photos/seed/${ap.id}/400/500`,
    description: ap.description,
    rating: 4.5,
    popular: ap.quantity > 10,
  };
}

export default function Products({ onAddToCart, adminProducts, liveConnected }: ProductsProps) {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  const [favourites, setFavourites] = useState<Record<string, boolean>>({});

  // When admin products are available and non-empty, use them as the live catalog
  const hasAdminProducts = adminProducts && adminProducts.length > 0;
  const liveProducts = hasAdminProducts
    ? adminProducts.filter((p) => p.availability === 'in-stock').map(mapAdminToProduct)
    : PRODUCTS;

  // Build filter categories dynamically
  const adminCategories = hasAdminProducts
    ? ['ALL', ...Array.from(new Set(adminProducts!.filter(p => p.availability === 'in-stock').map((p) => p.category)))]
    : ['ALL', 'PHOTO ALBUMS', 'FRAME GIFTS', 'CUSTOM MUGS', 'PHOTO FRAMES', 'LED GIFTS', 'MEMORY BOXES'];

  const filteredProducts = activeFilter === 'ALL'
    ? liveProducts
    : liveProducts.filter((p) => p.subCategory === activeFilter);

  const handleAddClick = (product: Product) => {
    onAddToCart(product, 1);
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedItems((prev) => ({ ...prev, [product.id]: false })), 2000);
  };

  const handleFavClick = (productId: string) => {
    setFavourites((prev) => ({ ...prev, [productId]: !prev[productId] }));
  };

  return (
    <section id="products" className="py-24 bg-bg-primary px-6 border-b border-border-primary relative scroll-mt-24 text-left theme-transition">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[9px] text-[#be941c] tracking-[0.25em] font-extrabold block uppercase">
                {hasAdminProducts ? 'LIVE CATALOG' : 'TACTILE ARTIFACTS'}
              </span>
              {/* Live connection indicator */}
              <span className={`inline-flex items-center gap-1 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${liveConnected ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-500 bg-white/5'}`}>
                {liveConnected ? <Wifi className="w-2.5 h-2.5" /> : <WifiOff className="w-2.5 h-2.5" />}
                {liveConnected ? 'LIVE' : 'OFFLINE'}
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-5xl lg:text-[54px] text-text-primary tracking-tight leading-[1.05] uppercase">
              {hasAdminProducts ? (
                <>SHOP <br /><span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(244,63,94,0.15)]">& ORDER</span></>
              ) : (
                <>ALBUMS <br /><span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(244,63,94,0.15)]">& GIFTS</span></>
              )}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 lg:mb-1">
            {adminCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 font-mono text-[9px] font-bold tracking-[0.15em] uppercase rounded-full border transition-all duration-350 cursor-pointer ${
                  activeFilter === category
                    ? 'bg-text-primary text-bg-primary border-text-primary'
                    : 'bg-transparent text-text-secondary border-border-primary hover:border-text-secondary hover:text-text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 text-text-secondary">
            <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="font-mono text-sm tracking-widest">NO PRODUCTS IN THIS CATEGORY</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((p, i) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  key={p.id}
                  className="group flex flex-col items-stretch relative"
                >
                  <div className="relative aspect-[1/1.25] w-full rounded-2xl bg-bg-secondary border border-border-primary overflow-hidden flex flex-col justify-end group-hover:border-text-secondary/30 transition-all duration-300 shadow-sm hover:shadow-md shadow-shadow-primary/5">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-500"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${p.id}/400/500`; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent z-10" />

                    <button
                      onClick={() => handleFavClick(p.id)}
                      className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/45 border border-white/5 text-white/60 hover:text-[#FF4E00] hover:bg-black/60 transition-all cursor-pointer active:scale-90"
                    >
                      <Heart className={`w-3.5 h-3.5 ${favourites[p.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>

                    <div className="absolute bottom-4 left-4 z-20">
                      <span className="font-mono text-[8px] font-extrabold tracking-[0.15em] text-white bg-black/85 px-3 py-1 rounded-sm border border-white/10 uppercase">
                        {p.subCategory}
                      </span>
                    </div>

                    <div className="absolute inset-0 z-15 bg-black/75 flex flex-col justify-center items-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-350 backdrop-blur-xs">
                      <p className="text-white text-xs text-center font-sans font-light leading-relaxed max-w-[85%] mb-4">
                        {p.description}
                      </p>
                      <span className="text-white font-mono text-base font-extrabold block mb-6">
                        {formatINR(p.price)}
                      </span>
                      <button
                        onClick={() => handleAddClick(p)}
                        className={`px-5 py-2.5 rounded-full font-mono text-[10px] font-black tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                          addedItems[p.id] ? 'bg-rose-500 text-white' : 'bg-white text-black hover:bg-white/90'
                        }`}
                      >
                        {addedItems[p.id] ? <><Check className="w-3.5 h-3.5" /> ADDED</> : <><Plus className="w-3.5 h-3.5" /> ADD TO SLATE</>}
                      </button>
                    </div>
                  </div>

                  <div className="mt-4.5 px-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className={`w-3 h-3 ${star <= (p.rating || 4.5) ? 'fill-[#be941c] text-[#be941c]' : 'text-text-secondary/20'}`} />
                        ))}
                      </div>
                      {p.uniqueId && (
                        <span className="font-mono text-[9px] text-[#FF4E00] font-black tracking-wider bg-[#FF4E00]/10 px-1.5 py-0.5 rounded-xs">
                          {p.uniqueId}
                        </span>
                      )}
                    </div>
                    <h3 className="font-sans font-bold text-xs uppercase tracking-wide text-text-primary/90 group-hover:text-text-primary transition-colors leading-relaxed truncate">
                      {p.name}
                    </h3>
                    <span className="font-mono text-[10px] text-[#be941c] font-black block mt-1">
                      {formatINR(p.price)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
