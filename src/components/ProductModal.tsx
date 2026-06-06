"use client";

import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/lib/products';
import { useCart } from './CartContext';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart } = useCart();
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Reset image index when product changes
  useEffect(() => {
    setCurrentImageIdx(0);
  }, [product]);

  // Lock body scroll when modal is open (C1)
  useEffect(() => {
    if (product) {
      triggerRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [product]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Focus trap (C2): focus modal on open, cycle Tab, restore focus on close
  useEffect(() => {
    if (!product || !modalRef.current) return;

    const modal = modalRef.current;
    const getFocusable = () => modal.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    // Focus first element
    const focusable = getFocusable();
    if (focusable.length > 0) focusable[0].focus();

    // Trap Tab within modal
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
    return () => {
      window.removeEventListener('keydown', handleTab);
      // Restore focus to trigger on close
      triggerRef.current?.focus();
    };
  }, [product]);

  if (!product) return null;

  const allImages = product.heroImage 
    ? [product.heroImage, ...product.images.filter(img => img !== product.heroImage)] 
    : product.images;

  const nextImage = () => setCurrentImageIdx((prev) => (prev + 1) % allImages.length);
  const prevImage = () => setCurrentImageIdx((prev) => (prev - 1 + allImages.length) % allImages.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX.current - touchEndX;

    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        nextImage();
      } else {
        prevImage();
      }
    }
    touchStartX.current = null;
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-12 animate-fade-in" role="dialog" aria-modal="true" aria-label={product.name}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-bg-primary/90 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div ref={modalRef} className="relative w-full max-w-6xl h-full max-h-[90vh] bg-bg-secondary flex flex-col md:flex-row overflow-hidden border border-border-primary md:rounded-3xl animate-fade-up">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 md:right-8 z-50 p-2 text-text-secondary hover:text-cherry transition-colors"
          aria-label="Close modal"
        >
          <X size={28} strokeWidth={1} />
        </button>

        {/* Left Side: Image Gallery */}
        <div 
          className="w-full md:w-1/2 h-[38vh] md:h-full flex-shrink-0 relative bg-bg-primary flex items-center justify-center group border-b md:border-b-0 md:border-r border-border-primary"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
           <div className="absolute inset-6 md:inset-16 pointer-events-none">
             <Image 
               src={allImages[currentImageIdx]} 
               alt={product.name}
               fill
               sizes="(max-width: 768px) 100vw, 50vw"
               className="object-contain"
               priority
             />
           </div>
           
           {allImages.length > 1 && (
             <>
               <button onClick={prevImage} aria-label="Previous image" className="absolute left-4 md:left-8 p-3 text-text-primary opacity-60 md:opacity-0 md:group-hover:opacity-100 transition-opacity hover:text-sky hover:opacity-100">
                 <ChevronLeft size={32} strokeWidth={1} />
               </button>
               <button onClick={nextImage} aria-label="Next image" className="absolute right-4 md:right-8 p-3 text-text-primary opacity-60 md:opacity-0 md:group-hover:opacity-100 transition-opacity hover:text-sky hover:opacity-100">
                 <ChevronRight size={32} strokeWidth={1} />
               </button>
               <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3" role="tablist" aria-label="Image gallery">
                 {allImages.map((_, idx) => (
                   <button 
                     key={idx}
                     onClick={() => setCurrentImageIdx(idx)}
                     role="tab"
                     aria-selected={idx === currentImageIdx}
                     aria-label={`View image ${idx + 1} of ${allImages.length}`}
                     className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${idx === currentImageIdx ? 'bg-text-primary' : 'bg-border-light hover:bg-text-secondary'}`} 
                   />
                 ))}
               </div>
             </>
           )}
        </div>

        {/* Right Side: Details */}
        <div className="w-full md:w-1/2 flex-1 min-h-0 md:h-full overflow-y-auto flex flex-col bg-bg-secondary relative">
           <div className="p-8 md:p-16 flex-1">
             <div className="uppercase tracking-[0.3em] text-[10px] text-text-secondary mb-6 font-bold">{product.category}</div>
             <h2 className="font-display font-light text-3xl md:text-5xl text-text-primary leading-tight tracking-tight mb-4">
               {product.name}
             </h2>
             <div className="font-display text-xl md:text-2xl text-text-secondary mb-10 pb-10 border-b border-border-primary">
               Rs. {product.price.toLocaleString('en-IN')}
             </div>
             
             <div className="prose prose-sm md:prose-base prose-invert prose-p:text-text-secondary prose-p:font-light prose-p:leading-relaxed">
               {product.description.split('\n').map((paragraph, idx) => (
                 <p key={idx} className="mb-4 min-h-[1em]">{paragraph}</p>
               ))}
             </div>
           </div>
           
           {/* Sticky Bottom Action — pb-safe for iOS safe area (M4) */}
           <div className="sticky bottom-0 p-8 md:p-16 pt-6 pb-[max(2rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-bg-secondary via-bg-secondary to-transparent">
              <button 
                onClick={() => { addToCart(product); onClose(); }}
                className="w-full bg-cherry text-white py-5 uppercase tracking-[0.2em] text-xs font-bold hover:bg-cherry-bright transition-colors border border-transparent"
              >
                Add to Bag // Rs. {product.price.toLocaleString('en-IN')}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
