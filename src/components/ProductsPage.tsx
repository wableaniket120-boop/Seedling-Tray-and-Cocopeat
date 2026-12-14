import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  Check,
  Layers,
  MessageCircle,
} from 'lucide-react';
import {
  COCOPEAT_PRODUCT,
  MEDIA_ASSETS,
  SEEDLING_TRAYS,
  buildWhatsappUrl,
  type PageRoute,
} from '../data/catalog';
import { EnquirySection } from './EnquirySection';
import { MediaFrame } from './MediaFrame';

interface ProductsPageProps {
  initialTrayCells?: number;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type CategoryFilter = 'all' | 'trays' | 'cocopeat';

const TARGET_PRESETS = [5000, 10000, 25000, 50000] as const;
const BUFFER_OPTIONS = [0, 5, 10, 15] as const;

export function ProductsPage({ initialTrayCells, onNavigate }: ProductsPageProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [selectedCells, setSelectedCells] = useState<number>(initialTrayCells ?? 102);
  const [targetPlants, setTargetPlants] = useState<number>(10000);
  const [bufferPercent, setBufferPercent] = useState<number>(10);

  const [preselectedProduct, setPreselectedProduct] = useState<string | undefined>(undefined);
  const [preselectedQuantity, setPreselectedQuantity] = useState<string | undefined>(undefined);
  const [preselectedNotes, setPreselectedNotes] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (initialTrayCells) {
      setSelectedCells(initialTrayCells);
      setCategory('all');
    }
  }, [initialTrayCells]);

  const activeTray =
    SEEDLING_TRAYS.find((tray) => tray.cells === selectedCells) ?? SEEDLING_TRAYS[3];

  const estimate = useMemo(() => {
    const safePlants = Number.isFinite(targetPlants) && targetPlants > 0 ? Math.floor(targetPlants) : 0;
    const bufferedPlants = Math.ceil(safePlants * (1 + bufferPercent / 100));
    const trays = safePlants > 0 ? Math.ceil(bufferedPlants / activeTray.cells) : 0;
    const cocopeatKg = Math.ceil(trays * activeTray.cocopeatPerTrayKg);
    const bags25Kg = cocopeatKg > 0 ? Math.ceil(cocopeatKg / 25) : 0;

    return {
      plants: safePlants,
      bufferedPlants,
      trays,
      cocopeatKg,
      bags25Kg,
    };
  }, [targetPlants, bufferPercent, activeTray]);

  const applyToEnquiry = (product: string, quantity: string, notes: string) => {
    setPreselectedProduct(product);
    setPreselectedQuantity(quantity);
    setPreselectedNotes(notes);
    const el = document.getElementById('enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col">
      {/* Page Header & Filter Bar */}
      <section className="bg-surface-container-low border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 font-label text-sm font-semibold text-on-surface-variant hover:text-primary self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-label text-sm font-semibold text-primary">
                Complete Product Catalog
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-on-surface text-balance">
                Seedling Trays &amp; Prakruthi Loose Cocopeat
              </h1>
              <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                Compare all six multi-cell tray specifications, calculate exact tray and cocopeat
                sack requirements for your nursery batch, and request direct Baramati pricing.
              </p>
            </div>

            {/* Segmented Category Filter */}
            <div
              role="group"
              aria-label="Filter product catalog"
              className="inline-flex items-center gap-1 p-1 bg-surface-container rounded-lg self-start lg:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All Products' },
                  { id: 'trays', label: 'Seedling Trays' },
                  { id: 'cocopeat', label: 'Prakruthi Cocopeat' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-4 py-2 rounded-md font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    category === tab.id
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Seedling Trays Section + Interactive Spec Table + Calculator */}
      {(category === 'all' || category === 'trays') && (
        <section id="seedling-trays" className="py-14 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
            {/* Top Split: Tray Media + Selected Cell Spec Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5">
                <MediaFrame
                  src={MEDIA_ASSETS.productSeedlingTrays}
                  alt="Durable black multi-cell agricultural seedling trays"
                  className="w-full h-72 lg:h-full object-cover rounded-xl border border-outline-variant"
                  fallbackTitle="Multi-Cell Seedling Trays"
                />
              </div>

              <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div>
                    <span className="font-label text-sm font-semibold text-primary">
                      Commercial Pro-Trays
                    </span>
                    <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface mt-1">
                      Multi-Cell Seedling Trays (42 – 126 Cells)
                    </h2>
                  </div>

                  {/* Interactive Cell Size Tabs */}
                  <div
                    role="group"
                    aria-label="Select seedling tray cell size"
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
                          {tray.label}
                        </button>
                      );
                    })}
                  </div>

                  <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                    {activeTray.summary}
                  </p>

                  <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-lg bg-surface-container-low p-3.5">
                      <dt className="font-label text-xs text-on-surface-variant">Tray Size</dt>
                      <dd className="font-spec text-sm font-medium text-on-surface tabular-nums mt-1">
                        {activeTray.trayDimensionsMm}
                      </dd>
                    </div>
                    <div className="rounded-lg bg-surface-container-low p-3.5">
                      <dt className="font-label text-xs text-on-surface-variant">Cell Volume</dt>
                      <dd className="font-spec text-sm font-medium text-on-surface tabular-nums mt-1">
                        {activeTray.cellVolumeCc} cc
                      </dd>
                    </div>
                    <div className="rounded-lg bg-surface-container-low p-3.5">
                      <dt className="font-label text-xs text-on-surface-variant">Cell Depth</dt>
                      <dd className="font-spec text-sm font-medium text-on-surface tabular-nums mt-1">
                        {activeTray.cellDepthMm} mm
                      </dd>
                    </div>
                    <div className="rounded-lg bg-surface-container-low p-3.5">
                      <dt className="font-label text-xs text-on-surface-variant">Nursery Cycle</dt>
                      <dd className="font-spec text-sm font-medium text-on-surface tabular-nums mt-1">
                        {activeTray.nurseryCycleDays}
                      </dd>
                    </div>
                  </dl>

                  <p className="font-body text-sm text-on-surface-variant">
                    <span className="font-semibold text-on-surface">Recommended Crops:</span>{' '}
                    {activeTray.idealCrops.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() =>
                      applyToEnquiry(
                        activeTray.selectValue,
                        '250 Trays',
                        `Quote request for ${activeTray.label} seedling trays (${activeTray.idealCrops.join(', ')})`
                      )
                    }
                    className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-primary-container transition-colors duration-150 cursor-pointer"
                  >
                    Request {activeTray.label} Quote
                  </button>
                  <a
                    href={buildWhatsappUrl(
                      `Hello Shree Technologies, please share pricing for ${activeTray.label} Seedling Trays.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-150"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Full Specification Comparison Table */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
              <div className="px-6 py-4 border-b border-outline-variant flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-title text-base font-semibold text-on-surface">
                  Seedling Tray Comparison Matrix
                </h3>
                <span className="font-label text-xs text-on-surface-variant">
                  Click any row to inspect or load into the calculator
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant font-label text-xs font-semibold text-on-surface-variant">
                      <th className="py-3 px-4 whitespace-nowrap">Cell Count</th>
                      <th className="py-3 px-4 whitespace-nowrap">Dimensions</th>
                      <th className="py-3 px-4 whitespace-nowrap">Volume</th>
                      <th className="py-3 px-4 whitespace-nowrap">Depth</th>
                      <th className="py-3 px-4 whitespace-nowrap">Cocopeat / Tray</th>
                      <th className="py-3 px-4 whitespace-nowrap">Ideal Crops</th>
                      <th className="py-3 px-4 whitespace-nowrap text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant text-sm">
                    {SEEDLING_TRAYS.map((tray) => {
                      const isSelected = tray.cells === activeTray.cells;
                      return (
                        <tr
                          key={tray.cells}
                          onClick={() => setSelectedCells(tray.cells)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-surface-variant/45'
                              : 'hover:bg-surface-container-low/70'
                          }`}
                        >
                          <td className="py-3.5 px-4 font-spec font-medium text-on-surface tabular-nums whitespace-nowrap">
                            {tray.label}
                          </td>
                          <td className="py-3.5 px-4 font-spec text-xs text-on-surface-variant tabular-nums whitespace-nowrap">
                            {tray.trayDimensionsMm}
                          </td>
                          <td className="py-3.5 px-4 font-spec text-xs text-on-surface tabular-nums whitespace-nowrap">
                            {tray.cellVolumeCc} cc
                          </td>
                          <td className="py-3.5 px-4 font-spec text-xs text-on-surface tabular-nums whitespace-nowrap">
                            {tray.cellDepthMm} mm
                          </td>
                          <td className="py-3.5 px-4 font-spec text-xs text-secondary tabular-nums whitespace-nowrap">
                            {tray.cocopeatPerTrayKg.toFixed(2)} kg
                          </td>
                          <td className="py-3.5 px-4 font-body text-xs text-on-surface-variant">
                            {tray.idealCrops.join(', ')}
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                applyToEnquiry(
                                  tray.selectValue,
                                  '200 Trays',
                                  `Enquiry from specification matrix for ${tray.label} trays`
                                );
                              }}
                              className="font-label text-xs font-semibold text-primary hover:underline cursor-pointer"
                            >
                              Enquire
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive Nursery Tray & Cocopeat Requirement Calculator */}
            <div className="bg-surface-container-low rounded-xl border border-outline-variant p-6 sm:p-8 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-on-primary shrink-0">
                    <Calculator className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-headline text-2xl font-semibold text-on-surface">
                      Nursery Tray &amp; Cocopeat Calculator
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant mt-0.5">
                      Estimate exact seedling trays and 25 kg Prakruthi Cocopeat sacks for your
                      planting target.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Inputs */}
                <div className="lg:col-span-6 bg-surface-container-lowest rounded-lg border border-outline-variant p-5 flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="calc-plants"
                      className="font-label text-sm font-semibold text-on-surface"
                    >
                      Target Number of Seedlings
                    </label>
                    <input
                      id="calc-plants"
                      type="number"
                      min={100}
                      max={2000000}
                      step={500}
                      value={targetPlants || ''}
                      onChange={(e) => setTargetPlants(Number(e.target.value))}
                      className="w-full rounded-lg border border-outline-variant px-3.5 py-2.5 font-spec text-base font-medium text-on-surface tabular-nums focus:outline-2 focus:outline-primary"
                    />
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {TARGET_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setTargetPlants(preset)}
                          className={`px-3 py-1.5 rounded-md font-spec text-xs font-medium tabular-nums cursor-pointer transition-colors ${
                            targetPlants === preset
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          {preset.toLocaleString('en-IN')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="calc-tray"
                        className="font-label text-sm font-semibold text-on-surface"
                      >
                        Seedling Tray Size
                      </label>
                      <select
                        id="calc-tray"
                        value={selectedCells}
                        onChange={(e) => setSelectedCells(Number(e.target.value))}
                        className="w-full rounded-lg border border-outline-variant px-3.5 py-2.5 font-body text-sm text-on-surface bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                      >
                        {SEEDLING_TRAYS.map((tray) => (
                          <option key={tray.cells} value={tray.cells}>
                            {tray.label} ({tray.cocopeatPerTrayKg} kg/tray)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="font-label text-sm font-semibold text-on-surface">
                        Germination Buffer
                      </span>
                      <div className="grid grid-cols-4 gap-1 p-1 bg-surface-container-low rounded-lg">
                        {BUFFER_OPTIONS.map((pct) => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => setBufferPercent(pct)}
                            className={`py-2 rounded-md font-spec text-xs font-medium tabular-nums cursor-pointer transition-colors ${
                              bufferPercent === pct
                                ? 'bg-surface-container-lowest text-primary shadow-sm'
                                : 'text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            +{pct}%
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Outputs */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-4">
                    <span className="font-label text-xs text-on-surface-variant">
                      Seedling Trays Needed ({activeTray.label})
                    </span>
                    <p className="font-spec text-2xl font-medium text-primary tabular-nums mt-1">
                      {estimate.trays.toLocaleString('en-IN')} Trays
                    </p>
                    <p className="font-label text-xs text-on-surface-variant mt-1 tabular-nums">
                      Covers {estimate.bufferedPlants.toLocaleString('en-IN')} total cavities
                    </p>
                  </div>

                  <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-4">
                    <span className="font-label text-xs text-on-surface-variant">
                      Prakruthi Loose Cocopeat
                    </span>
                    <p className="font-spec text-2xl font-medium text-secondary tabular-nums mt-1">
                      {estimate.cocopeatKg.toLocaleString('en-IN')} kg
                    </p>
                    <p className="font-label text-xs text-on-surface-variant mt-1 tabular-nums">
                      At {activeTray.cocopeatPerTrayKg} kg per tray
                    </p>
                  </div>

                  <div className="sm:col-span-2 bg-surface-container-lowest rounded-lg border border-outline-variant p-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-label text-xs text-on-surface-variant">
                        25 kg Commercial Nursery Sacks
                      </span>
                      <p className="font-spec text-2xl font-medium text-on-surface tabular-nums mt-1">
                        {estimate.bags25Kg.toLocaleString('en-IN')} Bags
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={estimate.trays === 0}
                      onClick={() =>
                        applyToEnquiry(
                          'Both Seedling Trays & Prakruthi Cocopeat',
                          `${estimate.trays} Trays (${activeTray.label}) + ${estimate.bags25Kg} Bags (${estimate.cocopeatKg} kg Cocopeat)`,
                          `Estimated for ${estimate.plants.toLocaleString('en-IN')} seedlings (+${bufferPercent}% buffer)`
                        )
                      }
                      className="rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-primary-container disabled:opacity-40 transition-colors duration-150 cursor-pointer"
                    >
                      Apply to Enquiry
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Prakruthi Loose Cocopeat Deep-Dive Section */}
      {(category === 'all' || category === 'cocopeat') && (
        <section
          id="prakruthi-cocopeat"
          className="py-14 lg:py-20 bg-surface-container-low border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <MediaFrame
                src={MEDIA_ASSETS.productCocopeat}
                alt="Prakruthi Loose Cocopeat growing media sack and mound"
                className="w-full h-96 object-cover rounded-xl border border-outline-variant"
                fallbackTitle="Prakruthi Loose Cocopeat"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 font-label text-sm font-semibold text-secondary">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>{COCOPEAT_PRODUCT.type}</span>
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">
                  {COCOPEAT_PRODUCT.name}
                </h2>
                <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                  {COCOPEAT_PRODUCT.description}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COCOPEAT_PRODUCT.technicalSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-surface-container-lowest rounded-lg border border-outline-variant p-4"
                  >
                    <dt className="font-label text-xs font-semibold text-on-surface-variant">
                      {spec.label}
                    </dt>
                    <dd className="font-body text-sm font-medium text-on-surface mt-1">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {COCOPEAT_PRODUCT.applications.map((app) => (
                  <li key={app} className="flex items-center gap-2 text-on-surface">
                    <Check className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                    <span className="font-body text-sm">{app}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    applyToEnquiry(
                      COCOPEAT_PRODUCT.selectValue,
                      '40 Bags (1 Ton)',
                      'Bulk Prakruthi Loose Cocopeat enquiry'
                    )
                  }
                  className="inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-150 cursor-pointer"
                >
                  Request Cocopeat Quote
                </button>
                <a
                  href={buildWhatsappUrl(
                    'Hello Shree Technologies, I am interested in Prakruthi Loose Cocopeat. Please share sack weight options and pricing.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-150"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Bulk Order Enquiry & Direct Contact */}
      <EnquirySection
        preselectedProduct={preselectedProduct}
        preselectedQuantity={preselectedQuantity}
        preselectedNotes={preselectedNotes}
      />
    </div>
  );
}
