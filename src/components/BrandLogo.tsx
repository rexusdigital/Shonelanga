import { BRAND_ASSETS, BUSINESS } from '../config/business';

interface BrandMarkProps {
  className?: string;
}

/**
 * Official standalone gear and spanner brand mark extracted directly from the
 * supplied Shonelanga Auto Repair logo asset.
 */
export function BrandMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  return (
    <img
      src={BRAND_ASSETS.officialStandaloneMark}
      alt={`${BUSINESS.name} brand mark`}
      width={BRAND_ASSETS.officialMarkWidth}
      height={BRAND_ASSETS.officialMarkHeight}
      className={`${className} w-auto object-contain shrink-0 select-none`}
      decoding="async"
    />
  );
}

interface BrandLogoProps {
  variant?: 'header' | 'mobile' | 'footer';
  className?: string;
}

/**
 * Official Shonelanga Auto Repair horizontal logo lockup.
 * Preserves original transparency, brand colours, and exact aspect ratio.
 */
export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  const heightClass =
    variant === 'mobile'
      ? 'h-[42px]'
      : variant === 'footer'
        ? 'h-12 sm:h-14'
        : 'h-[46px] sm:h-[51px]';

  const maxWidthClass =
    variant === 'mobile'
      ? 'max-w-[236px]'
      : variant === 'footer'
        ? 'max-w-[280px]'
        : 'max-w-[260px] sm:max-w-[300px]';

  return (
    <img
      src={BRAND_ASSETS.officialHorizontalLogo}
      alt={BUSINESS.name}
      width={BRAND_ASSETS.officialLogoWidth}
      height={BRAND_ASSETS.officialLogoHeight}
      decoding={variant === 'footer' ? 'async' : 'sync'}
      fetchPriority={variant === 'footer' ? 'auto' : 'high'}
      className={`${heightClass} w-auto ${maxWidthClass} object-contain shrink-0 select-none ${className}`}
    />
  );
}
