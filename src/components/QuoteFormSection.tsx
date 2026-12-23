import { type FormEvent, useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, Info, RotateCcw } from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS } from '../config/business';
import type { QuotePrefillPayload } from './VehicleAssistant';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FormValues {
  firstName: string;
  make: string;
  model: string;
  year: string;
  mileage: string;
  service: string;
  area: string;
  description: string;
}

interface FormErrors {
  firstName?: string;
  year?: string;
  service?: string;
  area?: string;
  description?: string;
}

const SERVICE_OPTIONS = [
  'Mechanical repairs',
  'Brake repairs',
  'Suspension repairs',
  'Engine servicing',
  'Not sure',
] as const;

const AREA_OPTIONS = ['Empangeni', 'Richards Bay', 'Other'] as const;

const INITIAL_VALUES: FormValues = {
  firstName: '',
  make: '',
  model: '',
  year: '',
  mileage: '',
  service: 'Mechanical repairs',
  area: 'Empangeni',
  description: '',
};

interface QuoteFormSectionProps {
  prefill: QuotePrefillPayload | null;
}

function buildQuoteMessage(values: FormValues): string {
  const lines: string[] = ['Hi Shaun, I would like to request a quotation.', ''];

  if (values.firstName.trim()) {
    lines.push(`Name: ${values.firstName.trim()}`);
  }

  const vehicle = [values.make.trim(), values.model.trim()].filter(Boolean).join(' ');
  if (vehicle) {
    lines.push(`Vehicle: ${vehicle}`);
  }
  if (values.year.trim()) {
    lines.push(`Year: ${values.year.trim()}`);
  }
  if (values.mileage.trim()) {
    const digits = values.mileage.replace(/[^\d]/g, '');
    const formatted = digits ? Number(digits).toLocaleString('en-ZA') : values.mileage.trim();
    lines.push(`Mileage: ${formatted} km`);
  }

  lines.push(`Location: ${values.area}`);
  lines.push(`Service: ${values.service}`);

  if (values.description.trim()) {
    lines.push(`Additional details: ${values.description.trim()}`);
  }

  lines.push('');
  lines.push('Please let me know what information you need.');

  return lines.join('\n');
}

export function QuoteFormSection({ prefill }: QuoteFormSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [copyNotice, setCopyNotice] = useState<string | null>(null);
  const [prefillMode, setPrefillMode] = useState<'replaced' | 'merged' | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const copyFallbackRef = useRef<HTMLTextAreaElement>(null);
  const valuesRef = useRef<FormValues>(values);

  useEffect(() => {
    valuesRef.current = values;
  }, [values]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Sync details passed in memory from the Interactive Vehicle Assistant
  useEffect(() => {
    if (!prefill) return;
    const prev = valuesRef.current;
    const existingDescription = prev.description.trim();
    const incomingDescription = prefill.description.trim();
    let nextDescription = prev.description;
    let mergedNotes = false;

    if (incomingDescription) {
      if (!existingDescription) {
        nextDescription = incomingDescription;
      } else if (!existingDescription.includes(incomingDescription)) {
        nextDescription = `${existingDescription}\n\n${incomingDescription}`;
        mergedNotes = true;
      }
    }

    setValues({
      ...prev,
      make: prefill.make || prev.make,
      model: prefill.model || prev.model,
      year: prefill.year || prev.year,
      mileage: prefill.mileage || prev.mileage,
      service: prefill.service || prev.service,
      description: nextDescription,
    });
    setPrefillMode(mergedNotes ? 'merged' : 'replaced');
    setErrors({});
    setPreparedMessage(null);
    setPreparedUrl(null);
    setCopyStatus('idle');
    setCopyNotice(null);
  }, [prefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.firstName.trim()) {
      next.firstName = 'Please enter your first name.';
    }
    if (values.year.trim()) {
      const yr = Number(values.year.trim());
      const currentYear = new Date().getFullYear() + 1;
      if (!/^\d{4}$/.test(values.year.trim()) || yr < 1950 || yr > currentYear) {
        next.year = `Please enter a valid 4-digit year (1950–${currentYear}).`;
      }
    }
    if (!values.service) {
      next.service = 'Please select a service.';
    }
    if (!values.area) {
      next.area = 'Please select your area.';
    }
    if (!values.description.trim()) {
      next.description = 'Please briefly describe what you need help with.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = buildQuoteMessage(values);
    const url = buildWhatsAppUrl(message);
    setPreparedMessage(message);
    setPreparedUrl(url);
    setCopyStatus('idle');
    setCopyNotice(null);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopy = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setCopyStatus('idle');
      setCopyNotice('Please complete the required fields above before copying your message.');
      return;
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    const textToCopy = buildQuoteMessage(values);
    setCopyNotice(null);
    setPreparedMessage(textToCopy);
    setPreparedUrl(buildWhatsAppUrl(textToCopy));

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(textToCopy);
      setCopyStatus('copied');
      copyTimerRef.current = window.setTimeout(() => setCopyStatus('idle'), 2600);
    } catch {
      setCopyStatus('failed');
      setCopyNotice(
        "Automatic copy isn't available in this browser. Select and copy your drafted message below.",
      );
      window.setTimeout(() => {
        copyFallbackRef.current?.focus();
        copyFallbackRef.current?.select();
      }, 0);
    }
  };

  const handleClear = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setPreparedMessage(null);
    setPreparedUrl(null);
    setPrefillMode(null);
    setCopyStatus('idle');
    setCopyNotice(null);
  };

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (copyNotice) {
      setCopyNotice(null);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[#F5F6F7] text-[#101114] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Intro & Direct WhatsApp */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#101114]/70 mb-3">
              Request a Quotation
            </p>
            <h2
              id="contact-heading"
              className="font-display font-extrabold text-3xl sm:text-5xl text-[#101114] tracking-tight leading-[1.02] text-balance"
            >
              Let&apos;s get your car sorted.
            </h2>
            <p className="mt-4 text-base text-[#3D424A] leading-relaxed">
              Tell {BUSINESS.ownerFirstName} a little about your vehicle and what you
              need help with.
            </p>

            <div className="mt-8 pt-6 border-t border-[#101114]/15 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#555B64] mb-1">
                  WhatsApp Direct
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-extrabold text-3xl text-[#101114] hover:underline tabular-nums inline-block"
                >
                  {BUSINESS.whatsappDisplay}
                </a>
                <p className="text-sm text-[#4D535C] tabular-nums">
                  {BUSINESS.whatsappInternational}
                </p>
              </div>

              <div className="rounded-lg bg-white border border-[#101114]/10 p-4 flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-[#101114] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#3D424A] leading-relaxed">
                  Submitting this form does not store your details on a server or send
                  anything automatically. WhatsApp will open with your drafted enquiry so
                  you can review and send it yourself.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl bg-white border border-[#101114]/10 p-5 sm:p-8"
            >
              {prefillMode ? (
                <div
                  role="note"
                  className="mb-5 rounded-lg bg-[#FFF8CC] border border-[#FFD200] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <p className="text-xs sm:text-sm font-medium text-[#101114]">
                    {prefillMode === 'merged'
                      ? 'Updated with details from the Vehicle Assistant. Your existing notes were kept.'
                      : 'Pre-filled from the Vehicle Assistant. Add your first name and area to prepare your WhatsApp enquiry.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101114] underline underline-offset-2 sm:whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear form</span>
                  </button>
                </div>
              ) : null}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* First Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="quote-first-name"
                    className="block text-sm font-semibold text-[#101114] mb-1.5"
                  >
                    First name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="quote-first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={values.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={errors.firstName ? 'quote-first-name-error' : undefined}
                    placeholder="e.g. James"
                    className={`w-full rounded-md border bg-[#F9FAFB] px-4 py-3 text-sm text-[#101114] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-[#101114] min-h-[46px] ${
                      errors.firstName ? 'border-[#B91C1C]' : 'border-[#101114]/20'
                    }`}
                  />
                  {errors.firstName ? (
                    <p
                      id="quote-first-name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.firstName}</span>
                    </p>
                  ) : null}
                </div>

                {/* Vehicle Make */}
                <div>
                  <label
                    htmlFor="quote-make"
                    className="block text-sm font-semibold text-[#101114] mb-1.5"
                  >
                    Vehicle make
                  </label>
                  <input
                    id="quote-make"
                    name="make"
                    type="text"
                    value={values.make}
                    onChange={(e) => updateField('make', e.target.value)}
                    placeholder="e.g. Volkswagen"
                    className="w-full rounded-md border border-[#101114]/20 bg-[#F9FAFB] px-4 py-3 text-sm text-[#101114] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-[#101114] min-h-[46px]"
                  />
                </div>

                {/* Vehicle Model */}
                <div>
                  <label
                    htmlFor="quote-model"
                    className="block text-sm font-semibold text-[#101114] mb-1.5"
                  >
                    Vehicle model
                  </label>
                  <input
                    id="quote-model"
                    name="model"
                    type="text"
                    value={values.model}
                    onChange={(e) => updateField('model', e.target.value)}
                    placeholder="e.g. Polo"
                    className="w-full rounded-md border border-[#101114]/20 bg-[#F9FAFB] px-4 py-3 text-sm text-[#101114] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-[#101114] min-h-[46px]"
                  />
                </div>

                {/* Vehicle Year */}
                <div>
                  <label
                    htmlFor="quote-year"
                    className="block text-sm font-semibold text-[#101114] mb-1.5"
                  >
                    Vehicle year
                  </label>
                  <input
                    id="quote-year"
                    name="year"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={values.year}
                    onChange={(e) =>
                      updateField('year', e.target.value.replace(/[^\d]/g, ''))
                    }
                    aria-invalid={Boolean(errors.year)}
                    aria-describedby={errors.year ? 'quote-year-error' : undefined}
                    placeholder="e.g. 2019"
                    className={`w-full rounded-md border bg-[#F9FAFB] px-4 py-3 text-sm text-[#101114] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-[#101114] tabular-nums min-h-[46px] ${
                      errors.year ? 'border-[#B91C1C]' : 'border-[#101114]/20'
                    }`}
                  />
                  {errors.year ? (
                    <p
                      id="quote-year-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.year}</span>
                    </p>
                  ) : null}
                </div>

                {/* Mileage (km) */}
                <div>
                  <label
                    htmlFor="quote-mileage"
                    className="block text-sm font-semibold text-[#101114] mb-1.5"
                  >
                    Mileage (km)
                  </label>
                  <input
                    id="quote-mileage"
                    name="mileage"
                    type="text"
                    inputMode="numeric"
                    value={values.mileage}
                    onChange={(e) =>
                      updateField('mileage', e.target.value.replace(/[^\d]/g, ''))
                    }
                    placeholder="e.g. 120000"
                    className="w-full rounded-md border border-[#101114]/20 bg-[#F9FAFB] px-4 py-3 text-sm text-[#101114] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-[#101114] tabular-nums min-h-[46px]"
                  />
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-sm font-semibold text-[#101114] mb-1.5"
                  >
                    Service required <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => updateField('service', e.target.value)}
                    className="w-full rounded-md border border-[#101114]/20 bg-[#F9FAFB] px-4 py-3 text-sm text-[#101114] focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-[#101114] min-h-[46px]"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Area */}
                <div>
                  <label
                    htmlFor="quote-area"
                    className="block text-sm font-semibold text-[#101114] mb-1.5"
                  >
                    Area <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="quote-area"
                    name="area"
                    value={values.area}
                    onChange={(e) => updateField('area', e.target.value)}
                    className="w-full rounded-md border border-[#101114]/20 bg-[#F9FAFB] px-4 py-3 text-sm text-[#101114] focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-[#101114] min-h-[46px]"
                  >
                    {AREA_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="quote-description"
                    className="block text-sm font-semibold text-[#101114] mb-1.5"
                  >
                    Description of the problem <span className="text-[#B91C1C]">*</span>
                  </label>
                  <textarea
                    id="quote-description"
                    name="description"
                    rows={4}
                    value={values.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? 'quote-description-error' : undefined
                    }
                    placeholder="Briefly describe the issue, noise, warning light or service your vehicle needs."
                    className={`w-full rounded-md border bg-[#F9FAFB] px-4 py-3 text-sm text-[#101114] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-[#101114] ${
                      errors.description ? 'border-[#B91C1C]' : 'border-[#101114]/20'
                    }`}
                  />
                  {errors.description ? (
                    <p
                      id="quote-description-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.description}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Submit + Fallback Actions */}
              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#101114] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors min-h-[48px]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5F6F7] text-[#101114] border border-[#101114]/20 font-medium text-sm px-5 py-3.5 rounded-md transition-colors min-h-[48px]"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                      <span>Message copied</span>
                    </>
                  ) : copyStatus === 'failed' ? (
                    <>
                      <AlertCircle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                      <span>Select message below</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy message</span>
                    </>
                  )}
                </button>
              </div>

              {copyNotice ? (
                <p
                  role="alert"
                  className={`mt-3 flex items-center gap-1.5 text-xs font-medium ${
                    copyStatus === 'failed' ? 'text-[#92400E]' : 'text-[#B91C1C]'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{copyNotice}</span>
                </p>
              ) : null}

              <p className="mt-4 text-xs text-[#4D535C] leading-relaxed">
                WhatsApp will open for you to review and send your enquiry to{' '}
                <span className="font-semibold text-[#101114] tabular-nums">
                  {BUSINESS.whatsappDisplay}
                </span>{' '}
                ({BUSINESS.whatsappInternational}). No enquiry details are saved by this
                website.
              </p>

              {preparedMessage && preparedUrl ? (
                <div
                  role="status"
                  className="mt-5 rounded-lg bg-[#F5F6F7] border border-[#101114]/15 p-4"
                >
                  <p className="text-sm font-semibold text-[#101114]">
                    Enquiry ready for WhatsApp
                  </p>
                  <p className="mt-1 text-xs text-[#3D424A] leading-relaxed">
                    If WhatsApp did not open automatically, use the button below or copy
                    the drafted message and send it to{' '}
                    <span className="font-medium tabular-nums">
                      {BUSINESS.whatsappDisplay}
                    </span>
                    . Your message has not been sent until you press send inside WhatsApp.
                  </p>
                  <label htmlFor="quote-prepared-message" className="sr-only">
                    Drafted WhatsApp enquiry message
                  </label>
                  <textarea
                    id="quote-prepared-message"
                    ref={copyFallbackRef}
                    readOnly
                    rows={6}
                    value={preparedMessage}
                    onFocus={(e) => e.currentTarget.select()}
                    className="mt-3 w-full rounded-md bg-white border border-[#101114]/20 px-3 py-2.5 text-xs text-[#101114] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-[#101114]"
                  />
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101114] bg-[#FFD200] hover:bg-[#ffe047] px-3.5 py-2 rounded-md transition-colors min-h-[38px]"
                    >
                      <span>Open WhatsApp again</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101114] bg-white hover:bg-[#EBECEE] border border-[#101114]/20 px-3.5 py-2 rounded-md transition-colors min-h-[38px]"
                    >
                      {copyStatus === 'copied' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                          <span>Message copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
