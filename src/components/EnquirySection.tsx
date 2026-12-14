import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  ENQUIRY_PRODUCT_OPTIONS,
  buildWhatsappUrl,
} from '../data/catalog';

interface EnquirySectionProps {
  preselectedProduct?: string;
  preselectedQuantity?: string;
  preselectedNotes?: string;
}

interface FormState {
  name: string;
  phone: string;
  product: string;
  quantity: string;
  location: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  quantity?: string;
}

export function EnquirySection({
  preselectedProduct,
  preselectedQuantity,
  preselectedNotes,
}: EnquirySectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    product: preselectedProduct || ENQUIRY_PRODUCT_OPTIONS[0],
    quantity: preselectedQuantity || '',
    location: '',
    notes: preselectedNotes || '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedProduct || preselectedQuantity || preselectedNotes) {
      setForm((prev) => ({
        ...prev,
        product: preselectedProduct ?? prev.product,
        quantity: preselectedQuantity ?? prev.quantity,
        notes: preselectedNotes ?? prev.notes,
      }));
      setSubmittedRecord(null);
    }
  }, [preselectedProduct, preselectedQuantity, preselectedNotes]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name or nursery name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      next.phone = 'Enter a valid 10-digit mobile or WhatsApp number.';
    }
    if (!form.quantity.trim()) {
      next.quantity = 'Please mention approximate tray count or cocopeat bags.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const record = { ...form };
    setSubmittedRecord(record);

    try {
      const existing = JSON.parse(localStorage.getItem('shree_enquiries') || '[]');
      localStorage.setItem(
        'shree_enquiries',
        JSON.stringify([{ ...record, submittedAt: new Date().toISOString() }, ...existing].slice(0, 10))
      );
    } catch {
      // Ignore storage quota or private mode issues
    }
  };

  const buildOrderWhatsappText = (record: FormState) => {
    const lines = [
      'Hello Shree Technologies,',
      `Name: ${record.name.trim()}`,
      `Phone: ${record.phone.trim()}`,
      `Product: ${record.product}`,
      `Quantity: ${record.quantity.trim()}`,
    ];
    if (record.location.trim()) {
      lines.push(`Location: ${record.location.trim()}`);
    }
    if (record.notes.trim()) {
      lines.push(`Notes: ${record.notes.trim()}`);
    }
    return lines.join('\n');
  };

  return (
    <section
      id="enquiry"
      className="py-16 lg:py-24 bg-surface border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Bulk Order Enquiry Form */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-sm font-semibold text-primary">
              Bulk &amp; Retail Enquiry
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface text-balance">
              Request Pricing for Seedling Trays &amp; Cocopeat
            </h2>
            <p className="font-body text-[15px] leading-6 text-on-surface-variant">
              Share your required tray cell size or Prakruthi Cocopeat quantity. Our Baramati team
              will respond with pricing and dispatch availability.
            </p>
          </div>

          {submittedRecord ? (
            <div className="rounded-xl border border-primary/25 bg-surface-variant/40 p-6 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-lg font-semibold text-on-surface">
                    Enquiry Ready for Shree Technologies
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant">
                    Thank you, {submittedRecord.name}. Your quote details for{' '}
                    <span className="font-semibold text-on-surface">{submittedRecord.product}</span>{' '}
                    ({submittedRecord.quantity}) have been saved. Send directly on WhatsApp for the
                    fastest callback.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildWhatsappUrl(buildOrderWhatsappText(submittedRecord))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-150"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Enquiry on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setForm((prev) => ({ ...prev, quantity: '', notes: '' }));
                  }}
                  className="inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest px-5 py-2.5 font-label text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="enquiry-name"
                    className="font-label text-sm font-semibold text-on-surface"
                  >
                    Your Name / Nursery Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="e.g. Rajesh Pawar, Greenleaf Nursery"
                    className={`w-full rounded-lg border px-3.5 py-2.5 font-body text-sm text-on-surface bg-surface-container-lowest focus:outline-2 focus:outline-primary ${
                      errors.name ? 'border-error bg-error/5' : 'border-outline-variant'
                    }`}
                  />
                  {errors.name && (
                    <span className="font-label text-xs font-medium text-error">{errors.name}</span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="enquiry-phone"
                    className="font-label text-sm font-semibold text-on-surface"
                  >
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="e.g. 98220 12345"
                    className={`w-full rounded-lg border px-3.5 py-2.5 font-spec text-sm text-on-surface bg-surface-container-lowest tabular-nums focus:outline-2 focus:outline-primary ${
                      errors.phone ? 'border-error bg-error/5' : 'border-outline-variant'
                    }`}
                  />
                  {errors.phone && (
                    <span className="font-label text-xs font-medium text-error">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="enquiry-product"
                    className="font-label text-sm font-semibold text-on-surface"
                  >
                    Product Required *
                  </label>
                  <select
                    id="enquiry-product"
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full rounded-lg border border-outline-variant px-3.5 py-2.5 font-body text-sm text-on-surface bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                  >
                    {ENQUIRY_PRODUCT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="enquiry-quantity"
                    className="font-label text-sm font-semibold text-on-surface"
                  >
                    Estimated Quantity *
                  </label>
                  <input
                    id="enquiry-quantity"
                    type="text"
                    value={form.quantity}
                    onChange={(e) => {
                      setForm({ ...form, quantity: e.target.value });
                      if (errors.quantity) setErrors({ ...errors, quantity: undefined });
                    }}
                    placeholder="e.g. 500 Trays or 40 Bags Cocopeat"
                    className={`w-full rounded-lg border px-3.5 py-2.5 font-body text-sm text-on-surface bg-surface-container-lowest focus:outline-2 focus:outline-primary ${
                      errors.quantity ? 'border-error bg-error/5' : 'border-outline-variant'
                    }`}
                  />
                  {errors.quantity && (
                    <span className="font-label text-xs font-medium text-error">
                      {errors.quantity}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="enquiry-location"
                    className="font-label text-sm font-semibold text-on-surface"
                  >
                    Village / Taluka / City
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Baramati, Indapur, Pune"
                    className="w-full rounded-lg border border-outline-variant px-3.5 py-2.5 font-body text-sm text-on-surface bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="enquiry-notes"
                    className="font-label text-sm font-semibold text-on-surface"
                  >
                    Crop or Delivery Notes
                  </label>
                  <input
                    id="enquiry-notes"
                    type="text"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="e.g. Tomato nursery batch, delivery needed next week"
                    className="w-full rounded-lg border border-outline-variant px-3.5 py-2.5 font-body text-sm text-on-surface bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-primary-container transition-colors duration-150 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Quote Request</span>
                </button>
                <span className="font-label text-xs text-on-surface-variant">
                  Direct dispatch desk · Baramati, Maharashtra
                </span>
              </div>
            </form>
          )}
        </div>

        {/* Right: Direct Contact Card */}
        <div
          id="contact"
          className="lg:col-span-5 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 sm:p-8 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-sm font-semibold text-secondary">Contact Us</span>
            <h2 className="font-headline text-2xl font-semibold text-on-surface">
              {BUSINESS_INFO.brand}
            </h2>
            <p className="font-body text-sm leading-6 text-on-surface-variant">
              Call or message us directly for tray sizing advice, cocopeat availability, and bulk
              transport quotes across Maharashtra.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-y border-outline-variant py-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-title text-sm font-semibold text-on-surface">Location</p>
                <p className="font-body text-[15px] text-on-surface-variant">
                  {BUSINESS_INFO.locationFull}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-title text-sm font-semibold text-on-surface">
                  Phone / WhatsApp
                </p>
                <a
                  href={BUSINESS_INFO.telHref}
                  className="font-spec text-sm font-medium text-on-surface-variant hover:text-primary tabular-nums"
                >
                  {BUSINESS_INFO.phoneIntl}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS_INFO.telHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-primary-container transition-colors duration-150"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-150"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <div className="rounded-lg border border-outline-variant bg-surface-container-low p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <Navigation className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-title text-sm font-semibold text-on-surface truncate">
                  Baramati Service Area
                </p>
                <p className="font-label text-xs font-medium text-on-surface-variant truncate">
                  {BUSINESS_INFO.serviceArea}
                </p>
              </div>
            </div>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-2 font-label text-xs font-semibold text-primary hover:bg-surface-variant transition-colors duration-150"
            >
              <span>Open Map</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
