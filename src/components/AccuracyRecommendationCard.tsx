import React from 'react';
import { ArrowRight, Globe } from './Icons';
import {
  computeGameplayAccuracy,
  getAccuracyFeedback,
} from '../utils/accuracyFeedback';
import { soundEngine } from '../utils/soundEngine';

interface AccuracyRecommendationCardProps {
  correctCount: number;
  incorrectCount: number;
  onExploreExpedition: () => void;
}

export const AccuracyRecommendationCard: React.FC<AccuracyRecommendationCardProps> = ({
  correctCount,
  incorrectCount,
  onExploreExpedition,
}) => {
  const calc = computeGameplayAccuracy(correctCount, incorrectCount);
  const feedback = getAccuracyFeedback(calc);

  return (
    <section
      className={`accuracy-rec-card rec-${feedback.category}`}
      aria-label="Learning Expedition recommendation"
    >
      <div className="accuracy-rec-portrait">
        <img
          src={`/characters/kris/${feedback.krisExpression}.png`}
          alt="Mr. Kris"
          className="accuracy-rec-kris-img"
        />
      </div>

      <div className="accuracy-rec-body">
        <div className="accuracy-rec-meta">
          <span className="accuracy-rec-pill">
            {calc.displayAccuracy !== null
              ? `ACCURACY ${calc.displayAccuracy}% · ${feedback.categoryLabel.toUpperCase()}`
              : 'NEW EXPEDITION'}
          </span>
        </div>

        <h2 className="accuracy-rec-headline">{feedback.headline}</h2>
        <p className="accuracy-rec-supporting">{feedback.supporting}</p>
      </div>

      <div className="accuracy-rec-action">
        <button
          type="button"
          className="accuracy-rec-cta-btn"
          onClick={() => {
            soundEngine.playClick();
            onExploreExpedition();
          }}
        >
          <Globe size={13} />
          <span>LEARN WITH MR. KRIS</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </section>
  );
};
