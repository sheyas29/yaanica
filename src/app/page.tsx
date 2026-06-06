import ScrollReveal from '@/components/ScrollReveal';
import { getProducts, getCategories, Product } from '@/lib/products';
import { MessageCircle } from 'lucide-react';
import Image from 'next/image';
import ThemeToggle from '@/components/ThemeToggle';
import ProductGridClient from '@/components/ProductGridClient';
import BrandLogo from '@/components/BrandLogo';

const WA_NUMBER = '917702901980';

function getWhatsAppLink(product?: Product) {
  if (product) {
    const text = `Hi Yaanica team, I'm interested in the ${product.name} (Rs. ${product.price.toLocaleString('en-IN')}). Is this piece currently available?`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  }
  const generalText = `Hi Yaanica team, I'd like to speak with someone about your collection.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(generalText)}`;
}

export default async function Home() {
  const allProducts = getProducts();

  if (allProducts.length === 0) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center font-display text-text-primary text-2xl tracking-widest">
        LOADING COLLECTION...
      </div>
    );
  }

  // The specific IDs of the 6 hero transparent pieces
  const featuredIds = [
    '264854552578140', // Imperfect Beauty Studs
    '270527122843340', // Sunshine-Fresh Bangle Bracelet
    '274168629945824', // Colored Mood Clusters
    '349823540180784', // Pear Accent Studs
    '262372520759565', // Sculpt Studs
    '263317211864507', // Morika Kundan Chaandbaali
  ];

  const featured = featuredIds
    .map((id) => allProducts.find((p) => p.id.startsWith(id)))
    .filter(Boolean) as Product[];

  // Fallback in case they aren't found (shouldn't happen)
  if (featured.length < 6) {
    const remaining = allProducts.filter(
      (p) => !featured.some((f) => f.id === p.id)
    );
    featured.push(...remaining.slice(0, 6 - featured.length));
  }

  // The rest for the archive grid
  const archive = allProducts.filter(
    (p) => !featured.some((f) => f.id === p.id)
  );

  const categories = getCategories(archive);

  return (
    <div className="min-h-screen font-body flex flex-col bg-bg-primary text-text-primary overflow-x-hidden selection:bg-sky selection:text-bg-primary transition-colors duration-700 ease-decisive">
      {/* BRUTALIST ALIGNMENT LINES */}
      <div className="fixed top-0 bottom-0 left-4 md:left-12 w-px bg-border-light pointer-events-none z-30 transition-colors duration-700"></div>
      <div className="fixed top-0 bottom-0 right-4 md:right-12 w-px bg-border-light pointer-events-none z-30 transition-colors duration-700"></div>

      {/* THE CHERRY THREAD (Center Alignment Line) */}
      <div className="absolute top-0 w-px h-[60vh] left-1/2 -translate-x-1/2 bg-gradient-to-b from-cherry-bright via-cherry to-transparent pointer-events-none z-30"></div>

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-12 py-6 md:py-8 flex justify-between items-center bg-gradient-to-b from-bg-header to-transparent pointer-events-none transition-colors duration-700">
        <div className="pointer-events-auto select-none h-16 md:h-20 w-48 md:w-64 flex items-center -ml-4">
          <BrandLogo className="h-full w-auto text-text-primary" />
        </div>
        <div className="pointer-events-auto flex items-center gap-6">
          <ThemeToggle />
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-primary hover:text-sky transition-colors"
            aria-label="Contact Yaanica via WhatsApp"
          >
            <span className="hidden sm:inline-block text-[10px] tracking-widest uppercase font-light">
              Concierge
            </span>
            <MessageCircle size={22} strokeWidth={1.5} />
          </a>
        </div>
      </header>

      <ProductGridClient featured={featured} archive={archive} categories={categories} />

      {/* FOOTER */}
      <footer className="w-full bg-bg-primary py-16 px-4 md:px-12 flex flex-col md:flex-row justify-between items-center md:items-end gap-12 border-t border-border-light text-center md:text-left transition-colors duration-700">
        <div className="flex flex-col items-center md:items-start gap-6">
          <div className="h-20 md:h-28 w-56 md:w-80 flex items-center justify-center md:justify-start -ml-2">
            <BrandLogo className="h-full w-auto text-text-primary" />
          </div>
          <p className="text-[11px] md:text-xs text-text-secondary max-w-[280px] leading-relaxed transition-colors duration-700">
            Imitation jewelry with an editorial edge. Designed to be noticed.
          </p>
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-8 text-[10px] md:text-xs tracking-[0.2em] text-text-secondary uppercase transition-colors duration-700">
          <a href="#" className="hover:text-sky transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-sky transition-colors">
            Terms
          </a>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-primary transition-colors text-text-primary"
          >
            Concierge
          </a>
        </div>
      </footer>
    </div>
  );
}
