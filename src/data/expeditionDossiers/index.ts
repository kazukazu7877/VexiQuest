import { countries } from '../countries';
import type { Country } from '../countries';
import { getCountryGeoMeta } from '../countryGeoMeta';
import type {
  ChapterId,
  ContinentInfo,
  CountryExpeditionDossier,
  CoverageStatus,
  ResolvedExpeditionCountry,
} from '../../types/expedition';
import { ASIA_DOSSIERS } from './asiaDossiers';
import { EUROPE_DOSSIERS } from './europeDossiers';
import { AFRICA_DOSSIERS } from './africaDossiers';
import { AMERICAS_DOSSIERS } from './americasDossiers';
import { OCEANIA_DOSSIERS } from './oceaniaDossiers';

export const ALL_DOSSIERS: Record<string, CountryExpeditionDossier> = {
  ...ASIA_DOSSIERS,
  ...EUROPE_DOSSIERS,
  ...AFRICA_DOSSIERS,
  ...AMERICAS_DOSSIERS,
  ...OCEANIA_DOSSIERS,
};

export const POPULATED_CONTINENT_ORDER = [
  'Africa',
  'Asia',
  'Europe',
  'North America',
  'South America',
  'Oceania',
] as const;

export const CONTINENT_DEFINITIONS: Record<string, ContinentInfo> = {
  Africa: {
    id: 'Africa',
    name: 'Africa',
    totalCountries: countries.filter((c) => c.continent === 'Africa').length,
    krisPrompt:
      "Africa? Brilliant pick! Fifty-four diverse countries stretching from Mediterranean stone towns and Saharan ridges down past Rift Valley lakes to Cape Agulhas. Shall we zoom in for a closer look?",
    krisExpression: 'excited',
    tagline: '54 sovereign states • Nile to Cape Point',
  },
  Asia: {
    id: 'Asia',
    name: 'Asia',
    totalCountries: countries.filter((c) => c.continent === 'Asia').length,
    krisPrompt:
      "Asia? Excellent choice! There's an awful lot to explore across forty-seven nations here—high mountain passes, reversing monsoon rivers, and millennia of scripts. Shall we take a closer look?",
    krisExpression: 'happy',
    tagline: '47 sovereign states • Earth’s largest landmass',
  },
  Europe: {
    id: 'Europe',
    name: 'Europe',
    totalCountries: countries.filter((c) => c.continent === 'Europe').length,
    krisPrompt:
      "Europe! Forty-five countries tightly woven between Arctic fjords, Alpine rail tunnels, and Mediterranean islands—every border tells a dense story. Ready to explore inside?",
    krisExpression: 'curious',
    tagline: '45 sovereign states • Fjords to the Mediterranean',
  },
  'North America': {
    id: 'North America',
    name: 'North America',
    totalCountries: countries.filter((c) => c.continent === 'North America').length,
    krisPrompt:
      "North America spans everything from Arctic granite lakes down through Mesa Verde canyons, Central American volcanoes, and turquoise Caribbean reefs. Ready to take a closer look?",
    krisExpression: 'friendly',
    tagline: '23 sovereign states • Arctic to Caribbean',
  },
  'South America': {
    id: 'South America',
    name: 'South America',
    totalCountries: countries.filter((c) => c.continent === 'South America').length,
    krisPrompt:
      "South America! Towering Andean peaks, the Amazon's immense basin, Pantanal wetlands, and Patagonian glaciers across twelve republics. Shall we zoom into the continent?",
    krisExpression: 'excited',
    tagline: '12 sovereign states • Andes & Amazonia',
  },
  Oceania: {
    id: 'Oceania',
    name: 'Oceania',
    totalCountries: countries.filter((c) => c.continent === 'Oceania').length,
    krisPrompt:
      "Oceania spans an entire ocean realm—coral atolls, Polynesian voyaging horizons, New Zealand's Southern Alps, and Australia's Red Centre. Shall we inspect its islands and coasts?",
    krisExpression: 'happy',
    tagline: '14 sovereign states • Pacific archipelagos',
  },
  Antarctica: {
    id: 'Antarctica',
    name: 'Antarctica',
    totalCountries: 0,
    krisPrompt:
      "Hold on, look closely at Antarctica! Even though it's one of Earth's seven continents, there are zero sovereign countries down here—it's protected under the 1959 Antarctic Treaty exclusively for peaceful scientific research.",
    krisExpression: 'explaining',
    tagline: '0 sovereign states • Protected international research continent',
  },
};

export function getCountryByCode(code: string): Country | undefined {
  const lower = code.toLowerCase();
  return countries.find((c) => c.code.toLowerCase() === lower);
}

export function getCountryDossier(code: string): CountryExpeditionDossier | null {
  return ALL_DOSSIERS[code.toLowerCase()] || null;
}

export function getCountryCoverageStatus(code: string): CoverageStatus {
  const dossier = getCountryDossier(code);
  if (!dossier) return 'awaiting-research';
  return dossier.coverageStatus;
}

export function getResolvedCountry(code: string): ResolvedExpeditionCountry | null {
  const country = getCountryByCode(code);
  if (!country) return null;
  const meta = getCountryGeoMeta(country.code);
  const dossier = getCountryDossier(country.code);
  return {
    country,
    meta,
    dossier,
    coverageStatus: dossier ? dossier.coverageStatus : 'awaiting-research',
  };
}

export interface ContinentCoverageSummary {
  continent: string;
  totalCountries: number;
  completeCount: number;
  partialCount: number;
  awaitingCount: number;
  completeCodes: string[];
}

export interface ExpeditionCoverageReport {
  totalCountries: number;
  partAReadyCount: number;
  completeCount: number;
  partialCount: number;
  awaitingResearchCount: number;
  chapterCounts: Record<ChapterId, number>;
  byContinent: ContinentCoverageSummary[];
}

export function getExpeditionCoverageReport(): ExpeditionCoverageReport {
  const chapterCounts: Record<ChapterId, number> = {
    flag: 0,
    history: 0,
    country: 0,
    didYouKnow: 0,
  };

  let completeCount = 0;
  let partialCount = 0;
  let awaitingResearchCount = 0;

  const byContinentMap = new Map<string, ContinentCoverageSummary>();
  for (const cont of POPULATED_CONTINENT_ORDER) {
    byContinentMap.set(cont, {
      continent: cont,
      totalCountries: 0,
      completeCount: 0,
      partialCount: 0,
      awaitingCount: 0,
      completeCodes: [],
    });
  }

  for (const c of countries) {
    const status = getCountryCoverageStatus(c.code);
    const dossier = getCountryDossier(c.code);
    const contEntry = byContinentMap.get(c.continent);

    if (contEntry) contEntry.totalCountries += 1;

    if (status === 'complete') {
      completeCount += 1;
      if (contEntry) {
        contEntry.completeCount += 1;
        contEntry.completeCodes.push(c.code);
      }
    } else if (status === 'partial') {
      partialCount += 1;
      if (contEntry) contEntry.partialCount += 1;
    } else {
      awaitingResearchCount += 1;
      if (contEntry) contEntry.awaitingCount += 1;
    }

    if (dossier) {
      if (dossier.chapterCoverage.flag) chapterCounts.flag += 1;
      if (dossier.chapterCoverage.history) chapterCounts.history += 1;
      if (dossier.chapterCoverage.country) chapterCounts.country += 1;
      if (dossier.chapterCoverage.didYouKnow) chapterCounts.didYouKnow += 1;
    }
  }

  return {
    totalCountries: countries.length,
    partAReadyCount: countries.length,
    completeCount,
    partialCount,
    awaitingResearchCount,
    chapterCounts,
    byContinent: Array.from(byContinentMap.values()),
  };
}

export function getChapterScreenCount(
  dossier: CountryExpeditionDossier,
  chapterId: ChapterId
): number {
  if (chapterId === 'flag') {
    return dossier.chapters.flag.evolution.length > 2 ? 6 : 5;
  }
  if (chapterId === 'country') {
    return dossier.chapters.country.features.length > 2 ? 6 : 5;
  }
  if (chapterId === 'history') return 5;
  return 4;
}
