import React from 'react';
import { CheckCircle2, Building2 } from 'lucide-react';
import { CONFIG } from '../config/siteConfig';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Photo column */}
          <div className="lg:col-span-5 reveal-on-scroll">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[320px] rounded-2xl overflow-hidden shadow-md border border-[#1B8FDB]/15 bg-[#F2F7FC]">
              <img
                src={CONFIG.aboutImage}
                alt={CONFIG.aboutImageAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Copy & Why choose us column */}
          <div className="lg:col-span-7 flex flex-col justify-center reveal-on-scroll">
            <div className="w-12 h-1 bg-[#1B8FDB] rounded-full mb-4" aria-hidden="true" />
            <h2 className="font-display-heading text-4xl sm:text-5xl text-[#0C1A4B] mb-5">
              About TKM
            </h2>

            <p className="text-base sm:text-lg text-[#0F172A]/85 leading-relaxed mb-8">
              TKM Building &amp; Renovation is a building and renovation company in
              Phuthaditjhaba (QwaQwa), Free State. From bricklaying and plastering to
              roofing, tiling and painting, we look after every part of your building. We
              care about your building.
            </p>

            <div className="bg-[#F2F7FC] rounded-2xl p-6 sm:p-7 border border-[#1B8FDB]/20 mb-6">
              <h3 className="font-display-heading text-2xl text-[#0C1A4B] mb-4">
                Why choose us?
              </h3>
              <ul className="space-y-3">
                {CONFIG.whyChooseUs.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#1B8FDB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base text-[#0F172A] font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-[#0C1A4B] text-white px-5 py-4 shadow-sm">
              <Building2 className="w-5 h-5 text-[#5BB8F0] shrink-0" aria-hidden="true" />
              <p className="text-sm sm:text-base font-medium">
                {CONFIG.companyName}, Reg No {CONFIG.regNo}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
