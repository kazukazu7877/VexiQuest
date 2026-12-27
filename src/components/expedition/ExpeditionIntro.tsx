import React, { useState, useEffect, useCallback } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { KrisDialogueBox } from './KrisDialogueBox';
import type { KrisExpression } from '../../types/expedition';
import { Compass, Flag, Globe, MapPin, BookOpen, HelpCircle, ArrowRight } from '../Icons';
import { FlagAssetImage } from '../FlagAssetImage';
import { loadExpeditionAtlas, getCachedAtlasSync, type ExpeditionFeatureCollection } from '../../utils/expeditionMapLoader';
import { soundEngine } from '../../utils/soundEngine';

interface IntroStep {
  sceneNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  expression: KrisExpression;
  dialogue: string;
  isFinal?: boolean;
}

const INTRO_STEPS: IntroStep[] = [
  {
    sceneNumber: 1,
    title: 'MEET KRISTOPHER',
    expression: 'friendly',
    dialogue: "Hey! There you are! I've been waiting for a fellow explorer!",
  },
  {
    sceneNumber: 1,
    title: 'MEET KRISTOPHER',
    expression: 'excited',
    dialogue: "I'm Kristopher... but you can call me Mr. Kris!",
  },
  {
    sceneNumber: 2,
    title: 'A WORLD FULL OF STORIES',
    expression: 'happy',
    dialogue:
      "Look at that! Seven continents, hundreds of fascinating places, and so many stories waiting to be discovered!",
  },
  {
    sceneNumber: 3,
    title: 'MORE THAN JUST FLAGS',
    expression: 'explaining',
    dialogue:
      "Here, we're not just memorising flags. We're discovering what makes every country special.",
  },
  {
    sceneNumber: 4,
    title: 'YOUR VERY OWN ATLAS',
    expression: 'proud',
    dialogue:
      'Every country you fully explore earns a place in your very own MY ATLAS!',
  },
  {
    sceneNumber: 5,
    title: 'THE EXPEDITION BEGINS',
    expression: 'excited',
    dialogue:
      'So, what do you say, explorer? Ready to discover the world with me?',
    isFinal: true,
  },
];

const CONTINENT_REVEAL_ORDER = [
  'North America',
  'South America',
  'Europe',
  'Africa',
  'Asia',
  'Oceania',
  'Antarctica',
];

const DISCOVERY_PILLARS = [
  { label: 'Flags', sub: 'Colours, origins & symbols', Icon: Flag },
  { label: 'History', sub: 'Milestones & turning points', Icon: BookOpen },
  { label: 'Geography', sub: 'Rivers, peaks & climates', Icon: Globe },
  { label: 'Culture', sub: 'Traditions & languages', Icon: Compass },
  { label: 'Landmarks', sub: 'Cities & natural wonders', Icon: MapPin },
  { label: 'Facts', sub: 'Surprising true stories', Icon: HelpCircle },
];

interface ExpeditionIntroProps {
  onComplete: () => void;
  onSkip: () => void;
}

export const ExpeditionIntro: React.FC<ExpeditionIntroProps> = ({
  onComplete,
  onSkip,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [revealedContinents, setRevealedContinents] = useState(1);
  const [stampedDemo, setStampedDemo] = useState(false);
  const [atlas, setAtlas] = useState<ExpeditionFeatureCollection | null>(getCachedAtlasSync);

  const currentStep = INTRO_STEPS[stepIndex];

  // Preload world atlas during intro so transition into World Map is instantaneous
  useEffect(() => {
    if (!atlas) {
      loadExpeditionAtlas().then(setAtlas).catch(() => {});
    }
  }, [atlas]);

  // Animate 7 continents sequentially during Scene 2
  useEffect(() => {
    if (currentStep.sceneNumber !== 2) return;
    const id = window.setInterval(() => {
      setRevealedContinents((prev) => {
        if (prev >= 7) {
          window.clearInterval(id);
          return 7;
        }
        return prev + 1;
      });
    }, 280);
    return () => window.clearInterval(id);
  }, [currentStep.sceneNumber]);

  // Animate sample Atlas stamp during Scene 4
  useEffect(() => {
    if (currentStep.sceneNumber !== 4) return;
    const id = window.setTimeout(() => setStampedDemo(true), 420);
    return () => window.clearTimeout(id);
  }, [currentStep.sceneNumber]);

  const handleAdvance = useCallback(() => {
    soundEngine.playClick();
    if (stepIndex < INTRO_STEPS.length - 1) {
      const nextStep = INTRO_STEPS[stepIndex + 1];
      if (nextStep.sceneNumber === 2) setRevealedContinents(1);
      if (nextStep.sceneNumber === 4) setStampedDemo(false);
      if (nextStep.sceneNumber === 5) setRevealedContinents(7);
      setStepIndex(stepIndex + 1);
    } else {
      onComplete();
    }
  }, [stepIndex, onComplete]);

  // Support Enter key to advance
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAdvance();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAdvance]);

  const renderWorldMiniMap = (litCount: number) => {
    if (!atlas) {
      return (
        <div className="intro-minimap-placeholder">
          <Globe size={48} />
          <span>INITIALISING WORLD CHART...</span>
        </div>
      );
    }
    const proj = geoNaturalEarth1().fitExtent([[12, 12], [628, 308]], atlas as never);
    const pathGen = geoPath(proj);
    const activeContinents = new Set(CONTINENT_REVEAL_ORDER.slice(0, litCount));

    return (
      <svg viewBox="0 0 640 320" className="intro-world-svg" aria-label="Seven continents map preview">
        {atlas.features.map((f) => {
          const isLit = activeContinents.has(f.properties.continent);
          const d = pathGen(f as never) || '';
          return (
            <path
              key={f.id}
              d={d}
              fill={isLit ? '#2E6256' : '#122126'}
              stroke={isLit ? '#C5AE80' : '#1B3036'}
              strokeWidth={isLit ? 0.65 : 0.4}
              style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
            />
          );
        })}
      </svg>
    );
  };

  return (
    <div className="expedition-intro-screen">
      {/* Subtle Cartographic Backdrop */}
      <div className="intro-grid-backdrop" aria-hidden="true" />

      <div className="intro-topbar">
        <div className="intro-scene-indicator">
          <Compass size={14} className="intro-spin-slow" />
          <span>
            SCENE {currentStep.sceneNumber} / 5 · {currentStep.title}
          </span>
        </div>

        <button
          type="button"
          className="intro-skip-btn"
          onClick={() => {
            soundEngine.playClick();
            onSkip();
          }}
        >
          SKIP INTRO <ArrowRight size={12} />
        </button>
      </div>

      {/* Main Visual Stage */}
      <main className="intro-stage">
        {currentStep.sceneNumber === 1 && (
          <div className="intro-scene-visual intro-scene-1">
            <div className="intro-kris-hero">
              <div className="intro-kris-figure-wrap">
                <img
                  src="/characters/kris/full-body.png"
                  alt="Kristopher — Mr. Kris full body illustration"
                  className="intro-full-body-img"
                  draggable={false}
                />
              </div>
              <div className="intro-name-plaque">
                <span className="name-eyebrow">EXPEDITION COMPANION</span>
                <h1 className="name-main">KRISTOPHER</h1>
                <p className="name-quote">&ldquo;You can call me Mr. Kris!&rdquo;</p>
                <p className="name-sub">
                  A curious traveller and your guide across flags, history, and landscapes around the
                  world.
                </p>
              </div>
            </div>
          </div>
        )}

        {currentStep.sceneNumber === 2 && (
          <div className="intro-scene-visual intro-scene-2">
            {renderWorldMiniMap(revealedContinents)}
            <div className="intro-continent-chips">
              {CONTINENT_REVEAL_ORDER.map((name, i) => (
                <span
                  key={name}
                  className={`intro-cont-chip ${i < revealedContinents ? 'lit' : ''}`}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}

        {currentStep.sceneNumber === 3 && (
          <div className="intro-scene-visual intro-scene-3">
            <div className="intro-pillars-grid">
              {DISCOVERY_PILLARS.map(({ label, sub, Icon }) => (
                <div key={label} className="intro-pillar-tile">
                  <div className="intro-pillar-icon">
                    <Icon size={18} />
                  </div>
                  <div className="intro-pillar-text">
                    <strong>{label}</strong>
                    <span>{sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep.sceneNumber === 4 && (
          <div className="intro-scene-visual intro-scene-4">
            <div className="intro-atlas-journal-mockup">
              <div className="journal-cover-header">
                <img src="/characters/kris/prop-map.png" alt="" className="journal-map-icon" />
                <div>
                  <span className="journal-title">MY ATLAS · EXPEDITION JOURNAL</span>
                  <span className="journal-sub">Complete all 4 chapters per nation to earn a stamp</span>
                </div>
              </div>
              <div className="journal-stamp-preview-row">
                {[
                  { code: 'jp', name: 'JAPAN', active: true },
                  { code: 'in', name: 'INDIA', active: stampedDemo },
                  { code: 'br', name: 'BRAZIL', active: false },
                ].map((slot) => (
                  <div key={slot.code} className={`journal-stamp-slot ${slot.active ? 'stamped' : ''}`}>
                    <FlagAssetImage countryCode={slot.code} alt={slot.name} className="slot-flag-mini" />
                    <span className="slot-country-name">{slot.name}</span>
                    {slot.active ? (
                      <span className="slot-seal">STAMPED ✓</span>
                    ) : (
                      <span className="slot-pending">LOCKED</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentStep.sceneNumber === 5 && (
          <div className="intro-scene-visual intro-scene-5">
            {renderWorldMiniMap(7)}
          </div>
        )}

        {/* Dialogue Area */}
        <div className="intro-dialogue-dock">
          <KrisDialogueBox
            expression={currentStep.expression}
            text={currentStep.dialogue}
            variant="portrait"
            showContinueHint={!currentStep.isFinal}
            onAdvance={handleAdvance}
            actions={
              currentStep.isFinal ? (
                <button
                  type="button"
                  className="arcade-primary-action-btn intro-start-btn"
                  onClick={() => {
                    soundEngine.playMapSelect();
                    onComplete();
                  }}
                >
                  <span>LET&apos;S EXPLORE!</span>
                  <ArrowRight size={15} />
                </button>
              ) : undefined
            }
          />
          <div className="intro-progress-dots" aria-hidden="true">
            {INTRO_STEPS.map((_, idx) => (
              <span
                key={idx}
                className={`intro-dot ${idx === stepIndex ? 'active' : idx < stepIndex ? 'done' : ''}`}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
