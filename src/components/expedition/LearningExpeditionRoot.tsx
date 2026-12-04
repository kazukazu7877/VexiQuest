import React, { useState, useEffect } from 'react';
import type {
  ChapterId,
  ExpeditionStorageState,
  LearningStyle,
} from '../../types/expedition';
import {
  completeChapterProgress,
  recordChapterScreenVisit,
  recordPartAStep,
  saveExpeditionState,
  updateIntroCompleted,
  updatePreferredLearningStyle,
} from '../../utils/expeditionStorage';
import { getCountryByCode } from '../../data/expeditionDossiers';
import { ExpeditionIntro } from './ExpeditionIntro';
import { ExpeditionWorldMap } from './ExpeditionWorldMap';
import { ExpeditionContinentMap } from './ExpeditionContinentMap';
import { CountryLearningView } from './CountryLearningView';
import { ExpeditionAtlas } from './ExpeditionAtlas';
import { LearningStyleModal } from './LearningStyleModal';
import { soundEngine } from '../../utils/soundEngine';

type ExpeditionSubScreen = 'intro' | 'world' | 'continent' | 'learn' | 'atlas';

interface LearningExpeditionRootProps {
  storageState: ExpeditionStorageState;
  forceIntro?: boolean;
  onUpdateStorage: (next: ExpeditionStorageState) => void;
  onReturnHome: () => void;
}

export const LearningExpeditionRoot: React.FC<LearningExpeditionRootProps> = ({
  storageState,
  forceIntro = false,
  onUpdateStorage,
  onReturnHome,
}) => {
  const [subScreen, setSubScreen] = useState<ExpeditionSubScreen>(() =>
    forceIntro || !storageState.introCompleted ? 'intro' : 'world'
  );
  const [activeContinent, setActiveContinent] = useState<string>(
    () => storageState.lastSelectedContinent || 'Asia'
  );
  const [activeCountryCode, setActiveCountryCode] = useState<string | null>(
    () => storageState.lastSelectedCountryCode || null
  );
  const [pendingStyleCountryCode, setPendingStyleCountryCode] = useState<string | null>(null);
  const [returnFromAtlasScreen, setReturnFromAtlasScreen] =
    useState<ExpeditionSubScreen>('world');

  // Switch between Learning Expedition themes smoothly as the player navigates
  useEffect(() => {
    soundEngine.playTrack(subScreen === 'learn' ? 'expedition-learn' : 'expedition-world');
  }, [subScreen]);

  const handleCompleteIntro = () => {
    const next = updateIntroCompleted(storageState, true);
    onUpdateStorage(next);
    setSubScreen('world');
  };

  const handleSelectContinentExplore = (continentId: string) => {
    setActiveContinent(continentId);
    const next = saveExpeditionState({
      ...storageState,
      lastSelectedContinent: continentId,
    });
    onUpdateStorage(next);
    setSubScreen('continent');
  };

  const handleRequestLearnCountry = (code: string) => {
    const lower = code.toLowerCase();
    const country = getCountryByCode(lower);
    if (country) {
      setActiveContinent(country.continent);
    }

    if (!storageState.preferredLearningStyle) {
      setPendingStyleCountryCode(lower);
      return;
    }

    setActiveCountryCode(lower);
    const next = saveExpeditionState({
      ...storageState,
      lastSelectedContinent: country?.continent || activeContinent,
      lastSelectedCountryCode: lower,
    });
    onUpdateStorage(next);
    setSubScreen('learn');
  };

  const handleConfirmLearningStyle = (style: LearningStyle) => {
    let next = updatePreferredLearningStyle(storageState, style);
    if (pendingStyleCountryCode) {
      const code = pendingStyleCountryCode;
      const country = getCountryByCode(code);
      next = saveExpeditionState({
        ...next,
        lastSelectedContinent: country?.continent || activeContinent,
        lastSelectedCountryCode: code,
      });
      onUpdateStorage(next);
      setActiveCountryCode(code);
      setPendingStyleCountryCode(null);
      setSubScreen('learn');
    } else {
      onUpdateStorage(next);
    }
  };

  const handleToggleLearningStyle = () => {
    const nextStyle: LearningStyle =
      storageState.preferredLearningStyle === 'self-guided' ? 'guided' : 'self-guided';
    const next = updatePreferredLearningStyle(storageState, nextStyle);
    onUpdateStorage(next);
  };

  const handleRecordPartA = (code: string, step: number) => {
    const next = recordPartAStep(storageState, code, step);
    onUpdateStorage(next);
  };

  const handleVisitChapterScreen = (code: string, chapterId: ChapterId, screen: number) => {
    const next = recordChapterScreenVisit(storageState, code, chapterId, screen);
    onUpdateStorage(next);
  };

  const handleCompleteChapter = (
    code: string,
    chapterId: ChapterId,
    totalScreens: number
  ) => {
    const res = completeChapterProgress(storageState, code, chapterId, totalScreens);
    onUpdateStorage(res.state);
    return { newlyAwardedStamp: res.newlyAwardedStamp };
  };

  const handleOpenAtlas = () => {
    if (subScreen !== 'atlas') {
      setReturnFromAtlasScreen(subScreen);
    }
    setSubScreen('atlas');
  };

  const pendingCountry = pendingStyleCountryCode
    ? getCountryByCode(pendingStyleCountryCode)
    : undefined;

  return (
    <div className="learning-expedition-container">
      {subScreen === 'intro' && (
        <ExpeditionIntro
          onComplete={handleCompleteIntro}
          onSkip={handleCompleteIntro}
        />
      )}

      {subScreen === 'world' && (
        <ExpeditionWorldMap
          storageState={storageState}
          onSelectContinentExplore={handleSelectContinentExplore}
          onOpenAtlas={handleOpenAtlas}
          onReplayIntro={() => setSubScreen('intro')}
          onToggleStyle={handleToggleLearningStyle}
          onReturnHome={onReturnHome}
        />
      )}

      {subScreen === 'continent' && (
        <ExpeditionContinentMap
          continent={activeContinent}
          storageState={storageState}
          initialCountryCode={activeCountryCode}
          onStartLearnCountry={handleRequestLearnCountry}
          onBackToWorld={() => setSubScreen('world')}
          onOpenAtlas={handleOpenAtlas}
          onToggleStyle={handleToggleLearningStyle}
          onReturnHome={onReturnHome}
        />
      )}

      {subScreen === 'learn' && activeCountryCode && (
        <CountryLearningView
          key={activeCountryCode}
          countryCode={activeCountryCode}
          storageState={storageState}
          learningStyle={storageState.preferredLearningStyle || 'guided'}
          onRecordPartA={handleRecordPartA}
          onVisitChapterScreen={handleVisitChapterScreen}
          onCompleteChapter={handleCompleteChapter}
          onToggleStyle={handleToggleLearningStyle}
          onBackToContinent={(cont) => {
            setActiveContinent(cont);
            setSubScreen('continent');
          }}
          onOpenAtlas={handleOpenAtlas}
          onReturnHome={onReturnHome}
        />
      )}

      {subScreen === 'atlas' && (
        <ExpeditionAtlas
          storageState={storageState}
          onOpenCountry={handleRequestLearnCountry}
          onBack={() =>
            setSubScreen(
              returnFromAtlasScreen === 'atlas' ? 'world' : returnFromAtlasScreen
            )
          }
          backLabel={
            returnFromAtlasScreen === 'learn'
              ? 'LESSON'
              : returnFromAtlasScreen === 'continent'
              ? 'CONTINENT'
              : 'WORLD MAP'
          }
          onGoWorldMap={() => setSubScreen('world')}
          onReturnHome={onReturnHome}
        />
      )}

      {/* Guided vs Self-Guided Learning Style Selector */}
      <LearningStyleModal
        isOpen={Boolean(pendingStyleCountryCode)}
        countryName={pendingCountry?.name || 'this country'}
        currentStyle={storageState.preferredLearningStyle}
        onSelectStyle={handleConfirmLearningStyle}
        onClose={() => setPendingStyleCountryCode(null)}
      />
    </div>
  );
};
