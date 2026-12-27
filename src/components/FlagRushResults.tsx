import React, { useState } from 'react';
import type { FlagRushResult, FlagRushPersonalBest } from '../types/game';
import { Trophy, Home, Copy, ChevronDown, ChevronUp, Check, Zap } from './Icons';
import { AccuracyRecommendationCard } from './AccuracyRecommendationCard';
import { FlagAssetImage } from './FlagAssetImage';
import { computeGameplayAccuracy } from '../utils/accuracyFeedback';
import { soundEngine } from '../utils/soundEngine';

interface FlagRushResultsProps {
  result: FlagRushResult;
  personalBest: FlagRushPersonalBest;
  isNewRecord: boolean;
  onReturnHome: () => void;
  onOpenLearningExpedition: () => void;
}

export const FlagRushResults: React.FC<FlagRushResultsProps> = ({
  result,
  personalBest,
  isNewRecord,
  onReturnHome,
  onOpenLearningExpedition,
}) => {
  const [copySuccess, setCopySuccess] = useState<boolean>(false);
  const [isReviewOpen, setIsReviewOpen] = useState<boolean>(false);

  const accuracyCalc = computeGameplayAccuracy(result.totalCorrect, result.totalIncorrect);
  const accuracyDisplay = accuracyCalc.rawAccuracy !== null ? `${Number(accuracyCalc.rawAccuracy.toFixed(2))}%` : '—';
  const skippedCount = result.totalSkipped ?? 0;

  // Generate shareable formatted text
  const shareText = `I identified ${result.score} flags, got ${result.totalIncorrect} wrong and skipped ${skippedCount} in VexiQuest Flag Rush!\n\nCan you beat my score?\n\nhttps://vexiquest.vercel.app`;

  // Copy with fallback
  const handleCopyResult = async () => {
    soundEngine.playClick();
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(shareText);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      // Fallback using temporary textarea
      try {
        const textArea = document.createElement('textarea');
        textArea.value = shareText;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      soundEngine.playCopySuccess();
      setCopySuccess(true);
    } else {
      window.prompt('Copy your Flag Rush score:', shareText);
    }
  };

  const handleHomeClick = () => {
    soundEngine.playClick();
    onReturnHome();
  };

  return (
    <div className="rush-results-container" role="dialog" aria-modal="true" aria-labelledby="rush-results-title">
      <div className="rush-results-card">
        {/* Header */}
        <header className="rush-results-header">
          <div className="rush-results-tag">
            <Zap size={14} />
            <span>SPEEDRUN CHALLENGE</span>
          </div>
          <h1 id="rush-results-title" className="rush-results-title">TIME&apos;S UP!</h1>
          {isNewRecord && (
            <div className="rush-new-record-pill">
              <Trophy size={14} />
              <span>★ NEW PERSONAL RECORD! ★</span>
            </div>
          )}
        </header>

        {/* Hero Score Showcase */}
        <div className="rush-hero-score-box">
          <span className="rush-score-digits">{result.score}</span>
          <span className="rush-score-unit">FLAGS</span>
        </div>

        {/* Dynamic Post-Copy Friendly Confirmation Banner */}
        {copySuccess && (
          <div className="rush-copy-banner" role="status">
            <div className="copy-banner-heading">
              <Check size={16} />
              <span>RESULT COPIED!</span>
            </div>
            <p className="copy-banner-text">
              Your score is ready to share! Paste it into a chat, post or story and challenge your friends to beat your record.
            </p>
          </div>
        )}

        {/* Detailed Stats Grid */}
        <div className="rush-metrics-grid">
          <div className="metric-cell">
            <span className="metric-label">CORRECT</span>
            <span className="metric-value value-correct">{result.totalCorrect}</span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">INCORRECT</span>
            <span className="metric-value value-incorrect">{result.totalIncorrect}</span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">SKIPPED</span>
            <span className="metric-value value-skipped">{skippedCount}</span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">UNANSWERED</span>
            <span className="metric-value">{result.unansweredCountry ? 1 : 0}</span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">ACCURACY</span>
            <span className="metric-value">{accuracyDisplay}</span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">LONGEST STREAK</span>
            <span className="metric-value">{result.longestStreak}🔥</span>
          </div>
          <div className="metric-cell metric-cell-full">
            <span className="metric-label">ALL-TIME BEST</span>
            <span className="metric-value value-gold">
              <Trophy size={13} /> {Math.max(personalBest.highScore, result.score)} FLAGS
            </span>
          </div>
        </div>

        <AccuracyRecommendationCard
          correctCount={result.totalCorrect}
          incorrectCount={result.totalIncorrect}
          onExploreExpedition={onOpenLearningExpedition}
        />

        {/* Collapsible Run Review Section (Not a primary button) */}
        <div className="rush-review-accordion">
          <button
            type="button"
            className="review-toggle-btn"
            onClick={() => setIsReviewOpen(!isReviewOpen)}
            aria-expanded={isReviewOpen}
          >
            <span>RUN REVIEW ({result.history.length + (result.unansweredCountry ? 1 : 0)} FLAGS)</span>
            {isReviewOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {isReviewOpen && (
            <div className="review-list-tray">
              {result.history.map((item, idx) => (
                <div
                  key={idx}
                  className={`review-item-row ${
                    item.skipped ? 'row-skipped' : item.isCorrect ? 'row-correct' : 'row-incorrect'
                  }`}
                >
                  <span className="review-index">#{idx + 1}</span>
                  <FlagAssetImage
                    countryCode={item.country.code}
                    alt=""
                    decorative
                    className="review-flag-thumb"
                  />
                  <div className="review-details">
                    <span className="review-country-name">{item.country.name}</span>
                    {!item.isCorrect && !item.skipped && (
                      <span className="review-guess-text">Guessed: &ldquo;{item.userAnswer}&rdquo;</span>
                    )}
                  </div>
                  <div className="review-badge-wrap">
                    {item.hintUsed && <span className="review-hint-tag">HINT</span>}
                    <span
                      className={`review-status-tag ${
                        item.skipped ? 'tag-skipped' : item.isCorrect ? 'tag-correct' : 'tag-wrong'
                      }`}
                    >
                      {item.skipped ? '⏭ SKIPPED' : item.isCorrect ? '✓ CORRECT' : '✕ WRONG'}
                    </span>
                  </div>
                </div>
              ))}

              {result.unansweredCountry && (
                <div className="review-item-row row-unanswered">
                  <span className="review-index">#{result.history.length + 1}</span>
                  <FlagAssetImage
                    countryCode={result.unansweredCountry.code}
                    alt=""
                    decorative
                    className="review-flag-thumb"
                  />
                  <div className="review-details">
                    <span className="review-country-name">{result.unansweredCountry.name}</span>
                    <span className="review-guess-text">Time ran out during this flag</span>
                  </div>
                  <div className="review-badge-wrap">
                    <span className="review-status-tag tag-unanswered">⏱ UNANSWERED</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* EXACTLY TWO PRIMARY BUTTONS */}
        <div className="rush-primary-actions-row">
          {/* BUTTON ONE */}
          <button
            type="button"
            className="rush-action-btn btn-home-screen"
            onClick={handleHomeClick}
          >
            <Home size={16} />
            <span>HOME SCREEN</span>
          </button>

          {/* BUTTON TWO */}
          <button
            type="button"
            className="rush-action-btn btn-copy-result"
            onClick={handleCopyResult}
            autoFocus
          >
            <Copy size={16} />
            <span>{copySuccess ? 'COPY RESULT AGAIN' : 'COPY MY RESULT'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

