import React, { useState, useMemo } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { 
  Filter, 
  SlidersHorizontal, 
  Star, 
  ShoppingBag, 
  Heart, 
  Smartphone, 
  Laptop, 
  Gamepad2, 
  Keyboard, 
  Headphones,
  Zap,
  Grid
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { categoryDetails } from '../data/products';

export default function CategoryPage() {
  const { categoryName } = useParams();
  const [searchParams] = useSearchParams();
  const searchFromUrl = searchParams.get('search') || '';

  const { products, addToCart, toggleWishlist, isInWishlist } = useShop();

  const [selectedBrand, setSelectedBrand] = useState('all');
  const [maxPrice, setMaxPrice] = useState(4000);
  const [sortBy, setSortBy] = useState('featured');

  const currentCategory = categoryName || 'all';

  const categoryIcons = {
    mobiles: Smartphone,
    laptops: Laptop,
    gaming: Gamepad2,
    accessories: Keyboard,
    audio: Headphones
  };

  // Get available brands for the current category
  const brands = useMemo(() => {
    const relevant = currentCategory === 'all' 
      ? products 
      : products.filter(p => p.category === currentCategory);
    return ['all', ...new Set(relevant.map(p => p.brand))];
  }, [currentCategory, products]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // Category match
      if (currentCategory !== 'all' && p.category !== currentCategory) return false;
      // Brand match
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      // Price match
      if (p.price > maxPrice) return false;
      // Search match
      if (searchFromUrl) {
        const query = searchFromUrl.toLowerCase();
        const matchName = p.name.toLowerCase().includes(query);
        const matchDesc = p.description.toLowerCase().includes(query);
        const matchBrand = p.brand.toLowerCase().includes(query);
        if (!matchName && !matchDesc && !matchBrand) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // default featured
    });
  }, [products, currentCategory, selectedBrand, maxPrice, searchFromUrl, sortBy]);

  const catDetail = categoryDetails[currentCategory] || {
    title: "All Products Catalog",
    description: "Explore our full collection of high-tech flagships, gadgets, and accessories."
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Category Header */}
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            <Grid className="h-4 w-4" />
            <span>Category Explorer</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            {searchFromUrl ? `Search Results for "${searchFromUrl}"` : catDetail.title}
          </h1>
          <p className="text-slate-400 text-sm max-w-2xl">
            {catDetail.description}
          </p>
        </div>
      </div>

      {/* Category Nav Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <Link
          to="/categories"
          className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            currentCategory === 'all'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-850 hover:text-white'
          }`}
        >
          All Items
        </Link>

        {Object.keys(categoryDetails).map(catKey => {
          const IconComp = categoryIcons[catKey];
          const isActive = currentCategory === catKey;
          return (
            <Link
              key={catKey}
              to={`/categories/${catKey}`}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold capitalize whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-850 hover:text-white'
              }`}
            >
              {IconComp && <IconComp className="h-4 w-4" />}
              <span>{catKey}</span>
            </Link>
          );
        })}
      </div>

      {/* Main Layout: Filters Sidebar & Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filter Sidebar */}
        <div className="space-y-6 bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl h-fit">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2 font-bold text-white text-sm">
              <Filter className="h-4 w-4 text-cyan-400" />
              <span>Filter Products</span>
            </div>
            <button
              onClick={() => { setSelectedBrand('all'); setMaxPrice(4000); setSortBy('featured'); }}
              className="text-[11px] font-semibold text-slate-400 hover:text-cyan-400"
            >
              Reset All
            </button>
          </div>

          {/* Brand Filter */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Brand</label>
            <div className="space-y-1.5">
              {brands.map(brand => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium capitalize transition-all ${
                    selectedBrand === brand
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold'
                      : 'text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                  }`}
                >
                  {brand === 'all' ? 'All Brands' : brand}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-300 uppercase tracking-wider">Max Price</label>
              <span className="font-black text-cyan-400">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="50"
              max="4000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-cyan-500 bg-slate-800 rounded-lg h-2"
            />
          </div>

          {/* Sort By Selector */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-200 rounded-xl py-2.5 px-3 focus:outline-none focus:border-cyan-500"
            >
              <option value="featured">Featured / Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Showing <strong className="text-white">{filteredProducts.length}</strong> items</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-12 text-center space-y-4">
              <Zap className="h-10 w-10 text-slate-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">No products found matching criteria</h3>
              <p className="text-xs text-slate-400">Try adjusting your filters or price slider.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const inWishlist = isInWishlist(product.id);
                return (
                  <div
                    key={product.id}
                    className="group rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5"
                  >
                    <div>
                      <div className="relative aspect-[4/3] rounded-xl bg-slate-950 overflow-hidden mb-4">
                        {product.isDeal && (
                          <span className="absolute top-2.5 left-2.5 z-10 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded-md">
                            {product.discountPercent}% OFF
                          </span>
                        )}

                        <button
                          onClick={() => toggleWishlist(product)}
                          className={`absolute top-2.5 right-2.5 z-10 p-2 rounded-full backdrop-blur-md transition-all ${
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
                        <span className="font-semibold uppercase text-cyan-400/90">{product.brand}</span>
                        <div className="flex items-center space-x-1 text-amber-400 text-xs font-bold">
                          <Star className="h-3 w-3 fill-amber-400" />
                          <span>{product.rating}</span>
                        </div>
                      </div>

                      <Link to={`/product/${product.id}`}>
                        <h3 className="text-base font-extrabold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                      </Link>

                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <div>
                        {product.originalPrice && (
                          <span className="text-[10px] text-slate-500 line-through block">${product.originalPrice}</span>
                        )}
                        <span className="text-lg font-black text-white">${product.price}</span>
                      </div>

                      <button
                        onClick={() => addToCart(product)}
                        className="p-2.5 rounded-xl bg-slate-800 hover:bg-cyan-500 text-slate-200 hover:text-slate-950 font-bold transition-all flex items-center space-x-1"
                        title="Add to Cart"
                      >
                        <ShoppingBag className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
