import type { ServiceItem } from '../config/siteConfig';

export interface QuoteFormValues {
  name: string;
  phone: string;
  service: string;
  area: string;
  message: string;
}

export interface QuoteFormErrors {
  name?: string;
  phone?: string;
  service?: string;
  area?: string;
}

export interface LightboxSlide {
  serviceId: string;
  serviceName: string;
  src: string;
  alt: string;
  indexInService: number;
  totalInService: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

/**
 * Compute scroll progress (0..1) through a sticky scroll stage.
 */
export function computeSectionScrollProgress(
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number
): number {
  const scrollableDistance = sectionHeight - viewportHeight;
  if (scrollableDistance <= 0) return 1;
  const scrolled = -sectionTop;
  return clamp01(scrolled / scrollableDistance);
}

/**
 * Smoothly ease current time toward target time using an easing factor (~0.15).
 */
export function easeVideoTime(
  current: number,
  target: number,
  easing = 0.15
): number {
  if (!Number.isFinite(current) || !Number.isFinite(target)) return 0;
  return current + (target - current) * easing;
}

/**
 * Only write video.currentTime when delta exceeds threshold (~0.03s).
 */
export function shouldCommitVideoTime(
  currentVideoTime: number,
  nextTime: number,
  threshold = 0.03
): boolean {
  if (!Number.isFinite(currentVideoTime) || !Number.isFinite(nextTime)) return false;
  return Math.abs(currentVideoTime - nextTime) > threshold;
}

export function isConfigured(value: string | undefined | null): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

export function formatSouthAfricaTelHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  if (!digits) return '';
  if (digits.startsWith('+')) return `tel:${digits}`;
  if (digits.startsWith('0')) return `tel:+27${digits.slice(1)}`;
  return `tel:+${digits}`;
}

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedService = values.service.trim();
  const trimmedArea = values.area.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name.';
  }

  const phoneDigits = trimmedPhone.replace(/\D/g, '');
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (e.g. 064 735 4923).';
  }

  if (!trimmedService) {
    errors.service = 'Please choose the service you need.';
  }

  if (trimmedArea.length < 2) {
    errors.area = 'Please tell us which area the job is in.';
  }

  return errors;
}

export function buildWhatsAppQuoteUrl(
  whatsappNumber: string,
  values: QuoteFormValues
): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  const lines = [
    'Hello TKM Building & Renovation, I would like a quote:',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Service: ${values.service.trim()}`,
    `Area: ${values.area.trim()}`,
  ];

  const message = values.message.trim();
  if (message) {
    lines.push(`Details: ${message}`);
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildLightboxSlides(services: readonly ServiceItem[]): LightboxSlide[] {
  const slides: LightboxSlide[] = [];
  for (const service of services) {
    const photos =
      service.gallery.length > 0
        ? service.gallery
        : service.image
          ? [{ src: service.image, alt: service.imageAlt || service.name }]
          : [];

    photos.forEach((photo, idx) => {
      slides.push({
        serviceId: service.id,
        serviceName: service.name,
        src: photo.src,
        alt: photo.alt,
        indexInService: idx + 1,
        totalInService: photos.length,
      });
    });
  }
  return slides;
}

export function getServiceGallerySlides(
  services: readonly ServiceItem[],
  serviceId: string | null
): LightboxSlide[] {
  if (!serviceId) return [];
  const service = services.find((item) => item.id === serviceId);
  if (!service) return [];

  const photos =
    service.gallery.length > 0
      ? service.gallery
      : service.image
        ? [{ src: service.image, alt: service.imageAlt || service.name }]
        : [];

  return photos.map((photo, idx) => ({
    serviceId: service.id,
    serviceName: service.name,
    src: photo.src,
    alt: photo.alt,
    indexInService: idx + 1,
    totalInService: photos.length,
  }));
}

