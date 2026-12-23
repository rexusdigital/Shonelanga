import { useEffect, useRef, useState } from 'react';
import { buildWhatsAppUrl, BUSINESS } from '../config/business';
import { WhatsAppIcon } from './WhatsAppIcon';

function isFormControl(node: EventTarget | null): boolean {
  if (!(node instanceof HTMLElement)) return false;
  return (
    node.tagName === 'INPUT' ||
    node.tagName === 'TEXTAREA' ||
    node.tagName === 'SELECT'
  );
}

/**
 * Compact mobile-only floating WhatsApp action.
 * Automatically steps aside while the user is typing in a form field so it
 * never obscures inputs or form buttons.
 */
export function MobileFloatingWhatsApp() {
  const [isInputFocused, setIsInputFocused] = useState(false);
  const blurTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearBlurTimer = () => {
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      if (isFormControl(e.target)) {
        clearBlurTimer();
        setIsInputFocused(true);
      }
    };

    const onFocusOut = (e: FocusEvent) => {
      if (isFormControl(e.relatedTarget)) {
        return;
      }
      clearBlurTimer();
      blurTimerRef.current = window.setTimeout(() => {
        if (!isFormControl(document.activeElement)) {
          setIsInputFocused(false);
        }
      }, 80);
    };

    window.addEventListener('focusin', onFocusIn);
    window.addEventListener('focusout', onFocusOut);
    return () => {
      clearBlurTimer();
      window.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  if (isInputFocused) return null;

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BUSINESS.ownerFirstName} on WhatsApp (${BUSINESS.whatsappDisplay})`}
      className="lg:hidden fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-40 inline-flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#101114] shadow-lg shadow-black/40 border border-black/10 transition-transform duration-150 active:scale-95"
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
}
