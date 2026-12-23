import { MapPin } from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS } from '../config/business';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ServiceAreaSection() {
  const areaMessage =
    'Hi Shaun, I found Shonelanga Auto Repair online and would like to enquire about your service area for my vehicle.';

  return (
    <section
      id="service-area"
      aria-labelledby="service-area-heading"
      className="w-full bg-[#101114] text-white py-16 sm:py-24 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text Column */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFD200] mb-3">
              Service Areas
            </p>
            <h2
              id="service-area-heading"
              className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.02] text-balance"
            >
              Serving Empangeni &amp; Richards Bay
            </h2>
            <p className="mt-4 text-base text-[#B8BDC5] leading-relaxed">
              Supporting local vehicle owners across {BUSINESS.serviceAreasLabel} in{' '}
              {BUSINESS.region}, {BUSINESS.country}. Reach out on WhatsApp to discuss
              your vehicle and arrange next steps.
            </p>

            {/* Clean unboxed location list */}
            <dl className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
              <div>
                <dt className="text-[#9EA5B0] text-xs mb-0.5">Area</dt>
                <dd className="text-white font-medium">Empangeni</dd>
              </div>
              <div>
                <dt className="text-[#9EA5B0] text-xs mb-0.5">Area</dt>
                <dd className="text-white font-medium">Richards Bay</dd>
              </div>
              <div>
                <dt className="text-[#9EA5B0] text-xs mb-0.5">Province</dt>
                <dd className="text-white font-medium">{BUSINESS.region}</dd>
              </div>
              <div>
                <dt className="text-[#9EA5B0] text-xs mb-0.5">Country</dt>
                <dd className="text-white font-medium">{BUSINESS.country}</dd>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl(areaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#FFD200] hover:bg-[#ffe047] text-[#101114] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors min-h-[48px] sm:whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Enquire About Your Area</span>
              </a>
            </div>
          </div>

          {/* Tasteful Schematic Regional Graphic (no invented street address or fake pin) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-xl bg-[#1C1E22] border border-white/10 p-5 sm:p-8 overflow-hidden">
              <svg
                viewBox="0 0 640 340"
                role="img"
                aria-label="Schematic regional illustration showing Empangeni and Richards Bay along the KwaZulu-Natal coast of South Africa"
                className="w-full h-auto block"
              >
                {/* Background subtle grid */}
                <g stroke="rgba(255,255,255,0.045)" strokeWidth="1">
                  <line x1="0" y1="68" x2="640" y2="68" />
                  <line x1="0" y1="136" x2="640" y2="136" />
                  <line x1="0" y1="204" x2="640" y2="204" />
                  <line x1="0" y1="272" x2="640" y2="272" />
                  <line x1="128" y1="0" x2="128" y2="340" />
                  <line x1="256" y1="0" x2="256" y2="340" />
                  <line x1="384" y1="0" x2="384" y2="340" />
                  <line x1="512" y1="0" x2="512" y2="340" />
                </g>

                {/* Abstract Coastal Water Shape (Indian Ocean, East) */}
                <path
                  d="M462 0
                     C456 54 470 96 458 148
                     C446 202 426 244 410 340
                     L640 340 L640 0 Z"
                  fill="#14181F"
                />
                {/* Subtle coastline highlight */}
                <path
                  d="M462 0
                     C456 54 470 96 458 148
                     C446 202 426 244 410 340"
                  fill="none"
                  stroke="rgba(255,210,0,0.28)"
                  strokeWidth="1.5"
                />

                {/* Topographic inland contour arcs */}
                <path
                  d="M0 92 C120 112 184 72 280 96 C360 116 408 88 456 108"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
                <path
                  d="M0 248 C134 220 206 270 302 246 C364 230 398 242 426 254"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />

                {/* Schematic connecting corridor (conceptual only) */}
                <path
                  d="M214 152 Q314 164 402 192"
                  fill="none"
                  stroke="rgba(255,210,0,0.6)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />

                {/* Empangeni Marker (conceptual area label) */}
                <g transform="translate(214 152)">
                  <circle r="28" fill="rgba(255,210,0,0.08)" stroke="rgba(255,210,0,0.3)" strokeWidth="1" />
                  <circle r="7" fill="#FFD200" />
                  <text
                    x="-10"
                    y="-22"
                    textAnchor="end"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="700"
                    fontFamily="Barlow Condensed, sans-serif"
                    letterSpacing="0.04em"
                  >
                    EMPANGENI
                  </text>
                </g>

                {/* Richards Bay Marker (conceptual area label) */}
                <g transform="translate(402 192)">
                  <circle r="28" fill="rgba(255,210,0,0.08)" stroke="rgba(255,210,0,0.3)" strokeWidth="1" />
                  <circle r="7" fill="#FFD200" />
                  <text
                    x="0"
                    y="48"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="700"
                    fontFamily="Barlow Condensed, sans-serif"
                    letterSpacing="0.04em"
                  >
                    RICHARDS BAY
                  </text>
                </g>

                {/* Region Label */}
                <text
                  x="28"
                  y="36"
                  fill="#B8BDC5"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                  letterSpacing="0.14em"
                >
                  KWAZULU-NATAL · SOUTH AFRICA
                </text>

                {/* Ocean label */}
                <text
                  x="546"
                  y="168"
                  textAnchor="middle"
                  fill="rgba(184,189,197,0.45)"
                  fontSize="11"
                  fontWeight="500"
                  fontFamily="Inter, sans-serif"
                  letterSpacing="0.18em"
                >
                  INDIAN OCEAN
                </text>
              </svg>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-[#B8BDC5]">
                <MapPin className="w-4 h-4 text-[#FFD200] shrink-0" aria-hidden="true" />
                <span>
                  Schematic regional overview only — not a workshop street address.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
