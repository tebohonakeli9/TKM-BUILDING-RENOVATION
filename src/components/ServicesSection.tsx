import React from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { CONFIG, type ServiceItem } from '../config/siteConfig';
import { ServiceIcon } from './ServiceIcons';

interface ServicesSectionProps {
  onOpenLightbox: (serviceId: string) => void;
  onSelectServiceForQuote: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenLightbox,
  onSelectServiceForQuote,
}) => {
  const renderCard = (service: ServiceItem) => {
    const hasImage = Boolean(service.image);
    const photoCount = service.gallery.length || (hasImage ? 1 : 0);

    return (
      <article
        key={service.id}
        className="group reveal-on-scroll bg-white rounded-2xl border border-[#1B8FDB]/15 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col justify-between"
      >
        {hasImage ? (
          <div>
            <button
              type="button"
              onClick={() => onOpenLightbox(service.id)}
              aria-label={`View ${service.name} project photos`}
              className="relative w-full aspect-[4/3] bg-[#F2F7FC] overflow-hidden block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B8FDB]"
            >
              <img
                src={service.image}
                alt={service.imageAlt || service.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#0C1A4B]/75 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </button>

            <div className="p-3.5 sm:p-5 pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2.5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#F2F7FC] border border-[#1B8FDB]/20 flex items-center justify-center shrink-0">
                  <ServiceIcon id={service.icon} className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display-heading text-lg sm:text-2xl text-[#0C1A4B] leading-tight">
                    {service.name}
                  </h3>
                  {photoCount > 1 && (
                    <p className="text-xs text-[#0F172A]/60 mt-0.5">
                      {photoCount} project photos
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-between">
            <div className="w-full py-6 sm:py-7 px-4 bg-[#F2F7FC]/75 border-b border-[#1B8FDB]/10 flex items-center justify-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white border border-[#1B8FDB]/20 shadow-xs flex items-center justify-center">
                <ServiceIcon id={service.icon} className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
            </div>
            <div className="p-3.5 sm:p-5 pb-3">
              <h3 className="font-display-heading text-lg sm:text-2xl text-[#0C1A4B] leading-tight">
                {service.name}
              </h3>
            </div>
          </div>
        )}

        <div className="px-3.5 sm:px-5 pb-3.5 sm:pb-5 pt-2 border-t border-[#1B8FDB]/10 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          <button
            type="button"
            onClick={() => onSelectServiceForQuote(service.name)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1B8FDB] hover:text-[#0C1A4B] transition-colors py-1.5 px-2 -ml-2 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B8FDB]"
          >
            <span>Contact us</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>

          {hasImage && (
            <button
              type="button"
              onClick={() => onOpenLightbox(service.id)}
              className="inline-flex text-xs font-medium text-[#0F172A]/75 hover:text-[#1B8FDB] transition-colors py-1 px-2 -ml-2 sm:ml-0 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B8FDB]"
            >
              View work
            </button>
          )}
        </div>
      </article>
    );
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F2F7FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12 reveal-on-scroll">
          <div className="w-12 h-1 bg-[#1B8FDB] rounded-full mb-4" aria-hidden="true" />
          <h2 className="font-display-heading text-4xl sm:text-5xl text-[#0C1A4B] mb-2">
            Our services
          </h2>
          <p className="text-base sm:text-lg text-[#0F172A]/75">
            Tap a service to see our work.
          </p>
        </div>

        <div
          data-testid="services-grid"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 items-start"
        >
          {CONFIG.services.map(renderCard)}
        </div>

        <div className="mt-12 sm:mt-14 bg-white rounded-2xl border border-[#1B8FDB]/20 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 reveal-on-scroll">
          <div>
            <p className="font-display-heading text-2xl sm:text-3xl text-[#0C1A4B]">
              Other building work? Ask us.
            </p>
            <p className="text-sm sm:text-base text-[#0F172A]/75 mt-1">
              Tell us what needs fixing, extending, or building in Phuthaditjhaba and surrounds.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onSelectServiceForQuote('Other / not sure');
            }}
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#1B8FDB] hover:bg-[#0C1A4B] text-white text-sm sm:text-base font-semibold transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B8FDB]"
          >
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
};
