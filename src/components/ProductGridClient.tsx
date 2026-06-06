"use client";

import { useState, useMemo } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import type { Product } from '@/lib/products';
import Image from 'next/image';
import ProductModal from './ProductModal';

interface ProductGridClientProps {
  featured: Product[];
  archive: Product[];
  categories: string[];
}

export default function ProductGridClient({ featured, archive, categories }: ProductGridClientProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredArchive = useMemo(() => {
    if (activeCategory === 'All') return archive;
    return archive.filter(p => p.category === activeCategory);
  }, [archive, activeCategory]);

  return (
    <>
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />

      <main className="w-full flex flex-col relative z-20">
        {/* TYPOGRAPHIC WATERMARK */}
        <div className="absolute top-24 left-0 w-full overflow-hidden whitespace-nowrap pointer-events-none z-0 flex select-none opacity-[0.03] mix-blend-overlay">
          <div className="animate-marquee flex gap-8">
            <span className="font-display text-[25vw] md:text-[15vw] leading-none tracking-tight text-text-primary uppercase transition-colors duration-700">
              YAANICA // YAANICA // YAANICA //
            </span>
            <span className="font-display text-[25vw] md:text-[15vw] leading-none tracking-tight text-text-primary uppercase transition-colors duration-700">
              YAANICA // YAANICA // YAANICA //
            </span>
          </div>
        </div>

        {/* HERO TITLE */}
        <ScrollReveal
          yOffset={40}
          className="relative w-full pt-48 pb-32 flex flex-col items-center justify-center px-4 text-center z-20"
        >
          <h1 className="font-display font-light text-[15vw] md:text-[8vw] leading-none tracking-tighter text-text-primary uppercase px-4 transition-colors duration-700">
            The Highlight
          </h1>
          <p className="text-text-secondary text-sm md:text-base mt-4 max-w-md font-light tracking-wide px-4 transition-colors duration-700">
            Where elegance meets affordability.
          </p>
        </ScrollReveal>

        {/* POLAROID POP-OUT GALLERY */}
        <section className="w-full max-w-[1400px] mx-auto px-4 md:px-12 pb-40">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-32 gap-x-12 md:gap-x-24">
            {featured.map((product, index) => (
              <ScrollReveal
                key={product.id}
                delay={index % 2 !== 0 ? 0.2 : 0}
                className={`flex flex-col items-center w-full max-w-[500px] mx-auto ${index % 2 !== 0 ? 'md:mt-48' : ''}`}
              >
                <div 
                  className="relative w-full group cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedProduct(product); } }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${product.name}`}
                >
                  {/* The Polaroid Frame */}
                  <div className="bg-white rounded-2xl p-4 pb-20 md:p-6 md:pb-28 relative w-full transition-transform duration-700 ease-decisive">
                    <div className="relative w-full aspect-square rounded-xl bg-midnight overflow-hidden border border-border-primary">
                    </div>
                    <div className="absolute bottom-6 md:bottom-10 left-0 right-0 text-center px-4">
                      <h3 className="font-display font-light text-2xl md:text-3xl text-midnight tracking-tight">
                        {product.name}
                      </h3>
                    </div>
                  </div>

                  {/* The Pop-out Jewelry PNG */}
                  <div className="absolute -top-6 -left-3 -right-3 -bottom-8 md:-top-12 md:-left-8 md:-right-8 md:-bottom-16 z-20 pointer-events-none transition-transform duration-700 ease-decisive">
                    <Image
                      src={product.heroImage || product.images[0]}
                      alt={product.name}
                      fill
                      priority={index < 2}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain brightness-90 group-hover:brightness-100 transition-all duration-700 ease-decisive"
                    />
                  </div>

                  {/* Interactive Overlay / Button */}
                  <div className="absolute inset-x-0 -bottom-6 md:inset-0 md:bottom-0 z-30 opacity-100 md:opacity-0 md:group-hover:opacity-100 flex items-end justify-center md:items-center bg-transparent md:bg-bg-primary/30 md:backdrop-blur-sm md:rounded-2xl transition-all duration-500">
                    <span
                      className="bg-white text-midnight rounded-full px-8 py-4 text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold group-hover:bg-midnight group-hover:text-white transition-colors border border-transparent group-hover:border-midnight pointer-events-none"
                    >
                      View Details
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* THE ARCHIVE — MASONRY GRID WITH CATEGORY FILTER */}
        {archive.length > 0 && (
          <section className="w-full py-32 px-4 md:px-12 bg-bg-secondary border-t border-border-primary transition-colors duration-700">
            <ScrollReveal className="max-w-[1400px] mx-auto w-full flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
              <div>
                <h2 className="font-display font-light text-4xl md:text-6xl text-text-primary uppercase tracking-tighter transition-colors duration-700">
                  The Archive
                </h2>
                <p className="text-text-secondary max-w-sm text-sm font-light leading-relaxed mt-4 transition-colors duration-700">
                  Explore the complete Yaanica collection. Each piece tells a
                  story of silver and midnight.
                </p>
              </div>
            </ScrollReveal>

            <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-8 md:gap-12">
              {/* CATEGORY FILTER — Sidebar on desktop, pills on mobile */}
              <nav className="flex-shrink-0 md:w-48 md:sticky md:top-32 md:self-start" aria-label="Product categories">
                {/* Mobile: horizontal scrollable pills */}
                <div className="flex md:hidden gap-2 overflow-x-auto scrollbar-hide pb-4 -mx-1 px-1">
                  <CategoryPill
                    label="All"
                    count={archive.length}
                    active={activeCategory === 'All'}
                    onClick={() => setActiveCategory('All')}
                  />
                  {categories.map(cat => (
                    <CategoryPill
                      key={cat}
                      label={cat}
                      count={archive.filter(p => p.category === cat).length}
                      active={activeCategory === cat}
                      onClick={() => setActiveCategory(cat)}
                    />
                  ))}
                </div>

                {/* Desktop: vertical sidebar */}
                <div className="hidden md:flex flex-col gap-1">
                  <SidebarItem
                    label="All"
                    count={archive.length}
                    active={activeCategory === 'All'}
                    onClick={() => setActiveCategory('All')}
                  />
                  {categories.map(cat => (
                    <SidebarItem
                      key={cat}
                      label={cat}
                      count={archive.filter(p => p.category === cat).length}
                      active={activeCategory === cat}
                      onClick={() => setActiveCategory(cat)}
                    />
                  ))}
                </div>
              </nav>

              {/* MASONRY GRID */}
              <div className="flex-1 min-w-0">
                {filteredArchive.length === 0 ? (
                  <div className="text-text-secondary text-sm font-light text-center py-20">
                    No pieces in this category yet.
                  </div>
                ) : (
                  <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6">
                    {filteredArchive.map((product, idx) => (
                      <MasonryCard
                        key={product.id}
                        product={product}
                        index={idx}
                        onSelect={setSelectedProduct}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}

/* ─── Sub-components ────────────────────────────────────────────────── */

function CategoryPill({ label, count, active, onClick }: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 px-4 py-2 rounded-full text-[10px] tracking-[0.15em] uppercase font-bold transition-colors duration-300 whitespace-nowrap ${
        active
          ? 'bg-blue-jeans text-white'
          : 'border border-border-primary text-text-secondary hover:text-text-primary hover:border-text-secondary'
      }`}
    >
      {label}
      <span className={`ml-1.5 ${active ? 'text-white/60' : 'text-text-secondary/50'}`}>
        {count}
      </span>
    </button>
  );
}

function SidebarItem({ label, count, active, onClick }: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-xl text-xs tracking-[0.1em] uppercase font-bold transition-colors duration-300 flex justify-between items-center ${
        active
          ? 'bg-blue-jeans/10 text-blue-jeans'
          : 'text-text-secondary hover:text-text-primary hover:bg-bg-primary/50'
      }`}
    >
      <span>{label}</span>
      <span className={`text-[10px] tabular-nums ${active ? 'text-blue-jeans/60' : 'text-text-secondary/40'}`}>
        {count}
      </span>
    </button>
  );
}

function MasonryCard({ product, index, onSelect }: {
  product: Product;
  index: number;
  onSelect: (p: Product) => void;
}) {
  // Clamp aspect ratio to avoid extremely tall or wide cards
  const clampedRatio = Math.max(0.5, Math.min(1.8, product.aspectRatio));

  return (
    <ScrollReveal
      delay={(index % 4) * 0.08}
      yOffset={40}
      className="break-inside-avoid mb-4 md:mb-6"
    >
      <div
        onClick={() => onSelect(product)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(product); } }}
        role="button"
        tabIndex={0}
        aria-label={`View ${product.name}`}
        className="group cursor-pointer flex flex-col"
      >
        {/* Image container — aspect ratio matches the actual image */}
        <div
          className="relative w-full rounded-2xl overflow-hidden bg-bg-primary border border-border-primary transition-colors duration-700"
          style={{ aspectRatio: clampedRatio }}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover brightness-95 transition-all duration-700 ease-decisive group-hover:brightness-100 ${product.images[1] ? 'group-hover:opacity-0' : ''}`}
          />
          {product.images[1] && (
            <Image
              loading="lazy"
              src={product.images[1]}
              alt={`${product.name} alternate`}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover absolute inset-0 opacity-0 transition-all duration-700 ease-decisive group-hover:opacity-100"
            />
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-1 px-1 pt-3 pb-1">
          <h3 className="font-display font-light text-text-primary group-hover:text-sky transition-colors duration-300 text-sm md:text-base line-clamp-1">
            {product.name}
          </h3>
          <div className="flex justify-between items-center">
            <span className="text-text-primary font-display text-xs md:text-sm transition-colors duration-700">
              Rs. {product.price.toLocaleString('en-IN')}
            </span>
            <span className="text-[8px] md:text-[9px] tracking-[0.2em] text-text-secondary group-hover:text-text-primary uppercase transition-colors duration-300">
              View
            </span>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
