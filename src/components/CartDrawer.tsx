"use client";

import { useEffect, useRef } from 'react';
import { useCart } from './CartContext';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import Image from 'next/image';

const WA_NUMBER = '917702901980';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, cartTotal, cartCount } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when drawer is open (C1)
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [isCartOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isCartOpen, setIsCartOpen]);

  // Focus trap: focus drawer on open, cycle Tab within drawer (C2/H4)
  useEffect(() => {
    if (!isCartOpen || !drawerRef.current) return;

    const drawer = drawerRef.current;
    const getFocusable = () => drawer.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    // Focus first element on open
    const focusable = getFocusable();
    if (focusable.length > 0) focusable[0].focus();

    // Trap Tab within drawer
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const elements = getFocusable();
      if (elements.length === 0) return;
      const first = elements[0];
      const last = elements[elements.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleTab);
    return () => window.removeEventListener('keydown', handleTab);
  }, [isCartOpen]);

  const handleCheckout = () => {
    let text = "Hi Yaanica team! I would like to reserve the following items:\n\n";
    cart.forEach(item => {
      text += `- ${item.quantity}x ${item.name} (Rs. ${item.price.toLocaleString('en-IN')})\n`;
    });
    text += `\n*Total: Rs. ${cartTotal.toLocaleString('en-IN')}*`;
    
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div 
      className={`fixed inset-0 z-[100] flex justify-end transition-opacity duration-500 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-bg-primary/80 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Drawer */}
      <div 
        ref={drawerRef}
        className={`relative w-full max-w-md h-full bg-bg-secondary flex flex-col border-l border-border-primary md:rounded-l-3xl transform transition-transform duration-500 ease-decisive ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex justify-between items-center p-6 border-b border-border-primary">
          <h2 className="font-display font-light text-2xl text-text-primary uppercase tracking-widest flex items-center gap-3">
            <ShoppingBag size={24} />
            Your Bag ({cartCount})
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="text-text-secondary hover:text-text-primary transition-colors" aria-label="Close shopping bag">
            <X size={28} strokeWidth={1} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 scrollbar-hide">
          {cart.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-text-secondary font-light text-sm">
              <span>Your bag is currently empty.</span>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-2 px-6 py-3 border border-border-light hover:border-text-primary text-text-secondary hover:text-text-primary rounded-full uppercase tracking-[0.2em] text-[10px] font-bold transition-colors"
              >
                Go back to browse
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 items-center bg-bg-primary p-3 rounded-2xl border border-border-primary group">
                <div className="relative w-20 h-24 bg-bg-secondary rounded-xl overflow-hidden flex-shrink-0">
                  <div className="absolute inset-1">
                    <Image src={item.heroImage || item.images[0]} alt={item.name} fill sizes="80px" className="object-contain" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-text-primary text-sm truncate">{item.name}</h3>
                  <p className="text-text-secondary text-xs mt-1 font-display">Rs. {item.price.toLocaleString('en-IN')}</p>
                  <p className="text-text-secondary text-xs mt-1 uppercase tracking-widest">Qty: {item.quantity}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)} 
                  className="p-3 text-text-secondary hover:text-cherry transition-colors"
                  aria-label={`Remove ${item.name} from bag`}
                >
                  <Trash2 size={18} strokeWidth={1.5} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-border-primary bg-bg-primary md:rounded-bl-3xl flex flex-col gap-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-display text-text-secondary tracking-widest uppercase text-sm">Total</span>
              <span className="font-display text-text-primary text-2xl">Rs. {cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full bg-cherry text-white rounded-full py-5 uppercase tracking-[0.2em] text-xs font-bold hover:bg-cherry-bright transition-colors border border-transparent"
            >
              Reserve via WhatsApp
            </button>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="w-full border border-border-light hover:border-text-primary text-text-secondary hover:text-text-primary rounded-full py-5 uppercase tracking-[0.2em] text-xs font-bold transition-colors"
            >
              Go back to browse
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
