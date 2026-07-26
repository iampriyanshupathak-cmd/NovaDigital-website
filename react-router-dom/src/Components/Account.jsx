import React, { useState } from 'react';
import { 
  User, 
  Package, 
  MapPin, 
  CreditCard, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Truck, 
  ChevronRight,
  LogOut,
  Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Account() {
  const [activeTab, setActiveTab] = useState('orders');

  const sampleOrders = [
    {
      id: 'NOVA-849201',
      date: 'July 24, 2026',
      total: 3499,
      status: 'In Transit',
      statusColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      items: [
        { name: 'MacBook Pro 16 M3 Max', qty: 1, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80' }
      ]

      
    },
    {
      id: 'NOVA-729410',
      date: 'June 15, 2026',
      total: 399,
      status: 'Delivered',
      statusColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      items: [
        { name: 'Sony WH-1000XM5 ANC Headphones', qty: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80' }
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Profile Header */}
      <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center space-x-4 relative z-10">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20">
            <div className="h-full w-full bg-slate-950 rounded-[14px] flex items-center justify-center font-bold text-white text-xl">
              AM
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-black text-white">Alex Morgan</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-[10px] font-black uppercase tracking-wider flex items-center space-x-1">
                <Zap className="h-3 w-3 fill-amber-400" />
                <span>NOVA VIP</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">alex.morgan@tech.io • Member since 2024</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 relative z-10 w-full sm:w-auto">
          <Link
            to="/cart"
            className="flex-1 sm:flex-none text-center px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors"
          >
            My Cart
          </Link>
          <button className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-rose-400 transition-colors">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'orders'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Package className="h-4 w-4" />
          <span>Orders & Shipments ({sampleOrders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'addresses'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <MapPin className="h-4 w-4" />
          <span>Saved Addresses</span>
        </button>
      </div>

      {/* Orders Tab Content */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {sampleOrders.map(order => (
            <div key={order.id} className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-black text-white font-mono">{order.id}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">Placed on {order.date}</span>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-xs text-slate-400 block">Total Amount</span>
                  <span className="text-lg font-black text-white font-mono">${order.total.toLocaleString()}</span>
                </div>
              </div>

              {/* Items in order */}
              <div className="space-y-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <img src={item.image} alt="" className="h-10 w-10 rounded-lg object-cover bg-slate-950" />
                      <span className="text-slate-200 font-semibold">{item.name}</span>
                    </div>
                    <span className="text-slate-400 font-mono">Qty: {item.qty}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Addresses Tab */}
      {activeTab === 'addresses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-slate-900/70 border border-cyan-500/40 p-6 space-y-3 relative">
            <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">
              Primary
            </span>
            <h3 className="text-sm font-extrabold text-white">Default Shipping Address</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              742 Cyberpunk Blvd, Suite 400<br />
              San Francisco, CA 94107<br />
              United States
            </p>
            <p className="text-xs text-slate-400">Phone: +1 (555) 234-5678</p>
          </div>
        </div>
      )}

    </div>
  );
}
