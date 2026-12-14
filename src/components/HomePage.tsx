import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Layers,
  MapPin,
  MessageCircle,
  Sprout,
  X,
} from 'lucide-react';
import {
  COCOPEAT_PRODUCT,
  GALLERY_ITEMS,
  MEDIA_ASSETS,
  NURSERY_STEPS,
  SEEDLING_TRAYS,
  VALUE_PILLARS,
  buildWhatsappUrl,
  type PageRoute,
} from '../data/catalog';
import { EnquirySection } from './EnquirySection';
import { MediaFrame } from './MediaFrame';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onInspectTrayCell: (cells: number) => void;
}

export function HomePage({ onNavigate, onInspectTrayCell }: HomePageProps) {
  const [selectedCells, setSelectedCells] = useState<number>(102);
  const [preselectedProduct, setPreselectedProduct] = useState<string | undefined>(undefined);
  const [preselectedQuantity, setPreselectedQuantity] = useState<string | undefined>(undefined);
  const [preselectedNotes, setPreselectedNotes] = useState<string | undefined>(undefined);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeTray =
    SEEDLING_TRAYS.find((tray) => tray.cells === selectedCells) ?? SEEDLING_TRAYS[3];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const jumpToEnquiry = (product: string, quantity?: string, notes?: string) => {
    setPreselectedProduct(product);
    setPreselectedQuantity(quantity);
    setPreselectedNotes(notes);
    const el = document.getElementById('enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeLightbox = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative bg-on-surface overflow-hidden">
        <MediaFrame
          src={MEDIA_ASSETS.heroNursery}
          alt="Commercial agricultural nursery in Baramati with neat rows of seedling trays and healthy green vegetable seedlings"
          className="absolute inset-0 w-full h-full object-cover"
          fallbackTitle="Commercial Nursery in Baramati"
          loading="eager"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-on-surface/90 via-on-surface/75 to-on-surface/35"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 text-surface-variant font-label text-sm font-medium">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Baramati, Maharashtra</span>
              <span aria-hidden="true">·</span>
              <span>Agricultural Products</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[52px] lg:leading-[58px] font-bold tracking-tight text-on-primary text-balance">
              Grow Green. Grow Strong. Grow Better with Shree Technologies.
            </h1>

            <p className="font-body text-base sm:text-lg leading-7 text-surface-container-low max-w-prose">
              Premium Seedling Trays &amp; Prakruthi Loose Cocopeat engineered for uniform
              germination, dense root plugs, and healthier plant growth across Maharashtra
              nurseries.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-5 py-3 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-150"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-primary border border-outline-variant px-6 py-3 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-surface-variant transition-colors duration-150"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Summary Strip */}
      <section className="bg-primary text-on-primary border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          <div className="flex items-center gap-3.5">
            <Grid2x2 className="w-6 h-6 text-surface-variant shrink-0" aria-hidden="true" />
            <div>
              <p className="font-title text-base font-semibold">Seedling Trays</p>
              <p className="font-label text-xs font-medium text-surface-variant tabular-nums">
                42, 60, 70, 102, 104 &amp; 126 Cells
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <Layers className="w-6 h-6 text-surface-variant shrink-0" aria-hidden="true" />
            <div>
              <p className="font-title text-base font-semibold">{COCOPEAT_PRODUCT.name}</p>
              <p className="font-label text-xs font-medium text-surface-variant">
                {COCOPEAT_PRODUCT.type}
              </p>
            </div>
          </div>

          <div className="flex md:justify-end">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-surface-container-lowest text-primary px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-surface-variant transition-colors duration-150"
            >
              <span>Request Bulk Pricing</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Featured Products Showcase */}
      <section id="featured-products" className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-label text-sm font-semibold text-primary">Core Catalog</span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface text-balance">
                Nursery Inputs Built for Reliable Germination
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2 font-label text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>View Full Specifications &amp; Calculator</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Seedling Trays Showcase Card */}
            <article className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden flex flex-col">
              <div className="h-64 sm:h-72 overflow-hidden border-b border-outline-variant">
                <MediaFrame
                  src={MEDIA_ASSETS.productSeedlingTrays}
                  alt="Thermoformed black multi-cell agricultural seedling trays"
                  className="w-full h-full object-cover"
                  fallbackTitle="Multi-Cell Seedling Trays"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="font-label text-xs font-medium text-on-surface-variant">
                      Pro-Trays · 540 × 280 mm Standard · 6 Cell Sizes
                    </p>
                    <h3 className="font-headline text-2xl font-semibold text-on-surface mt-1">
                      Multi-Cell Seedling Trays
                    </h3>
                  </div>

                  <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                    Durable nursery trays engineered with clean root-air-pruning drainage holes for
                    sturdy, uniform vegetable and horticulture plugs. Select a cell count to preview
                    crop compatibility:
                  </p>

                  {/* Interactive Cell Size Segmented Controls */}
                  <div
                    role="group"
                    aria-label="Preview seedling tray cell sizes"
                    className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 p-1 bg-surface-container-low rounded-lg"
                  >
                    {SEEDLING_TRAYS.map((tray) => {
                      const active = tray.cells === activeTray.cells;
                      return (
                        <button
                          key={tray.cells}
                          type="button"
                          onClick={() => setSelectedCells(tray.cells)}
                          className={`py-2 px-2 rounded-md font-spec text-xs font-medium tabular-nums whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'bg-primary text-on-primary shadow-sm'
                              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest'
                          }`}
                        >
                          {tray.cells}
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Tray Live Details */}
                  <div className="rounded-lg bg-surface-container-low p-4 flex flex-col gap-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-title text-sm font-semibold text-on-surface">
                        {activeTray.label} Tray
                      </span>
                      <span className="font-spec text-xs text-on-surface-variant tabular-nums">
                        {activeTray.cellVolumeCc} cc · {activeTray.cellDepthMm} mm depth ·{' '}
                        {activeTray.cocopeatPerTrayKg} kg cocopeat/tray
                      </span>
                    </div>
                    <p className="font-body text-sm text-on-surface-variant">
                      {activeTray.summary}
                    </p>
                    <p className="font-label text-xs text-on-surface-variant">
                      <span className="font-semibold text-on-surface">Ideal Crops:</span>{' '}
                      {activeTray.idealCrops.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => onInspectTrayCell(activeTray.cells)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-primary-container transition-colors duration-150 cursor-pointer"
                  >
                    <span>Inspect {activeTray.label} Specs</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      jumpToEnquiry(
                        activeTray.selectValue,
                        '200 Trays',
                        `Enquiry for ${activeTray.label} seedling trays`
                      )
                    }
                    className="inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest px-5 py-2.5 font-label text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </article>

            {/* Prakruthi Cocopeat Showcase Card */}
            <article className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden flex flex-col">
              <div className="h-64 sm:h-72 overflow-hidden border-b border-outline-variant">
                <MediaFrame
                  src={MEDIA_ASSETS.productCocopeat}
                  alt="Prakruthi Loose Cocopeat growing medium mounded beside nursery sack"
                  className="w-full h-full object-cover"
                  fallbackTitle="Prakruthi Loose Cocopeat"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="font-label text-xs font-medium text-secondary">
                      {COCOPEAT_PRODUCT.type} · Low EC Washed Grade
                    </p>
                    <h3 className="font-headline text-2xl font-semibold text-on-surface mt-1">
                      {COCOPEAT_PRODUCT.name}
                    </h3>
                  </div>

                  <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                    {COCOPEAT_PRODUCT.description}
                  </p>

                  <dl className="grid grid-cols-2 gap-3 bg-surface-container-low rounded-lg p-4">
                    <div>
                      <dt className="font-label text-xs text-on-surface-variant">pH Balance</dt>
                      <dd className="font-spec text-sm font-medium text-on-surface tabular-nums mt-0.5">
                        5.5 – 6.8
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-xs text-on-surface-variant">EC Level</dt>
                      <dd className="font-spec text-sm font-medium text-on-surface tabular-nums mt-0.5">
                        &lt; 0.5 mS/cm
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-xs text-on-surface-variant">Water Holding</dt>
                      <dd className="font-spec text-sm font-medium text-on-surface tabular-nums mt-0.5">
                        Up to 8× Dry Weight
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-xs text-on-surface-variant">Sack Weights</dt>
                      <dd className="font-spec text-sm font-medium text-on-surface tabular-nums mt-0.5">
                        25 kg / 50 kg
                      </dd>
                    </div>
                  </dl>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {COCOPEAT_PRODUCT.applications.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-body text-sm text-on-surface"
                      >
                        <Check className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() =>
                      jumpToEnquiry(
                        COCOPEAT_PRODUCT.selectValue,
                        '40 Bags (1 Ton)',
                        'Prakruthi Loose Cocopeat bulk order enquiry'
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-150 cursor-pointer"
                  >
                    <span>Request Cocopeat Quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', 'prakruthi-cocopeat')}
                    className="inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest px-5 py-2.5 font-label text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Technical Specs
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Shree Technologies (Asymmetric Bento Grid) */}
      <section className="py-16 lg:py-24 bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-label text-sm font-semibold text-secondary">
              Why Growers Work With Us
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface text-balance">
              Dependable Supply Built Around Maharashtra Nurseries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {VALUE_PILLARS.map((pillar, idx) => {
              const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
              return (
                <div
                  key={pillar.id}
                  className={`${spanClass} bg-surface-container-lowest rounded-xl border border-outline-variant p-6 flex flex-col justify-between gap-4`}
                >
                  <div className="flex flex-col gap-2.5">
                    <span
                      className={`font-spec text-xs font-medium tabular-nums ${
                        pillar.accentTone === 'secondary' ? 'text-secondary' : 'text-primary'
                      }`}
                    >
                      {pillar.index}.
                    </span>
                    <h3 className="font-title text-lg font-semibold text-on-surface">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-sm leading-6 text-on-surface-variant">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="font-label text-xs font-medium text-on-surface-variant pt-3 border-t border-outline-variant/70">
                    {pillar.highlight}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. How It Works — 6-Step Nursery Workflow */}
      <section id="how-it-works" className="py-16 lg:py-24 bg-surface border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-2">
              <span className="font-label text-sm font-semibold text-primary">
                Nursery Best Practice
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface text-balance">
                From Loose Cocopeat to Field-Ready Root Plugs in Six Steps
              </h2>
            </div>
            <p className="lg:col-span-5 font-body text-[15px] leading-6 text-on-surface-variant">
              Combining the right tray cell depth with pre-screened Prakruthi Loose Cocopeat reduces
              seed wastage and cuts transplant mortality in open fields and polyhouses.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <ol className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {NURSERY_STEPS.map((step) => (
                <li
                  key={step.stepNumber}
                  className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 flex flex-col gap-2"
                >
                  <span
                    className={`font-spec text-xs font-medium tabular-nums ${
                      step.tone === 'secondary' ? 'text-secondary' : 'text-primary'
                    }`}
                  >
                    0{step.stepNumber}.
                  </span>
                  <h3 className="font-title text-base font-semibold text-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm leading-6 text-on-surface-variant">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <figure className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden flex flex-col">
                <MediaFrame
                  src={MEDIA_ASSETS.stepSowGerminate}
                  alt="Uniform vegetable seed germination inside moist cocopeat tray cells"
                  className="w-full h-56 sm:h-64 object-cover"
                  fallbackTitle="Seed Germination Stage"
                />
                <figcaption className="px-4 py-3 font-label text-xs text-on-surface-variant">
                  Stage 03–04 · Even moisture retention across cells accelerates germination
                </figcaption>
              </figure>

              <figure className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden flex flex-col">
                <MediaFrame
                  src={MEDIA_ASSETS.stepTransplantFarmer}
                  alt="Farmer lifting an intact white-rooted vegetable sapling plug from a seedling tray"
                  className="w-full h-56 sm:h-64 object-cover"
                  fallbackTitle="Root Plug Transplanting"
                />
                <figcaption className="px-4 py-3 font-label text-xs text-on-surface-variant">
                  Stage 06 · Firm white root plugs lift cleanly for low-shock field transplanting
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 6. About Shree Technologies & Nursery Gallery */}
      <section
        id="about"
        className="py-16 lg:py-24 bg-surface-container-low border-t border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <span className="font-label text-sm font-semibold text-primary">
                About Shree Technologies
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface text-balance">
                Serving Farmers &amp; Commercial Nurseries from Baramati
              </h2>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              <p className="font-body text-[15px] leading-7 text-on-surface-variant">
                Based in Baramati, Maharashtra, Shree Technologies supplies commercial-grade
                multi-cell seedling trays and Prakruthi Loose Cocopeat to vegetable growers,
                polyhouse operators, and horticulture nurseries across Baramati, Pune, and nearby
                agricultural belts.
              </p>
              <p className="font-body text-[15px] leading-7 text-on-surface-variant">
                Whether you are raising a seasonal 5,000-plant vegetable nursery or managing a
                multi-acre commercial greenhouse, we help you match the right cell cavity depth and
                low-EC cocopeat volume before dispatch.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-on-surface">
                <div className="flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-title font-semibold tabular-nums">6 Tray Cell Sizes</span>
                </div>
                <span className="text-outline-variant" aria-hidden="true">
                  |
                </span>
                <span className="font-title font-semibold">Low-EC Prakruthi Loose Cocopeat</span>
                <span className="text-outline-variant" aria-hidden="true">
                  |
                </span>
                <span className="font-title font-semibold">Baramati, Pune &amp; Maharashtra</span>
              </div>
            </div>
          </div>

          {/* Interactive Nursery Gallery */}
          <div id="gallery" className="flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-headline text-2xl font-semibold text-on-surface">
                Products &amp; Nursery Gallery
              </h3>
              <span className="font-label text-xs text-on-surface-variant">
                Select any photo to inspect details
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="h-52 overflow-hidden bg-surface-container">
                    <MediaFrame
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      fallbackTitle={item.caption}
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-1">
                    <span className="font-label text-xs font-medium text-on-surface-variant">
                      {item.category}
                    </span>
                    <span className="font-title text-base font-semibold text-on-surface group-hover:text-primary transition-colors">
                      {item.caption}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bulk Order Enquiry & Direct Contact */}
      <EnquirySection
        preselectedProduct={preselectedProduct}
        preselectedQuantity={preselectedQuantity}
        preselectedNotes={preselectedNotes}
      />

      {/* Accessible Lightbox Modal */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.caption}
          className="fixed inset-0 z-50 bg-on-surface/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-xl border border-outline-variant max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-on-surface">
              <MediaFrame
                src={activeLightbox.src}
                alt={activeLightbox.alt}
                className="w-full max-h-[65vh] object-cover"
                fallbackTitle={activeLightbox.caption}
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-on-surface/80 text-on-primary flex items-center justify-center hover:bg-on-surface transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-medium text-secondary">
                  {activeLightbox.category}
                </span>
                <h3 className="font-headline text-xl font-semibold text-on-surface">
                  {activeLightbox.caption}
                </h3>
                <p className="font-body text-sm text-on-surface-variant">{activeLightbox.detail}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)}
                  aria-label="Next photo"
                  className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
