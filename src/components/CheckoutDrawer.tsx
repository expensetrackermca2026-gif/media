import { useState, FormEvent } from 'react';
import { ShoppingBag, X, Trash2, Calendar, CreditCard, Mail, CheckCircle2 } from 'lucide-react';
import { CartItem, Product } from '../types';
import { formatINR } from '../data';
import { api } from '../lib/api';

interface OrderDetails {
  orderId: string | number;
  name: string;
  email: string;
  itemsCount: number;
  total: number;
  whatsappUrl: string;
}

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onUpdateRentalDays: (productId: string, days: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CheckoutDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onUpdateRentalDays,
  onRemoveItem,
  onClearCart
}: CheckoutDrawerProps) {
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [checkoutName, setCheckoutName] = useState('');
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);

  if (!isOpen) return null;

  // Calculate prices
  const subtotal = cartItems.reduce((acc, curr) => {
    const days = curr.rentalDays || 1;
    const itemPrice = curr.product.price * curr.quantity * (curr.product.category === 'rental' ? days : 1);
    return acc + itemPrice;
  }, 0);

  const rentalInsurance = cartItems.some(i => i.product.category === 'rental') 
    ? subtotal * 0.08 // 8% gear insurance fee
    : 0;

  const orderTotal = subtotal + rentalInsurance;

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!checkoutEmail || !checkoutName) return;

    setCheckingOut(true);

    // Build order items for server
    const orderItems = cartItems.map((item) => {
      const isRental = item.product.category === 'rental';
      const days = item.rentalDays || 1;
      const finalPrice = item.product.price * (isRental ? days : 1);
      return {
        itemId: item.product.uniqueId || item.product.id,
        itemName: item.product.name,
        quantity: item.quantity,
        price: finalPrice,
      };
    });

    // Build WhatsApp message
    const itemStrings = cartItems.map((item, idx) => {
      const isRental = item.product.category === 'rental';
      const days = item.rentalDays || 1;
      const durationStr = isRental ? ` (${days} Days)` : '';
      const finalPrice = item.product.price * item.quantity * (isRental ? days : 1);
      const itemId = item.product.uniqueId || item.product.id;
      return `${idx + 1}. [${itemId}] ${item.product.name} x${item.quantity}${durationStr} - ₹${finalPrice.toLocaleString('en-IN')}`;
    }).join('\n');

    let serverOrderId: string | number = Math.floor(100000 + Math.random() * 900000);

    try {
      // Submit order to server — admin sees it in real-time via Socket.io
      const result = await api.checkout({
        customerName: checkoutName,
        customerPhone: '',
        customerEmail: checkoutEmail,
        items: orderItems,
        totalPrice: orderTotal,
      });
      serverOrderId = result.orderId;
    } catch (err) {
      console.warn('Server order submission failed, continuing with WhatsApp only:', err);
    }

    const textMsg = `*SATHISH MEDIA - NEW ORDER CONFIRMATION*\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n👤 *CLIENT*\n• Name: ${checkoutName}\n• Email: ${checkoutEmail}\n• Order ID: ${serverOrderId}\n\n📦 *ORDERED ITEMS*\n${itemStrings}\n\n💰 *PRICE BREAKDOWN*\n• Subtotal: ₹${subtotal.toLocaleString('en-IN')}\n${rentalInsurance > 0 ? `• Gear Insurance: ₹${rentalInsurance.toLocaleString('en-IN')}\n` : ''}• *TOTAL: ₹${orderTotal.toLocaleString('en-IN')}*\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n📞 +918762097098`;

    const waUrl = `https://wa.me/918762097098?text=${encodeURIComponent(textMsg)}`;

    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.warn('Popup blocked:', err);
    }

    setOrderDetails({
      orderId: serverOrderId,
      name: checkoutName,
      email: checkoutEmail,
      itemsCount: cartItems.length,
      total: orderTotal,
      whatsappUrl: waUrl,
    });
    setCheckingOut(false);
    setShowCheckoutModal(false);
    onClearCart();
    setCheckoutEmail('');
    setCheckoutName('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Background Dim Backdrop */}
      <div
        id="cart-drawer-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Cart Panel Slide-in */}
      <div
        id="cart-drawer-panel"
        className="relative w-full max-w-md bg-bg-secondary border-l border-border-primary h-full flex flex-col justify-between shadow-2xl z-20 animate-slide-in text-left theme-transition"
      >
        {/* Header */}
        <div className="p-6 border-b border-border-primary flex items-center justify-between bg-bg-primary/50">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-[#FF4E00] w-5 h-5" />
            <h3 className="font-serif font-light text-text-primary text-lg tracking-tight">
              Production Slate
            </h3>
            <span className="font-mono text-[9px] px-2.5 py-0.5 rounded-sm bg-bg-primary border border-border-primary text-text-secondary/50">
              {cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'}
            </span>
          </div>

          <button
            id="close-cart-drawer-btn"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-text-primary/5 text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable list items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {orderDetails ? (
            /* Order success summary template */
            <div id="order-success-receipt" className="text-center py-10 space-y-6 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-4">
                <h4 className="font-serif font-light text-text-primary text-base">Production Assets Confirmed</h4>
                <p className="text-text-secondary text-xs font-sans font-light leading-relaxed max-w-xs mx-auto">
                  Your cinema gears & digital pack configurations have been locked under Order ID <span className="text-[#FF4E00] font-medium">#{orderDetails.orderId}</span>. Confirmation receipt dispatched safely to <span className="text-text-primary font-medium">{orderDetails.email}</span>.
                </p>
                <div className="bg-bg-primary p-4 rounded-sm text-left text-[10px] font-mono border border-border-primary space-y-2">
                  <div className="flex justify-between gap-4">
                    <span className="text-text-secondary/40">CLIENT REPRESENTATIVE:</span>
                    <span className="text-text-primary font-semibold">{orderDetails.name}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-text-secondary/40">ASSETS LICENSED:</span>
                    <span className="text-text-primary/80">{orderDetails.itemsCount} item packs</span>
                  </div>
                  <div className="flex justify-between border-t border-border-primary pt-2 text-xs">
                    <span className="text-[#FF4E00] font-bold">TOTAL CHARGE:</span>
                    <span className="text-emerald-500 font-bold">{formatINR(orderDetails.total)}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2.5 w-full mt-2">
                {orderDetails.whatsappUrl && (
                  <a
                    href={orderDetails.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-5 rounded-sm bg-[#25D366] hover:bg-[#20ba5a] text-[10px] font-mono tracking-widest text-white uppercase font-black cursor-pointer shadow-[0_4px_15px_rgba(37,211,102,0.3)] flex items-center justify-center gap-2 transition-all hover:scale-[1.02] text-center"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.66.986 3.298 1.448 5.355 1.449 5.4 0 9.795-4.39 9.798-9.789.002-2.614-1.012-5.071-2.859-6.92-1.847-1.849-4.305-2.867-6.926-2.868-5.405 0-9.803 4.394-9.806 9.794-.001 2.083.541 4.116 1.571 5.861L2.122 22l5.474-1.435z"/>
                    </svg>
                    CONNECT WHATSAPP ORDER
                  </a>
                )}

                <button
                  onClick={() => setOrderDetails(null)}
                  className="w-full py-2.5 rounded-sm bg-bg-primary hover:bg-bg-secondary border border-border-primary text-[9px] font-mono tracking-widest text-text-secondary hover:text-text-primary uppercase font-bold cursor-pointer transition-colors"
                >
                  COMPILE NEW PROJECT SLATE
                </button>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-24 space-y-4 flex flex-col items-center">
              <ShoppingBag className="w-12 h-12 text-text-secondary/10 mx-auto" />
              <p className="text-text-secondary/40 text-xs font-sans font-light">
                Your cinema asset slate is currently empty.
              </p>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-bg-primary border border-border-primary rounded-sm font-mono text-[9px] text-[#FF4E00] hover:text-text-primary cursor-pointer font-bold"
              >
                SELECT GEARS & ASSETS
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const days = item.rentalDays || 1;
              const isRental = item.product.category === 'rental';
              return (
                <div
                  id={`cart-item-${item.product.id}`}
                  key={item.product.id}
                  className="p-4 rounded-sm bg-bg-primary/45 border border-border-primary flex gap-4 text-xs font-sans relative group hover:border-text-secondary/25 transition-colors"
                >
                  <div className="w-16 h-16 rounded-sm overflow-hidden bg-bg-secondary shrink-0 border border-border-primary">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-serif font-light text-text-primary text-xs leading-snug truncate font-bold">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1 rounded text-text-secondary/40 hover:text-[#FF4E00] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        {item.product.uniqueId && (
                          <span className="font-mono text-[8.5px] font-black tracking-wider text-[#FF4E00] bg-[#FF4E00]/10 px-1.5 py-0.5 rounded-xs">
                            {item.product.uniqueId}
                          </span>
                        )}
                        <span className="font-mono text-[8px] text-text-secondary/40 block uppercase tracking-widest font-semibold">
                          {item.product.subCategory}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 flex-wrap gap-2 pt-1 border-t border-border-primary">
                      {isRental ? (
                        /* Rental days selector modifier */
                        <div className="flex items-center gap-2 bg-bg-secondary px-2 py-1 rounded-sm border border-border-primary">
                          <button
                            onClick={() => onUpdateRentalDays(item.product.id, Math.max(1, days - 1))}
                            className="text-text-secondary hover:text-text-primary cursor-pointer font-bold"
                          >
                            <span className="text-xs">-</span>
                          </button>
                          <span className="font-mono text-[9px] text-text-secondary font-bold">
                            {days} {days === 1 ? 'day' : 'days'}
                          </span>
                          <button
                            onClick={() => onUpdateRentalDays(item.product.id, days + 1)}
                            className="text-text-secondary hover:text-text-primary cursor-pointer font-bold"
                          >
                            <span className="text-xs">+</span>
                          </button>
                        </div>
                      ) : (
                        /* Quantity multiplier */
                        <div className="flex items-center gap-1.5 text-text-secondary/50 font-bold">
                          <span className="font-mono text-[8px]">QTY:</span>
                          <div className="flex items-center gap-1.5 bg-bg-secondary px-2 py-1 rounded-sm border border-border-primary">
                            <button
                                onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                className="text-text-secondary hover:text-text-primary font-bold text-[10px] cursor-pointer"
                              >
                                -
                              </button>
                              <span className="font-mono text-[9px] text-text-primary font-black">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="text-text-secondary hover:text-text-primary font-bold text-[10px] cursor-pointer"
                              >
                                +
                              </button>
                          </div>
                        </div>
                      )}

                      <span className="font-mono font-bold text-text-primary text-xs">
                        {formatINR(item.product.price * item.quantity * (isRental ? days : 1))}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pricing calculations footer */}
        {!orderDetails && cartItems.length > 0 && (
          <div className="p-6 border-t border-border-primary bg-bg-primary/60 text-xs font-sans space-y-4 font-bold">
            <div className="space-y-2 border-b border-border-primary pb-3 font-mono text-[10px]">
              <div className="flex justify-between text-text-secondary/50 font-bold">
                <span>SUBTOTAL DIRECT:</span>
                <span className="text-text-primary font-bold">{formatINR(subtotal)}</span>
              </div>
              {rentalInsurance > 0 && (
                <div className="flex justify-between text-text-secondary/40">
                  <span>8% SHIELD GEAR ASSURANCE:</span>
                  <span className="text-[#FF4E00] font-bold">{formatINR(rentalInsurance)}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between mb-4 text-left">
              <div>
                <span className="font-mono text-[8px] text-text-secondary/40 block uppercase tracking-widest font-black">SLATE TOTAL DUE</span>
                <span className="font-sans font-black text-2xl text-text-primary">
                  {formatINR(orderTotal)}
                </span>
              </div>

              <button
                id="initiate-checkout-drawer-btn"
                onClick={() => setShowCheckoutModal(true)}
                className="px-6 py-3.5 bg-[#FF4E00] hover:bg-[#E04500] text-white rounded-sm font-mono text-[10px] tracking-[0.1em] font-black transition-colors cursor-pointer uppercase"
              >
                DISPATCH SLATE ARRIVAL
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Simulated dynamic checkout card payment Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-primary/90 backdrop-blur-md">
          <div
            id="simulated-checkout-modal"
            className="w-full max-w-md bg-bg-secondary border border-border-primary rounded-3xl overflow-hidden p-6 md:p-8 space-y-6 relative text-left shadow-2xl"
          >
            <button
              onClick={() => setShowCheckoutModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full bg-bg-primary text-text-secondary hover:text-text-primary cursor-pointer border border-border-primary"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="font-mono text-[9px] text-[#FF4E00] tracking-widest block font-black uppercase mb-2">
                SECURE OUTLET DISPATCH
              </span>
              <h3 className="font-serif font-light text-xl text-text-primary font-bold">
                Dispatch Credentials & Licensing
              </h3>
              <p className="text-text-secondary text-xs font-sans font-light mt-2">
                Provide corporate coordination info to complete licensing protocols.
              </p>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono text-text-secondary/50 uppercase font-bold tracking-wider">Representative Name :</label>
                <input
                  id="checkout-name-input"
                  type="text"
                  required
                  placeholder="Creative Lead Full Name"
                  value={checkoutName}
                  onChange={(e) => setCheckoutName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-bg-primary rounded-sm border border-border-primary text-xs text-text-primary placeholder:text-text-secondary/25 focus:outline-none focus:border-[#FF4E00] font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-mono text-text-secondary/50 uppercase font-bold tracking-wider">Corporate Destination Email :</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary/25" />
                  <input
                    id="checkout-email-input"
                    type="email"
                    required
                    placeholder="Representative Studio Mail"
                    value={checkoutEmail}
                    onChange={(e) => setCheckoutEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-bg-primary rounded-sm border border-border-primary text-xs text-text-primary placeholder:text-text-secondary/25 focus:outline-none focus:border-[#FF4E00] font-sans"
                  />
                </div>
              </div>

              {/* Secure Credit Card UI simulator */}
              <div className="p-4 rounded-sm bg-bg-primary border border-border-primary space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] text-text-secondary/40 tracking-widest uppercase font-black animate-pulse">SLATE PAYMENT BOND</span>
                  <CreditCard className="w-4 h-4 text-[#FF4E00]" />
                </div>
                <div className="flex items-center gap-3 bg-bg-secondary px-3.5 py-2 rounded-sm border border-border-primary">
                  <span className="font-mono text-xs text-text-primary">••••  ••••  ••••  4019</span>
                  <span className="font-mono text-[9px] text-[#FF4E00] ml-auto font-black">05 / 29</span>
                </div>
              </div>

              {/* Final totals */}
              <div className="pt-4 border-t border-border-primary flex items-center justify-between">
                <div>
                  <span className="font-mono text-[8px] text-text-secondary/40 block uppercase">SECURE TOTAL COST</span>
                  <span className="font-sans font-black text-xl text-text-primary">
                    {formatINR(orderTotal)}
                  </span>
                </div>

                <button
                  id="checkout-complete-dispatch-btn"
                  type="submit"
                  disabled={checkingOut}
                  className="px-6 py-3 rounded-sm bg-[#FF4E00] hover:bg-[#E04500] text-white font-mono text-[10px] tracking-wider font-black transition-colors disabled:opacity-50 cursor-pointer uppercase"
                >
                  {checkingOut ? 'LICENSING CONFIRMED...' : 'CONFIRM SLATE PURCHASE'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
