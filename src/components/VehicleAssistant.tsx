import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Flame,
  Info,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { buildWhatsAppUrl, BUSINESS } from '../config/business';
import {
  buildAssistantWhatsAppMessage,
  evaluateSymptoms,
  PROBLEM_CATEGORIES,
  type ProblemCategoryId,
  type VehicleDetailsInput,
} from '../data/vehicleAssistant';
import { VehicleIllustration } from './VehicleIllustration';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface QuotePrefillPayload {
  make: string;
  model: string;
  year: string;
  mileage: string;
  service: string;
  description: string;
  nonce: number;
}

const CATEGORY_TO_SERVICE: Record<ProblemCategoryId, string> = {
  starting: 'Mechanical repairs',
  'engine-performance': 'Mechanical repairs',
  braking: 'Brake repairs',
  suspension: 'Suspension repairs',
  servicing: 'Engine servicing',
  overheating: 'Mechanical repairs',
  'warning-lights': 'Not sure',
  other: 'Not sure',
};

interface VehicleAssistantProps {
  externalCategory: { id: ProblemCategoryId; nonce: number } | null;
  onContinueToQuote: (payload: QuotePrefillPayload) => void;
}

type StepNumber = 1 | 2 | 3 | 4;

const STEP_LABELS: { step: StepNumber; label: string }[] = [
  { step: 1, label: 'Problem' },
  { step: 2, label: 'Details' },
  { step: 3, label: 'Vehicle' },
  { step: 4, label: 'Results' },
];

const EMPTY_VEHICLE: VehicleDetailsInput = {
  make: '',
  model: '',
  year: '',
  mileage: '',
};

export function VehicleAssistant({
  externalCategory,
  onContinueToQuote,
}: VehicleAssistantProps) {
  const [step, setStep] = useState<StepNumber>(1);
  const [selectedCategoryId, setSelectedCategoryId] = useState<ProblemCategoryId | null>(null);
  const [selectedSymptomIds, setSelectedSymptomIds] = useState<string[]>([]);
  const [smokeOrFireSuspected, setSmokeOrFireSuspected] = useState(false);
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [vehicle, setVehicle] = useState<VehicleDetailsInput>(EMPTY_VEHICLE);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copyTimerRef = useRef<number | null>(null);
  const copyFallbackRef = useRef<HTMLTextAreaElement>(null);
  const panelTopRef = useRef<HTMLDivElement>(null);
  const selectedCategoryIdRef = useRef<ProblemCategoryId | null>(null);

  useEffect(() => {
    selectedCategoryIdRef.current = selectedCategoryId;
  }, [selectedCategoryId]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const selectedCategory = useMemo(
    () => PROBLEM_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? null,
    [selectedCategoryId],
  );

  // Sync external selection when user clicks a card in "Sound familiar?"
  // Preserve already selected symptoms and emergency flag when re-opening the same category.
  useEffect(() => {
    if (!externalCategory) return;
    if (externalCategory.id !== selectedCategoryIdRef.current) {
      setSelectedSymptomIds([]);
      setSmokeOrFireSuspected(false);
    }
    setSelectedCategoryId(externalCategory.id);
    setCopyStatus('idle');
    setStep(2);
  }, [externalCategory]);

  const scrollPanelIntoView = () => {
    panelTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChooseCategory = (categoryId: ProblemCategoryId) => {
    if (categoryId !== selectedCategoryId) {
      setSelectedSymptomIds([]);
      setSmokeOrFireSuspected(false);
    }
    setSelectedCategoryId(categoryId);
    setCopyStatus('idle');
    setStep(2);
    scrollPanelIntoView();
  };

  const toggleSymptom = (symptomId: string, allowMultiple: boolean) => {
    setSelectedSymptomIds((prev) => {
      if (!allowMultiple) {
        return prev.includes(symptomId) ? [] : [symptomId];
      }
      return prev.includes(symptomId)
        ? prev.filter((id) => id !== symptomId)
        : [...prev, symptomId];
    });
  };

  const handleReset = () => {
    setStep(1);
    setSelectedCategoryId(null);
    setSelectedSymptomIds([]);
    setSmokeOrFireSuspected(false);
    setAdditionalInfo('');
    setVehicle(EMPTY_VEHICLE);
    setCopyStatus('idle');
    scrollPanelIntoView();
  };

  const evaluation = useMemo(() => {
    if (!selectedCategoryId) return null;
    return evaluateSymptoms(selectedCategoryId, selectedSymptomIds, smokeOrFireSuspected);
  }, [selectedCategoryId, selectedSymptomIds, smokeOrFireSuspected]);

  const whatsappMessage = useMemo(() => {
    if (!selectedCategoryId || !evaluation) return '';
    return buildAssistantWhatsAppMessage({
      categoryId: selectedCategoryId,
      selectedSymptomLabels: evaluation.selectedSymptomLabels,
      smokeOrFireSuspected,
      additionalInfo,
      vehicle,
    });
  }, [selectedCategoryId, evaluation, smokeOrFireSuspected, additionalInfo, vehicle]);

  const handleCopyMessage = async () => {
    if (!whatsappMessage) return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(whatsappMessage);
      setCopyStatus('copied');
      copyTimerRef.current = window.setTimeout(() => setCopyStatus('idle'), 2600);
    } catch {
      setCopyStatus('failed');
      window.setTimeout(() => {
        copyFallbackRef.current?.focus();
        copyFallbackRef.current?.select();
      }, 0);
    }
  };

  return (
    <section
      id="vehicle-assistant"
      aria-labelledby="assistant-heading"
      className="w-full bg-[#101114] text-white py-16 sm:py-24 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFD200] mb-3">
            Interactive Vehicle Assistant
          </p>
          <h2
            id="assistant-heading"
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.02] text-balance"
          >
            What&apos;s wrong with my car?
          </h2>
          <p className="mt-4 text-base text-[#B8BDC5] leading-relaxed">
            Tell us what you&apos;re experiencing and explore possible causes before
            contacting your mechanic.
          </p>
        </div>

        {/* Prominent Disclaimer Banner (clean hairline border, explicit icon + text) */}
        <div
          role="note"
          className="mb-8 rounded-lg bg-[#1C1E22] border border-white/15 px-4 sm:px-5 py-4 flex items-start gap-3"
        >
          <Info className="w-5 h-5 text-[#FFD200] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#D0D4DC] leading-relaxed">
            This assistant provides general information based on the symptoms you select.
            It cannot diagnose your vehicle or confirm that it is safe to drive. A
            physical inspection may be required.
          </p>
        </div>

        {/* Main Interactive Dashboard */}
        <div
          ref={panelTopRef}
          className="scroll-mt-[96px] rounded-xl bg-[#1C1E22] border border-white/10 p-5 sm:p-8"
        >
          {/* Interactive Vehicle Cutaway Diagram */}
          <VehicleIllustration
            activeZone={selectedCategory?.zone ?? 'general'}
            onSelectCategory={handleChooseCategory}
          />

          {/* Step Progress Bar */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <nav aria-label="Vehicle assistant steps" className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {STEP_LABELS.map(({ step: num, label }) => {
                const isCurrent = step === num;
                const isComplete = step > num;
                const canNavigate =
                  num === 1 ||
                  (num >= 2 && selectedCategoryId !== null);

                return (
                  <button
                    key={num}
                    type="button"
                    disabled={!canNavigate}
                    onClick={() => canNavigate && setStep(num)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`flex items-center justify-start gap-2 px-3 sm:px-4 py-2.5 rounded-md border text-xs sm:text-sm font-medium transition-colors min-h-[44px] min-w-0 ${
                      isCurrent
                        ? 'bg-[#FFD200] text-[#101114] border-[#FFD200] font-semibold'
                        : isComplete
                          ? 'bg-[#25282D] text-white border-[#FFD200]/50 hover:border-[#FFD200]'
                          : canNavigate
                            ? 'bg-[#101114] text-[#B8BDC5] border-white/10 hover:text-white'
                            : 'bg-[#101114]/60 text-[#6F7682] border-white/5 cursor-not-allowed'
                    }`}
                  >
                    <span className="tabular-nums font-semibold shrink-0">
                      {isComplete ? <Check className="w-4 h-4" aria-hidden="true" /> : `0${num}`}
                    </span>
                    <span className="whitespace-nowrap">{label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Step Content */}
          <div className="mt-7">
            <AnimatePresence mode="wait">
              {/* STEP 01 — SELECT A PROBLEM */}
              {step === 1 ? (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-5">
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      01. Select a problem
                    </h3>
                    <p className="mt-1 text-sm text-[#B8BDC5]">
                      Choose the option that best matches what you are noticing.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
                    {PROBLEM_CATEGORIES.map((category) => {
                      const active = selectedCategoryId === category.id;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => handleChooseCategory(category.id)}
                          aria-pressed={active}
                          className={`w-full h-full min-w-0 text-left flex flex-col justify-between p-5 rounded-lg border transition-colors duration-150 min-h-[136px] break-words whitespace-normal overflow-visible ${
                            active
                              ? 'bg-[#25282D] border-[#FFD200] text-white'
                              : 'bg-[#101114] border-white/10 hover:border-[#FFD200]/70 hover:bg-[#25282D]/70 text-white'
                          }`}
                        >
                          <div className="min-w-0 w-full">
                            <span className="block text-xs font-medium text-[#FFD200] mb-1.5 leading-snug">
                              {category.shortLabel}
                            </span>
                            <span className="block font-semibold text-[15px] sm:text-base text-white leading-snug">
                              {category.label}
                            </span>
                          </div>
                          <span className="mt-3 block text-xs sm:text-[13px] text-[#B8BDC5] leading-relaxed">
                            {category.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}

              {/* STEP 02 — ADD MORE DETAIL */}
              {step === 2 && selectedCategory ? (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                        02. Add more detail
                      </h3>
                      <p className="mt-1 text-sm text-[#B8BDC5]">
                        Selected problem:{' '}
                        <span className="text-white font-medium">{selectedCategory.label}</span>
                        {selectedCategory.allowMultiple
                          ? ' · Select all symptoms that apply.'
                          : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFD200] hover:text-white transition-colors self-start min-h-[40px]"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Change problem</span>
                    </button>
                  </div>

                  {/* Symptom Check Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedCategory.symptoms.map((symptom) => {
                      const checked = selectedSymptomIds.includes(symptom.id);
                      const isCritical = symptom.severity === 'critical';

                      return (
                        <button
                          key={symptom.id}
                          type="button"
                          onClick={() =>
                            toggleSymptom(symptom.id, selectedCategory.allowMultiple)
                          }
                          aria-pressed={checked}
                          className={`flex items-start gap-3 text-left p-4 rounded-lg border transition-colors min-h-[56px] ${
                            checked
                              ? isCritical
                                ? 'bg-[#3A1E1E] border-[#F87171] text-white'
                                : 'bg-[#25282D] border-[#FFD200] text-white'
                              : 'bg-[#101114] border-white/10 hover:border-white/30 text-[#E6E8EC]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-5 h-5 rounded shrink-0 flex items-center justify-center border ${
                              checked
                                ? isCritical
                                  ? 'bg-[#EF4444] border-[#EF4444] text-white'
                                  : 'bg-[#FFD200] border-[#FFD200] text-[#101114]'
                                : 'border-white/30 bg-transparent'
                            }`}
                          >
                            {checked ? <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" /> : null}
                          </span>
                          <span className="flex-1 text-sm font-medium leading-snug">
                            {symptom.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Emergency Safety Override Toggle */}
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setSmokeOrFireSuspected((prev) => !prev)}
                      aria-pressed={smokeOrFireSuspected}
                      className={`w-full flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-left p-4 rounded-lg border transition-colors min-h-[52px] min-w-0 whitespace-normal ${
                        smokeOrFireSuspected
                          ? 'bg-[#451A1A] border-[#F87171] text-white'
                          : 'bg-[#101114] border-white/10 hover:border-[#F87171]/60 text-[#D0D4DC]'
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                        <Flame
                          className={`w-5 h-5 shrink-0 mt-0.5 sm:mt-0 ${
                            smokeOrFireSuspected ? 'text-[#FCA5A5]' : 'text-[#F87171]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium leading-snug break-words">
                          I can see smoke, strong burning smells or suspect a fire
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-[#FFD200] sm:text-current pl-8 sm:pl-0 shrink-0">
                        {smokeOrFireSuspected ? 'Selected' : 'Select if applicable'}
                      </span>
                    </button>
                  </div>

                  {/* Optional Notes */}
                  <div className="mt-5">
                    <label
                      htmlFor="assistant-additional-info"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Additional information{' '}
                      <span className="text-[#B8BDC5] font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="assistant-additional-info"
                      rows={3}
                      value={additionalInfo}
                      onChange={(e) => setAdditionalInfo(e.target.value)}
                      placeholder="For example: The noise seems to come from the front left when driving over speed bumps."
                      className="w-full rounded-lg bg-[#101114] border border-white/15 focus:border-[#FFD200] px-4 py-3 text-sm text-white placeholder:text-[#7E8591] focus:outline-none"
                    />
                  </div>

                  <div className="mt-6 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-white/15 text-sm font-medium text-[#D0D4DC] hover:text-white hover:border-white/35 transition-colors min-h-[46px]"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setStep(3);
                        scrollPanelIntoView();
                      }}
                      className="inline-flex items-center justify-center gap-2 bg-[#FFD200] hover:bg-[#ffe047] text-[#101114] font-semibold text-sm px-6 py-3 rounded-md transition-colors min-h-[46px]"
                    >
                      <span>Continue to Vehicle Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              ) : null}

              {/* STEP 03 — VEHICLE DETAILS (OPTIONAL) */}
              {step === 3 && selectedCategory ? (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-5">
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      03. Vehicle details
                    </h3>
                    <p className="mt-1 text-sm text-[#B8BDC5]">
                      All fields below are optional. Adding them helps prepare a clearer
                      WhatsApp message for Shaun.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="assistant-make"
                        className="block text-sm font-medium text-white mb-1.5"
                      >
                        Vehicle make
                      </label>
                      <input
                        id="assistant-make"
                        type="text"
                        value={vehicle.make}
                        onChange={(e) => setVehicle((v) => ({ ...v, make: e.target.value }))}
                        placeholder="e.g. Toyota"
                        className="w-full rounded-lg bg-[#101114] border border-white/15 focus:border-[#FFD200] px-4 py-3 text-sm text-white placeholder:text-[#7E8591] focus:outline-none min-h-[46px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="assistant-model"
                        className="block text-sm font-medium text-white mb-1.5"
                      >
                        Vehicle model
                      </label>
                      <input
                        id="assistant-model"
                        type="text"
                        value={vehicle.model}
                        onChange={(e) => setVehicle((v) => ({ ...v, model: e.target.value }))}
                        placeholder="e.g. Corolla"
                        className="w-full rounded-lg bg-[#101114] border border-white/15 focus:border-[#FFD200] px-4 py-3 text-sm text-white placeholder:text-[#7E8591] focus:outline-none min-h-[46px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="assistant-year"
                        className="block text-sm font-medium text-white mb-1.5"
                      >
                        Year
                      </label>
                      <input
                        id="assistant-year"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={vehicle.year}
                        onChange={(e) =>
                          setVehicle((v) => ({
                            ...v,
                            year: e.target.value.replace(/[^\d]/g, ''),
                          }))
                        }
                        placeholder="e.g. 2017"
                        className="w-full rounded-lg bg-[#101114] border border-white/15 focus:border-[#FFD200] px-4 py-3 text-sm text-white placeholder:text-[#7E8591] focus:outline-none tabular-nums min-h-[46px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="assistant-mileage"
                        className="block text-sm font-medium text-white mb-1.5"
                      >
                        Approximate mileage (km)
                      </label>
                      <input
                        id="assistant-mileage"
                        type="text"
                        inputMode="numeric"
                        value={vehicle.mileage}
                        onChange={(e) =>
                          setVehicle((v) => ({
                            ...v,
                            mileage: e.target.value.replace(/[^\d]/g, ''),
                          }))
                        }
                        placeholder="e.g. 145000"
                        className="w-full rounded-lg bg-[#101114] border border-white/15 focus:border-[#FFD200] px-4 py-3 text-sm text-white placeholder:text-[#7E8591] focus:outline-none tabular-nums min-h-[46px]"
                      />
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-[#B8BDC5]">
                    Details entered here stay temporarily in your browser and are never
                    stored on a server or in local storage.
                  </p>

                  <div className="mt-6 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-white/15 text-sm font-medium text-[#D0D4DC] hover:text-white hover:border-white/35 transition-colors min-h-[46px]"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Back to Symptoms</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setStep(4);
                        scrollPanelIntoView();
                      }}
                      className="inline-flex items-center justify-center gap-2 bg-[#FFD200] hover:bg-[#ffe047] text-[#101114] font-semibold text-sm px-6 py-3 rounded-md transition-colors min-h-[46px]"
                    >
                      <span>View Possible Causes</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              ) : null}

              {/* STEP 04 — ORGANISED RESULTS CARD */}
              {step === 4 && selectedCategory && evaluation ? (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Safety Priority Override Banner */}
                  {evaluation.severity === 'emergency' ||
                  evaluation.severity === 'critical' ||
                  evaluation.severity === 'caution' ? (
                    <div
                      role="alert"
                      className={`mb-6 rounded-lg border p-4 sm:p-5 flex items-start gap-3.5 ${
                        evaluation.severity === 'emergency' ||
                        evaluation.severity === 'critical'
                          ? 'bg-[#3A1919] border-[#F87171]'
                          : 'bg-[#2E2712] border-[#FFD200]'
                      }`}
                    >
                      {evaluation.severity === 'emergency' ? (
                        <Flame className="w-6 h-6 text-[#FCA5A5] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : evaluation.severity === 'critical' ? (
                        <ShieldAlert className="w-6 h-6 text-[#FCA5A5] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-6 h-6 text-[#FFD200] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-1 text-white/90">
                          {evaluation.severity === 'emergency'
                            ? 'Emergency Safety Notice'
                            : evaluation.severity === 'critical'
                              ? 'High-Priority Safety Guidance'
                              : 'Caution'}
                        </p>
                        <h4 className="font-semibold text-base text-white">
                          {evaluation.safetyBannerTitle}
                        </h4>
                        <p className="mt-1.5 text-sm text-[#F1F3F5] leading-relaxed">
                          {evaluation.safetyBannerGuidance}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <div className="mb-6">
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      {evaluation.headline}
                    </h3>
                    <p className="mt-1 text-sm text-[#B8BDC5]">
                      General information only — not a confirmed diagnosis.
                    </p>
                  </div>

                  {/* Structured Result Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {/* 1. Symptoms Selected */}
                    <div className="rounded-lg bg-[#101114] border border-white/10 p-5">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD200] mb-3">
                        1. Symptoms Selected
                      </h4>
                      <p className="text-sm font-semibold text-white mb-2">
                        {selectedCategory.label}
                      </p>
                      <ul className="space-y-1.5 text-sm text-[#D0D4DC] list-disc list-inside">
                        {evaluation.selectedSymptomLabels.map((label) => (
                          <li key={label}>{label}</li>
                        ))}
                      </ul>
                      {additionalInfo.trim() ? (
                        <div className="mt-3 pt-3 border-t border-white/10">
                          <p className="text-xs text-[#B8BDC5] mb-1">Additional notes:</p>
                          <p className="text-sm text-white">{additionalInfo.trim()}</p>
                        </div>
                      ) : null}
                    </div>

                    {/* 2. Possible Causes */}
                    <div className="rounded-lg bg-[#101114] border border-white/10 p-5">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD200] mb-3">
                        2. Possible Causes
                      </h4>
                      <ul className="space-y-2 text-sm text-[#D0D4DC] list-disc list-inside">
                        {evaluation.possibleCauses.map((cause) => (
                          <li key={cause} className="leading-relaxed">
                            {cause}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 pt-3 border-t border-white/10 text-xs text-[#B8BDC5]">
                        These are possibilities only. A physical inspection is needed to
                        identify the exact cause.
                      </p>
                    </div>

                    {/* 3. Recommended Next Action */}
                    <div className="rounded-lg bg-[#101114] border border-white/10 p-5">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD200] mb-2.5">
                        3. Recommended Next Action
                      </h4>
                      <p className="text-sm text-[#E6E8EC] leading-relaxed">
                        {evaluation.recommendedNextAction}
                      </p>
                    </div>

                    {/* 4. Precautionary Guidance */}
                    <div className="rounded-lg bg-[#101114] border border-white/10 p-5">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD200] mb-2.5">
                        4. Precautionary Guidance
                      </h4>
                      <p className="text-sm text-[#E6E8EC] leading-relaxed">
                        {evaluation.precautionaryGuidance}
                      </p>
                    </div>
                  </div>

                  {/* 5. Contact Shaun on WhatsApp + Prepared Message Preview */}
                  <div className="mt-6 rounded-lg bg-[#25282D] border border-white/10 p-5">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD200] mb-2">
                      5. Contact {BUSINESS.ownerFirstName} on WhatsApp
                    </h4>
                    <p className="text-sm text-[#D0D4DC] leading-relaxed mb-4">
                      Selecting the button below opens WhatsApp with your summary
                      prefilled so you can review it before sending. Nothing is sent
                      automatically.
                    </p>

                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#101114] font-semibold text-sm px-6 py-3 rounded-md transition-colors min-h-[46px]"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Send Results to {BUSINESS.ownerFirstName}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          const summaryParts = [
                            `Problem: ${selectedCategory.label}.`,
                            evaluation.selectedSymptomLabels.length > 0
                              ? `Symptoms: ${evaluation.selectedSymptomLabels.join(', ')}.`
                              : '',
                            additionalInfo.trim() ? additionalInfo.trim() : '',
                          ].filter(Boolean);

                          onContinueToQuote({
                            make: vehicle.make,
                            model: vehicle.model,
                            year: vehicle.year,
                            mileage: vehicle.mileage,
                            service: CATEGORY_TO_SERVICE[selectedCategory.id],
                            description: summaryParts.join(' '),
                            nonce: Date.now(),
                          });
                        }}
                        className="inline-flex items-center justify-center gap-2 bg-[#FFD200] hover:bg-[#ffe047] text-[#101114] font-semibold text-sm px-5 py-3 rounded-md transition-colors min-h-[46px]"
                      >
                        <span>Continue to Quotation Form</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center justify-center gap-2 bg-[#101114] hover:bg-[#1C1E22] text-white border border-white/20 font-medium text-sm px-4 py-3 rounded-md transition-colors min-h-[46px]"
                      >
                        {copyStatus === 'copied' ? (
                          <>
                            <Check className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                            <span>Message copied</span>
                          </>
                        ) : copyStatus === 'failed' ? (
                          <>
                            <AlertTriangle className="w-4 h-4 text-[#FFD200]" aria-hidden="true" />
                            <span>Select message below</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copy message</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#FFD200] hover:text-white px-4 py-3 transition-colors min-h-[46px]"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Change Symptoms</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#B8BDC5] hover:text-white px-4 py-3 transition-colors min-h-[46px]"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        <span>Start Again</span>
                      </button>
                    </div>

                    {copyStatus === 'failed' ? (
                      <div
                        role="alert"
                        className="mt-4 rounded-lg bg-[#101114] border border-[#FFD200]/50 p-4"
                      >
                        <p className="text-xs font-medium text-[#FFD200] mb-2">
                          Automatic copy isn&apos;t available in this browser. Press and hold
                          or select the text below to copy your WhatsApp message manually.
                        </p>
                        <label htmlFor="assistant-copy-fallback" className="sr-only">
                          Drafted WhatsApp message
                        </label>
                        <textarea
                          id="assistant-copy-fallback"
                          ref={copyFallbackRef}
                          readOnly
                          rows={6}
                          value={whatsappMessage}
                          onFocus={(e) => e.currentTarget.select()}
                          className="w-full rounded-md bg-[#1C1E22] border border-white/15 px-3 py-2.5 text-xs text-white leading-relaxed focus:outline-none focus:border-[#FFD200]"
                        />
                      </div>
                    ) : null}

                    <p className="mt-4 text-xs text-[#B8BDC5]">
                      If WhatsApp does not open on your device, copy the message above
                      and send it to{' '}
                      <span className="text-white font-medium tabular-nums">
                        {BUSINESS.whatsappDisplay}
                      </span>{' '}
                      ({BUSINESS.whatsappInternational}).
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
