import { MessageCircle, Sprout } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsappUrl, type PageRoute } from '../data/catalog';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      <footer className="bg-on-surface text-surface border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Sprout className="w-5 h-5 text-surface-variant shrink-0" aria-hidden="true" />
              <span className="font-title text-lg font-semibold text-on-primary">
                {BUSINESS_INFO.brand}
              </span>
            </div>
            <p className="font-body text-[15px] leading-6 text-surface-container-high max-w-sm">
              Agricultural products business in Baramati, Maharashtra supplying Seedling Trays and
              Prakruthi Loose Cocopeat for nurseries and commercial growers.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 items-start">
            <h3 className="font-title text-base font-semibold text-on-primary">Quick Links</h3>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-body text-[15px] text-surface-container-high hover:text-on-primary transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="font-body text-[15px] text-surface-container-high hover:text-on-primary transition-colors cursor-pointer"
            >
              Seedling Trays &amp; Prakruthi Cocopeat
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'how-it-works')}
              className="font-body text-[15px] text-surface-container-high hover:text-on-primary transition-colors cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'enquiry')}
              className="font-body text-[15px] text-surface-container-high hover:text-on-primary transition-colors cursor-pointer"
            >
              Bulk Order Enquiry
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-title text-base font-semibold text-on-primary">Direct Contact</h3>
            <p className="font-body text-[15px] text-surface-container-high">
              {BUSINESS_INFO.locationFull}
            </p>
            <a
              href={BUSINESS_INFO.telHref}
              className="font-spec text-sm text-on-primary tabular-nums hover:underline"
            >
              {BUSINESS_INFO.phoneIntl}
            </a>
            <p className="font-label text-xs text-surface-container-high/80 pt-1">
              Serving {BUSINESS_INFO.serviceArea}
            </p>
          </div>
        </div>

        <div className="border-t border-outline/40 pt-4 pb-20 sm:pb-6 px-6 text-center">
          <p className="font-label text-xs font-medium text-surface-container-high">
            {BUSINESS_INFO.brand} · Seedling Trays &amp; Prakruthi Cocopeat ·{' '}
            {BUSINESS_INFO.locationShort}
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Chat Action */}
      <a
        href={buildWhatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shree Technologies on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-4 sm:px-5 py-2.5 font-label text-sm font-semibold shadow-lg hover:opacity-95 transition-opacity duration-150 whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="tabular-nums">WhatsApp {BUSINESS_INFO.phoneDisplay}</span>
      </a>
    </>
  );
}
