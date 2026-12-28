import React, { useEffect, useRef, useState } from 'react';
import {
  getFlagRatio,
  reportFlagLoadDiagnostic,
  resolveFlagAsset,
} from '../utils/flagAssets';

export interface FlagAssetImageProps {
  countryCode: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  decorative?: boolean;
  hideSpoilerOnError?: boolean;
  onStatusChange?: (status: 'loading' | 'loaded' | 'error') => void;
}

type RecoveryStage = 'primary' | 'fallback' | 'retry';

const STALL_TIMEOUT_MS = 6000;

export const FlagAssetImage: React.FC<FlagAssetImageProps> = ({
  countryCode,
  alt,
  className = '',
  style,
  loading = 'eager',
  decorative = false,
  hideSpoilerOnError = false,
  onStatusChange,
}) => {
  const asset = resolveFlagAsset(countryCode);
  const ratio = getFlagRatio(asset.code);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const onStatusRef = useRef(onStatusChange);

  useEffect(() => {
    onStatusRef.current = onStatusChange;
  }, [onStatusChange]);

  const [prevCode, setPrevCode] = useState(asset.code);
  const [stage, setStage] = useState<RecoveryStage>('primary');
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(() =>
    asset.isValidMapping ? 'loading' : 'error'
  );

  if (prevCode !== asset.code) {
    setPrevCode(asset.code);
    setStage('primary');
    setStatus(asset.isValidMapping ? 'loading' : 'error');
  }

  const currentSrc =
    stage === 'primary'
      ? asset.primarySrc
      : stage === 'fallback'
      ? asset.fallbackSrc
      : asset.retrySrc;

  useEffect(() => {
    onStatusRef.current?.(status);
  }, [status]);

  // Guard against unmapped codes, cache hits whose onLoad already fired, and hung network requests
  useEffect(() => {
    if (!asset.isValidMapping) {
      reportFlagLoadDiagnostic(asset.code, currentSrc, 'primary', 'Unmapped country code');
      const errTimer = window.setTimeout(() => setStatus('error'), 0);
      return () => clearTimeout(errTimer);
    }

    let cancelled = false;
    const cacheCheckTimer = window.setTimeout(() => {
      if (cancelled) return;
      const img = imgRef.current;
      if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
        setStatus('loaded');
      }
    }, 0);

    if (status !== 'loading') {
      return () => {
        cancelled = true;
        clearTimeout(cacheCheckTimer);
      };
    }

    const stallTimer = window.setTimeout(() => {
      if (cancelled) return;
      reportFlagLoadDiagnostic(asset.code, currentSrc, stage, `Load timeout (${STALL_TIMEOUT_MS}ms)`);
      if (stage === 'primary') {
        setStage('fallback');
      } else if (stage === 'fallback') {
        setStage('retry');
      } else {
        setStatus('error');
      }
    }, STALL_TIMEOUT_MS);

    return () => {
      cancelled = true;
      clearTimeout(cacheCheckTimer);
      clearTimeout(stallTimer);
    };
  }, [asset.code, asset.isValidMapping, currentSrc, stage, status]);

  const advanceRecoveryOrFail = (reason: string) => {
    reportFlagLoadDiagnostic(asset.code, currentSrc, stage, reason);
    if (stage === 'primary') {
      setStage('fallback');
      setStatus('loading');
    } else if (stage === 'fallback') {
      setStage('retry');
      setStatus('loading');
    } else {
      setStatus('error');
    }
  };

  const handleLoad = () => {
    const img = imgRef.current;
    if (!img) return;

    const finishSuccess = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        setStatus('loaded');
      } else {
        advanceRecoveryOrFail('Decoded image reported zero dimensions');
      }
    };

    if (typeof img.decode === 'function') {
      img
        .decode()
        .then(finishSuccess)
        .catch(() => {
          if (img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
            setStatus('loaded');
          } else {
            advanceRecoveryOrFail('Image decode rejected');
          }
        });
    } else {
      finishSuccess();
    }
  };

  if (status === 'error') {
    return (
      <div
        className={`flag-asset-error ${className}`.trim()}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : alt || 'Flag unavailable'}
        aria-hidden={decorative ? true : undefined}
      >
        <span>{hideSpoilerOnError ? 'FLAG UNAVAILABLE' : 'UNAVAILABLE'}</span>
      </div>
    );
  }

  return (
    <img
      key={`${asset.code}-${stage}`}
      ref={imgRef}
      src={currentSrc}
      alt={decorative ? '' : alt}
      aria-hidden={decorative ? true : undefined}
      className={`${className} ${status === 'loaded' ? 'loaded' : 'loading'}`.trim()}
      style={{ '--flag-ratio': String(ratio), ...style } as React.CSSProperties}
      loading={loading}
      decoding="async"
      onLoad={handleLoad}
      onError={() => advanceRecoveryOrFail('Image network or parse error')}
    />
  );
};
