import React, { useState } from 'react';
import type {
  ChapterId,
  CountryExpeditionDossier,
  CountryGeoMeta,
  FlagHistoryVersion,
} from '../../types/expedition';
import type { Country } from '../../data/countries';
import { getFlagRatio } from '../../utils/flagAssets';
import { FlagAssetImage } from '../FlagAssetImage';
import { CountryGeoMap, type MapMarkerPin } from './CountryGeoMap';
import { Check, Flag, Compass, MapPin, BookOpen } from '../Icons';
import { RichText } from '../RichText';

type SpotlightZone =
  | 'top-third'
  | 'mid-third'
  | 'bot-third'
  | 'left-third'
  | 'right-third'
  | 'center-circle'
  | 'canton'
  | 'lower-hoist'
  | 'fly-half'
  | 'stripes'
  | 'top-half'
  | 'bot-half'
  | 'full';

function inferSpotlightZone(name: string, note?: string): SpotlightZone {
  const hay = `${name} ${note || ''}`.toLowerCase();
  if (
    hay.includes('beneath canton') ||
    hay.includes('below canton') ||
    hay.includes('lower hoist') ||
    hay.includes('commonwealth star')
  ) {
    return 'lower-hoist';
  }
  if (
    hay.includes('southern cross') ||
    hay.includes('crux') ||
    hay.includes('fly half') ||
    hay.includes('right half')
  ) {
    return 'fly-half';
  }
  if (
    hay.includes('union jack') ||
    hay.includes('corner') ||
    (hay.includes('canton') && !hay.includes('beneath') && !hay.includes('below'))
  ) {
    return 'canton';
  }
  if (hay.includes('top horizontal') || hay.includes('top third') || hay.includes('top stripe') || hay.includes('top band')) {
    return 'top-third';
  }
  if (hay.includes('centre third') || hay.includes('middle horizontal') || hay.includes('middle white band') || hay.includes('middle band')) {
    return 'mid-third';
  }
  if (hay.includes('bottom horizontal') || hay.includes('bottom third') || hay.includes('bottom band')) {
    return 'bot-third';
  }
  if (hay.includes('left stripe') || hay.includes('hoist band') || hay.includes('hoist vertical')) return 'left-third';
  if (hay.includes('right stripe') || hay.includes('fly vertical')) return 'right-third';
  if (
    hay.includes('eagle') ||
    hay.includes('chakra') ||
    hay.includes('wheel') ||
    hay.includes('disc') ||
    hay.includes('sun') ||
    hay.includes('emblem') ||
    hay.includes('angkor') ||
    hay.includes('maple') ||
    hay.includes('globe') ||
    hay.includes('diamond') ||
    hay.includes('taegeuk') ||
    hay.includes('pentagram') ||
    hay.includes('circle')
  ) {
    return 'center-circle';
  }
  if (hay.includes('stripes')) return 'stripes';
  if (hay.includes('top triangle') || hay.includes('upper half')) return 'top-half';
  if (hay.includes('lower triangle') || hay.includes('lower half')) return 'bot-half';
  return 'full';
}

const FlagSpotlightVisual: React.FC<{
  countryCode: string;
  countryName: string;
  ratio: number;
  zone: SpotlightZone;
}> = ({ countryCode, countryName, ratio, zone }) => {
  const maskId = `spotlight-mask-${countryCode}-${zone}`;

  const renderHighlightRect = () => {
    switch (zone) {
      case 'top-third':
        return <rect x="0" y="0" width="100" height="34" fill="black" />;
      case 'mid-third':
        return <rect x="0" y="33" width="100" height="34" fill="black" />;
      case 'bot-third':
        return <rect x="0" y="66" width="100" height="34" fill="black" />;
      case 'left-third':
        return <rect x="0" y="0" width="34" height="100" fill="black" />;
      case 'right-third':
        return <rect x="66" y="0" width="34" height="100" fill="black" />;
      case 'canton':
        return <rect x="0" y="0" width="50" height="52" fill="black" />;
      case 'lower-hoist':
        return <rect x="0" y="50" width="50" height="50" fill="black" />;
      case 'fly-half':
        return <rect x="50" y="0" width="50" height="100" fill="black" />;
      case 'center-circle':
        return <circle cx="50" cy="50" r="24" fill="black" />;
      case 'top-half':
        return <rect x="0" y="0" width="100" height="50" fill="black" />;
      case 'bot-half':
        return <rect x="0" y="50" width="100" height="50" fill="black" />;
      default:
        return <rect x="0" y="0" width="100" height="100" fill="black" />;
    }
  };

  const renderAccentBorder = () => {
    const strokeProps = {
      fill: 'none',
      stroke: '#FCD34D',
      strokeWidth: 1.8,
      vectorEffect: 'nonScalingStroke' as const,
    };
    switch (zone) {
      case 'top-third':
        return <rect x="0.8" y="0.8" width="98.4" height="32.5" {...strokeProps} />;
      case 'mid-third':
        return <rect x="0.8" y="33.3" width="98.4" height="33.4" {...strokeProps} />;
      case 'bot-third':
        return <rect x="0.8" y="66.7" width="98.4" height="32.5" {...strokeProps} />;
      case 'left-third':
        return <rect x="0.8" y="0.8" width="32.8" height="98.4" {...strokeProps} />;
      case 'right-third':
        return <rect x="66.4" y="0.8" width="32.8" height="98.4" {...strokeProps} />;
      case 'canton':
        return <rect x="0.8" y="0.8" width="48.8" height="50.4" {...strokeProps} />;
      case 'lower-hoist':
        return <rect x="0.8" y="50" width="48.8" height="49.2" {...strokeProps} />;
      case 'fly-half':
        return <rect x="50" y="0.8" width="49.2" height="98.4" {...strokeProps} />;
      case 'center-circle':
        return <circle cx="50" cy="50" r="24" {...strokeProps} strokeDasharray="3 2" />;
      case 'top-half':
        return <rect x="0.8" y="0.8" width="98.4" height="49.2" {...strokeProps} />;
      case 'bot-half':
        return <rect x="0.8" y="50" width="98.4" height="49.2" {...strokeProps} />;
      default:
        return <rect x="0.8" y="0.8" width="98.4" height="98.4" {...strokeProps} />;
    }
  };

  return (
    <div
      className="flag-spotlight-frame"
      style={{ '--flag-ratio': String(ratio), aspectRatio: `${ratio}` } as React.CSSProperties}
    >
      <FlagAssetImage
        countryCode={countryCode}
        alt={`Flag of ${countryName}`}
        className="lesson-flag-img"
      />
      {zone !== 'full' && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="flag-spotlight-overlay"
          aria-hidden="true"
        >
          <defs>
            <mask id={maskId}>
              <rect x="0" y="0" width="100" height="100" fill="white" />
              {renderHighlightRect()}
            </mask>
          </defs>
          <rect
            x="0"
            y="0"
            width="100"
            height="100"
            fill="rgba(10, 16, 20, 0.56)"
            mask={`url(#${maskId})`}
          />
          {renderAccentBorder()}
        </svg>
      )}
    </div>
  );
};

const MiniFlagGraphic: React.FC<{ version: FlagHistoryVersion }> = ({ version }) => {
  const cols = version.colors.length ? version.colors : ['#1C3435', '#C5AE80'];
  const layout = version.layout || 'horizontal';

  return (
    <svg viewBox="0 0 90 60" className="hist-flag-svg" aria-hidden="true">
      <rect x="0" y="0" width="90" height="60" fill={cols[0]} />
      {layout === 'horizontal' &&
        cols.map((c, idx) => (
          <rect
            key={idx}
            x="0"
            y={(60 / cols.length) * idx}
            width="90"
            height={60 / cols.length + 0.5}
            fill={c}
          />
        ))}
      {layout === 'vertical' &&
        cols.map((c, idx) => (
          <rect
            key={idx}
            x={(90 / cols.length) * idx}
            y="0"
            width={90 / cols.length + 0.5}
            height="60"
            fill={c}
          />
        ))}
      {layout === 'canton' && (
        <>
          {cols[2] && <rect x="0" y="20" width="90" height="20" fill={cols[2]} />}
          <rect x="0" y="0" width="42" height="32" fill={cols[1] || '#012169'} />
          <circle cx="21" cy="16" r="5" fill={cols[0]} opacity="0.85" />
        </>
      )}
      {layout === 'emblem' && (
        <>
          {cols.length >= 3 && (
            <>
              <rect x="0" y="0" width="90" height="20" fill={cols[0]} />
              <rect x="0" y="20" width="90" height="20" fill={cols[1]} />
              <rect x="0" y="40" width="90" height="20" fill={cols[2]} />
            </>
          )}
          <circle
            cx="45"
            cy="30"
            r="10"
            fill={cols[1] || '#FFFFFF'}
            stroke={cols[2] || '#C5AE80'}
            strokeWidth="2"
          />
        </>
      )}
      <rect x="0.5" y="0.5" width="89" height="59" fill="none" stroke="rgba(255,255,255,0.2)" />
    </svg>
  );
};

const UnobtrusiveSourcesFooter: React.FC<{ dossier: CountryExpeditionDossier }> = ({ dossier }) => (
  <details className="lesson-sources-disclosure">
    <summary>References &amp; Further Reading ({dossier.sources.length})</summary>
    <ul>
      {dossier.sources.map((s) => (
        <li key={s.title}>
          {s.title} — <em>{s.publisher}</em> {s.year ? `(${s.year})` : ''}
        </li>
      ))}
    </ul>
  </details>
);

interface ChapterLessonContentProps {
  chapterId: ChapterId;
  screenIndex: number;
  country: Country;
  meta: CountryGeoMeta;
  dossier: CountryExpeditionDossier;
}

export const ChapterLessonContent: React.FC<ChapterLessonContentProps> = ({
  chapterId,
  screenIndex,
  country,
  meta,
  dossier,
}) => {
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);

  const ratio = getFlagRatio(country.code);

  // ==========================
  // CHAPTER 01 — THE FLAG
  // ==========================
  if (chapterId === 'flag') {
    const ch = dossier.chapters.flag;
    const hasSplitEvolution = ch.evolution.length > 2;
    const totalScreens = hasSplitEvolution ? 6 : 5;

    if (screenIndex === 0) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <Flag size={15} />
            <span>Chapter 01 · The Flag</span>
          </div>
          <h2 className="lesson-stage-heading">The National Flag of {country.name}</h2>
          <div className="lesson-flag-anatomy-grid">
            <div className="lesson-flag-hero compact-hero">
              <div
                className="lesson-flag-box"
                style={{ '--flag-ratio': String(ratio), aspectRatio: `${ratio}` } as React.CSSProperties}
              >
                <FlagAssetImage
                  countryCode={country.code}
                  alt={`Official flag of ${country.name}`}
                  className="lesson-flag-img"
                />
              </div>
            </div>
            <div className="anatomy-details-col">
              <div className="lesson-prose-lead">
                <RichText text={ch.intro} />
              </div>
              <div className="lesson-meta-strip">
                <div>
                  <span>Adopted</span>
                  <strong>{ch.adoptedDate}</strong>
                </div>
                <div>
                  <span>Flag Shape (Ratio)</span>
                  <strong>{meta.flagRatio}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (screenIndex === 1) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <Flag size={15} />
            <span>Design &amp; Layout</span>
          </div>
          <h2 className="lesson-stage-heading">How the Flag Is Arranged</h2>
          <div className="lesson-flag-anatomy-grid">
            <div className="lesson-flag-hero compact-hero">
              <div
                className="lesson-flag-box anatomy-flag-box"
                style={{ '--flag-ratio': String(ratio), aspectRatio: `${ratio}` } as React.CSSProperties}
              >
                <FlagAssetImage
                  countryCode={country.code}
                  alt={`Flag arrangement of ${country.name}`}
                  className="lesson-flag-img"
                />
              </div>
            </div>
            <div className="anatomy-details-col">
              <div className="lesson-prose">
                <RichText text={ch.overview} />
              </div>
              <div className="anatomy-fact-row">
                <span>History &amp; Design</span>
                <div className="vq-rt-body">
                  <RichText text={ch.designerOrOrigin} />
                </div>
              </div>
              {ch.emblemNote && (
                <div className="anatomy-note-callout">
                  <div className="vq-rt-body">
                    <RichText text={ch.emblemNote} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (screenIndex === 2) {
      const selected = ch.symbolsAndColors[activeSwatchIdx] || ch.symbolsAndColors[0];
      const highlightZone = selected
        ? inferSpotlightZone(selected.name, selected.proportionNote)
        : 'full';

      return (
        <div className="lesson-stage-card flag-special-stage">
          <div className="lesson-stage-tag">
            <Compass size={15} />
            <span>Colours &amp; Symbols</span>
          </div>
          <h2 className="lesson-stage-heading">What Makes This Flag Special?</h2>

          <div className="flag-special-workspace">
            <div className="flag-spotlight-column">
              <FlagSpotlightVisual
                countryCode={country.code}
                countryName={country.name}
                ratio={ratio}
                zone={highlightZone}
              />

              <div className="swatch-selector-row" role="tablist" aria-label="Flag elements">
                {ch.symbolsAndColors.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSwatchIdx}
                    className={`swatch-chip-btn ${idx === activeSwatchIdx ? 'active' : ''}`}
                    onClick={() => setActiveSwatchIdx(idx)}
                  >
                    <span className="swatch-dot" style={{ backgroundColor: item.hex }} />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {selected && (
              <div className="symbol-detail-panel">
                <div className="symbol-panel-head">
                  <span className="symbol-color-block" style={{ backgroundColor: selected.hex }} />
                  <div>
                    <h3>THE {selected.name.toUpperCase()}</h3>
                    {selected.proportionNote && (
                      <span className="symbol-prop-note">{selected.proportionNote}</span>
                    )}
                  </div>
                </div>

                {selected.officialMeaning && (
                  <div className="symbol-explanation-body">
                    <RichText text={selected.officialMeaning} />
                  </div>
                )}

                {selected.commonInterpretation && (
                  <div className="symbol-explanation-secondary">
                    <RichText text={selected.commonInterpretation} />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      );
    }

    // Screen 4: Earlier Flag Versions (up to 2 side-by-side cards so nothing overflows vertically!)
    if (screenIndex === 3) {
      const slice = hasSplitEvolution ? ch.evolution.slice(0, 2) : ch.evolution;
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <BookOpen size={15} />
            <span>{hasSplitEvolution ? 'Historical Origins · Part 1' : 'How It Changed Over Time'}</span>
          </div>
          <h2 className="lesson-stage-heading">
            {hasSplitEvolution ? 'Earlier Flag Designs' : 'Evolution of the Flag'}
          </h2>
          <div className="flag-evolution-grid">
            {slice.map((ver, i) => {
              const isFinalModern = !hasSplitEvolution && i === slice.length - 1;
              return (
                <div key={ver.era} className="flag-evolution-card">
                  <div className="evo-visual-col">
                    <span className="evo-era-pill">{ver.era}</span>
                    {isFinalModern ? (
                      <FlagAssetImage
                        countryCode={country.code}
                        alt={ver.title}
                        className="hist-flag-real"
                      />
                    ) : (
                      <MiniFlagGraphic version={ver} />
                    )}
                  </div>
                  <div className="evo-text-col">
                    <h4>
                      <RichText text={ver.title} inline />
                    </h4>
                    <div className="vq-rt-body">
                      <RichText text={ver.summary} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Screen 5 (when evolution > 2): Modern Flag Adoption Step
    if (hasSplitEvolution && screenIndex === 4) {
      const slice = ch.evolution.slice(2);
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <BookOpen size={15} />
            <span>Historical Origins · Part 2</span>
          </div>
          <h2 className="lesson-stage-heading">How It Became Today&rsquo;s Flag</h2>
          <div className="flag-evolution-grid">
            {slice.map((ver, i) => {
              const isFinalModern = i === slice.length - 1;
              return (
                <div key={ver.era} className="flag-evolution-card">
                  <div className="evo-visual-col">
                    <span className="evo-era-pill">{ver.era}</span>
                    {isFinalModern ? (
                      <FlagAssetImage
                        countryCode={country.code}
                        alt={ver.title}
                        className="hist-flag-real"
                      />
                    ) : (
                      <MiniFlagGraphic version={ver} />
                    )}
                  </div>
                  <div className="evo-text-col">
                    <h4>
                      <RichText text={ver.title} inline />
                    </h4>
                    <div className="vq-rt-body">
                      <RichText text={ver.summary} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (screenIndex === totalScreens - 1) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <Check size={15} />
            <span>Chapter 01 Summary</span>
          </div>
          <h2 className="lesson-stage-heading">What We Learned About the Flag</h2>
          <ul className="recap-bullet-list">
            {ch.recap.map((pt, i) => (
              <li key={i}>
                <RichText text={pt} inline />
              </li>
            ))}
          </ul>
          <UnobtrusiveSourcesFooter dossier={dossier} />
        </div>
      );
    }
  }

  // ==========================
  // CHAPTER 02 — A LITTLE HISTORY
  // ==========================
  if (chapterId === 'history') {
    const ch = dossier.chapters.history;

    if (screenIndex === 0) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <BookOpen size={15} />
            <span>Chapter 02 · A Little History</span>
          </div>
          <h2 className="lesson-stage-heading">How {country.name} Was Shaped</h2>
          <div className="lesson-prose-lead">
            <RichText text={ch.intro} />
          </div>
          <div className="history-overview-strip">
            <div className="hist-pill-stat">
              <span>Key Eras</span>
              <strong>{ch.milestones.length} Major Turning Points</strong>
            </div>
            <div className="hist-pill-stat">
              <span>Capital City</span>
              <strong>{country.capital}</strong>
            </div>
          </div>
        </div>
      );
    }

    if (screenIndex === 1) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <Compass size={15} />
            <span>Early Foundations</span>
          </div>
          <h2 className="lesson-stage-heading">Earliest Civilisations &amp; Roots</h2>
          <div className="lesson-prose-expanded">
            <RichText text={ch.ancientRoots} />
          </div>
        </div>
      );
    }

    if (screenIndex === 2) {
      const m = ch.milestones[activeMilestoneIdx] || ch.milestones[0];
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <BookOpen size={15} />
            <span>Historical Timeline</span>
          </div>
          <h2 className="lesson-stage-heading">Turning Points Through the Ages</h2>
          <div className="timeline-tabs-row">
            {ch.milestones.map((item, idx) => (
              <button
                key={item.period}
                type="button"
                className={`timeline-period-btn ${idx === activeMilestoneIdx ? 'active' : ''}`}
                onClick={() => setActiveMilestoneIdx(idx)}
              >
                <span className="tl-period">{item.period}</span>
                <span className="tl-short-title">{item.title}</span>
              </button>
            ))}
          </div>
          {m && (
            <div className="timeline-focus-card">
              <span className="tl-focus-period">{m.period}</span>
              <h3>
                <RichText text={m.title} inline />
              </h3>
              <div className="vq-rt-body">
                <RichText text={m.summary} />
              </div>
              {m.keyFigure && (
                <div className="tl-key-figure">
                  <span>Key Figure:</span>{' '}
                  <strong>
                    <RichText text={m.keyFigure} inline />
                  </strong>
                </div>
              )}
            </div>
          )}
        </div>
      );
    }

    if (screenIndex === 3) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <Flag size={15} />
            <span>Modern Nation</span>
          </div>
          <h2 className="lesson-stage-heading">{country.name} Today</h2>
          <div className="lesson-prose-expanded">
            <RichText text={ch.modernNation} />
          </div>
          <div className="lesson-meta-strip">
            <div>
              <span>Population ({meta.populationYear})</span>
              <strong>{meta.population}</strong>
            </div>
            <div>
              <span>Official Languages</span>
              <strong>{meta.officialLanguages.join(', ')}</strong>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="lesson-stage-card">
        <div className="lesson-stage-tag">
          <Check size={15} />
          <span>Chapter 02 Summary</span>
        </div>
        <h2 className="lesson-stage-heading">A Little History — Recap</h2>
        <ul className="recap-bullet-list">
          {ch.recap.map((pt, i) => (
            <li key={i}>
              <RichText text={pt} inline />
            </li>
          ))}
        </ul>
        <UnobtrusiveSourcesFooter dossier={dossier} />
      </div>
    );
  }

  // ==========================
  // CHAPTER 03 — THE COUNTRY (Split Wonders + Cities for No-Scroll Desktop Fit)
  // ==========================
  if (chapterId === 'country') {
    const ch = dossier.chapters.country;
    const hasSplitFeatures = ch.features.length > 2;
    const totalScreens = hasSplitFeatures ? 6 : 5;

    if (screenIndex === 0) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <MapPin size={15} />
            <span>Chapter 03 · The Country</span>
          </div>
          <h2 className="lesson-stage-heading">Physical Geography of {country.name}</h2>
          <div className="lesson-prose-lead">
            <RichText text={ch.intro} />
          </div>
          <div className="lesson-meta-strip">
            <div>
              <span>Land Area</span>
              <strong>{meta.areaKm2.toLocaleString()} km²</strong>
            </div>
            <div>
              <span>Region</span>
              <strong>{meta.subregion}</strong>
            </div>
          </div>
        </div>
      );
    }

    if (screenIndex === 1) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <Compass size={15} />
            <span>Landscapes &amp; Terrain</span>
          </div>
          <h2 className="lesson-stage-heading">Mountains, Plains &amp; Waters</h2>
          <div className="lesson-prose-expanded">
            <RichText text={ch.landscapeOverview} />
          </div>
        </div>
      );
    }

    if (screenIndex === 2) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <Compass size={15} />
            <span>Climate &amp; Wildlife</span>
          </div>
          <h2 className="lesson-stage-heading">Climate Zones &amp; Ecosystems</h2>
          <div className="lesson-prose-expanded">
            <RichText text={ch.climateAndEcosystems} />
          </div>
        </div>
      );
    }

    if (screenIndex === 3) {
      const visibleFeatures = hasSplitFeatures ? ch.features.slice(0, 2) : ch.features;
      const featureMarkers: MapMarkerPin[] = visibleFeatures
        .filter((f) => Boolean(f.coords))
        .map((f) => ({
          label: f.name,
          coords: f.coords!,
          kind: 'landmark',
          metric: f.metric,
        }));

      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <MapPin size={15} />
            <span>{hasSplitFeatures ? 'Natural Wonders · Part 1' : 'Places & Landmarks'}</span>
          </div>
          <h2 className="lesson-stage-heading">Key Landforms &amp; Waterways</h2>

          <div className="geo-chapter-split">
            <CountryGeoMap
              countryCode={country.code}
              countryName={country.name}
              capitalName={country.capital}
              capitalCoords={meta.capitalCoords}
              extraMarkers={featureMarkers}
              size="normal"
            />
            <div className="geo-features-list">
              {visibleFeatures.map((feat) => (
                <div key={feat.name} className="geo-feature-row">
                  <div className="geo-feat-head">
                    <span className="geo-feat-cat">{feat.category}</span>
                    {feat.metric && <span className="geo-feat-metric">{feat.metric}</span>}
                  </div>
                  <h4>
                    <RichText text={feat.name} inline />
                  </h4>
                  <p>
                    <RichText text={feat.summary} inline />
                  </p>
                </div>
              ))}
              {!hasSplitFeatures && (
                <div className="geo-cities-compact">
                  <span className="cities-label">Major Cities:</span>
                  {ch.majorCities.map((city) => (
                    <span key={city.name} className="city-chip">
                      <strong>{city.name}</strong> ({city.role})
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (hasSplitFeatures && screenIndex === 4) {
      const remainingFeatures = ch.features.slice(2);
      const featureMarkers: MapMarkerPin[] = remainingFeatures
        .filter((f) => Boolean(f.coords))
        .map((f) => ({
          label: f.name,
          coords: f.coords!,
          kind: 'landmark',
          metric: f.metric,
        }));
      const cityMarkers: MapMarkerPin[] = ch.majorCities
        .filter((c) => Boolean(c.coords) && c.name !== country.capital)
        .map((c) => ({
          label: c.name,
          coords: c.coords!,
          kind: 'city',
          metric: c.role,
        }));

      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <MapPin size={15} />
            <span>Regions &amp; Major Cities · Part 2</span>
          </div>
          <h2 className="lesson-stage-heading">Notable Places &amp; Urban Hubs</h2>

          <div className="geo-chapter-split">
            <CountryGeoMap
              countryCode={country.code}
              countryName={country.name}
              capitalName={country.capital}
              capitalCoords={meta.capitalCoords}
              extraMarkers={[...featureMarkers, ...cityMarkers]}
              size="normal"
            />
            <div className="geo-features-list">
              {remainingFeatures.map((feat) => (
                <div key={feat.name} className="geo-feature-row">
                  <div className="geo-feat-head">
                    <span className="geo-feat-cat">{feat.category}</span>
                    {feat.metric && <span className="geo-feat-metric">{feat.metric}</span>}
                  </div>
                  <h4>
                    <RichText text={feat.name} inline />
                  </h4>
                  <p>
                    <RichText text={feat.summary} inline />
                  </p>
                </div>
              ))}
              <div className="geo-cities-compact">
                <span className="cities-label">Major Cities:</span>
                {ch.majorCities.map((city) => (
                  <span key={city.name} className="city-chip">
                    <strong>{city.name}</strong> ({city.role})
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (screenIndex === totalScreens - 1) {
      return (
        <div className="lesson-stage-card">
          <div className="lesson-stage-tag">
            <Check size={15} />
            <span>Chapter 03 Summary</span>
          </div>
          <h2 className="lesson-stage-heading">The Country — Recap</h2>
          <ul className="recap-bullet-list">
            {ch.recap.map((pt, i) => (
              <li key={i}>
                <RichText text={pt} inline />
              </li>
            ))}
          </ul>
          <UnobtrusiveSourcesFooter dossier={dossier} />
        </div>
      );
    }
  }

  // ==========================
  // CHAPTER 04 — DID YOU KNOW?
  // ==========================
  const ch = dossier.chapters.didYouKnow;
  if (screenIndex === 0) {
    return (
      <div className="lesson-stage-card">
        <div className="lesson-stage-tag">
          <Compass size={15} />
          <span>Chapter 04 · Did You Know?</span>
        </div>
        <h2 className="lesson-stage-heading">Surprising Stories Beyond the Map</h2>
        <div className="lesson-prose-lead">
          <RichText text={ch.intro} />
        </div>
      </div>
    );
  }

  if (screenIndex === 1 || screenIndex === 2) {
    const pair = screenIndex === 1 ? ch.items.slice(0, 2) : ch.items.slice(2, 4);
    return (
      <div className="lesson-stage-card">
        <div className="lesson-stage-tag">
          <Compass size={15} />
          <span>True Stories · Part {screenIndex === 1 ? '1' : '2'}</span>
        </div>
        <h2 className="lesson-stage-heading">Memorable Facts About {country.name}</h2>
        <div className="dyk-cards-pair">
          {pair.map((item) => (
            <div key={item.title} className="dyk-fact-panel">
              <span className="dyk-category-tag">{item.category}</span>
              <h3>
                <RichText text={item.title} inline />
              </h3>
              <p>
                <RichText text={item.detail} inline />
              </p>
              {item.contextNote && (
                <p className="dyk-context-note">
                  <RichText text={item.contextNote} inline />
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="lesson-stage-card">
      <div className="lesson-stage-tag">
        <Check size={15} />
        <span>Chapter 04 Summary</span>
      </div>
      <h2 className="lesson-stage-heading">Did You Know? — Recap</h2>
      <ul className="recap-bullet-list">
        {ch.recap.map((pt, i) => (
          <li key={i}>
            <RichText text={pt} inline />
          </li>
        ))}
      </ul>
      <UnobtrusiveSourcesFooter dossier={dossier} />
    </div>
  );
};
