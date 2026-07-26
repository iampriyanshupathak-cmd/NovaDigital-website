import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Clock, Star, ShoppingBag, Heart, ShieldAlert, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Deals() {
  const { products, addToCart, toggleWishlist, isInWishlist } = useShop();

  const dealProducts = products.filter(p => p.isDeal);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header & Countdown */}
      <div className="relative rounded-3xl bg-gradient-to-r from-amber-950/60 via-slate-900 to-indigo-950/60 border border-amber-500/30 p-8 sm:p-12 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
              <Zap className="h-4 w-4 fill-amber-400 animate-pulse" />
              <span>Limited Time Tech Blitz</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Exclusive Flash Deals & Bundles
            </h1>
            <p className="text-slate-300 text-sm max-w-xl">
              Huge discounts on certified flagship smartphones, OLED laptops, spatial headphones, and premium gear. Up to 17% off retail price!
            </p>
          </div>

          {/* Countdown Display Box */}
          <div className="bg-slate-950/90 border border-amber-500/40 p-6 rounded-2xl backdrop-blur-xl flex flex-col items-center justify-center text-center shadow-xl">
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">
              <Clock className="h-4 w-4" />
              <span>Deals End In</span>
            </div>

            <div className="flex items-center space-x-3 text-white">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black font-mono bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-amber-400">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-slate-400 mt-1 uppercase">Hours</span>
              </div>
              <span className="text-xl font-bold text-amber-400 pb-4">:</span>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black font-mono bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-amber-400">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-slate-400 mt-1 uppercase">Mins</span>
              </div>
              <span className="text-xl font-bold text-amber-400 pb-4">:</span>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black font-mono bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-amber-400">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-slate-400 mt-1 uppercase">Secs</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deals Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {dealProducts.map((product) => {
          const inWishlist = isInWishlist(product.id);
          const savings = product.originalPrice - product.price;

          return (
            <div
              key={product.id}
              className="group rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 p-5 flex flex-col justify-between transition-all duration-300 shadow-xl hover:shadow-amber-500/5 relative overflow-hidden"
            >
              <div>
                {/* Top Image */}
                <div className="relative aspect-[4/3] rounded-2xl bg-slate-950 overflow-hidden mb-5">
                  <span className="absolute top-3 left-3 z-10 bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-lg shadow-lg flex items-center space-x-1">
                    <Zap className="h-3.5 w-3.5 fill-slate-950" />
                    <span>SAVE ${savings}</span>
                  </span>

                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`absolute top-3 right-3 z-10 p-2.5 rounded-full backdrop-blur-md transition-all ${
                      inWishlist 
                        ? 'bg-pink-500 text-white' 
                        : 'bg-slate-900/80 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${inWishlist ? 'fill-white' : ''}`} />
                  </button>

                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span className="font-bold text-amber-400 uppercase tracking-wider">{product.brand}</span>
                  <div className="flex items-center space-x-1 text-amber-400 font-bold">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <span>{product.rating} ({product.reviewsCount})</span>
                  </div>
                </div>

                <Link to={`/product/${product.id}`}>
                  <h3 className="text-xl font-extrabold text-white group-hover:text-amber-400 transition-colors">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                {/* Stock bar simulation */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-[11px] font-semibold">
                    <span className="text-amber-400 flex items-center space-x-1">
                      <ShieldAlert className="h-3 w-3" />
                      <span>Limited Stock Remaining</span>
                    </span>
                    <span className="text-slate-400">82% Claimed</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full w-[82%]" />
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="pt-5 mt-5 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 line-through block font-medium">Was ${product.originalPrice}</span>
                  <span className="text-2xl font-black text-white">${product.price}</span>
                </div>

                <button
                  onClick={() => addToCart(product)}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-amber-500/20 flex items-center space-x-2"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Claim Deal</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
