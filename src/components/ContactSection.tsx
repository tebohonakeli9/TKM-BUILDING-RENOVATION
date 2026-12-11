import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { CONFIG } from '../config/siteConfig';
import {
  buildWhatsAppQuoteUrl,
  formatSouthAfricaTelHref,
  isConfigured,
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormValues,
} from '../utils/siteHelpers';

interface ContactSectionProps {
  selectedService: string;
  selectionStamp: number;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
  selectionStamp,
}) => {
  const [values, setValues] = useState<QuoteFormValues>({
    name: '',
    phone: '',
    service: selectedService || CONFIG.services[0]?.name || 'Other / not sure',
    area: '',
    message: '',
  });
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string>('');
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const hiddenWhatsAppLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    setValues((prev) => ({ ...prev, service: selectedService }));
    setErrors((prev) => ({ ...prev, service: undefined }));
    if (selectionStamp > 0) {
      // Gently focus name field after scrolling when user clicked "Get a quote" on a service
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [selectedService, selectionStamp]);

  const handleFieldChange = (
    field: keyof QuoteFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) {
      setSubmittedUrl('');
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateQuoteForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const url = buildWhatsAppQuoteUrl(CONFIG.whatsapp, values);
    setSubmittedUrl(url);

    // Trigger anchor navigation rather than window.open for reliable iframe/mobile handling
    window.requestAnimationFrame(() => {
      hiddenWhatsAppLinkRef.current?.click();
    });
  };

  const whatsappDirectUrl = `https://wa.me/${CONFIG.whatsapp}`;
  const hasPhone1 = isConfigured(CONFIG.phone);
  const hasPhone2 = isConfigured(CONFIG.phone2);
  const hasEmail = isConfigured(CONFIG.email);
  const hasFacebook = isConfigured(CONFIG.facebook);

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12 reveal-on-scroll">
          <div className="w-12 h-1 bg-[#1B8FDB] rounded-full mb-4" aria-hidden="true" />
          <h2 className="font-display-heading text-4xl sm:text-5xl text-[#0C1A4B] mb-2">
            Get a quote
          </h2>
          <p className="text-base sm:text-lg text-[#0F172A]/75">
            Send your project details directly to our WhatsApp or call us anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Quote form */}
          <div className="lg:col-span-6 reveal-on-scroll bg-[#F2F7FC] rounded-2xl border border-[#1B8FDB]/20 p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-sm font-semibold text-[#0C1A4B] mb-1.5"
                >
                  Name <span className="text-[#1B8FDB]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="quote-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'quote-name-error' : undefined}
                  className={`w-full rounded-xl bg-white px-4 py-3 text-sm sm:text-base text-[#0F172A] placeholder:text-[#0F172A]/45 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B8FDB] ${
                    errors.name ? 'border-red-600' : 'border-[#1B8FDB]/25'
                  }`}
                />
                {errors.name && (
                  <p
                    id="quote-name-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-phone"
                  className="block text-sm font-semibold text-[#0C1A4B] mb-1.5"
                >
                  Phone number <span className="text-[#1B8FDB]">*</span>
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. 064 735 4923"
                  value={values.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                  className={`w-full rounded-xl bg-white px-4 py-3 text-sm sm:text-base text-[#0F172A] placeholder:text-[#0F172A]/45 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B8FDB] ${
                    errors.phone ? 'border-red-600' : 'border-[#1B8FDB]/25'
                  }`}
                />
                {errors.phone && (
                  <p
                    id="quote-phone-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-sm font-semibold text-[#0C1A4B] mb-1.5"
                >
                  Service needed <span className="text-[#1B8FDB]">*</span>
                </label>
                <select
                  id="quote-service"
                  name="service"
                  value={values.service}
                  onChange={(e) => handleFieldChange('service', e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'quote-service-error' : undefined}
                  className={`w-full rounded-xl bg-white px-4 py-3 text-sm sm:text-base text-[#0F172A] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B8FDB] ${
                    errors.service ? 'border-red-600' : 'border-[#1B8FDB]/25'
                  }`}
                >
                  {CONFIG.services.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                  <option value="Other / not sure">Other / not sure</option>
                </select>
                {errors.service && (
                  <p
                    id="quote-service-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-area"
                  className="block text-sm font-semibold text-[#0C1A4B] mb-1.5"
                >
                  Where is the job (area) <span className="text-[#1B8FDB]">*</span>
                </label>
                <input
                  id="quote-area"
                  name="area"
                  type="text"
                  placeholder="e.g. Mangaung, Mokodumela, Tseki, Phuthaditjhaba"
                  value={values.area}
                  onChange={(e) => handleFieldChange('area', e.target.value)}
                  aria-invalid={Boolean(errors.area)}
                  aria-describedby={errors.area ? 'quote-area-error' : undefined}
                  className={`w-full rounded-xl bg-white px-4 py-3 text-sm sm:text-base text-[#0F172A] placeholder:text-[#0F172A]/45 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B8FDB] ${
                    errors.area ? 'border-red-600' : 'border-[#1B8FDB]/25'
                  }`}
                />
                {errors.area && (
                  <p
                    id="quote-area-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.area}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-message"
                  className="block text-sm font-semibold text-[#0C1A4B] mb-1.5"
                >
                  Message <span className="font-normal text-[#0F172A]/60">(optional)</span>
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  rows={3}
                  placeholder="Briefly describe your project, room size, or when you'd like to start"
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  className="w-full rounded-xl bg-white px-4 py-3 text-sm sm:text-base text-[#0F172A] placeholder:text-[#0F172A]/45 border border-[#1B8FDB]/25 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B8FDB]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#1B8FDB] hover:bg-[#0C1A4B] text-white text-base font-semibold transition-colors duration-150 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1A4B]"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Send Quote on WhatsApp</span>
              </button>

              <a
                ref={hiddenWhatsAppLinkRef}
                href={submittedUrl || whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-only"
                tabIndex={-1}
              >
                Open WhatsApp
              </a>

              {submittedUrl && (
                <div
                  role="status"
                  data-testid="quote-confirmation"
                  className="rounded-xl bg-white border border-[#1B8FDB]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-[#1B8FDB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-[#0F172A]">
                      Your quote message is ready for WhatsApp.
                    </p>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0C1A4B] hover:bg-[#1B8FDB] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Right column: Hours, Direct Buttons, and Map */}
          <div className="lg:col-span-6 space-y-6 reveal-on-scroll">
            {/* Opening hours card */}
            {CONFIG.hours.length > 0 && (
              <div className="bg-[#F2F7FC] rounded-2xl border border-[#1B8FDB]/20 p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-5 h-5 text-[#1B8FDB]" aria-hidden="true" />
                    <h3 className="font-display-heading text-2xl text-[#0C1A4B]">
                      Opening hours
                    </h3>
                  </div>
                  {CONFIG.hours.some((h) => h.isOpenNow) && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0C1A4B] text-white text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5BB8F0]" aria-hidden="true" />
                      <span>Open now</span>
                    </span>
                  )}
                </div>
                {CONFIG.hours.map((entry) => (
                  <p key={entry.label} className="text-base font-medium text-[#0F172A]">
                    {entry.value}
                  </p>
                ))}
              </div>
            )}

            {/* Direct contact action buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {isConfigured(CONFIG.whatsapp) && (
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#1B8FDB] hover:bg-[#0C1A4B] text-white text-sm sm:text-base font-semibold transition-colors shadow-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp us</span>
                </a>
              )}

              {hasPhone1 && (
                <a
                  href={formatSouthAfricaTelHref(CONFIG.phone)}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#0C1A4B] hover:bg-[#1B8FDB] text-white text-sm sm:text-base font-semibold transition-colors shadow-sm whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#5BB8F0]" aria-hidden="true" />
                  <span>Call {CONFIG.phoneDisplay}</span>
                </a>
              )}

              {hasPhone2 && (
                <a
                  href={formatSouthAfricaTelHref(CONFIG.phone2)}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#0C1A4B] hover:bg-[#1B8FDB] text-white text-sm sm:text-base font-semibold transition-colors shadow-sm whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#5BB8F0]" aria-hidden="true" />
                  <span>Call {CONFIG.phone2Display}</span>
                </a>
              )}

              {hasEmail && (
                <a
                  href={`mailto:${CONFIG.email}`}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-white hover:bg-[#F2F7FC] text-[#0C1A4B] border border-[#1B8FDB]/30 text-sm sm:text-base font-semibold transition-colors shadow-sm whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#1B8FDB]" aria-hidden="true" />
                  <span>Email us</span>
                </a>
              )}

              {hasFacebook && (
                <a
                  href={CONFIG.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-white hover:bg-[#F2F7FC] text-[#0C1A4B] border border-[#1B8FDB]/30 text-sm sm:text-base font-semibold transition-colors shadow-sm whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4 shrink-0 text-[#1B8FDB]" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              )}
            </div>

            {/* Zoomable Google Maps embed */}
            <div className="bg-[#F2F7FC] rounded-2xl border border-[#1B8FDB]/20 p-4 sm:p-5 shadow-sm">
              <div className="rounded-xl overflow-hidden border border-[#1B8FDB]/15 bg-white">
                <iframe
                  src={CONFIG.mapsEmbedUrl}
                  title="Map to TKM Building & Renovation"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[300px] md:h-[380px] border-0 block"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="w-5 h-5 text-[#1B8FDB] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-sm sm:text-base font-medium text-[#0F172A]">
                    {CONFIG.address}
                  </p>
                </div>

                <a
                  href={CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B8FDB] hover:bg-[#0C1A4B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
