import { ArrowRight, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';
import { BRAND_ASSETS, BUSINESS } from '../config/business';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[700px] flex items-center bg-[#101114] overflow-hidden"
    >
      {/* Background Automotive Photography */}
      <div className="absolute inset-0">
        <SafeImage
          src={BRAND_ASSETS.images.heroWorkshop.src}
          srcSet={BRAND_ASSETS.images.heroWorkshop.srcSet}
          sizes="100vw"
          width={BRAND_ASSETS.images.heroWorkshop.width}
          height={BRAND_ASSETS.images.heroWorkshop.height}
          alt="Modern dark sedan with bonnet open revealing the engine bay inside a clean automotive workshop"
          loading="eager"
          fetchPriority="high"
          fallbackLabel={BUSINESS.name}
          className="w-full h-full object-cover object-[72%_center] sm:object-[68%_center] lg:object-center"
        />
        {/* Measured contrast scrims ensuring WCAG AA text contrast on left & mobile */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101114]/95 via-[#101114]/82 to-[#101114]/35 sm:via-[#101114]/72 sm:to-[#101114]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101114] via-transparent to-[#101114]/45"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl lg:max-w-2xl"
        >
          <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFD200] mb-4">
            Empangeni &amp; Richards Bay
          </p>

          <h1 className="font-display font-extrabold text-white text-[52px] sm:text-[68px] lg:text-[84px] leading-[0.95] tracking-tight text-balance">
            Your car.
            <br />
            <span className="italic text-[#FFD200]">Our expertise.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#D0D4DC] leading-relaxed max-w-[52ch]">
            Mechanical repairs, brake repairs, suspension work and engine servicing for
            vehicle owners in Empangeni and Richards Bay.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-[#FFD200] hover:bg-[#ffe047] text-[#101114] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors duration-150 min-h-[48px] sm:whitespace-nowrap shrink-0"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#vehicle-assistant"
              className="inline-flex items-center justify-center gap-2 bg-[#1C1E22]/90 hover:bg-[#25282D] text-white border border-white/25 hover:border-[#FFD200]/70 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors duration-150 min-h-[48px] sm:whitespace-nowrap shrink-0"
            >
              <Stethoscope className="w-4 h-4 text-[#FFD200] shrink-0" aria-hidden="true" />
              <span>What&apos;s Wrong With My Car?</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
