import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Toast() {
  const { toast } = useShop();

  if (!toast || !toast.show) return null;

  const getIcon = () => {
    switch (toast.type) {
      case 'info':
        return <Info className="h-5 w-5 text-blue-400" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-amber-400" />;
      case 'success':
      default:
        return <CheckCircle2 className="h-5 w-5 text-emerald-400" />;
    }
  };

  const getBorderColor = () => {
    switch (toast.type) {
      case 'info':
        return 'border-blue-500/50 bg-slate-900/95 text-blue-200 shadow-blue-500/10';
      case 'warning':
        return 'border-amber-500/50 bg-slate-900/95 text-amber-200 shadow-amber-500/10';
      case 'success':
      default:
        return 'border-emerald-500/50 bg-slate-900/95 text-emerald-200 shadow-emerald-500/10';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-short">
      <div className={`flex items-center space-x-3 px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-md transition-all ${getBorderColor()}`}>
        {getIcon()}
        <span className="text-sm font-medium">{toast.message}</span>
      </div>
    </div>
  );
}
