import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Heart, 
  User, 
  ChevronDown, 
  Search, 
  Zap, 
  Menu, 
  X,
  Smartphone,
  Laptop,
  Gamepad2,
  Keyboard,
  Headphones
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Navbar() {
  const { cartCount, wishlist, cartTotal, searchQuery, setSearchQuery } = useShop();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/categories?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const categories = [
    { name: 'Mobiles', path: '/categories/mobiles', icon: Smartphone, color: 'text-cyan-400' },
    { name: 'Laptops', path: '/categories/laptops', icon: Laptop, color: 'text-indigo-400' },
    { name: 'Gaming', path: '/categories/gaming', icon: Gamepad2, color: 'text-purple-400' },
    { name: 'Accessories', path: '/categories/accessories', icon: Keyboard, color: 'text-pink-400' },
    { name: 'Audio', path: '/categories/audio', icon: Headphones, color: 'text-amber-400' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
              <Zap className="h-6 w-6 text-white fill-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                NOVA<span className="text-cyan-400">DIGITAL</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-cyan-400/80 font-mono -mt-1">Future Store</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive ? 'bg-cyan-500/10 text-cyan-400 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/deals"
              className={({ isActive }) =>
                `flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive ? 'bg-amber-500/10 text-amber-400 font-semibold' : 'text-amber-400/90 hover:text-amber-300 hover:bg-slate-900'
                }`
              }
            >
              <Zap className="h-4 w-4 animate-pulse fill-amber-400/30" />
              <span>Deals</span>
            </NavLink>

            {/* Categories Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsCategoryOpen(true)}
              onMouseLeave={() => setIsCategoryOpen(false)}
            >
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  `flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive ? 'bg-cyan-500/10 text-cyan-400 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-900'
                  }`
                }
              >
                <span>Categories</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180 text-cyan-400' : ''}`} />
              </NavLink>

              {/* Dropdown Menu */}
              {isCategoryOpen && (
                <div className="absolute top-full left-0 w-64 pt-2">
                  <div className="bg-slate-900/95 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur-2xl p-2 space-y-1">
                    <Link
                      to="/categories"
                      onClick={() => setIsCategoryOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-slate-400 uppercase tracking-wider hover:bg-slate-800/80 transition-colors"
                    >
                      All Categories &rarr;
                    </Link>
                    <div className="h-px bg-slate-800 my-1" />
                    {categories.map((cat) => {
                      const IconComp = cat.icon;
                      return (
                        <Link
                          key={cat.name}
                          to={cat.path}
                          onClick={() => setIsCategoryOpen(false)}
                          className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/90 transition-colors group"
                        >
                          <div className={`p-2 rounded-lg bg-slate-950/60 ${cat.color} group-hover:scale-110 transition-transform`}>
                            <IconComp className="h-4 w-4" />
                          </div>
                          <span>{cat.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/wishlist"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive ? 'bg-cyan-500/10 text-cyan-400 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`
              }
            >
              Wishlist
            </NavLink>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/90 border border-slate-800 text-slate-200 text-xs rounded-xl py-2 pl-9 pr-4 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-500"
            />
            <Search className="h-4 w-4 text-slate-500 absolute left-3" />
          </form>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-3">
            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
              title="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-pink-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="flex items-center space-x-2 p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-850 transition-all group"
              title="Shopping Cart"
            >
              <div className="relative p-1 text-cyan-400 group-hover:scale-110 transition-transform">
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4.5 w-4.5 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden sm:flex flex-col text-left pr-1">
                <span className="text-[10px] text-slate-400 font-medium leading-none">Cart</span>
                <span className="text-xs font-bold text-slate-100">${cartTotal.toLocaleString()}</span>
              </div>
            </Link>

            {/* Account Icon */}
            <Link
              to="/account"
              className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all"
              title="Account"
            >
              <User className="h-5 w-5" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3 backdrop-blur-2xl">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:border-cyan-500"
            />
            <Search className="h-4 w-4 text-slate-500 absolute left-3.5 top-3" />
          </form>

          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-cyan-400"
            >
              Home
            </Link>
            <Link
              to="/deals"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold flex items-center justify-between"
            >
              <span>Deals</span>
              <Zap className="h-4 w-4" />
            </Link>
            <Link
              to="/wishlist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-cyan-400"
            >
              Wishlist ({wishlist.length})
            </Link>
            <Link
              to="/account"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-cyan-400"
            >
              Account
            </Link>
          </div>

          <div className="pt-2">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">Categories</div>
            <div className="space-y-1">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  to={cat.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-3 py-2 rounded-xl bg-slate-900/50 hover:bg-slate-900 text-slate-300"
                >
                  <cat.icon className={`h-4 w-4 ${cat.color}`} />
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
