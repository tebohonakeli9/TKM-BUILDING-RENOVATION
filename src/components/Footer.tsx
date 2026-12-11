import React from 'react';
import { ExternalLink, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONFIG } from '../config/siteConfig';
import { formatSouthAfricaTelHref, isConfigured } from '../utils/siteHelpers';

export const Footer: React.FC = () => {
  const hasPhone1 = isConfigured(CONFIG.phone);
  const hasPhone2 = isConfigured(CONFIG.phone2);
  const hasEmail = isConfigured(CONFIG.email);
  const hasFacebook = isConfigured(CONFIG.facebook);

  return (
    <footer className="bg-[#0C1A4B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Logo + Tagline + Registration */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white p-1 shrink-0 shadow-md overflow-hidden">
                <img
                  src={CONFIG.logo}
                  alt={`${CONFIG.companyName} logo`}
                  loading="lazy"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <p className="font-display-heading text-2xl sm:text-3xl text-white leading-none">
                  {CONFIG.brandName}
                </p>
                <p className="text-sm sm:text-base text-[#5BB8F0] font-medium mt-1">
                  {CONFIG.tagline}
                </p>
              </div>
            </div>

            <div className="text-sm text-white/80 space-y-1">
              <p className="font-medium text-white">{CONFIG.companyName}</p>
              <p>Reg No {CONFIG.regNo}</p>
              <p>{CONFIG.address}</p>
            </div>
          </div>

          {/* Contact buttons */}
          <div className="md:col-span-6 flex flex-col md:items-end gap-3">
            <p className="font-display-heading text-xl text-[#5BB8F0]">Contact us</p>
            <div className="flex flex-wrap md:justify-end gap-2.5">
              {isConfigured(CONFIG.whatsapp) && (
                <a
                  href={`https://wa.me/${CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B8FDB] hover:bg-[#5BB8F0] hover:text-[#0C1A4B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp us</span>
                </a>
              )}

              {hasPhone1 && (
                <a
                  href={formatSouthAfricaTelHref(CONFIG.phone)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#5BB8F0]" aria-hidden="true" />
                  <span>{CONFIG.phoneDisplay}</span>
                </a>
              )}

              {hasPhone2 && (
                <a
                  href={formatSouthAfricaTelHref(CONFIG.phone2)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#5BB8F0]" aria-hidden="true" />
                  <span>{CONFIG.phone2Display}</span>
                </a>
              )}

              {hasEmail && (
                <a
                  href={`mailto:${CONFIG.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#5BB8F0]" aria-hidden="true" />
                  <span>{CONFIG.email}</span>
                </a>
              )}

              {hasFacebook && (
                <a
                  href={CONFIG.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4 text-[#5BB8F0]" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 pb-12 sm:pb-0 sm:pr-16 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {CONFIG.companyName}. All rights reserved.
          </p>
          <p className="text-white/70">Website by T.WebDev</p>
        </div>
      </div>
    </footer>
  );
};
