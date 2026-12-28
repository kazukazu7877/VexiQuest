import React, { useState, useEffect, useMemo } from 'react';
import type {
  ChapterId,
  CountryExpeditionDossier,
  CountryProgressRecord,
  ExpeditionStorageState,
  KrisLine,
  LearningStyle,
} from '../../types/expedition';
import { getResolvedCountry, getChapterScreenCount } from '../../data/expeditionDossiers';
import {
  ALL_CHAPTER_IDS,
  canCompleteChapter,
  getCompletedChaptersCount,
  getCountryProgress,
} from '../../utils/expeditionStorage';
import { ExpeditionHeader } from './ExpeditionHeader';
import { FlagAssetImage } from '../FlagAssetImage';
import { getFlagRatio, preloadFlagAsset } from '../../utils/flagAssets';
import { KrisDialogueBox, KrisPortrait } from './KrisDialogueBox';
import { CountryGeoMap } from './CountryGeoMap';
import { ChapterLessonContent } from './ChapterLessonViews';
import { DiscoveryTicketView } from './DiscoveryTicketView';
import { RichText } from '../RichText';
import {
  generateDiscoveryCardPng,
  triggerCountryDiscoveryShare,
  copyDiscoveryShareMessage,
} from '../../utils/expeditionShare';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Copy,
  Flag,
  HelpCircle,
  MapPin,
  Share2,
  X,
} from '../Icons';
import { soundEngine } from '../../utils/soundEngine';

const CHAPTER_META: Record<
  ChapterId,
  { number: string; title: string; subtitle: string; Icon: React.FC<{ size?: number }> }
> = {
  flag: {
    number: '01',
    title: 'THE FLAG',
    subtitle: 'Design, colours, symbolism & historical evolution',
    Icon: Flag,
  },
  history: {
    number: '02',
    title: 'A LITTLE HISTORY',
    subtitle: 'Origins, turning points & path to the modern nation',
    Icon: BookOpen,
  },
  country: {
    number: '03',
    title: 'THE COUNTRY',
    subtitle: 'Physical landforms, climates, cities & landmarks',
    Icon: MapPin,
  },
  didYouKnow: {
    number: '04',
    title: 'DID YOU KNOW?',
    subtitle: 'Memorable cultural, scientific & geographic stories',
    Icon: HelpCircle,
  },
};

type SubStage =
  | { kind: 'partA'; step: 0 | 1 | 2 }
  | { kind: 'hub' }
  | { kind: 'chapter'; chapterId: ChapterId; screen: number }
  | { kind: 'celebration'; newlyStamped: boolean };

interface CountryLearningViewProps {
  countryCode: string;
  storageState: ExpeditionStorageState;
  learningStyle: LearningStyle;
  onRecordPartA: (code: string, step: number) => void;
  onVisitChapterScreen: (code: string, chapterId: ChapterId, screen: number) => void;
  onCompleteChapter: (
    code: string,
    chapterId: ChapterId,
    totalScreens: number
  ) => { newlyAwardedStamp: boolean };
  onToggleStyle: () => void;
  onBackToContinent: (continent: string) => void;
  onOpenAtlas: () => void;
  onReturnHome: () => void;
}

function getChapterKrisLine(
  dossier: CountryExpeditionDossier,
  countryName: string,
  chapterId: ChapterId,
  screenIndex: number
): KrisLine {
  if (chapterId === 'flag') {
    const k = dossier.chapters.flag.krisCommentary;
    const splitEvo = dossier.chapters.flag.evolution.length > 2;
    if (splitEvo) {
      return (
        [
          k.intro,
          k.anatomy,
          k.meanings,
          k.evolution,
          {
            expression: 'explaining' as const,
            text: `See how each chapter in ${countryName}'s story shaped the modern banner flying today!`,
          },
          k.recap,
        ][screenIndex] || k.intro
      );
    }
    return [k.intro, k.anatomy, k.meanings, k.evolution, k.recap][screenIndex] || k.intro;
  }
  if (chapterId === 'history') {
    const k = dossier.chapters.history.krisCommentary;
    return [k.intro, k.roots, k.timeline, k.modern, k.recap][screenIndex] || k.intro;
  }
  if (chapterId === 'country') {
    const k = dossier.chapters.country.krisCommentary;
    const splitGeo = dossier.chapters.country.features.length > 2;
    if (splitGeo) {
      return (
        [
          k.intro,
          k.landscape,
          k.climate,
          k.landmarks,
          {
            expression: 'happy' as const,
            text: `Explore ${countryName}'s additional landmarks and its bustling cities pinned across the map!`,
          },
          k.recap,
        ][screenIndex] || k.intro
      );
    }
    return [k.intro, k.landscape, k.climate, k.landmarks, k.recap][screenIndex] || k.intro;
  }
  const k = dossier.chapters.didYouKnow.krisCommentary;
  return [k.intro, k.discoveriesA, k.discoveriesB, k.recap][screenIndex] || k.intro;
}

export const CountryLearningView: React.FC<CountryLearningViewProps> = ({
  countryCode,
  storageState,
  learningStyle,
  onRecordPartA,
  onVisitChapterScreen,
  onCompleteChapter,
  onToggleStyle,
  onBackToContinent,
  onOpenAtlas,
  onReturnHome,
}) => {
  const resolved = useMemo(() => getResolvedCountry(countryCode), [countryCode]);
  const progressRec: CountryProgressRecord = getCountryProgress(storageState, countryCode);

  const [shareStatus, setShareStatus] = useState<'idle' | 'shared' | 'copied' | 'failed'>('idle');
  const [shareCardUrl, setShareCardUrl] = useState<string | null>(null);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const [stage, setStage] = useState<SubStage>(() => {
    // Restore exact unfinished progress if player returns mid-lesson!
    if (progressRec.lastChapter) {
      const ch = progressRec.chapters[progressRec.lastChapter];
      if (ch && ch.status === 'in_progress' && typeof progressRec.lastChapterScreen === 'number') {
        const totalForLast = resolved?.dossier
          ? getChapterScreenCount(resolved.dossier, progressRec.lastChapter)
          : 5;
        return {
          kind: 'chapter',
          chapterId: progressRec.lastChapter,
          screen: Math.max(0, Math.min(totalForLast - 1, progressRec.lastChapterScreen)),
        };
      }
    }
    if (progressRec.partAVisited) {
      if (
        typeof progressRec.lastPartAStep === 'number' &&
        progressRec.lastPartAStep >= 0 &&
        progressRec.lastPartAStep <= 2 &&
        getCompletedChaptersCount(progressRec) === 0
      ) {
        return { kind: 'partA', step: progressRec.lastPartAStep as 0 | 1 | 2 };
      }
      return { kind: 'hub' };
    }
    return { kind: 'partA', step: 0 };
  });

  // Record screen visits automatically for progress saving & premature completion prevention
  useEffect(() => {
    if (!resolved) return;
    void preloadFlagAsset(resolved.country.code);
    if (stage.kind === 'partA') {
      onRecordPartA(resolved.country.code, stage.step);
    } else if (stage.kind === 'chapter' && resolved.dossier) {
      onVisitChapterScreen(resolved.country.code, stage.chapterId, stage.screen);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, resolved?.country.code]);

  if (!resolved) {
    return (
      <div className="expedition-screen-root">
        <ExpeditionHeader
          title="COUNTRY NOT FOUND"
          stampsCount={storageState.earnedStamps.length}
          learningStyle={learningStyle}
          onReturnHome={onReturnHome}
        />
        <div className="expedition-empty-center">
          <p>We could not locate that country record.</p>
          <button type="button" className="arcade-primary-action-btn" onClick={onReturnHome}>
            RETURN HOME
          </button>
        </div>
      </div>
    );
  }

  const { country, meta, dossier, coverageStatus } = resolved;
  const ratio = getFlagRatio(country.code);
  const completedCount = getCompletedChaptersCount(progressRec);

  const handleBackFromHeader = () => {
    if (stage.kind === 'chapter') {
      setStage({ kind: 'hub' });
      return;
    }
    if (stage.kind === 'partA' && stage.step > 0) {
      setStage({ kind: 'partA', step: (stage.step - 1) as 0 | 1 });
      return;
    }
    onBackToContinent(country.continent);
  };

  // =========================================================================
  // RENDER PART A — COUNTRY INTRODUCTION (A1 -> A2 -> A3)
  // =========================================================================
  if (stage.kind === 'partA') {
    const step = stage.step;
    const partAKris: KrisLine = dossier
      ? step === 0
        ? dossier.partA.krisA1
        : step === 1
        ? dossier.partA.krisA2
        : dossier.partA.krisA3
      : step === 0
      ? {
          expression: 'friendly',
          text: `Welcome to ${country.name}! Look closely at its national flag before we locate ${country.capital} on the map.`,
        }
      : step === 1
      ? {
          expression: 'explaining',
          text: `Locate the gold star on the map—${country.capital} sits inside ${meta.subregion}. Notice its neighbouring borders and coastline!`,
        }
      : {
          expression: 'curious',
          text: `Every Part A ledger gives us verified scale, language, and population baselines before we move on.`,
        };

    return (
      <div className="expedition-screen-root">
        <ExpeditionHeader
          title={country.name.toUpperCase()}
          subtitle={`Country Introduction · ${step + 1} of 3`}
          stampsCount={storageState.earnedStamps.length}
          learningStyle={learningStyle}
          onToggleStyle={onToggleStyle}
          onOpenAtlas={onOpenAtlas}
          onBack={handleBackFromHeader}
          backLabel={step === 0 ? country.continent.toUpperCase() : 'PREVIOUS'}
          onReturnHome={onReturnHome}
        />

        <main className="learning-stage-main">
          <div className="learning-progress-banner">
            <div className="step-pills-row">
              {['1. First Look', '2. Where in the World?', '3. Essential Facts'].map(
                (label, idx) => (
                  <button
                    key={label}
                    type="button"
                    className={`step-crumb-pill ${step === idx ? 'active' : idx < step ? 'visited' : ''}`}
                    onClick={() => {
                      soundEngine.playClick();
                      setStage({ kind: 'partA', step: idx as 0 | 1 | 2 });
                    }}
                  >
                    {label}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="learning-content-shell">
            {step === 0 && (
              <section className="parta-card parta-first-look">
                <div className="lesson-flag-anatomy-grid">
                  <div className="parta-flag-showcase compact-hero">
                    <div
                      className="parta-flag-frame"
                      style={{ '--flag-ratio': String(ratio), aspectRatio: `${ratio}` } as React.CSSProperties}
                    >
                      <FlagAssetImage
                        countryCode={country.code}
                        alt={`National flag of ${country.name}`}
                        className="parta-flag-img"
                      />
                    </div>
                  </div>
                  <div className="anatomy-details-col">
                    <span className="parta-kicker">{country.continent.toUpperCase()} · {meta.subregion.toUpperCase()}</span>
                    <h1 className="parta-country-heading">{country.name}</h1>
                    <p className="parta-intro-paragraph">
                      <RichText text={dossier ? dossier.partA.introHook : country.facts[0]} inline />
                    </p>
                  </div>
                </div>
              </section>
            )}

            {step === 1 && (
              <section className="parta-card parta-where">
                <div className="parta-where-grid">
                  <CountryGeoMap
                    countryCode={country.code}
                    countryName={country.name}
                    capitalName={country.capital}
                    capitalCoords={meta.capitalCoords}
                    size="wide"
                  />
                  <div className="parta-where-details">
                    <span className="parta-kicker">GEOGRAPHICAL POSITION</span>
                    <h2 className="parta-sub-heading">Where in the World is {country.name}?</h2>

                    <div className="geo-stat-pills">
                      <div className="geo-mini-box">
                        <span>CONTINENT</span>
                        <strong>{country.continent}</strong>
                      </div>
                      <div className="geo-mini-box">
                        <span>REGION</span>
                        <strong>{meta.subregion}</strong>
                      </div>
                      <div className="geo-mini-box geo-mini-capital">
                        <span>CAPITAL CITY</span>
                        <strong>★ {country.capital}</strong>
                      </div>
                    </div>

                    <p className="parta-location-copy">
                      <RichText
                        text={
                          dossier
                            ? dossier.partA.locationExplanation
                            : `${country.name} lies within ${meta.subregion} (${country.continent}), governed from its capital ${country.capital} at ${meta.capitalCoords[1].toFixed(2)}° latitude, ${meta.capitalCoords[0].toFixed(2)}° longitude.`
                        }
                        inline
                      />
                    </p>
                  </div>
                </div>
              </section>
            )}

            {step === 2 && (
              <section className="parta-card parta-essentials">
                <span className="parta-kicker">NATIONAL PROFILE LEDGER</span>
                <h2 className="parta-sub-heading">Essential Information — {country.name}</h2>

                <div className="essentials-ledger-grid">
                  <div className="ledger-row">
                    <span>OFFICIAL LANGUAGE(S)</span>
                    <strong>{meta.officialLanguages.join(', ')}</strong>
                  </div>
                  <div className="ledger-row">
                    <span>CURRENCY</span>
                    <strong>{meta.currency}</strong>
                  </div>
                  <div className="ledger-row">
                    <span>TOTAL LAND AREA</span>
                    <strong>{meta.areaKm2.toLocaleString()} km²</strong>
                  </div>
                  <div className="ledger-row">
                    <span>POPULATION ({meta.populationYear} REF.)</span>
                    <strong>{meta.population}</strong>
                  </div>
                  <div className="ledger-row">
                    <span>REGION / CAPITAL</span>
                    <strong>
                      {meta.subregion} · {country.capital}
                    </strong>
                  </div>
                  <div className="ledger-row">
                    <span>FLAG PROPORTIONS</span>
                    <strong>{meta.flagRatio}</strong>
                  </div>
                </div>

                <div className="parta-highlight-box">
                  <span className="highlight-badge">FIELD NOTE</span>
                  <p>
                    <RichText text={dossier ? dossier.partA.nationalHighlight : country.facts[0]} inline />
                  </p>
                </div>
              </section>
            )}

            {learningStyle === 'guided' && (
              <KrisDialogueBox
                expression={partAKris.expression}
                text={partAKris.text}
                compact
              />
            )}
          </div>

          <div className="learning-footer-nav">
            <button
              type="button"
              className="arcade-secondary-action-btn"
              onClick={() => {
                soundEngine.playClick();
                handleBackFromHeader();
              }}
            >
              <ArrowLeft size={14} />
              <span>{step === 0 ? 'CONTINENT MAP' : 'BACK'}</span>
            </button>

            <button
              type="button"
              className="arcade-primary-action-btn"
              onClick={() => {
                soundEngine.playClick();
                if (step < 2) {
                  setStage({ kind: 'partA', step: (step + 1) as 1 | 2 });
                } else {
                  setStage({ kind: 'hub' });
                }
              }}
            >
              <span>
                {step === 0 ? 'NEXT' : step === 1 ? 'SHOW ME MORE' : "LET'S EXPLORE"}
              </span>
              <ArrowRight size={15} />
            </button>
          </div>
        </main>
      </div>
    );
  }

  // =========================================================================
  // RENDER PART B — CHAPTER HUB (4 FIXED CHAPTERS + COVERAGE TRANSPARENCY)
  // =========================================================================
  if (stage.kind === 'hub') {
    const hubDialogue: KrisLine =
      coverageStatus === 'awaiting-research'
        ? {
            expression: 'curious',
            text: `You've explored ${country.name}'s introduction! Its full four chapters are still being prepared—here are verified key facts already on file. Want to discover another completed country in ${country.continent}?`,
          }
        : progressRec.status === 'completed'
        ? {
            expression: 'proud',
            text: `Look at that—all four chapters for ${country.name} are stamped complete! Feel free to revisit any chapter below.`,
          }
        : {
            expression: 'happy',
            text: `Welcome to ${country.name}'s four Learning Chapters. Complete all four—The Flag, History, Geography, and Did You Know?—to earn your stamp in MY ATLAS!`,
          };

    return (
      <div className="expedition-screen-root">
        <ExpeditionHeader
          title={country.name.toUpperCase()}
          subtitle={`Learning Chapters · ${completedCount} of 4 Complete`}
          stampsCount={storageState.earnedStamps.length}
          learningStyle={learningStyle}
          onToggleStyle={onToggleStyle}
          onOpenAtlas={onOpenAtlas}
          onBack={() => onBackToContinent(country.continent)}
          backLabel={country.continent.toUpperCase()}
          onReturnHome={onReturnHome}
        />

        <main className="learning-stage-main hub-main-layout">
          <div className="hub-top-country-bar">
            <div className="hub-country-id">
              <FlagAssetImage
                countryCode={country.code}
                alt={country.name}
                className="hub-flag-thumb"
              />
              <div>
                <div className="hub-title-row">
                  <h1>{country.name}</h1>
                  <span
                    className={`coverage-badge ${coverageStatus === 'complete' ? 'badge-complete' : 'badge-awaiting'}`}
                  >
                    {coverageStatus === 'complete'
                      ? '4 Chapters Available'
                      : 'Chapters Coming Soon'}
                  </span>
                </div>
                <span className="hub-subline">
                  {country.continent} · Capital: {country.capital} ·{' '}
                  <strong>
                    {progressRec.status === 'completed'
                      ? 'Completed ✓'
                      : progressRec.status === 'in_progress'
                      ? `In Progress (${completedCount} of 4 Chapters)`
                      : 'Not Started'}
                  </strong>
                </span>
              </div>
            </div>

            <button
              type="button"
              className="arcade-secondary-action-btn"
              onClick={() => {
                soundEngine.playClick();
                setStage({ kind: 'partA', step: 0 });
              }}
            >
              REVIEW INTRO
            </button>
          </div>

          {learningStyle === 'guided' && (
            <KrisDialogueBox
              expression={hubDialogue.expression}
              text={hubDialogue.text}
              compact
            />
          )}

          {/* Fixed Four Learning Chapters */}
          {coverageStatus === 'complete' && dossier ? (
            <div className="chapters-hub-grid">
              {ALL_CHAPTER_IDS.map((chId) => {
                const info = CHAPTER_META[chId];
                const chProg = progressRec.chapters[chId];
                const totalS = getChapterScreenCount(dossier, chId);
                const visitedS = chProg.visitedScreens.length;
                const Icon = info.Icon;

                return (
                  <div
                    key={chId}
                    className={`chapter-hub-card status-${chProg.status}`}
                  >
                    <div className="chapter-card-top">
                      <span className="chapter-num-tag">CHAPTER {info.number}</span>
                      <span className={`chapter-status-pill pill-${chProg.status}`}>
                        {chProg.status === 'completed'
                          ? 'COMPLETED ✓'
                          : chProg.status === 'in_progress'
                          ? `IN PROGRESS (${visitedS}/${totalS})`
                          : 'NOT STARTED'}
                      </span>
                    </div>

                    <div className="chapter-card-body">
                      <div className="chapter-icon-box">
                        <Icon size={22} />
                      </div>
                      <div>
                        <h3>{info.title}</h3>
                        <p>{info.subtitle}</p>
                      </div>
                    </div>

                    <div className="chapter-card-footer">
                      <span className="chapter-screens-count">{totalS} screens</span>
                      <button
                        type="button"
                        className="chapter-enter-btn"
                        onClick={() => {
                          soundEngine.playClick();
                          const resumeScreen =
                            chProg.status === 'in_progress' &&
                            progressRec.lastChapter === chId &&
                            typeof progressRec.lastChapterScreen === 'number'
                              ? progressRec.lastChapterScreen
                              : 0;
                          setStage({
                            kind: 'chapter',
                            chapterId: chId,
                            screen: Math.max(0, Math.min(totalS - 1, resumeScreen)),
                          });
                        }}
                      >
                        <span>
                          {chProg.status === 'completed'
                            ? 'REVISIT'
                            : chProg.status === 'in_progress'
                            ? 'RESUME'
                            : 'START CHAPTER'}
                        </span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Honest Coming Soon Notice + Verified Key Facts */
            <div className="awaiting-research-panel">
              <div className="awaiting-banner">
                <Compass size={22} />
                <div>
                  <h3>FULL CHAPTERS COMING SOON</h3>
                  <p>
                    You have reviewed {country.name}&rsquo;s flag, map location, capital, language,
                    currency, and size. Full illustrated lessons on its flag history, heritage, and
                    geography are being carefully researched and prepared—in the meantime, explore
                    the verified facts already collected for {country.name}.
                  </p>
                </div>
              </div>

              <div className="awaiting-existing-facts">
                <h4>KEY FACTS FOR {country.name.toUpperCase()}</h4>
                <ul>
                  {country.facts.map((f, idx) => (
                    <li key={idx}>
                      <RichText text={f} inline />
                    </li>
                  ))}
                  {country.hints.map((h, idx) => (
                    <li key={`h-${idx}`}>
                      <RichText text={h} inline />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="awaiting-chapters-locked-grid">
                {ALL_CHAPTER_IDS.map((chId) => {
                  const info = CHAPTER_META[chId];
                  return (
                    <div key={chId} className="locked-chapter-stub">
                      <span>Chapter {info.number} · {info.title}</span>
                      <span className="awaiting-pill">COMING SOON</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="learning-footer-nav">
            <button
              type="button"
              className="arcade-secondary-action-btn"
              onClick={() => {
                soundEngine.playClick();
                onBackToContinent(country.continent);
              }}
            >
              <ArrowLeft size={14} />
              <span>BACK TO {country.continent.toUpperCase()}</span>
            </button>

            {progressRec.status === 'completed' && (
              <div className="hub-completed-actions">
                <button
                  type="button"
                  className="arcade-secondary-action-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    setShareStatus('idle');
                    setStage({ kind: 'celebration', newlyStamped: false });
                  }}
                >
                  <Share2 size={14} />
                  <span>SHARE DISCOVERY</span>
                </button>
                <button
                  type="button"
                  className="arcade-primary-action-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenAtlas();
                  }}
                >
                  <BookOpen size={15} />
                  <span>VIEW IN MY ATLAS</span>
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  // =========================================================================
  // RENDER COUNTRY COMPLETION CELEBRATION (ONLY WHEN AUTHORITATIVELY 4/4 COMPLETE)
  // =========================================================================
  if (stage.kind === 'celebration' && dossier && progressRec.status === 'completed') {
    const celebrationDialogue = `${dossier.krisCompletion.text} Why not share your discovery with friends?`;

    const handleShareClick = async () => {
      soundEngine.playClick();
      const outcome = await triggerCountryDiscoveryShare(country.name);
      if (outcome === 'copied') {
        soundEngine.playCopySuccess();
        setShareStatus('copied');
      } else if (outcome === 'shared') {
        soundEngine.playCopySuccess();
        setShareStatus('shared');
      } else if (outcome === 'failed') {
        setShareStatus('failed');
      }
    };

    const handleCopyFallback = async () => {
      soundEngine.playClick();
      const outcome = await copyDiscoveryShareMessage(country.name);
      if (outcome === 'copied') {
        soundEngine.playCopySuccess();
        setShareStatus('copied');
      } else {
        setShareStatus('failed');
      }
    };

    const handleOpenShareCard = async () => {
      soundEngine.playClick();
      setIsCardModalOpen(true);
      try {
        const pngUrl = await generateDiscoveryCardPng(
          country.name,
          country.code,
          storageState.earnedStamps.length
        );
        setShareCardUrl(pngUrl);
      } catch {
        setShareCardUrl(null);
      }
    };

    return (
      <div className="expedition-screen-root">
        <ExpeditionHeader
          title={`${country.name.toUpperCase()} · STAMP EARNED`}
          subtitle="COUNTRY EXPEDITION COMPLETE"
          stampsCount={storageState.earnedStamps.length}
          learningStyle={learningStyle}
          onBack={() => setStage({ kind: 'hub' })}
          backLabel="CHAPTERS"
          onOpenAtlas={onOpenAtlas}
          onReturnHome={onReturnHome}
        />

        <main className="celebration-stage">
          <div className="celebration-passport-card">
            <div className="passport-stamp-seal" aria-label="Official Country Stamp Earned">
              <div className="stamp-inner-ring">
                <span className="stamp-top">VEXIQUEST ATLAS</span>
                <span className="stamp-code">{country.code.toUpperCase()}</span>
                <span className="stamp-bottom">4 / 4 COMPLETE</span>
              </div>
            </div>

            <div
              className="celebration-flag-wrap"
              style={{ '--flag-ratio': String(ratio), aspectRatio: `${ratio}` } as React.CSSProperties}
            >
              <FlagAssetImage
                countryCode={country.code}
                alt={country.name}
                className="celebration-flag-img"
              />
            </div>

            <span className="celeb-kicker">
              {stage.newlyStamped ? 'NEW ATLAS STAMP UNLOCKED' : 'COUNTRY EXPEDITION COMPLETE'}
            </span>
            <h1 className="celeb-title">{country.name}</h1>
            <p className="celeb-sub">
              You completed The Flag, A Little History, The Country, and Did You Know? Your stamp is
              recorded in MY ATLAS ({storageState.earnedStamps.length} / 195).
            </p>
          </div>

          {shareStatus === 'copied' && (
            <div className="share-confirm-toast" role="status" aria-live="polite">
              <Check size={16} />
              <div>
                <strong>DISCOVERY COPIED!</strong>
                <span>Your message is ready to share.</span>
              </div>
            </div>
          )}

          {shareStatus === 'shared' && (
            <div className="share-confirm-toast" role="status" aria-live="polite">
              <Check size={16} />
              <div>
                <strong>DISCOVERY SHARED!</strong>
                <span>Thanks for inviting friends to explore VexiQuest.</span>
              </div>
            </div>
          )}

          {shareStatus === 'failed' && (
            <div className="share-confirm-toast share-confirm-error" role="status" aria-live="polite">
              <span>Clipboard access was blocked by your browser—please copy the link vexiquest.vercel.app directly.</span>
            </div>
          )}

          {/* Mr. Kris ALWAYS joins Country Completion Celebration regardless of Guided/Self-Guided */}
          <KrisDialogueBox
            expression={dossier.krisCompletion.expression}
            text={celebrationDialogue}
            variant="portrait"
          />

          <div className="celebration-actions">
            <button
              type="button"
              className="arcade-primary-action-btn"
              onClick={() => {
                soundEngine.playClick();
                onOpenAtlas();
              }}
            >
              <BookOpen size={15} />
              <span>VIEW MY ATLAS</span>
            </button>
            <button
              type="button"
              className="arcade-primary-action-btn celeb-explore-btn"
              onClick={() => {
                soundEngine.playClick();
                onBackToContinent(country.continent);
              }}
            >
              <span>EXPLORE MORE COUNTRIES</span>
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="arcade-secondary-action-btn share-discovery-btn"
              onClick={handleShareClick}
            >
              <Share2 size={14} />
              <span>SHARE MY DISCOVERY</span>
            </button>
            <button
              type="button"
              className="arcade-secondary-action-btn"
              onClick={handleOpenShareCard}
              title="Preview & download your official discovery ticket"
            >
              <span>DISCOVERY TICKET</span>
            </button>
          </div>
        </main>

        {isCardModalOpen && (
          <div
            className="expedition-modal-backdrop"
            onClick={() => setIsCardModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${country.name} Shareable Discovery Ticket`}
          >
            <div className="expedition-modal-card ticket-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="expedition-modal-head">
                <div>
                  <span className="modal-kicker">VEXIQUEST — COUNTRY DISCOVERY PASS</span>
                  <h3>{country.name.toUpperCase()}</h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setIsCardModalOpen(false)}
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="expedition-modal-body">
                <DiscoveryTicketView
                  countryName={country.name}
                  countryCode={country.code}
                  stampsCount={storageState.earnedStamps.length}
                />

                <div className="share-card-modal-actions">
                  <button
                    type="button"
                    className="arcade-secondary-action-btn"
                    onClick={handleCopyFallback}
                  >
                    <Copy size={14} />
                    <span>COPY SHARE MESSAGE</span>
                  </button>
                  {shareCardUrl && (
                    <a
                      href={shareCardUrl}
                      download={`vexiquest-${country.code}-discovery-ticket.png`}
                      className="arcade-primary-action-btn share-download-link"
                    >
                      <span>SAVE PNG TICKET</span>
                      <ArrowRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // RENDER PART B — INDIVIDUAL CHAPTER SCREENS (FIXED LESSONS + GATE)
  // =========================================================================
  if (stage.kind === 'chapter' && dossier) {
    const { chapterId, screen } = stage;
    const chMeta = CHAPTER_META[chapterId];
    const totalS = getChapterScreenCount(dossier, chapterId);
    const chProgress = progressRec.chapters[chapterId];
    const isFinalRecap = screen === totalS - 1;
    const allVisited = canCompleteChapter(progressRec, chapterId, totalS);
    const krisLine = getChapterKrisLine(dossier, country.name, chapterId, screen);

    return (
      <div className="expedition-screen-root">
        <ExpeditionHeader
          title={`${country.name.toUpperCase()} · CH.${chMeta.number}`}
          subtitle={`${chMeta.title} (${screen + 1} / ${totalS})`}
          stampsCount={storageState.earnedStamps.length}
          learningStyle={learningStyle}
          onToggleStyle={onToggleStyle}
          onOpenAtlas={onOpenAtlas}
          onBack={() => setStage({ kind: 'hub' })}
          backLabel="CHAPTERS"
          onReturnHome={onReturnHome}
        />

        <main className="learning-stage-main">
          {/* Chapter Progress Dots */}
          <div className="chapter-top-stepper">
            <div className="stepper-dots-group" aria-label={`Screen ${screen + 1} of ${totalS}`}>
              {Array.from({ length: totalS }).map((_, idx) => {
                const visited = chProgress.visitedScreens.includes(idx);
                const isCurr = idx === screen;
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`chapter-step-dot ${isCurr ? 'current' : visited ? 'visited' : ''}`}
                    onClick={() => {
                      soundEngine.playClick();
                      setStage({ kind: 'chapter', chapterId, screen: idx });
                    }}
                    title={`Screen ${idx + 1}${visited ? ' (visited)' : ''}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <span className="stepper-fraction">
              SCREEN {screen + 1} OF {totalS}
            </span>
          </div>

          <div className="learning-content-shell">
            <ChapterLessonContent
              key={`${country.code}-${chapterId}`}
              chapterId={chapterId}
              screenIndex={screen}
              country={country}
              meta={meta}
              dossier={dossier}
            />

            {learningStyle === 'guided' && (
              <KrisDialogueBox
                expression={krisLine.expression}
                text={krisLine.text}
                compact
              />
            )}
          </div>

          <div className="learning-footer-nav">
            <button
              type="button"
              className="arcade-secondary-action-btn"
              onClick={() => {
                soundEngine.playClick();
                if (screen > 0) {
                  setStage({ kind: 'chapter', chapterId, screen: screen - 1 });
                } else {
                  setStage({ kind: 'hub' });
                }
              }}
            >
              <ArrowLeft size={14} />
              <span>{screen === 0 ? 'CHAPTER HUB' : 'BACK'}</span>
            </button>

            {!isFinalRecap ? (
              <button
                type="button"
                className="arcade-primary-action-btn"
                onClick={() => {
                  soundEngine.playClick();
                  setStage({ kind: 'chapter', chapterId, screen: screen + 1 });
                }}
              >
                <span>{screen === totalS - 2 ? 'CHAPTER RECAP' : 'NEXT'}</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                className="arcade-primary-action-btn complete-chapter-btn"
                disabled={!allVisited}
                onClick={() => {
                  const res = onCompleteChapter(country.code, chapterId, totalS);
                  const remainingAfter = ALL_CHAPTER_IDS.every((id) =>
                    id === chapterId
                      ? true
                      : progressRec.chapters[id].status === 'completed'
                  );
                  if (remainingAfter) {
                    soundEngine.playStampAward();
                    soundEngine.playTrack('expedition-celebration');
                    setStage({ kind: 'celebration', newlyStamped: res.newlyAwardedStamp });
                  } else {
                    soundEngine.playChapterComplete();
                    setStage({ kind: 'hub' });
                  }
                }}
              >
                <Check size={15} />
                <span>
                  {!allVisited
                    ? `VISIT ALL ${totalS} SCREENS (${chProgress.visitedScreens.length}/${totalS})`
                    : chProgress.status === 'completed'
                    ? 'CHAPTER ALREADY COMPLETE · CONTINUE'
                    : 'COMPLETE CHAPTER'}
                </span>
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  return null;
};

export { KrisPortrait };
