import { Disc, Droplets, Gauge, Wrench } from 'lucide-react';
import { buildWhatsAppUrl, CORE_SERVICES, type ServiceItem } from '../config/business';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const props = { className: 'w-5 h-5 text-[#FFD200]', 'aria-hidden': true as const };
  switch (name) {
    case 'wrench':
      return <Wrench {...props} />;
    case 'disc':
      return <Disc {...props} />;
    case 'gauge':
      return <Gauge {...props} />;
    case 'droplets':
      return <Droplets {...props} />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-[#1C1E22] py-16 sm:py-24 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFD200] mb-3">
            Core Services
          </p>
          <h2
            id="services-heading"
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.02] text-balance"
          >
            How can we help?
          </h2>
          <p className="mt-4 text-base text-[#B8BDC5] leading-relaxed">
            From routine servicing to unexpected mechanical problems, get the assistance
            your vehicle needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col bg-[#25282D] rounded-lg overflow-hidden border border-white/10 hover:border-[#FFD200]/70 transition-colors duration-200"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101114]">
                <SafeImage
                  src={service.image.src}
                  srcSet={service.image.srcSet}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  width={service.image.width}
                  height={service.image.height}
                  alt={service.imageAlt}
                  loading="lazy"
                  fallbackLabel={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#25282D]/90 to-transparent"
                />
              </div>

              <div className="flex flex-col flex-1 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#101114] border border-white/10">
                    <ServiceIcon name={service.iconName} />
                  </span>
                  <span className="font-display font-bold text-lg text-[#B8BDC5]/70 tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-2xl text-white tracking-tight leading-tight">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#B8BDC5] leading-relaxed flex-1">
                  {service.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn w-full inline-flex items-center justify-center gap-2 bg-[#101114] hover:bg-[#25D366] text-white hover:text-[#101114] border border-white/15 hover:border-[#25D366] font-semibold text-sm px-4 py-2.5 rounded-md transition-colors duration-150 min-h-[44px]"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover/btn:text-[#101114] transition-colors" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
