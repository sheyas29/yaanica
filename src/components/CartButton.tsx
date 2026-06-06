"use client";

import { useCart } from './CartContext';
import { ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function CartButton() {
  const { cartCount, setIsCartOpen } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || cartCount === 0) return null;

  return (
    <button 
      onClick={() => setIsCartOpen(true)}
      className="fixed bottom-8 right-6 md:right-12 z-[60] bg-text-primary text-bg-primary p-4 rounded-full hover:brightness-110 transition-all ease-decisive flex items-center justify-center group pointer-events-auto"
      aria-label="Open Shopping Bag"
    >
      <ShoppingBag size={24} strokeWidth={1.5} />
      <span className="absolute -top-1 -right-1 bg-cherry-bright text-white text-[10px] w-6 h-6 flex items-center justify-center rounded-full font-bold">
        {cartCount}
      </span>
    </button>
  );
}
