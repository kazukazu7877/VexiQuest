import React, { useState, useEffect, useRef } from 'react';
import type { KrisExpression } from '../../types/expedition';
import { ArrowRight } from '../Icons';
import { soundEngine } from '../../utils/soundEngine';

// Prevent duplicate trigger of identical utterance across React StrictMode double-effect mounts
let lastUtterancePlayed: { text: string; time: number } | null = null;

export interface KrisPortraitProps {
  expression: KrisExpression;
  variant?: 'portrait' | 'full';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const KrisPortrait: React.FC<KrisPortraitProps> = ({
  expression,
  variant = 'portrait',
  size = 'md',
  className = '',
}) => {
  const src =
    variant === 'full'
      ? '/characters/kris/full-body.png'
      : `/characters/kris/${expression}.png`;

  return (
    <div
      className={`kris-portrait-frame kris-portrait-${variant} kris-portrait-${size} ${className}`}
    >
      <img
        src={src}
        alt={`Mr. Kris (${expression})`}
        className="kris-portrait-img"
        draggable={false}
      />
    </div>
  );
};

interface KrisDialogueBoxProps {
  expression: KrisExpression;
  text: string;
  speakerLabel?: string;
  variant?: 'portrait' | 'full';
  compact?: boolean;
  showContinueHint?: boolean;
  onAdvance?: () => void;
  actions?: React.ReactNode;
  className?: string;
}

export const KrisDialogueBox: React.FC<KrisDialogueBoxProps> = ({
  expression,
  text,
  speakerLabel = 'MR. KRIS',
  variant = 'portrait',
  compact = false,
  showContinueHint = false,
  onAdvance,
  actions,
  className = '',
}) => {
  const [prevText, setPrevText] = useState<string>(text);
  const [revealedCount, setRevealedCount] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return text.length;
    }
    return 0;
  });

  const timerRef = useRef<number | null>(null);
  const lastTrackedUtteranceRef = useRef<string | null>(null);

  if (prevText !== text) {
    setPrevText(text);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setRevealedCount(reduced ? text.length : 0);
  }

  // Play Mr. Kris's signature dialogue cue exactly once per new speaking turn
  useEffect(() => {
    if (!text) return;
    if (lastTrackedUtteranceRef.current === text) return;
    lastTrackedUtteranceRef.current = text;

    const now = performance.now();
    if (
      lastUtterancePlayed &&
      lastUtterancePlayed.text === text &&
      now - lastUtterancePlayed.time < 200
    ) {
      return;
    }
    lastUtterancePlayed = { text, time: now };
    soundEngine.playKrisSpeak(expression);
  }, [text, expression]);

  const isTyping = revealedCount < text.length;

  useEffect(() => {
    if (!isTyping) return;
    timerRef.current = window.setInterval(() => {
      setRevealedCount((prev) => {
        if (prev + 2 >= text.length) {
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          return text.length;
        }
        return prev + 2;
      });
    }, 22);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [text, isTyping]);

  const handleBoxClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    if (isTyping) {
      // Revealing remaining dialogue does NOT trigger an extra voice cue
      setRevealedCount(text.length);
    } else if (onAdvance) {
      onAdvance();
    }
  };

  const displayedText = text.slice(0, revealedCount);

  return (
    <div
      className={`kris-dialogue-shell ${compact ? 'kris-dialogue-compact' : ''} ${className}`}
      onClick={handleBoxClick}
      role={isTyping || onAdvance ? 'button' : undefined}
      tabIndex={isTyping || onAdvance ? 0 : undefined}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (isTyping) {
            e.preventDefault();
            setRevealedCount(text.length);
          } else if (onAdvance) {
            e.preventDefault();
            onAdvance();
          }
        }
      }}
      aria-label={`Dialogue from ${speakerLabel}: ${text}`}
    >
      <KrisPortrait
        expression={expression}
        variant={variant}
        size={compact ? 'sm' : variant === 'full' ? 'lg' : 'md'}
      />

      <div className="kris-speech-bubble">
        <div className="kris-bubble-tail" aria-hidden="true" />

        <div className="kris-bubble-header">
          <span className="kris-speaker-tag">{speakerLabel}</span>
        </div>

        <p className="kris-bubble-text">
          {displayedText}
          {isTyping && <span className="kris-caret" aria-hidden="true">▌</span>}
        </p>

        {(actions || isTyping || showContinueHint) && (
          <div className="kris-bubble-footer">
            <div className="kris-bubble-actions">{actions}</div>
            {isTyping ? (
              <span className="kris-reveal-hint">Click to finish line</span>
            ) : showContinueHint && onAdvance ? (
              <button
                type="button"
                className="kris-inline-next-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onAdvance();
                }}
              >
                <span>CONTINUE</span>
                <ArrowRight size={13} />
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};
