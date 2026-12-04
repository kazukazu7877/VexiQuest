import React from 'react';
import type { LearningStyle } from '../../types/expedition';
import { BookOpen, Compass, ArrowRight, X } from '../Icons';
import { soundEngine } from '../../utils/soundEngine';

interface LearningStyleModalProps {
  isOpen: boolean;
  countryName: string;
  currentStyle: LearningStyle | null;
  onSelectStyle: (style: LearningStyle) => void;
  onClose: () => void;
}

export const LearningStyleModal: React.FC<LearningStyleModalProps> = ({
  isOpen,
  countryName,
  currentStyle,
  onSelectStyle,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="expedition-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Choose your learning style"
    >
      <div
        className="expedition-modal-card learning-style-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="expedition-modal-head">
          <div>
            <span className="modal-kicker">BEFORE EXPLORING {countryName.toUpperCase()}</span>
            <h3>CHOOSE YOUR LEARNING STYLE</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Cancel"
          >
            <X size={16} />
          </button>
        </div>

        <div className="expedition-modal-body">
          <p className="style-parity-note">
            Both modes present the exact same educational depth, maps, flag history, and verified
            facts. You can switch anytime using the top header toggle.
          </p>

          <div className="learning-style-grid">
            <button
              type="button"
              className={`learning-style-card ${currentStyle === 'guided' ? 'active-choice' : ''}`}
              onClick={() => {
                soundEngine.playMapSelect();
                onSelectStyle('guided');
              }}
            >
              <div className="style-card-top">
                <img
                  src="/characters/kris/friendly.png"
                  alt="Mr. Kris"
                  className="style-kris-avatar"
                />
                <div>
                  <span className="style-badge-tag">COMPANION MODE</span>
                  <h4>GUIDED</h4>
                  <span className="style-subtitle">EXPLORE WITH MR. KRIS</span>
                </div>
              </div>
              <p className="style-desc">
                Mr. Kris travels beside you, highlights surprising geographical details, explains
                flag clues, and shares stories along every screen.
              </p>
              <span className="style-select-cta">
                <span>TRAVEL WITH MR. KRIS</span>
                <ArrowRight size={14} />
              </span>
            </button>

            <button
              type="button"
              className={`learning-style-card ${currentStyle === 'self-guided' ? 'active-choice' : ''}`}
              onClick={() => {
                soundEngine.playMapSelect();
                onSelectStyle('self-guided');
              }}
            >
              <div className="style-card-top">
                <div className="style-icon-box">
                  <BookOpen size={26} />
                </div>
                <div>
                  <span className="style-badge-tag tag-independent">INDEPENDENT STUDY</span>
                  <h4>SELF-GUIDED</h4>
                  <span className="style-subtitle">LET ME EXPLORE</span>
                </div>
              </div>
              <p className="style-desc">
                Read directly through maps, flag diagrams, timelines, and field notes at your own
                pace without ongoing companion commentary.
              </p>
              <span className="style-select-cta">
                <span>READ INDEPENDENTLY</span>
                <Compass size={14} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
