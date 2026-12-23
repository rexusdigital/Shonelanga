import { buildWhatsAppUrl, BUSINESS, CORE_SERVICES, NAV_LINKS } from '../config/business';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#101114] text-[#B8BDC5] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <a href="#home" aria-label={`${BUSINESS.name} home`} className="inline-block">
              <BrandLogo variant="footer" />
            </a>
            <p className="mt-4 text-sm text-[#D0D4DC] font-medium">
              {BUSINESS.tagline}
            </p>
            <p className="mt-2 text-sm text-[#9EA5B0] leading-relaxed">
              Independent automotive repair serving {BUSINESS.serviceAreasLabel},{' '}
              {BUSINESS.region}, {BUSINESS.country}.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-display font-bold uppercase tracking-[0.12em] text-sm text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#FFD200] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="hover:text-[#FFD200] transition-colors inline-block py-0.5"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="font-display font-bold uppercase tracking-[0.12em] text-sm text-white mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#FFD200] transition-colors inline-block py-0.5"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Areas */}
          <div>
            <h3 className="font-display font-bold uppercase tracking-[0.12em] text-sm text-white mb-4">
              Contact &amp; Areas
            </h3>
            <p className="text-sm text-[#D0D4DC]">{BUSINESS.owner}</p>
            <p className="mt-1 text-sm text-[#9EA5B0]">
              {BUSINESS.serviceAreas.join(' · ')}
            </p>
            <p className="text-xs text-[#9EA5B0] mt-0.5">
              {BUSINESS.region}, {BUSINESS.country}
            </p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#101114] font-semibold text-sm px-4 py-2.5 rounded-md transition-colors min-h-[42px]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span className="tabular-nums">{BUSINESS.whatsappDisplay}</span>
            </a>
            <p className="mt-2 text-xs text-[#9EA5B0] tabular-nums">
              {BUSINESS.whatsappInternational}
            </p>
          </div>
        </div>

        {/* Privacy Notice & Vehicle Assistant Disclaimer */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#9EA5B0] leading-relaxed">
          <div>
            <p className="font-semibold text-[#D0D4DC] mb-1">Privacy Notice</p>
            <p>
              This website does not use tracking cookies, analytics scripts, external
              databases or hidden data collection. Vehicle assistant selections stay in
              temporary browser memory only. When you choose to continue to WhatsApp,
              your drafted enquiry is handed off to WhatsApp for you to review and send.
            </p>
          </div>
          <div>
            <p className="font-semibold text-[#D0D4DC] mb-1">
              Vehicle Assistant Disclaimer
            </p>
            <p>
              The interactive vehicle assistant provides general information based on
              the symptoms you select. It cannot diagnose your vehicle, confirm that a
              vehicle is safe to drive, or replace a physical inspection by a mechanic.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 text-xs text-[#9EA5B0]">
          <p className="tabular-nums">
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex flex-col items-start sm:items-end gap-1">
            <p>
              {BUSINESS.serviceAreasLabel}, {BUSINESS.region}
            </p>
            <p>
              Product of{' '}
              <a
                href="https://rexusdigital.co.za"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D0D4DC] hover:text-[#FFD200] underline underline-offset-2 transition-colors"
              >
                Rexus Digital
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
