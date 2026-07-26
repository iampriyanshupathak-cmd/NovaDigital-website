import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Truck, Headphones, ArrowRight, Globe, Share2, MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 mt-20 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Features Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-slate-800/80">
          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800/60">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Express Global Delivery</h4>
              <p className="text-xs text-slate-400 mt-0.5">Free shipping on orders over $100</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800/60">
            <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">2-Year Official Warranty</h4>
              <p className="text-xs text-slate-400 mt-0.5">Comprehensive coverage & hassle-free returns</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800/60">
            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
              <Headphones className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">24/7 Expert Support</h4>
              <p className="text-xs text-slate-400 mt-0.5">Dedicated tech support ready to assist</p>
            </div>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <Zap className="h-5 w-5 text-white fill-white" />
              </div>
              <span className="text-xl font-extrabold tracking-wider text-white">
                NOVA<span className="text-cyan-400">DIGITAL</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Your premier destination for next-generation technology, high-performance laptops, mobile devices, audio gear, and gaming peripherals.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors">
                <Share2 className="h-4 w-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors">
                <MessageSquare className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Explore Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/categories/mobiles" className="hover:text-cyan-400 transition-colors">Smartphones</Link></li>
              <li><Link to="/categories/laptops" className="hover:text-cyan-400 transition-colors">Laptops & PC</Link></li>
              <li><Link to="/categories/gaming" className="hover:text-cyan-400 transition-colors">Gaming Gear</Link></li>
              <li><Link to="/categories/accessories" className="hover:text-cyan-400 transition-colors">Accessories</Link></li>
              <li><Link to="/categories/audio" className="hover:text-cyan-400 transition-colors">Headphones & Audio</Link></li>
            </ul>
          </div>

          {/* Customer Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/deals" className="text-amber-400 hover:text-amber-300 font-medium transition-colors">Flash Deals</Link></li>
              <li><Link to="/wishlist" className="hover:text-cyan-400 transition-colors">My Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-cyan-400 transition-colors">Shopping Cart</Link></li>
              <li><Link to="/account" className="hover:text-cyan-400 transition-colors">Account & Orders</Link></li>
              <li><Link to="/checkout" className="hover:text-cyan-400 transition-colors">Checkout</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Stay Ahead</h4>
            <p className="text-xs text-slate-400 mb-3">Subscribe to get exclusive product drops & flash discount alerts.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-xs py-2.5 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-cyan-500/20"
              >
                <span>Subscribe</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Nova Digital Inc. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Security</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
