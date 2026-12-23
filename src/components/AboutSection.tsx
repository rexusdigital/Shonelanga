import { BRAND_ASSETS, buildWhatsAppUrl, BUSINESS } from '../config/business';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function AboutSection() {
  const whatsappHref = buildWhatsAppUrl(
    'Hi Shaun, I found Shonelanga Auto Repair online and would like to chat about my vehicle.',
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full bg-[#1C1E22] text-white py-16 sm:py-24 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Workbench Image */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative w-full aspect-[3/2] lg:aspect-auto lg:h-full min-h-[260px] rounded-xl overflow-hidden bg-[#101114] border border-white/10">
              <SafeImage
                src={BRAND_ASSETS.images.workshopDetail.src}
                srcSet={BRAND_ASSETS.images.workshopDetail.srcSet}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={BRAND_ASSETS.images.workshopDetail.width}
                height={BRAND_ASSETS.images.workshopDetail.height}
                alt="Automotive workshop tools including chrome sockets, torque wrenches, spanners and an engine component on a clean dark workbench"
                loading="lazy"
                fallbackLabel={BUSINESS.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#9EA5B0]">
              Illustrative automotive workbench photography.
            </p>
          </div>

          {/* Authentic Personal Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFD200] mb-3">
              About {BUSINESS.name}
            </p>
            <h2
              id="about-heading"
              className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.02] text-balance"
            >
              {BUSINESS.tagline}
            </h2>

            <div className="mt-6 space-y-4 text-base text-[#D0D4DC] leading-relaxed max-w-[56ch]">
              <p>
                I&apos;m {BUSINESS.ownerFirstName}, the person behind {BUSINESS.name}.
              </p>
              <p>
                I help vehicle owners in {BUSINESS.serviceAreasLabel} with mechanical
                repairs, braking problems, suspension issues and routine engine
                servicing.
              </p>
              <p>
                Whether you&apos;ve noticed an unusual noise or your vehicle is due for a
                service, you&apos;re welcome to get in touch and tell me what&apos;s
                happening.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#101114] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors min-h-[48px] sm:whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat with {BUSINESS.ownerFirstName}</span>
              </a>

              <div className="text-sm text-[#B8BDC5]">
                <span className="block text-white font-medium">{BUSINESS.owner}</span>
                <span className="tabular-nums">{BUSINESS.whatsappDisplay}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
