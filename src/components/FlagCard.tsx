import React, { useState } from 'react';
import type { Country } from '../data/countries';
import { getFlagRatio, normalizeFlagCode } from '../utils/flagAssets';
import { FlagAssetImage } from './FlagAssetImage';

interface FlagCardProps {
  country: Country;
  revealed?: boolean;
}

export const FlagCard: React.FC<FlagCardProps> = ({ country, revealed = false }) => {
  const [prevCode, setPrevCode] = useState(country.code);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  if (prevCode !== country.code) {
    setPrevCode(country.code);
    setStatus('loading');
  }

  const code = normalizeFlagCode(country.code);
  const isNepal = code === 'np';
  const ratio = getFlagRatio(code);

  return (
    <div className={`atlas-flag-mount ${revealed ? 'mount-revealed' : ''}`}>
      <div className="flag-instruction-label">
        WHICH COUNTRY DOES THIS FLAG BELONG TO?
      </div>

      <div className="atlas-mount-inner">
        {/* Subtle Cartographic Registration Marks (Hairline Crosshairs) */}
        <div className="reg-mark reg-mark-tl" aria-hidden="true" />
        <div className="reg-mark reg-mark-tr" aria-hidden="true" />
        <div className="reg-mark reg-mark-bl" aria-hidden="true" />
        <div className="reg-mark reg-mark-br" aria-hidden="true" />

        <div className="flag-canvas-viewport">
          {status === 'loading' && (
            <div className="flag-placeholder">
              <div className="flag-spinner" />
              <span>Unfurling flag...</span>
            </div>
          )}

          <div
            className={`flag-frame-mount ${isNepal ? 'flag-frame-nepal' : 'flag-frame-rectangular'}`}
            style={{ '--flag-ratio': String(ratio), aspectRatio: `${ratio}` } as React.CSSProperties}
          >
            <FlagAssetImage
              countryCode={code}
              alt="National flag for question"
              className="flag-img"
              loading="eager"
              hideSpoilerOnError
              onStatusChange={setStatus}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
