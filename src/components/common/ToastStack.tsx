import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Flame, CheckCircle, ShoppingBag, Gift, X } from 'lucide-react';

export const ToastStack: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[175] flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0">
      {toasts.map((toast) => {
        let Icon = Sparkles;
        if (toast.icon === 'fire') Icon = Flame;
        if (toast.icon === 'check') Icon = CheckCircle;
        if (toast.icon === 'cart') Icon = ShoppingBag;
        if (toast.icon === 'gift') Icon = Gift;

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-charcoal/95 border border-moltenGold/40 text-champagne backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.65),0_0_18px_rgba(229,169,60,0.2)] animate-slideUp"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-moltenGold/20 border border-moltenGold/40 flex items-center justify-center text-moltenGold flex-shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <p className="text-xs sm:text-sm font-medium leading-snug">{toast.message}</p>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-muted hover:text-champagne transition-colors p-1"
              aria-label="Close notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
