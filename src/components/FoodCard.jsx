import { useState } from 'react';
import { ShoppingCart, Star, Clock, Plus, Minus, Check } from 'lucide-react';

const tagColors = {
  'Bestseller': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  'New': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  'Spicy': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  'Vegetarian': 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  'Vegan': 'bg-lime-100 text-lime-700 dark:bg-lime-900/40 dark:text-lime-300',
  'Fresh': 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
  'Popular': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  'Premium': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  'Seasonal': 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  'Cold': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'Classic': 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300',
  'Healthy': 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
};

export default function FoodCard({ item, cartQty, onAdd, onRemove }) {
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    onAdd(item);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <div className="food-card group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-gray-100 dark:bg-gray-700">
        {imgError ? (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            {item.emoji}
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {/* Tags overlay */}
        {item.tags.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {item.tags.slice(0, 2).map(tag => (
              <span key={tag} className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tagColors[tag] || 'bg-gray-100 text-gray-600'}`}>
                {tag}
              </span>
            ))}
          </div>
        )}
        {/* Cart qty badge */}
        {cartQty > 0 && (
          <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-lg animate-bounce-once">
            {cartQty}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display font-bold text-gray-900 dark:text-white text-base leading-tight">
            {item.name}
          </h3>
          <span className="font-display font-bold text-orange-500 text-base whitespace-nowrap">
            ${item.price.toFixed(2)}
          </span>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 leading-relaxed flex-1">
          {item.description}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-3 mb-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="font-semibold text-gray-700 dark:text-gray-300">{item.rating}</span>
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {item.prepTime}
          </span>
        </div>

        {/* Add/remove controls */}
        {cartQty === 0 ? (
          <button
            onClick={handleAdd}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 
              ${justAdded
                ? 'bg-green-500 text-white scale-95'
                : 'bg-orange-500 hover:bg-orange-600 text-white active:scale-95'
              }`}
          >
            {justAdded ? (
              <><Check size={16} /> Added!</>
            ) : (
              <><ShoppingCart size={16} /> Add to Cart</>
            )}
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={() => onRemove(item.id)}
              className="flex-1 flex items-center justify-center py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 transition-colors active:scale-95"
            >
              <Minus size={16} />
            </button>
            <span className="font-display font-bold text-lg text-gray-900 dark:text-white w-6 text-center">
              {cartQty}
            </span>
            <button
              onClick={handleAdd}
              className="flex-1 flex items-center justify-center py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white transition-colors active:scale-95"
            >
              <Plus size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
