import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  ArrowRight, 
  Star, 
  ShoppingBag, 
  Heart, 
  Check, 
  Sparkles,
  Smartphone,
  Laptop,
  Gamepad2,
  Keyboard,
  Headphones
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Home() {
  const { products, addToCart, toggleWishlist, isInWishlist } = useShop();

  const featuredProducts = products.filter(p => p.featured);
  const dealProducts = products.filter(p => p.isDeal).slice(0, 4);

  const categories = [
    { id: 'mobiles', name: 'Smartphones', count: '4 Flagships', icon: Smartphone, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80', gradient: 'from-blue-600/80 to-cyan-600/80' },
    { id: 'laptops', name: 'Laptops', count: '3 Pro Workstations', icon: Laptop, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80', gradient: 'from-indigo-600/80 to-purple-600/80' },
    { id: 'gaming', name: 'Gaming Gear', count: '3 Consoles', icon: Gamepad2, image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80', gradient: 'from-purple-600/80 to-pink-600/80' },
    { id: 'accessories', name: 'Accessories', count: '3 Essentials', icon: Keyboard, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80', gradient: 'from-pink-600/80 to-rose-600/80' },
    { id: 'audio', name: 'Audio & ANC', count: '3 Premium Headphones', icon: Headphones, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', gradient: 'from-amber-600/80 to-orange-600/80' }
  ];

  return (
    <div className="space-y-20 pb-12">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-indigo-500/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5 animate-spin" />
                <span>Next-Gen Tech Arrival 2026</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
                Power Your World With <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                  Ultimate Performance
                </span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Explore cutting-edge M3 Max laptops, flagship AI smartphones, 240Hz OLED gaming setups, and audiophile spatial audio.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/deals"
                  className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 flex items-center space-x-2"
                >
                  <Zap className="h-4 w-4 fill-white" />
                  <span>Shop Flash Deals</span>
                </Link>

                <Link
                  to="/categories"
                  className="px-7 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-semibold text-sm transition-all hover:bg-slate-850 flex items-center space-x-2"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80 max-w-md mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl font-black text-white">100%</div>
                  <div className="text-xs text-slate-400 font-medium">Authentic Products</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">24h</div>
                  <div className="text-xs text-slate-400 font-medium">Express Shipping</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">4.9 ★</div>
                  <div className="text-xs text-slate-400 font-medium">Customer Rating</div>
                </div>
              </div>
            </div>

            {/* Right Featured Hero Product Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl bg-gradient-to-b from-slate-800/60 to-slate-900/90 border border-slate-700/60 p-6 shadow-2xl backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-500">
                <div className="absolute top-4 right-4 z-20 bg-amber-500/20 border border-amber-500/40 text-amber-400 px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                  <Zap className="h-3.5 w-3.5 fill-amber-400" />
                  <span>Featured Flagship</span>
                </div>

                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-slate-950/80 relative">
                  <img
                    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
                    alt="MacBook Pro M3 Max"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Laptops & Workstations</span>
                    <div className="flex items-center space-x-1 text-amber-400 text-xs font-bold">
                      <Star className="h-3.5 w-3.5 fill-amber-400" />
                      <span>4.95 (512)</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold text-white">MacBook Pro 16 M3 Max</h3>
                  <p className="text-xs text-slate-400 line-clamp-2">16-core CPU, 40-core GPU, 48GB Unified Memory with Liquid Retina XDR 120Hz display.</p>

                  <div className="pt-2 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-slate-500 line-through">$3,899</div>
                      <div className="text-2xl font-black text-white">$3,499</div>
                    </div>
                    <Link
                      to="/product/lap-1"
                      className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all flex items-center space-x-1.5"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Top Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Explore Top Categories
            </h2>
            <p className="text-slate-400 text-sm mt-1">Browse our curated selection of high-tech gear</p>
          </div>
          <Link to="/categories" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1">
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            return (
              <Link
                key={cat.id}
                to={`/categories/${cat.id}`}
                className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between p-5 min-h-[200px]"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-40 group-hover:opacity-60"
                />

                <div className="relative z-20 flex justify-between items-start">
                  <div className={`p-2.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-cyan-400`}>
                    <IconComp className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-300 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-800">
                    {cat.count}
                  </span>
                </div>

                <div className="relative z-20 pt-8">
                  <h3 className="text-lg font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-xs text-slate-400 group-hover:text-slate-200 transition-colors flex items-center space-x-1 mt-1 font-medium">
                    <span>Shop Collection</span>
                    <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1">
              <Zap className="h-3.5 w-3.5 fill-cyan-400" />
              <span>Trending Now</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Featured Flagships
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
            const inWishlist = isInWishlist(product.id);
            return (
              <div
                key={product.id}
                className="group rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5"
              >
                <div>
                  {/* Image container */}
                  <div className="relative aspect-[4/3] rounded-xl bg-slate-950 overflow-hidden mb-4">
                    {product.isDeal && (
                      <span className="absolute top-2.5 left-2.5 z-10 bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-md">
                        {product.discountPercent}% OFF
                      </span>
                    )}

                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`absolute top-2.5 right-2.5 z-10 p-2 rounded-full backdrop-blur-md transition-all ${
                        inWishlist 
                          ? 'bg-pink-500 text-white' 
                          : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                      title={inWishlist ? "Remove from Wishlist" : "Save to Wishlist"}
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

                  {/* Brand & Category */}
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span className="font-semibold uppercase text-cyan-400/90">{product.brand}</span>
                    <div className="flex items-center space-x-1 text-amber-400 text-xs font-bold">
                      <Star className="h-3 w-3 fill-amber-400" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  <Link to={`/product/${product.id}`} className="block">
                    <h3 className="text-base font-extrabold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Footer Price & Add to Cart */}
                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    {product.originalPrice && (
                      <span className="text-[10px] text-slate-500 line-through block">${product.originalPrice}</span>
                    )}
                    <span className="text-lg font-black text-white">${product.price}</span>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-cyan-500 text-slate-200 hover:text-slate-950 font-bold transition-all shadow-md flex items-center space-x-1"
                    title="Add to Cart"
                  >
                    <ShoppingBag className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Limited Time Flash Sales Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/30 p-8 sm:p-12 shadow-2xl">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-cyan-500/10 blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Zap className="h-3.5 w-3.5 fill-amber-400 animate-bounce" />
                <span>24-Hour Special Flash Deals</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                Save Up To <span className="text-amber-400">17% OFF</span> On Select Audio & Accessories
              </h2>
              <p className="text-slate-300 text-sm max-w-xl">
                Limited stock available. Claim top-rated noise-canceling headphones, custom mechanical keyboards, and 8K DPI precision mice before deals expire!
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <Link
                to="/deals"
                className="px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm transition-all shadow-xl shadow-amber-400/20 flex items-center space-x-2"
              >
                <span>Browse All Flash Deals</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
