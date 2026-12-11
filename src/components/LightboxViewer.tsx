import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { LightboxSlide } from '../utils/siteHelpers';

interface LightboxViewerProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onQuoteService: (serviceName: string) => void;
}

export const LightboxViewer: React.FC<LightboxViewerProps> = ({
  slides,
  activeIndex,
  onSelectIndex,
  onClose,
  onPrev,
  onNext,
  onQuoteService,
}) => {
  const touchStartXRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const activeSlide = isOpen ? slides[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onPrev();
      } else if (event.key === 'ArrowRight') {
        onNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!activeSlide || activeIndex === null) return null;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (deltaX > 45) {
      onPrev();
    } else if (deltaX < -45) {
      onNext();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activeSlide.serviceName} project gallery`}
      className="fixed inset-0 z-50 bg-[#07102E]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top bar */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4 text-white shrink-0">
        <div className="min-w-0">
          <p className="font-display-heading text-2xl sm:text-3xl text-white tracking-wide">
            {activeSlide.serviceName}
          </p>
          <p className="text-xs sm:text-sm text-[#5BB8F0]">
            Photo {activeIndex + 1} of {slides.length}
          </p>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#1B8FDB] text-white flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main active image stage */}
      <div className="relative max-w-5xl w-full mx-auto flex-1 flex items-center justify-center my-3 min-h-[220px]">
        {slides.length > 1 && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous photo"
            className="absolute left-1 sm:left-3 z-10 w-11 h-11 rounded-full bg-[#0C1A4B]/80 hover:bg-[#1B8FDB] text-white border border-white/20 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <img
          src={activeSlide.src}
          alt={activeSlide.alt}
          className="max-h-[48vh] sm:max-h-[54vh] max-w-full w-auto object-contain rounded-xl shadow-2xl select-none"
        />

        {slides.length > 1 && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next photo"
            className="absolute right-1 sm:right-3 z-10 w-11 h-11 rounded-full bg-[#0C1A4B]/80 hover:bg-[#1B8FDB] text-white border border-white/20 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* All photos inside this service + bottom caption & Contact us button */}
      <div className="max-w-5xl w-full mx-auto space-y-3 shrink-0">
        {slides.length > 1 && (
          <div
            data-testid="lightbox-all-photos"
            className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-2.5"
          >
            {slides.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  aria-label={`View ${slide.serviceName} photo ${idx + 1}`}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                    isSelected
                      ? 'border-[#5BB8F0] ring-2 ring-[#1B8FDB] opacity-100 scale-[1.02]'
                      : 'border-white/20 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-white bg-white/5 border border-white/10 rounded-xl px-4 py-3">
          <p className="text-sm sm:text-base text-white/90">
            <span className="font-semibold text-white">{activeSlide.serviceName}:</span>{' '}
            {activeSlide.alt}
          </p>
          <button
            type="button"
            onClick={() => {
              const name = activeSlide.serviceName;
              onClose();
              onQuoteService(name);
            }}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#1B8FDB] hover:bg-[#5BB8F0] hover:text-[#0C1A4B] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
          >
            Contact us
          </button>
        </div>
      </div>
    </div>
  );
};
