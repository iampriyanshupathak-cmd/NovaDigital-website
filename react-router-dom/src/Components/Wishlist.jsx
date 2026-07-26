import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Wishlist() {
  const { products, wishlist, toggleWishlist, addToCart } = useShop();

  const savedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold text-pink-400 uppercase tracking-widest">
            <Heart className="h-4 w-4 fill-pink-400" />
            <span>Saved Gear</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            My Wishlist ({savedProducts.length})
          </h1>
          <p className="text-slate-400 text-sm">
            Save items for later, track price changes, or transfer to cart when ready.
          </p>
        </div>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-16 text-center space-y-4 max-w-md mx-auto">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-pink-400 inline-block">
            <Heart className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold text-white">Your Wishlist is Empty</h3>
          <p className="text-xs text-slate-400">Browse our latest flagship products and click the heart icon to save items.</p>
          <Link
            to="/categories"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/20"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProducts.map(product => (
            <div
              key={product.id}
              className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all"
            >
              <div>
                <div className="relative aspect-[4/3] rounded-xl bg-slate-950 overflow-hidden mb-4">
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-2.5 right-2.5 z-10 p-2 rounded-full bg-slate-900/80 text-pink-400 hover:text-white backdrop-blur-md"
                    title="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </Link>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span className="font-semibold uppercase text-cyan-400">{product.brand}</span>
                  <div className="flex items-center space-x-1 text-amber-400 font-bold">
                    <Star className="h-3 w-3 fill-amber-400" />
                    <span>{product.rating}</span>
                  </div>
                </div>

                <Link to={`/product/${product.id}`}>
                  <h3 className="text-base font-extrabold text-white hover:text-cyan-400 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                </Link>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xl font-black text-white">${product.price}</span>

                <button
                  onClick={() => addToCart(product)}
                  className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center space-x-1.5 transition-all shadow-md shadow-cyan-500/10"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Move to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
