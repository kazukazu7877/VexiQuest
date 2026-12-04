import type { Country } from '../data/countries';

export type KrisExpression =
  | 'friendly'
  | 'excited'
  | 'happy'
  | 'curious'
  | 'explaining'
  | 'surprised'
  | 'determined'
  | 'proud';

export type LearningStyle = 'guided' | 'self-guided';

export type ChapterId = 'flag' | 'history' | 'country' | 'didYouKnow';

export type CoverageStatus = 'complete' | 'partial' | 'awaiting-research';

export type CompletionStatus = 'not_started' | 'in_progress' | 'completed';

export interface SourceCitation {
  title: string;
  publisher: string;
  url: string;
  year?: string;
}

export interface CountryGeoMeta {
  code: string;
  capitalCoords: [number, number]; // [longitude, latitude]
  subregion: string;
  officialLanguages: string[];
  currency: string;
  areaKm2: number;
  population: string;
  populationYear: number;
  flagRatio: string;
  /** Optional custom map rotation [lambda, phi] or bounding override for wide/antimeridian countries */
  mapFocusNote?: string;
}

export interface FlagColorSymbol {
  name: string;
  hex: string;
  proportionNote?: string;
  officialMeaning?: string;
  commonInterpretation?: string;
}

export interface FlagHistoryVersion {
  era: string;
  title: string;
  summary: string;
  /** Simplified inline stripe/canton visual descriptor so predecessor flags render cleanly */
  colors: string[];
  layout?: 'horizontal' | 'vertical' | 'canton' | 'emblem' | 'solid';
}

export interface HistoryMilestone {
  period: string;
  title: string;
  summary: string;
  keyFigure?: string;
}

export interface GeographyFeature {
  name: string;
  category: 'Mountain' | 'River' | 'Lake' | 'Desert' | 'Coast' | 'Plain' | 'Island' | 'Landmark' | 'National Park';
  coords?: [number, number]; // [lon, lat] plotted on Chapter 3 interactive map
  summary: string;
  metric?: string;
}

export interface DidYouKnowItem {
  category: 'Culture' | 'Food' | 'Architecture' | 'Tradition' | 'Innovation' | 'Geography' | 'Nature';
  title: string;
  detail: string;
  contextNote?: string;
}

export interface KrisLine {
  expression: KrisExpression;
  text: string;
}

export interface CountryExpeditionDossier {
  code: string;
  coverageStatus: CoverageStatus;
  /** Chapter-level verification status */
  chapterCoverage: Record<ChapterId, boolean>;
  partA: {
    introHook: string;
    locationExplanation: string;
    nationalHighlight: string;
    krisA1: KrisLine;
    krisA2: KrisLine;
    krisA3: KrisLine;
  };
  chapters: {
    flag: {
      intro: string;
      adoptedDate: string;
      designerOrOrigin: string;
      overview: string;
      symbolsAndColors: FlagColorSymbol[];
      emblemNote?: string;
      evolution: FlagHistoryVersion[];
      recap: string[];
      krisCommentary: {
        intro: KrisLine;
        anatomy: KrisLine;
        meanings: KrisLine;
        evolution: KrisLine;
        recap: KrisLine;
      };
    };
    history: {
      intro: string;
      ancientRoots: string;
      milestones: HistoryMilestone[];
      modernNation: string;
      recap: string[];
      krisCommentary: {
        intro: KrisLine;
        roots: KrisLine;
        timeline: KrisLine;
        modern: KrisLine;
        recap: KrisLine;
      };
    };
    country: {
      intro: string;
      landscapeOverview: string;
      climateAndEcosystems: string;
      features: GeographyFeature[];
      majorCities: Array<{ name: string; role: string; coords?: [number, number] }>;
      recap: string[];
      krisCommentary: {
        intro: KrisLine;
        landscape: KrisLine;
        climate: KrisLine;
        landmarks: KrisLine;
        recap: KrisLine;
      };
    };
    didYouKnow: {
      intro: string;
      items: DidYouKnowItem[];
      recap: string[];
      krisCommentary: {
        intro: KrisLine;
        discoveriesA: KrisLine;
        discoveriesB: KrisLine;
        recap: KrisLine;
      };
    };
  };
  krisCompletion: KrisLine;
  sources: SourceCitation[];
}

export interface ChapterProgress {
  status: CompletionStatus;
  visitedScreens: number[];
}

export interface CountryProgressRecord {
  status: CompletionStatus;
  partAVisited: boolean;
  lastPartAStep?: number;
  lastChapter?: ChapterId;
  lastChapterScreen?: number;
  chapters: Record<ChapterId, ChapterProgress>;
  completedAt?: number;
}

export interface ExpeditionStorageState {
  version: 1;
  introCompleted: boolean;
  preferredLearningStyle: LearningStyle | null;
  lastSelectedContinent: string | null;
  lastSelectedCountryCode: string | null;
  progress: Record<string, CountryProgressRecord>;
  earnedStamps: string[]; // Canonical lowercase country codes
}

export interface ContinentInfo {
  id: string;
  name: string;
  totalCountries: number;
  krisPrompt: string;
  krisExpression: KrisExpression;
  tagline: string;
}

export interface ResolvedExpeditionCountry {
  country: Country;
  meta: CountryGeoMeta;
  dossier: CountryExpeditionDossier | null;
  coverageStatus: CoverageStatus;
}
