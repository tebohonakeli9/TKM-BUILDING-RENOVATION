import { useCallback, useEffect, useMemo, useState } from 'react';
import { CONFIG } from './config/siteConfig';
import { getServiceGallerySlides } from './utils/siteHelpers';
import { Navbar } from './components/Navbar';
import { HeroVideoSection } from './components/HeroVideoSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LightboxViewer } from './components/LightboxViewer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(
    CONFIG.services[0]?.name || 'Other / not sure'
  );
  const [selectionStamp, setSelectionStamp] = useState<number>(0);
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number | null>(null);

  const activeServiceSlides = useMemo(
    () => getServiceGallerySlides(CONFIG.services, activeServiceId),
    [activeServiceId]
  );

  // Gentle scroll reveal outside the Home section
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
    if (targets.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenLightbox = useCallback((serviceId: string) => {
    const slides = getServiceGallerySlides(CONFIG.services, serviceId);
    if (slides.length > 0) {
      setActiveServiceId(serviceId);
      setActiveSlideIndex(0);
    }
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setActiveSlideIndex(null);
    setActiveServiceId(null);
  }, []);

  const handleSelectServiceForQuote = useCallback((serviceName: string) => {
    setSelectedService(serviceName);
    setSelectionStamp((prev) => prev + 1);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handlePrevSlide = useCallback(() => {
    setActiveSlideIndex((prev) => {
      if (prev === null || activeServiceSlides.length === 0) return prev;
      return (prev - 1 + activeServiceSlides.length) % activeServiceSlides.length;
    });
  }, [activeServiceSlides.length]);

  const handleNextSlide = useCallback(() => {
    setActiveSlideIndex((prev) => {
      if (prev === null || activeServiceSlides.length === 0) return prev;
      return (prev + 1) % activeServiceSlides.length;
    });
  }, [activeServiceSlides.length]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F7FC] text-[#0F172A]">
      <Navbar />

      <main className="flex-1">
        <HeroVideoSection />
        <AboutSection />
        <ServicesSection
          onOpenLightbox={handleOpenLightbox}
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />
        <ContactSection
          selectedService={selectedService}
          selectionStamp={selectionStamp}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <LightboxViewer
        slides={activeServiceSlides}
        activeIndex={activeSlideIndex}
        onSelectIndex={setActiveSlideIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrevSlide}
        onNext={handleNextSlide}
        onQuoteService={handleSelectServiceForQuote}
      />
    </div>
  );
}
