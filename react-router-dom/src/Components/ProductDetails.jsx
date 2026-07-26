import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Check, 
  Plus, 
  Minus, 
  ArrowLeft,
  Share2,
  Zap
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isInWishlist } = useShop();

  const product = products.find(p => p.id === id);

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(
    product && product.colors ? product.colors[0] : ''
  );

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Product Not Found</h2>
        <p className="text-sm text-slate-400">The requested item does not exist or has been removed.</p>
        <button
          onClick={() => navigate('/categories')}
          className="px-6 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
        >
          Back to Catalog
        </button>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      
      {/* Top Back Link */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center space-x-2 text-xs font-bold text-slate-400 hover:text-cyan-400 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to items</span>
      </button>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Gallery / Image */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/3] rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl">
            {product.isDeal && (
              <span className="absolute top-4 left-4 z-10 bg-amber-500 text-slate-950 text-xs font-black uppercase px-3 py-1 rounded-lg">
                {product.discountPercent}% OFF FLASH DEAL
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Info Details */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full">
                {product.brand}
              </span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                Category: {product.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center space-x-3 pt-1">
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-white">{product.rating}</span>
              <span className="text-xs text-slate-400">({product.reviewsCount} customer reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div>
              {product.originalPrice && (
                <span className="text-xs text-slate-500 line-through block">Was ${product.originalPrice}</span>
              )}
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-black text-white">${product.price}</span>
                <span className="text-xs font-bold text-emerald-400">In Stock & Ready to Ship</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {product.description}
          </p>

          {/* Color Variants */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Select Finish / Color: <span className="text-cyan-400 font-semibold">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all ${
                      selectedColor === color
                        ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector & Action Buttons */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 text-sm font-bold text-white font-mono">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={() => addToCart(product, quantity, selectedColor)}
                className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-sm transition-all shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="h-5 w-5" />
                <span>Add to Cart - ${(product.price * quantity).toLocaleString()}</span>
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3.5 rounded-2xl border transition-all ${
                  inWishlist 
                    ? 'bg-pink-500/20 border-pink-500 text-pink-400' 
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
                title="Wishlist"
              >
                <Heart className={`h-5 w-5 ${inWishlist ? 'fill-pink-400' : ''}`} />
              </button>
            </div>
          </div>

          {/* Specs List */}
          {product.specs && (
            <div className="pt-6 border-t border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Technical Specifications</h4>
              <div className="grid grid-cols-1 gap-2 text-xs">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="flex justify-between py-2 px-3 rounded-xl bg-slate-900/50 border border-slate-800/60">
                    <span className="text-slate-400 font-semibold">{key}:</span>
                    <span className="text-white font-medium">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-center text-[11px] text-slate-400">
            <div className="flex flex-col items-center space-y-1">
              <Truck className="h-4 w-4 text-cyan-400" />
              <span>Free Express Delivery</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <ShieldCheck className="h-4 w-4 text-indigo-400" />
              <span>2 Year Guarantee</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <RotateCcw className="h-4 w-4 text-purple-400" />
              <span>30-Day Easy Returns</span>
            </div>
          </div>

        </div>

      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-12 border-t border-slate-800">
          <h3 className="text-2xl font-extrabold text-white">Related Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <div key={rel.id} className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
                <div className="aspect-[4/3] bg-slate-950 rounded-xl overflow-hidden">
                  <img src={rel.image} alt={rel.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-sm font-bold text-white line-clamp-1">{rel.name}</h4>
                <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                  <span className="text-sm font-black text-white">${rel.price}</span>
                  <Link to={`/product/${rel.id}`} className="text-xs font-bold text-cyan-400 hover:underline">
                    View &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
