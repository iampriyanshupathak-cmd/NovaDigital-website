import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Tag, 
  ShieldCheck, 
  Truck, 
  Lock 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, showToast } = useShop();
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState('');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'TECH2026' || code === 'NOVA10') {
      setDiscountPercent(10);
      setPromoApplied(code);
      showToast('10% Promo Code Applied Successfully!', 'success');
    } else {
      showToast('Invalid Promo Code. Try "NOVA10"', 'warning');
    }
  };

  const shippingCost = cartTotal > 100 || cartTotal === 0 ? 0 : 15;
  const discountAmount = Math.round((cartTotal * discountPercent) / 100);
  const estimatedTax = Math.round(cartTotal * 0.05); // 5% tax
  const grandTotal = cartTotal - discountAmount + shippingCost + estimatedTax;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            <ShoppingBag className="h-4 w-4" />
            <span>Shopping Cart</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            Your Cart ({cart.reduce((a, b) => a + b.quantity, 0)} Items)
          </h1>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-16 text-center space-y-4 max-w-md mx-auto">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-cyan-400 inline-block">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold text-white">Your Cart is Currently Empty</h3>
          <p className="text-xs text-slate-400">Discover top tech gear and add your favorite flagships to cart.</p>
          <Link
            to="/categories"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/20"
          >
            <span>Start Shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cart Item List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const { product, quantity, selectedColor } = item;
              const itemTotal = product.price * quantity;

              return (
                <div
                  key={`${product.id}-${selectedColor}`}
                  className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <div className="flex items-center space-x-4 w-full sm:w-auto">
                    <div className="h-20 w-20 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex-shrink-0">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase text-cyan-400 tracking-wider">
                        {product.brand}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-white">
                        {product.name}
                      </h3>
                      {selectedColor && (
                        <p className="text-xs text-slate-400">Finish: <span className="text-slate-200">{selectedColor}</span></p>
                      )}
                      <p className="text-xs font-bold text-slate-300 sm:hidden">${product.price} each</p>
                    </div>
                  </div>

                  {/* Right Quantity & Subtotal */}
                  <div className="flex items-center justify-between sm:justify-end space-x-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                    <div className="hidden sm:block text-right">
                      <span className="text-xs text-slate-400">Unit Price</span>
                      <p className="text-sm font-bold text-slate-200">${product.price}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1">
                      <button
                        onClick={() => updateQuantity(product.id, selectedColor, -1)}
                        className="p-1.5 text-slate-400 hover:text-white"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-white font-mono">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(product.id, selectedColor, 1)}
                        className="p-1.5 text-slate-400 hover:text-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Subtotal */}
                    <div className="text-right">
                      <span className="text-xs text-slate-400 sm:hidden">Total</span>
                      <p className="text-base font-black text-white font-mono">${itemTotal.toLocaleString()}</p>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(product.id, selectedColor)}
                      className="p-2 text-slate-500 hover:text-rose-400 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cart Summary Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 space-y-6 shadow-xl">
              <h3 className="text-lg font-extrabold text-white border-b border-slate-800 pb-4">
                Order Summary
              </h3>

              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Promo Code</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Try 'NOVA10'"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 text-xs text-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-cyan-500 uppercase font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-[11px] font-bold text-emerald-400 flex items-center space-x-1">
                    <Tag className="h-3 w-3" />
                    <span>Code {promoApplied} active (10% OFF)</span>
                  </p>
                )}
              </form>

              {/* Breakdown */}
              <div className="space-y-3 text-xs border-t border-slate-800 pt-4">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="text-white font-mono">${cartTotal.toLocaleString()}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>Discount (10%)</span>
                    <span className="font-mono">-${discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-400">
                  <span>Shipping</span>
                  {shippingCost === 0 ? (
                    <span className="text-emerald-400 font-bold uppercase">FREE</span>
                  ) : (
                    <span className="text-white font-mono">${shippingCost}</span>
                  )}
                </div>

                <div className="flex justify-between text-slate-400">
                  <span>Estimated Tax (5%)</span>
                  <span className="text-white font-mono">${estimatedTax.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-base font-black text-white pt-4 border-t border-slate-800">
                  <span>Total Amount</span>
                  <span className="text-cyan-400 font-mono text-xl">${grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-sm transition-all shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-2"
              >
                <Lock className="h-4 w-4" />
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-slate-500 pt-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>256-Bit SSL Encrypted & Secured</span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
