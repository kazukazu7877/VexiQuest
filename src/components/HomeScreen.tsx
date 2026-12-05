import React, { useState, useEffect } from 'react';
import type { Difficulty, PersonalBests, FlagRushPersonalBest } from '../types/game';
import { InteractiveGlobe } from './InteractiveGlobe';
import { AudioControls } from './AudioControls';
import { Compass, Trophy, Zap, ArrowRight, Globe } from './Icons';
import { ClassicInfoModal } from './ClassicInfoModal';
import { FlagRushInfoModal } from './FlagRushInfoModal';
import { soundEngine } from '../utils/soundEngine';

interface HomeScreenProps {
  selectedDifficulty: Difficulty;
  onSelectDifficulty: (diff: Difficulty) => void;
  onStartClassic: () => void;
  onStartFlagRushCountdown: () => void;
  onStartLearningExpedition: () => void;
  personalBests: PersonalBests;
  flagRushBest: FlagRushPersonalBest;
  expeditionStampsCount: number;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  selectedDifficulty,
  onSelectDifficulty,
  onStartClassic,
  onStartFlagRushCountdown,
  onStartLearningExpedition,
  personalBests,
  flagRushBest,
  expeditionStampsCount,
}) => {
  const [isClassicModalOpen, setIsClassicModalOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('preview') === 'classic-modal';
    }
    return false;
  });
  const [isFlagRushModalOpen, setIsFlagRushModalOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('preview') === 'flagrush-modal';
    }
    return false;
  });

  // Dynamically responsive globe sizing for strict single-viewport fit
  const getResponsiveGlobeSize = () => {
    if (typeof window === 'undefined') return 145;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    if (vw <= 640) {
      if (vh <= 620 || vw <= 340) return 72;
      if (vh <= 760) return 96;
      return 120;
    }
    if (vh < 600) return 90;
    if (vh < 700) return 110;
    if (vh < 820) return 130;
    return 145;
  };

  const [globeSize, setGlobeSize] = useState(getResponsiveGlobeSize);

  useEffect(() => {
    const handleResize = () => {
      setGlobeSize(getResponsiveGlobeSize());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleOpenClassic = () => {
    soundEngine.playClick();
    setIsClassicModalOpen(true);
  };

  const handleOpenFlagRush = () => {
    soundEngine.playClick();
    setIsFlagRushModalOpen(true);
  };

  // Find overall highest score across classic difficulties
  const classicHighScore = Math.max(
    personalBests.easy?.highScore || 0,
    personalBests.medium?.highScore || 0,
    personalBests.hard?.highScore || 0
  );

  return (
    <div className="home-screen-container">
      {/* 1. Top Arcade Control Bar */}
      <header className="home-header-nav">
        <div className="arcade-system-badge">
          <Compass size={14} className="badge-compass-icon" />
          <span className="badge-arcade-text">VEXIQUEST ARCADE SYSTEM</span>
        </div>
        <AudioControls />
      </header>

      {/* Main Hero & Mode Selection Layout */}
      <main className="home-hero-layout">
        {/* 2. Welcome to + Supplied Wordmark + Tagline + Vexillology Subtitle */}
        <div className="home-brand-showcase">
          <span className="home-welcome-lead">WELCOME TO</span>
          <div className="home-wordmark-wrapper">
            <img
              src="/branding/vexiquest-wordmark.png"
              alt="VEXIQUEST"
              className="home-pixel-wordmark"
              loading="eager"
            />
          </div>
          <p className="home-tagline">GUESS THE WORLD, ONE FLAG AT A TIME.</p>
          <p className="home-vexillology-subtitle">A GAME BASED ON VEXILLOLOGY</p>
        </div>

        {/* 3. Floating Rotating Pixel-Art Earth in Cosmos */}
        <div className="globe-interactive-showcase">
          <InteractiveGlobe size={globeSize} />
        </div>

        {/* 4. Mode Selection Section Label (Amber Arcade Plaque) */}
        <section className="mode-selection-section" aria-label="Select Game Mode">
          <div className="mode-section-plaque">
            <span className="plaque-dot" />
            <h2 className="plaque-text">SELECT A MODE</h2>
            <span className="plaque-dot" />
          </div>

          {/* 5. Two Mode Cards (Classic Left, Flag Rush Right) */}
          <div className="modes-selection-grid">
            {/* CLASSIC MODE CARD */}
            <div
              className="mode-card mode-card-classic"
              onClick={handleOpenClassic}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleOpenClassic();
              }}
              aria-label="Classic Mode: Explore 195 flags with lives and hints across three difficulty levels"
            >
              <div className="mode-card-badge">THREE DIFFICULTY LEVELS</div>
              <div className="mode-card-header">
                <div className="mode-icon-box mode-icon-compass">
                  <Compass size={22} />
                </div>
                <div className="mode-title-wrap">
                  <h3 className="mode-title">CLASSIC</h3>
                  <span className="mode-tag">EXPEDITION</span>
                </div>
              </div>

              <p className="mode-desc">
                <span className="mode-desc-desktop">
                  Take your time. Explore 195 flags, use hints and test your geographical knowledge.
                </span>
                <span className="mode-desc-mobile">Explore 195 flags at your pace.</span>
              </p>

              <div className="mode-card-footer">
                <div className="mode-best-stat">
                  <Trophy size={12} />
                  <span>BEST: {classicHighScore} PTS</span>
                </div>
                <span className="mode-action-link">
                  <span className="mode-action-label">SELECT</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </div>

            {/* FLAG RUSH MODE CARD */}
            <div
              className="mode-card mode-card-flagrush"
              onClick={handleOpenFlagRush}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleOpenFlagRush();
              }}
              aria-label="Flag Rush: 60-second time attack frenzy"
            >
              <div className="mode-card-badge badge-rush">60-SECOND TIME ATTACK</div>
              <div className="mode-card-header">
                <div className="mode-icon-box mode-icon-rush">
                  <Zap size={22} />
                </div>
                <div className="mode-title-wrap">
                  <h3 className="mode-title">FLAG RUSH</h3>
                  <span className="mode-tag tag-speed">SPEEDRUN</span>
                </div>
              </div>

              <p className="mode-desc">
                <span className="mode-desc-desktop">
                  How many country flags can you identify in just 60 seconds?
                </span>
                <span className="mode-desc-mobile">
                  How many flags can you identify in 60 seconds?
                </span>
              </p>

              <div className="mode-card-footer">
                <div className="mode-best-stat">
                  <Trophy size={12} />
                  <span>BEST: {flagRushBest.highScore} FLAGS</span>
                </div>
                <span className="mode-action-link link-rush">
                  <span className="mode-action-label">PLAY NOW</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </div>

            {/* LEARNING EXPEDITION MODE CARD */}
            <div
              className="mode-card mode-card-expedition"
              onClick={() => {
                soundEngine.playClick();
                onStartLearningExpedition();
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  soundEngine.playClick();
                  onStartLearningExpedition();
                }
              }}
              aria-label="New Mode: Learning Expedition. Explore countries with Mr. Kris. Discover flags, history, geography and fascinating facts from around the world."
            >
              <div className="mode-card-badge-row">
                <span className="mode-new-pill">NEW MODE</span>
                <span className="mode-card-badge badge-expedition">INTERACTIVE ATLAS</span>
              </div>
              <div className="mode-card-header">
                <div className="mode-icon-box mode-icon-expedition">
                  <Globe size={22} />
                </div>
                <div className="mode-title-wrap">
                  <h3 className="mode-title">LEARNING EXPEDITION</h3>
                  <span className="mode-tag tag-expedition">Explore countries with Mr. Kris.</span>
                </div>
              </div>

              <p className="mode-desc">
                <span className="mode-desc-desktop">
                  Discover flags, history, geography and fascinating facts from around the world.
                </span>
                <span className="mode-desc-mobile">Explore countries with Mr. Kris.</span>
              </p>

              <div className="mode-card-footer">
                <div className="mode-best-stat">
                  <Globe size={12} />
                  <span>ATLAS: {expeditionStampsCount} / 195</span>
                </div>
                <span className="mode-action-link link-expedition">
                  <span className="mode-action-label">EXPLORE</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Retro Arcade Footer */}
      <footer className="home-bottom-bar">
        <div className="footer-coordinates">
          <span>COORDINATES: LAT 00°00′00″</span>
          <span className="footer-dot">•</span>
          <span>195 SOVEREIGN FLAGS</span>
          <span className="footer-dot">•</span>
          <span>INSERT COIN / PRESS START</span>
        </div>
      </footer>

      {/* Classic Info Modal */}
      <ClassicInfoModal
        isOpen={isClassicModalOpen}
        onClose={() => setIsClassicModalOpen(false)}
        selectedDifficulty={selectedDifficulty}
        onSelectDifficulty={onSelectDifficulty}
        onStartGame={() => {
          setIsClassicModalOpen(false);
          onStartClassic();
        }}
        personalBests={personalBests}
      />

      {/* Flag Rush Info Modal */}
      <FlagRushInfoModal
        isOpen={isFlagRushModalOpen}
        onClose={() => setIsFlagRushModalOpen(false)}
        onStartCountdown={() => {
          setIsFlagRushModalOpen(false);
          onStartFlagRushCountdown();
        }}
        personalBest={flagRushBest}
      />
    </div>
  );
};
