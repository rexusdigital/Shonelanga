import { useState } from 'react';
import { BRAND_ASSETS } from '../config/business';

interface SafeImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

/**
 * Image wrapper enforcing responsive WebP srcSet, explicit intrinsic dimensions
 * (preventing CLS), accessible alt text, and a branded fallback UI.
 */
export function SafeImage({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#1C1E22] via-[#15171A] to-[#101114] flex flex-col items-center justify-center p-6 text-center"
      >
        <img
          src={BRAND_ASSETS.officialStandaloneMark}
          alt=""
          aria-hidden="true"
          className="w-10 h-10 object-contain opacity-60 mb-2"
        />
        {fallbackLabel ? (
          <span className="font-display font-bold uppercase tracking-wide text-sm text-[#B8BDC5]">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
