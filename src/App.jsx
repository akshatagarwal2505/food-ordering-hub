import { useState, useEffect } from 'react';
import { ShoppingCart, Moon, Sun, Flame } from 'lucide-react';
import MenuGrid from './components/MenuGrid';
import CartSidebar from './components/CartSidebar';
import { menuItems } from './data/menuData';

// main app - all cart state lives here and gets passed down as props

export default function App() {
  // persisting cart to localStorage so it doesnt reset on refresh
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('foodhub-cart');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('foodhub-theme') === 'dark';
  });

  // Persist cart
  useEffect(() => {
    localStorage.setItem('foodhub-cart', JSON.stringify(cart));
  }, [cart]);

  // Persist theme
  useEffect(() => {
    localStorage.setItem('foodhub-theme', darkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) {
        return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const item = prev.find(c => c.id === id);
      if (!item) return prev;
      if (item.quantity === 1) return prev.filter(c => c.id !== id);
      return prev.map(c => c.id === id ? { ...c, quantity: c.quantity - 1 } : c);
    });
  };

  const deleteFromCart = (id) => {
    setCart(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-950 font-body transition-colors duration-300`}>
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center">
              <Flame size={18} className="text-white" />
            </div>
            <span className="font-display font-extrabold text-xl text-gray-900 dark:text-white tracking-tight">
              Food<span className="text-orange-500">Hub</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(d => !d)}
              className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode
                ? <Sun size={18} className="text-amber-400" />
                : <Moon size={18} className="text-gray-600" />
              }
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-all active:scale-95"
            >
              <ShoppingCart size={17} />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero banner */}
      <div className="bg-gradient-to-r from-orange-500 to-rose-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <p className="text-orange-100 text-sm font-semibold uppercase tracking-widest mb-1">Fresh & Fast</p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl mb-2">
            What are you craving today?
          </h1>
          <p className="text-orange-100 text-sm">Order from {menuItems.length} dishes · Delivered in 30 min</p>
        </div>
      </div>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <MenuGrid
          items={menuItems}
          cart={cart}
          onAdd={addToCart}
          onRemove={removeFromCart}
        />
      </main>

      {/* Cart sidebar */}
      <CartSidebar
        cart={cart}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onAdd={addToCart}
        onRemove={removeFromCart}
        onDelete={deleteFromCart}
      />

      {/* Floating cart button on mobile when items in cart */}
      {totalItems > 0 && !cartOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 sm:hidden">
          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-2xl font-display font-bold text-sm"
          >
            <ShoppingCart size={18} />
            View Cart · {totalItems} item{totalItems !== 1 ? 's' : ''}
          </button>
        </div>
      )}
    </div>
  );
}
