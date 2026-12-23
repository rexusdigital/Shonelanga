import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CommonProblemsSection } from './components/CommonProblemsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileFloatingWhatsApp } from './components/MobileFloatingWhatsApp';
import { QuoteFormSection } from './components/QuoteFormSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { ServicesSection } from './components/ServicesSection';
import {
  type QuotePrefillPayload,
  VehicleAssistant,
} from './components/VehicleAssistant';
import type { ProblemCategoryId } from './data/vehicleAssistant';

export default function App() {
  const [externalCategory, setExternalCategory] = useState<{
    id: ProblemCategoryId;
    nonce: number;
  } | null>(null);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefillPayload | null>(null);

  const handleExploreProblem = useCallback((categoryId: ProblemCategoryId) => {
    setExternalCategory({ id: categoryId, nonce: Date.now() });
    const target = document.getElementById('vehicle-assistant');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleContinueToQuote = useCallback((payload: QuotePrefillPayload) => {
    setQuotePrefill(payload);
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#101114] text-white overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#FFD200] focus:text-[#101114] focus:px-4 focus:py-2 focus:rounded-md focus:font-semibold"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          <Hero />
          <ServicesSection />
          <VehicleAssistant
            externalCategory={externalCategory}
            onContinueToQuote={handleContinueToQuote}
          />
          <CommonProblemsSection onSelectProblem={handleExploreProblem} />
          <AboutSection />
          <ServiceAreaSection />
          <QuoteFormSection prefill={quotePrefill} />
          <FaqSection />
        </main>

        <Footer />
        <MobileFloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
