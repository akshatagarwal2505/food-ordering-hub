import { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Tag, ChevronRight, CheckCircle } from 'lucide-react';

const PROMO_CODES = { 'FOOD10': 10, 'SAVE20': 20 };

export default function CartSidebar({ cart, isOpen, onClose, onAdd, onRemove, onDelete }) {
  const [promoInput, setPromoInput] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoApplied, setPromoApplied] = useState('');
  const [checkoutState, setCheckoutState] = useState('idle'); // idle | processing | success

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 2.99 : 0;
  const discountAmt = subtotal * (promoDiscount / 100);
  const total = subtotal + deliveryFee - discountAmt;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setPromoDiscount(PROMO_CODES[code]);
      setPromoApplied(code);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try FOOD10 or SAVE20');
      setPromoDiscount(0);
      setPromoApplied('');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutState('processing');
    setTimeout(() => {
      setCheckoutState('success');
    }, 1500);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-orange-500" />
            <h2 className="font-display font-bold text-lg text-gray-900 dark:text-white">Your Cart</h2>
            {totalItems > 0 && (
              <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        {/* Content */}
        {checkoutState === 'success' ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white">Order Placed!</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Your food is being prepared.<br />Estimated delivery: 30–40 min 🚴
            </p>
            <button
              onClick={() => { setCheckoutState('idle'); onClose(); }}
              className="mt-4 px-8 py-3 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition-colors"
            >
              Back to Menu
            </button>
          </div>
        ) : (
          <>
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 text-gray-400 dark:text-gray-600 p-8 text-center">
                <span className="text-6xl">🛒</span>
                <p className="font-semibold text-base text-gray-600 dark:text-gray-400">Your cart is empty</p>
                <p className="text-sm">Add some delicious food to get started!</p>
                <button onClick={onClose} className="mt-3 flex items-center gap-1 text-orange-500 font-semibold text-sm hover:underline">
                  Browse Menu <ChevronRight size={16} />
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        onError={e => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:1.5rem">${item.emoji}</div>`; }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{item.name}</p>
                      <p className="text-orange-500 font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => onRemove(item.id)}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-bold text-sm w-4 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                      <button
                        onClick={() => onAdd(item)}
                        className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center hover:bg-orange-600 transition-colors"
                      >
                        <Plus size={12} className="text-white" />
                      </button>
                      <button
                        onClick={() => onDelete(item.id)}
                        className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors ml-1"
                      >
                        <Trash2 size={12} className="text-red-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {cart.length > 0 && (
              <div className="px-5 py-4 border-t border-gray-100 dark:border-gray-800 space-y-4">
                {/* Promo code */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      value={promoInput}
                      onChange={e => { setPromoInput(e.target.value); setPromoError(''); }}
                      placeholder="Promo code"
                      className="w-full pl-8 pr-3 py-2 rounded-lg text-sm border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                  <button
                    onClick={applyPromo}
                    className="px-4 py-2 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-semibold hover:opacity-80 transition-opacity"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-red-500 text-xs -mt-2">{promoError}</p>}
                {promoApplied && <p className="text-green-500 text-xs -mt-2">✓ {promoApplied} applied — {promoDiscount}% off!</p>}

                {/* Price breakdown */}
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Delivery</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>Discount ({promoDiscount}%)</span>
                      <span>-${discountAmt.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-display font-bold text-base text-gray-900 dark:text-white pt-2 border-t border-gray-100 dark:border-gray-800">
                    <span>Total</span>
                    <span className="text-orange-500">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={checkoutState === 'processing'}
                  className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-base transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {checkoutState === 'processing' ? (
                    <><span className="animate-spin">⏳</span> Processing...</>
                  ) : (
                    <>Checkout · ${total.toFixed(2)}</>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
