import countries from '../data/countries';
import flagRatiosData from '../data/flagRatios.json';

const flagRatios = flagRatiosData as Record<string, number>;

// Eagerly register all 195 normalized local SVG flags from src/assets/flags.
// Vite automatically inlines <= 4 KB flags into the bundle (zero network risk)
// and emits content-hashed immutable /assets/*.svg files for larger COA flags.
const BUNDLED_FLAG_MODULES = import.meta.glob('../assets/flags/*.svg', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const BUNDLED_FLAG_MAP: Record<string, string> = {};
for (const [modulePath, assetUrl] of Object.entries(BUNDLED_FLAG_MODULES)) {
  const match = modulePath.match(/\/([a-z]{2})\.svg$/i);
  if (match && typeof assetUrl === 'string' && assetUrl.length > 0) {
    BUNDLED_FLAG_MAP[match[1].toLowerCase()] = assetUrl;
  }
}

const VALID_COUNTRY_CODES = new Set(countries.map((c) => c.code.toLowerCase()));
const loggedDiagnosticKeys = new Set<string>();
const inFlightPreloads = new Map<string, Promise<boolean>>();
const decodedCache = new Set<string>();

export interface ResolvedFlagAsset {
  code: string;
  primarySrc: string;
  fallbackSrc: string;
  retrySrc: string;
  ratio: number;
  isValidMapping: boolean;
}

export function normalizeFlagCode(countryCode: string): string {
  return countryCode.trim().toLowerCase();
}

export function getFlagRatio(countryCode: string): number {
  const code = normalizeFlagCode(countryCode);
  return flagRatios[code] || 1.5;
}

export function resolveFlagAsset(countryCode: string): ResolvedFlagAsset {
  const code = normalizeFlagCode(countryCode);
  const isValidMapping = VALID_COUNTRY_CODES.has(code);
  const publicPath = `/flags/${code}.svg`;
  const bundledUrl = BUNDLED_FLAG_MAP[code];
  const primarySrc = bundledUrl || publicPath;
  const fallbackSrc = primarySrc === publicPath ? `${publicPath}?v=1` : publicPath;
  const retrySrc = `${publicPath}?retry=1`;

  return {
    code,
    primarySrc,
    fallbackSrc,
    retrySrc,
    ratio: flagRatios[code] || 1.5,
    isValidMapping,
  };
}

export function getBundledFlagCount(): number {
  return Object.keys(BUNDLED_FLAG_MAP).length;
}

export function reportFlagLoadDiagnostic(
  countryCode: string,
  src: string,
  stage: 'primary' | 'fallback' | 'retry' | 'decode',
  reason: string
): void {
  const code = normalizeFlagCode(countryCode);
  const key = `${code}|${stage}|${src}`;
  if (loggedDiagnosticKeys.has(key)) return;
  loggedDiagnosticKeys.add(key);

  console.error('[VexiQuest Flag Loader]', {
    countryId: code,
    assetPath: src,
    stage,
    reason,
  });
}

function loadAndDecodeSingleUrl(src: string, timeoutMs = 6000): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    if (typeof Image === 'undefined') {
      reject(new Error('Image API unavailable'));
      return;
    }

    const img = new Image();
    let settled = false;
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(`Timeout after ${timeoutMs}ms`));
    }, timeoutMs);

    const finalize = async () => {
      if (settled) return;
      try {
        if (typeof img.decode === 'function') {
          await img.decode();
        }
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) {
          throw new Error('Zero natural image dimensions');
        }
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(img);
        }
      } catch (err) {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(err instanceof Error ? err : new Error(String(err)));
        }
      }
    };

    img.onload = () => {
      void finalize();
    };
    img.onerror = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(new Error('Image element error event'));
    };

    img.src = src;
    if (img.complete && img.naturalWidth > 0) {
      void finalize();
    }
  });
}

/**
 * Resolves and decodes a flag HTMLImageElement using bounded primary -> fallback -> retry recovery.
 */
export async function loadDecodedFlagImage(countryCode: string): Promise<HTMLImageElement> {
  const asset = resolveFlagAsset(countryCode);
  if (!asset.isValidMapping) {
    reportFlagLoadDiagnostic(countryCode, asset.primarySrc, 'decode', 'Unmapped country code');
    throw new Error(`Invalid country flag code: ${countryCode}`);
  }

  const attempts: Array<{ stage: 'primary' | 'fallback' | 'retry'; url: string }> = [
    { stage: 'primary', url: asset.primarySrc },
    { stage: 'fallback', url: asset.fallbackSrc },
    { stage: 'retry', url: asset.retrySrc },
  ];

  let lastError: unknown = null;
  for (const attempt of attempts) {
    try {
      const img = await loadAndDecodeSingleUrl(attempt.url);
      decodedCache.add(asset.code);
      return img;
    } catch (err) {
      lastError = err;
      reportFlagLoadDiagnostic(
        asset.code,
        attempt.url,
        attempt.stage,
        err instanceof Error ? err.message : String(err)
      );
    }
  }

  throw lastError instanceof Error ? lastError : new Error(`Failed to load flag: ${asset.code}`);
}

export function preloadFlagAsset(countryCode: string): Promise<boolean> {
  const code = normalizeFlagCode(countryCode);
  if (!VALID_COUNTRY_CODES.has(code)) return Promise.resolve(false);
  if (decodedCache.has(code)) return Promise.resolve(true);

  const existing = inFlightPreloads.get(code);
  if (existing) return existing;

  const task = loadDecodedFlagImage(code)
    .then(() => true)
    .catch(() => false)
    .finally(() => {
      inFlightPreloads.delete(code);
    });

  inFlightPreloads.set(code, task);
  return task;
}

export function preloadFlagAssets(countryCodes: string[]): void {
  for (const code of countryCodes) {
    void preloadFlagAsset(code);
  }
}
