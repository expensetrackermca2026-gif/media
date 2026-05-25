import { useState, MouseEvent } from 'react';
import { Search, Sliders, Play, Star, Sparkles, Check, ShoppingCart, Info, X } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data';
import { Product } from '../types';

interface AssetStoreProps {
  onAddToCart: (product: Product, days?: number) => void;
}

export default function AssetStore({ onAddToCart }: AssetStoreProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'rental' | 'digital'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc'>('popular');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [successProductId, setSuccessProductId] = useState<string | null>(null);
  const [rentalDays, setRentalDays] = useState<number>(1);

  // Filter items
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort items
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return b.rating - a.rating; // 'popular'
  });

  const handleAddToCart = (product: Product, event: MouseEvent) => {
    event.stopPropagation();
    onAddToCart(product, product.category === 'rental' ? rentalDays : undefined);
    setSuccessProductId(product.id);
    setTimeout(() => setSuccessProductId(null), 1800);
  };

  const openProductDetails = (product: Product) => {
    setSelectedProduct(product);
    setRentalDays(1);
  };

  return (
    <section id="shop" className="py-24 bg-[#050505] px-6 border-b border-white/5 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-[9px] text-[#FF4E00] tracking-[0.25em] block uppercase mb-3 text-left">
              ECOMMERCE ENGINE
            </span>
            <h2 className="font-serif font-light text-4xl sm:text-5xl text-[#F5F5F7] tracking-tight leading-none text-left">
              Asset Shop & Fleet Rental
            </h2>
          </div>
          <p className="text-white/60 max-w-sm font-sans font-light text-xs sm:text-sm leading-relaxed text-left">
            Acquire pristine creative toolsets. Request industry-preferred cameras and lenses, or download digital film elements instantly.
          </p>
        </div>

        {/* Filter Toolbar controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/5 mb-10">
          
          {/* Category Switches */}
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'rental', 'digital'] as const).map((cat) => (
              <button
                id={`shop-cat-filter-${cat}`}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-sm font-mono text-[9px] tracking-[0.15em] font-bold uppercase transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#FF4E00] text-white shadow-md font-bold'
                    : 'bg-[#0A0A0A] text-white/50 hover:text-white border border-white/5 hover:border-white/10'
                }`}
              >
                {cat === 'all' ? 'VIEW ALL ASSETS' : cat === 'rental' ? 'GEAR RENTAL FLEET' : 'DIGITAL DOWNLOADS'}
              </button>
            ))}
          </div>

          {/* Search and Sort controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 flex-1 max-w-xl self-stretch lg:self-auto">
            {/* Search inputs */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
              <input
                id="shop-search-query-input"
                type="text"
                placeholder="Search rentals, LUTs, FX suite..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-sm bg-[#0A0A0A] border border-white/5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#FF4E00] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort selectors */}
            <select
              id="shop-sort-selector"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="py-2.5 px-4 rounded-sm bg-[#0A0A0A] border border-white/5 text-[10px] font-mono text-white/60 focus:outline-none focus:border-[#FF4E00] cursor-pointer"
            >
              <option value="popular">SORT: RATING</option>
              <option value="price-asc">SORT: PRICE ASC</option>
              <option value="price-desc">SORT: PRICE DESC</option>
            </select>
          </div>
        </div>

        {/* Dynamic Catalog Grid */}
        {sortedProducts.length === 0 ? (
          <div className="py-20 text-center bg-[#0A0A0A] rounded-lg border border-dashed border-white/15">
            <Sliders className="w-8 h-8 text-white/10 mx-auto mb-4 animate-bounce" />
            <p className="text-white/40 font-sans font-light text-sm">
              No creative tools match your current search constraints.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="mt-4 px-4 py-2 rounded-sm bg-[#050505] border border-white/10 text-[10px] font-mono text-[#FF4E00] hover:bg-[#0A0A0A] cursor-pointer"
            >
              RESTORE SEARCH FIELDS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedProducts.map((p: Product) => {
              const inSuccess = successProductId === p.id;
              return (
                <div
                  id={`product-card-${p.id}`}
                  key={p.id}
                  onClick={() => openProductDetails(p)}
                  className="group rounded-lg bg-[#0A0A0A] border border-white/5 hover:border-white/10 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:bg-[#0A0A0A]/90 hover:-translate-y-1 shadow-md cursor-pointer relative"
                >
                  {/* Glowing popular badge */}
                  {p.popular && (
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#FF4E00]/10 border border-[#FF4E00]/20 backdrop-blur-md">
                      <Sparkles className="w-3" />
                      <span className="font-mono text-[8px] font-bold text-[#FF4E00] tracking-wider">
                        POPULAR
                      </span>
                    </div>
                  )}

                  {/* Top Image Box */}
                  <div className="aspect-[4/3] bg-[#050505] overflow-hidden relative border-b border-white/5">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover img-zoom opacity-80 group-hover:opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent" />
                    
                    {/* Category pills */}
                    <span className="absolute bottom-4 right-4 px-2.5 py-1 rounded-sm bg-[#050505]/95 text-[9px] font-mono font-medium tracking-[0.1em] text-white/60 border border-white/5 uppercase">
                      {p.perDay ? 'DAILY UNIT' : 'DIGITAL'}
                    </span>
                  </div>

                  {/* Body Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="text-left">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {p.uniqueId && (
                            <span className="font-mono text-[9px] text-[#FF4E00] font-black tracking-wider bg-[#FF4E00]/10 px-1.5 py-0.5 rounded-sm">
                              {p.uniqueId}
                            </span>
                          )}
                          <span className="font-mono text-[9px] text-[#FF4E00] tracking-widest uppercase opacity-75">
                            {p.subCategory}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] font-mono text-amber-500">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{p.rating.toFixed(1)}</span>
                        </div>
                      </div>

                      <h3 className="font-serif font-light text-lg text-[#F5F5F7] mt-2 group-hover:text-[#FF4E00] transition-colors line-clamp-1">
                        {p.name}
                      </h3>
                      <p className="text-white/50 text-xs font-sans font-light mt-2.5 line-clamp-2 leading-relaxed">
                        {p.description}
                      </p>
                    </div>

                    {/* Pricing & Add slate actions */}
                    <div className="flex items-center justify-between mt-6 border-t border-white/5 pt-5 text-left">
                      <div>
                        <span className="text-white/40 font-mono text-[8px] block uppercase">
                          INVESTMENT
                        </span>
                        <span className="font-sans font-semibold text-lg text-white">
                          {formatINR(p.price)}
                          {p.perDay && <span className="text-xs text-white/40 font-light">/day</span>}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Info trigger */}
                        <button
                          onClick={(e) => { e.stopPropagation(); openProductDetails(p); }}
                          className="p-2.5 rounded-sm border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer"
                          title="View Specifications"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                        
                        {/* Action buttons */}
                        <button
                          id={`product-add-to-cart-${p.id}`}
                          onClick={(e) => handleAddToCart(p, e)}
                          className={`px-4 py-2.5 rounded-sm text-[11px] font-mono font-bold tracking-wider transition-all duration-300 flex items-center gap-2 select-none cursor-pointer ${
                            inSuccess
                              ? 'bg-emerald-600 text-white shadow-lg'
                              : 'bg-white hover:bg-white/90 text-black'
                          }`}
                        >
                          {inSuccess ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              ADDED
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-3.5 h-3.5" />
                              ADD TO SLATE
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Cinematic Details Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/85 backdrop-blur-md">
            <div
              id="product-details-modal"
              className="w-full max-w-2xl bg-[#0A0A0A] border border-white/5 rounded-lg overflow-hidden shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-5 right-5 z-15 p-2 rounded-full bg-[#050505]/65 text-white/50 hover:text-white border border-white/5 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-square md:aspect-auto bg-[#050505] relative">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 px-2 py-1 rounded bg-[#050505]/95 text-[9px] font-mono tracking-widest text-[#FF4E00] border border-white/5 uppercase">
                    {selectedProduct.category}
                  </span>
                </div>

                <div className="p-8 flex flex-col justify-between text-left">
                  <div className="space-y-4">
                    <span className="font-mono text-[9px] text-[#FF4E00] tracking-widest uppercase">
                      {selectedProduct.subCategory}
                    </span>
                    <h3 className="font-serif font-light text-xl sm:text-2xl text-[#F5F5F7] tracking-tight leading-snug">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-[#F5F5F7]/70 text-xs sm:text-sm leading-relaxed font-sans font-light">
                      {selectedProduct.description}
                    </p>

                    {/* Specs items */}
                    {selectedProduct.specs && (
                      <div className="pt-3 border-t border-white/5 space-y-2">
                        <span className="font-mono text-[9px] text-white/40 block tracking-widest uppercase">
                          TECHNICAL SPECIFICATIONS
                        </span>
                        <ul className="space-y-1.5">
                          {selectedProduct.specs.map((sp, idx) => (
                            <li key={idx} className="font-sans text-xs text-white/80 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4E00] inline-block" />
                              {sp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Footer actions inside the modal */}
                  <div className="mt-8 pt-5 border-t border-white/5">
                    {/* Days selector widget if rental camera or lens */}
                    {selectedProduct.category === 'rental' && (
                      <div className="flex items-center justify-between mb-4 bg-[#050505] p-2 rounded-sm border border-white/5">
                        <span className="font-mono text-[9px] text-white/50 tracking-wider pl-2 uppercase">
                          Rental length:
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setRentalDays(Math.max(1, rentalDays - 1))}
                            className="w-8 h-8 rounded bg-[#0A0A0A] hover:bg-white/5 text-white font-bold flex items-center justify-center text-xs cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-mono text-xs font-bold text-white px-2">
                            {rentalDays} {rentalDays === 1 ? 'day' : 'days'}
                          </span>
                          <button
                            onClick={() => setRentalDays(rentalDays + 1)}
                            className="w-8 h-8 rounded bg-[#0A0A0A] hover:bg-white/5 text-white font-bold flex items-center justify-center text-xs cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="font-mono text-[8px] text-white/40 block">TOTAL</span>
                        <span className="font-sans font-semibold text-xl text-white">
                          {formatINR(selectedProduct.price * (selectedProduct.category === 'rental' ? rentalDays : 1))}
                        </span>
                      </div>

                      <button
                        id="modal-add-to-slate-btn"
                        onClick={(e) => {
                          handleAddToCart(selectedProduct, e);
                          setSelectedProduct(null);
                        }}
                        className="flex-1 px-6 py-3 rounded-sm bg-[#FF4E00] hover:bg-[#E04500] text-white font-mono text-[10px] tracking-[0.15em] font-bold text-center transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        BOOK SLATE SCHEDULE
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
