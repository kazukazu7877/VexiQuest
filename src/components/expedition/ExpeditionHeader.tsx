import React from 'react';
import { AudioControls } from '../AudioControls';
import { ArrowLeft, BookOpen, Globe, Home } from '../Icons';
import type { LearningStyle } from '../../types/expedition';
import { soundEngine } from '../../utils/soundEngine';

interface ExpeditionHeaderProps {
  title: string;
  subtitle?: string;
  stampsCount: number;
  learningStyle: LearningStyle | null;
  onToggleStyle?: () => void;
  onOpenAtlas?: () => void;
  onBack?: () => void;
  backLabel?: string;
  onReturnHome: () => void;
  rightExtra?: React.ReactNode;
}

export const ExpeditionHeader: React.FC<ExpeditionHeaderProps> = ({
  title,
  subtitle,
  stampsCount,
  learningStyle,
  onToggleStyle,
  onOpenAtlas,
  onBack,
  backLabel = 'BACK',
  onReturnHome,
  rightExtra,
}) => {
  return (
    <header className="expedition-hud-bar">
      <div className="expedition-hud-left">
        <button
          type="button"
          className="hud-menu-btn"
          onClick={() => {
            soundEngine.playClick();
            if (onBack) {
              onBack();
            } else {
              onReturnHome();
            }
          }}
        >
          <ArrowLeft size={13} strokeWidth={2.4} />
          <span>{onBack ? backLabel : 'HOME'}</span>
        </button>

        {onBack && (
          <button
            type="button"
            className="expedition-icon-btn"
            onClick={() => {
              soundEngine.playClick();
              onReturnHome();
            }}
            title="Return to VexiQuest Homepage"
            aria-label="Return to VexiQuest Homepage"
          >
            <Home size={14} />
          </button>
        )}

        <div className="expedition-hud-crumb">
          <span className="expedition-hud-title">{title}</span>
          {subtitle && <span className="expedition-hud-sub">{subtitle}</span>}
        </div>
      </div>

      <div className="expedition-hud-right">
        {rightExtra}

        {onToggleStyle && learningStyle && (
          <button
            type="button"
            className={`expedition-pill-btn style-${learningStyle}`}
            onClick={() => {
              soundEngine.playClick();
              onToggleStyle();
            }}
            title="Switch between Guided (with Mr. Kris) and Self-Guided learning"
          >
            <span>{learningStyle === 'guided' ? 'MR. KRIS: ON' : 'SELF-GUIDED'}</span>
          </button>
        )}

        {onOpenAtlas && (
          <button
            type="button"
            className="expedition-pill-btn expedition-atlas-nav-btn"
            onClick={() => {
              soundEngine.playClick();
              onOpenAtlas();
            }}
          >
            <BookOpen size={13} />
            <span>MY ATLAS</span>
            <span className="atlas-nav-count">{stampsCount}/195</span>
          </button>
        )}

        <AudioControls />
      </div>
    </header>
  );
};

export const ExpeditionHomeIcon = Globe;
