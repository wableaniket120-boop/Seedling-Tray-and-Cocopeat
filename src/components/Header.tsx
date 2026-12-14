import { useState } from 'react';
import { Menu, MessageCircle, Sprout, X } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsappUrl, type PageRoute } from '../data/catalog';

interface HeaderProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 shrink-0 text-left rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary shrink-0">
            <Sprout className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-title text-base font-bold tracking-tight text-on-surface whitespace-nowrap shrink-0">
            {BUSINESS_INFO.brand}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
              activePage === 'home'
                ? 'text-primary border-primary'
                : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('products')}
            className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
              activePage === 'products'
                ? 'text-primary border-primary'
                : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'how-it-works')}
            className="font-label text-sm font-semibold text-on-surface-variant border-b-2 border-transparent hover:text-primary whitespace-nowrap shrink-0 py-1 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'about')}
            className="font-label text-sm font-semibold text-on-surface-variant border-b-2 border-transparent hover:text-primary whitespace-nowrap shrink-0 py-1 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handleNav(activePage, 'contact')}
            className="font-label text-sm font-semibold text-on-surface-variant border-b-2 border-transparent hover:text-primary whitespace-nowrap shrink-0 py-1 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA (+ mobile menu button on narrow viewports) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-4 sm:px-5 py-2 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`text-left px-3 py-2.5 rounded-lg font-label text-sm font-semibold cursor-pointer ${
              activePage === 'home'
                ? 'bg-surface-variant text-primary'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('products')}
            className={`text-left px-3 py-2.5 rounded-lg font-label text-sm font-semibold cursor-pointer ${
              activePage === 'products'
                ? 'bg-surface-variant text-primary'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'how-it-works')}
            className="text-left px-3 py-2.5 rounded-lg font-label text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low cursor-pointer"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'about')}
            className="text-left px-3 py-2.5 rounded-lg font-label text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low cursor-pointer"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handleNav(activePage, 'contact')}
            className="text-left px-3 py-2.5 rounded-lg font-label text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low cursor-pointer"
          >
            Contact
          </button>
        </nav>
      )}
    </header>
  );
}
