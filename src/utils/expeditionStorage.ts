import type {
  ChapterId,
  ChapterProgress,
  CountryProgressRecord,
  ExpeditionStorageState,
  LearningStyle,
} from '../types/expedition';

const EXPEDITION_STORAGE_KEY = 'vexiquest_expedition_v1';

export const ALL_CHAPTER_IDS: ChapterId[] = ['flag', 'history', 'country', 'didYouKnow'];

function createDefaultChapterProgress(): ChapterProgress {
  return {
    status: 'not_started',
    visitedScreens: [],
  };
}

export function createDefaultCountryProgress(): CountryProgressRecord {
  return {
    status: 'not_started',
    partAVisited: false,
    chapters: {
      flag: createDefaultChapterProgress(),
      history: createDefaultChapterProgress(),
      country: createDefaultChapterProgress(),
      didYouKnow: createDefaultChapterProgress(),
    },
  };
}

export function createDefaultExpeditionState(): ExpeditionStorageState {
  return {
    version: 1,
    introCompleted: false,
    preferredLearningStyle: null,
    lastSelectedContinent: null,
    lastSelectedCountryCode: null,
    progress: {},
    earnedStamps: [],
  };
}

export function loadExpeditionState(): ExpeditionStorageState {
  const fallback = createDefaultExpeditionState();
  try {
    const raw = localStorage.getItem(EXPEDITION_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;

    const sanitizedProgress: Record<string, CountryProgressRecord> = {};
    if (parsed.progress && typeof parsed.progress === 'object') {
      for (const [code, rec] of Object.entries(parsed.progress)) {
        if (!rec || typeof rec !== 'object') continue;
        const r = rec as Partial<CountryProgressRecord>;
        const base = createDefaultCountryProgress();
        const chapters = { ...base.chapters };

        if (r.chapters && typeof r.chapters === 'object') {
          for (const chId of ALL_CHAPTER_IDS) {
            const ch = (r.chapters as Record<string, Partial<ChapterProgress>>)[chId];
            if (ch && typeof ch === 'object') {
              const validStatus =
                ch.status === 'completed' || ch.status === 'in_progress' || ch.status === 'not_started'
                  ? ch.status
                  : 'not_started';
              const visited = Array.isArray(ch.visitedScreens)
                ? Array.from(new Set(ch.visitedScreens.filter((n): n is number => typeof n === 'number' && n >= 0)))
                : [];
              chapters[chId] = { status: validStatus, visitedScreens: visited };
            }
          }
        }

        const allDone = ALL_CHAPTER_IDS.every((id) => chapters[id].status === 'completed');
        const anyStarted =
          Boolean(r.partAVisited) ||
          ALL_CHAPTER_IDS.some((id) => chapters[id].status !== 'not_started' || chapters[id].visitedScreens.length > 0);

        sanitizedProgress[code.toLowerCase()] = {
          status: allDone ? 'completed' : anyStarted ? 'in_progress' : 'not_started',
          partAVisited: Boolean(r.partAVisited),
          lastPartAStep: typeof r.lastPartAStep === 'number' ? r.lastPartAStep : undefined,
          lastChapter:
            r.lastChapter && ALL_CHAPTER_IDS.includes(r.lastChapter) ? r.lastChapter : undefined,
          lastChapterScreen: typeof r.lastChapterScreen === 'number' ? r.lastChapterScreen : undefined,
          chapters,
          completedAt: typeof r.completedAt === 'number' ? r.completedAt : undefined,
        };
      }
    }

    // Reconcile stamps cleanly from progress so stamps match 4/4 chapter completion invariant
    const rawStamps = Array.isArray(parsed.earnedStamps)
      ? parsed.earnedStamps.filter((s: unknown): s is string => typeof s === 'string')
      : [];
    const verifiedStamps = new Set<string>();
    for (const s of rawStamps) {
      const lower = s.toLowerCase();
      if (sanitizedProgress[lower]?.status === 'completed') {
        verifiedStamps.add(lower);
      }
    }
    for (const [code, rec] of Object.entries(sanitizedProgress)) {
      if (rec.status === 'completed') {
        verifiedStamps.add(code);
      }
    }

    return {
      version: 1,
      introCompleted: Boolean(parsed.introCompleted),
      preferredLearningStyle:
        parsed.preferredLearningStyle === 'guided' || parsed.preferredLearningStyle === 'self-guided'
          ? parsed.preferredLearningStyle
          : null,
      lastSelectedContinent:
        typeof parsed.lastSelectedContinent === 'string' ? parsed.lastSelectedContinent : null,
      lastSelectedCountryCode:
        typeof parsed.lastSelectedCountryCode === 'string' ? parsed.lastSelectedCountryCode : null,
      progress: sanitizedProgress,
      earnedStamps: Array.from(verifiedStamps),
    };
  } catch {
    return fallback;
  }
}

export function saveExpeditionState(state: ExpeditionStorageState): ExpeditionStorageState {
  try {
    localStorage.setItem(EXPEDITION_STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save Learning Expedition progress:', e);
  }
  return state;
}

export function getCountryProgress(
  state: ExpeditionStorageState,
  code: string
): CountryProgressRecord {
  const lower = code.toLowerCase();
  return state.progress[lower] || createDefaultCountryProgress();
}

export function getCompletedChaptersCount(record: CountryProgressRecord): number {
  return ALL_CHAPTER_IDS.filter((id) => record.chapters[id].status === 'completed').length;
}

export function recordPartAStep(
  state: ExpeditionStorageState,
  code: string,
  stepIndex: number
): ExpeditionStorageState {
  const lower = code.toLowerCase();
  const prev = getCountryProgress(state, lower);
  const nextStatus = prev.status === 'completed' ? 'completed' : 'in_progress';

  const next: ExpeditionStorageState = {
    ...state,
    lastSelectedCountryCode: lower,
    progress: {
      ...state.progress,
      [lower]: {
        ...prev,
        status: nextStatus,
        partAVisited: true,
        lastPartAStep: stepIndex,
      },
    },
  };
  return saveExpeditionState(next);
}

export function recordChapterScreenVisit(
  state: ExpeditionStorageState,
  code: string,
  chapterId: ChapterId,
  screenIndex: number
): ExpeditionStorageState {
  const lower = code.toLowerCase();
  const prev = getCountryProgress(state, lower);
  const prevChapter = prev.chapters[chapterId] || createDefaultChapterProgress();

  const visitedSet = new Set(prevChapter.visitedScreens);
  visitedSet.add(screenIndex);

  const nextChapterStatus =
    prevChapter.status === 'completed' ? 'completed' : 'in_progress';

  const next: ExpeditionStorageState = {
    ...state,
    lastSelectedCountryCode: lower,
    progress: {
      ...state.progress,
      [lower]: {
        ...prev,
        status: prev.status === 'completed' ? 'completed' : 'in_progress',
        lastChapter: chapterId,
        lastChapterScreen: screenIndex,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            status: nextChapterStatus,
            visitedScreens: Array.from(visitedSet).sort((a, b) => a - b),
          },
        },
      },
    },
  };
  return saveExpeditionState(next);
}

export function canCompleteChapter(
  record: CountryProgressRecord,
  chapterId: ChapterId,
  totalScreens: number
): boolean {
  const ch = record.chapters[chapterId];
  if (!ch) return false;
  for (let i = 0; i < totalScreens; i++) {
    if (!ch.visitedScreens.includes(i)) return false;
  }
  return true;
}

export function completeChapterProgress(
  state: ExpeditionStorageState,
  code: string,
  chapterId: ChapterId,
  totalScreens: number
): { state: ExpeditionStorageState; newlyAwardedStamp: boolean } {
  const lower = code.toLowerCase();
  const prev = getCountryProgress(state, lower);

  if (!canCompleteChapter(prev, chapterId, totalScreens)) {
    return { state, newlyAwardedStamp: false };
  }

  const nextChapters: Record<ChapterId, ChapterProgress> = {
    ...prev.chapters,
    [chapterId]: {
      ...prev.chapters[chapterId],
      status: 'completed',
    },
  };

  const allCompleted = ALL_CHAPTER_IDS.every(
    (id) => nextChapters[id].status === 'completed'
  );
  const alreadyHasStamp = state.earnedStamps.includes(lower);
  const newlyAwardedStamp = allCompleted && !alreadyHasStamp;

  const nextStamps = newlyAwardedStamp
    ? [...state.earnedStamps, lower]
    : state.earnedStamps;

  const next: ExpeditionStorageState = {
    ...state,
    lastSelectedCountryCode: lower,
    earnedStamps: nextStamps,
    progress: {
      ...state.progress,
      [lower]: {
        ...prev,
        status: allCompleted ? 'completed' : 'in_progress',
        lastChapter: chapterId,
        chapters: nextChapters,
        completedAt: allCompleted ? prev.completedAt || Date.now() : prev.completedAt,
      },
    },
  };

  saveExpeditionState(next);
  return { state: next, newlyAwardedStamp };
}

export function updatePreferredLearningStyle(
  state: ExpeditionStorageState,
  style: LearningStyle
): ExpeditionStorageState {
  const next: ExpeditionStorageState = {
    ...state,
    preferredLearningStyle: style,
  };
  return saveExpeditionState(next);
}

export function updateIntroCompleted(
  state: ExpeditionStorageState,
  completed: boolean = true
): ExpeditionStorageState {
  const next: ExpeditionStorageState = {
    ...state,
    introCompleted: completed,
  };
  return saveExpeditionState(next);
}
