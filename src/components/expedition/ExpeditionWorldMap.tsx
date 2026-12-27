import React, { useEffect, useState, useMemo, useId } from 'react';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import {
  loadExpeditionAtlas,
  getCachedAtlasSync,
  type ExpeditionFeatureCollection,
} from '../../utils/expeditionMapLoader';
import {
  CONTINENT_DEFINITIONS,
  POPULATED_CONTINENT_ORDER,
  getExpeditionCoverageReport,
} from '../../data/expeditionDossiers';
import { ExpeditionHeader } from './ExpeditionHeader';
import { KrisDialogueBox } from './KrisDialogueBox';
import type { ExpeditionStorageState } from '../../types/expedition';
import { countries } from '../../data/countries';
import { RotateCcw, ArrowRight, HelpCircle, X } from '../Icons';
import { soundEngine } from '../../utils/soundEngine';

interface ExpeditionWorldMapProps {
  storageState: ExpeditionStorageState;
  onSelectContinentExplore: (continentId: string) => void;
  onOpenAtlas: () => void;
  onReplayIntro: () => void;
  onToggleStyle: () => void;
  onReturnHome: () => void;
}

const ALL_WORLD_CONTINENTS = [...POPULATED_CONTINENT_ORDER, 'Antarctica'] as const;

export const ExpeditionWorldMap: React.FC<ExpeditionWorldMapProps> = ({
  storageState,
  onSelectContinentExplore,
  onOpenAtlas,
  onReplayIntro,
  onToggleStyle,
  onReturnHome,
}) => {
  const [atlas, setAtlas] = useState<ExpeditionFeatureCollection | null>(getCachedAtlasSync);
  const [hoveredContinent, setHoveredContinent] = useState<string | null>(null);
  const [selectedContinent, setSelectedContinent] = useState<string | null>(null);
  const [isCoverageOpen, setIsCoverageOpen] = useState(false);
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    if (!atlas) {
      loadExpeditionAtlas()
        .then(setAtlas)
        .catch((err) => console.error('Failed to load world map:', err));
    }
  }, [atlas]);

  const completedSet = useMemo(() => new Set(storageState.earnedStamps), [storageState.earnedStamps]);

  const continentCompletedCounts = useMemo(() => {
    const counts: Record<string, number> = { Antarctica: 0 };
    for (const cont of POPULATED_CONTINENT_ORDER) {
      counts[cont] = countries.filter(
        (c) => c.continent === cont && completedSet.has(c.code.toLowerCase())
      ).length;
    }
    return counts;
  }, [completedSet]);

  const coverageReport = useMemo(() => getExpeditionCoverageReport(), []);

  const worldPaths = useMemo(() => {
    if (!atlas) return null;
    const width = 960;
    const height = 470;
    const proj = geoNaturalEarth1().fitExtent(
      [
        [18, 16],
        [width - 18, height - 16],
      ],
      atlas as never
    );
    const pathGen = geoPath(proj);
    const graticuleD = pathGen(geoGraticule10() as never) || '';

    const indiaFeature = atlas.features.find(
      (f) => f.properties.isCountry && f.properties.code === 'in'
    );
    const indiaMaskD = indiaFeature ? pathGen(indiaFeature as never) || '' : '';

    // Group projected path strings by continent for super crisp interactive hover/selection
    const paths = atlas.features.map((f) => ({
      id: f.id,
      code: f.properties.code,
      name: f.properties.name,
      continent: f.properties.continent,
      isCountry: f.properties.isCountry,
      d: pathGen(f as never) || '',
    }));

    return { width, height, graticuleD, indiaMaskD, paths };
  }, [atlas]);

  const handleContinentPick = (continent: string) => {
    soundEngine.playMapSelect();
    setSelectedContinent(continent);
  };

  const activeContinentInfo = selectedContinent
    ? CONTINENT_DEFINITIONS[selectedContinent]
    : null;
  const activeContinentCoverage = selectedContinent
    ? coverageReport.byContinent.find((row) => row.continent === selectedContinent) || null
    : null;
  const hoveredInfo = hoveredContinent
    ? CONTINENT_DEFINITIONS[hoveredContinent]
    : null;

  const maskId = `world-india-mask-${uid}`;

  return (
    <div className="expedition-screen-root">
      <ExpeditionHeader
        title="LEARNING EXPEDITION"
        subtitle="SELECT A CONTINENT TO BEGIN"
        stampsCount={storageState.earnedStamps.length}
        learningStyle={storageState.preferredLearningStyle}
        onToggleStyle={storageState.preferredLearningStyle ? onToggleStyle : undefined}
        onOpenAtlas={onOpenAtlas}
        onReturnHome={onReturnHome}
        rightExtra={
          <>
            <button
              type="button"
              className="expedition-pill-btn"
              onClick={() => {
                soundEngine.playClick();
                setIsCoverageOpen(true);
              }}
              title="View Atlas Guide & Map Sources"
            >
              <HelpCircle size={13} />
              <span>ATLAS GUIDE</span>
            </button>
            <button
              type="button"
              className="expedition-pill-btn"
              onClick={() => {
                soundEngine.playClick();
                onReplayIntro();
              }}
              title="Replay Mr. Kris Introduction"
            >
              <RotateCcw size={12} />
              <span className="hide-sm-label">INTRO</span>
            </button>
          </>
        }
      />

      <main className="expedition-world-main">
        {/* Top Live Readout Bar */}
        <div className="world-map-status-bar">
          <div className="world-status-left">
            <span className="status-label">WORLD CHART</span>
            <span className="status-value">
              {hoveredInfo ? (
                <>
                  <strong>{hoveredInfo.name.toUpperCase()}</strong>
                  {' · '}
                  {hoveredInfo.name === 'Antarctica'
                    ? 'CONTINENT (NO SOVEREIGN COUNTRIES)'
                    : `${continentCompletedCounts[hoveredInfo.name] || 0} / ${hoveredInfo.totalCountries} EXPLORED`}
                </>
              ) : (
                'HOVER OR TAP ANY CONTINENT ON THE MAP'
              )}
            </span>
          </div>
          <div className="world-status-right">
            <span className="status-tag">195 COUNTRIES MAPPED</span>
            <button
              type="button"
              className="status-tag status-tag-ready status-tag-btn"
              onClick={() => {
                soundEngine.playClick();
                setIsCoverageOpen(true);
              }}
              title="Inspect regional 4-chapter dossier coverage breakdown"
            >
              {coverageReport.completeCount} FULL DOSSIERS
            </button>
          </div>
        </div>

        {/* Interactive 7-Continent SVG World Map Canvas */}
        <div className={`world-map-stage ${selectedContinent ? 'is-dimmed-focus' : ''}`}>
          {!worldPaths ? (
            <div className="map-loading-box">LOADING VECTOR WORLD ATLAS...</div>
          ) : (
            <svg
              viewBox={`0 0 ${worldPaths.width} ${worldPaths.height}`}
              className="world-map-svg"
              role="img"
              aria-label="Interactive seven-continent world map"
            >
              <defs>
                {worldPaths.indiaMaskD && (
                  <mask id={maskId}>
                    <rect x="0" y="0" width={worldPaths.width} height={worldPaths.height} fill="white" />
                    <path d={worldPaths.indiaMaskD} fill="black" />
                  </mask>
                )}
              </defs>

              {/* Deep Ocean Backdrop */}
              <rect x="0" y="0" width={worldPaths.width} height={worldPaths.height} fill="#0D181E" />

              {/* Graticule Lines */}
              <path
                d={worldPaths.graticuleD}
                fill="none"
                stroke="rgba(82, 116, 106, 0.22)"
                strokeWidth={0.65}
                strokeDasharray="2 3"
              />

              {/* Subtle Equatorial Reference Line */}
              <line
                x1="18"
                y1={worldPaths.height * 0.515}
                x2={worldPaths.width - 18}
                y2={worldPaths.height * 0.515}
                stroke="rgba(185, 130, 62, 0.16)"
                strokeWidth={0.8}
                strokeDasharray="4 4"
              />

              {/* Render All Continents Interactive Layer */}
              <g>
                {worldPaths.paths.map((item) => {
                  const isHovered = hoveredContinent === item.continent;
                  const isSelected = selectedContinent === item.continent;
                  const isAntarctica = item.continent === 'Antarctica';
                  const hasDimOther = selectedContinent !== null && !isSelected;

                  const fill = isSelected
                    ? isAntarctica
                      ? '#4B6F7A'
                      : '#367565'
                    : isHovered
                    ? isAntarctica
                      ? '#3C5B65'
                      : '#2F6659'
                    : isAntarctica
                    ? '#233840'
                    : '#22473F';

                  const stroke = isSelected
                    ? '#FCD34D'
                    : isHovered
                    ? '#C5AE80'
                    : isAntarctica
                    ? '#3A5862'
                    : '#446B62';

                  const needsIndiaMask =
                    worldPaths.indiaMaskD && (item.code === 'pk' || item.code === 'cn');

                  return (
                    <path
                      key={item.id}
                      d={item.d}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected ? 1.1 : isHovered ? 0.9 : 0.45}
                      opacity={hasDimOther ? 0.55 : 1}
                      mask={needsIndiaMask ? `url(#${maskId})` : undefined}
                      className="world-continent-path"
                      onMouseEnter={() => setHoveredContinent(item.continent)}
                      onMouseLeave={() => setHoveredContinent(null)}
                      onClick={() => handleContinentPick(item.continent)}
                    />
                  );
                })}
              </g>

              {/* Restrained Compass Rose in Ocean Corner */}
              <g transform="translate(52, 360)" opacity="0.72" pointerEvents="none">
                <circle cx="0" cy="0" r="18" fill="rgba(13, 24, 30, 0.7)" stroke="#52746A" strokeWidth="1" />
                <polygon points="0,-15 3.5,-3 -3.5,-3" fill="#C5AE80" />
                <polygon points="0,15 3.5,3 -3.5,3" fill="#52746A" />
                <polygon points="15,0 3,3 3,-3" fill="#52746A" />
                <polygon points="-15,0 -3,3 -3,-3" fill="#52746A" />
                <text x="0" y="-21" textAnchor="middle" fill="#C5AE80" fontSize="8" fontFamily="monospace">
                  N
                </text>
              </g>
            </svg>
          )}

          {/* Soft Darkening Overlay + Foreground Mr. Kris Dialogue on Continent Selection */}
          {selectedContinent && activeContinentInfo && (
            <div
              className="world-selection-overlay"
              role="dialog"
              aria-modal="true"
              aria-label={`Confirm exploring ${activeContinentInfo.name}`}
            >
              <div className="world-selection-dialog-inner">
                <div className="selected-continent-banner">
                  <span className="banner-continent-name">{activeContinentInfo.name.toUpperCase()}</span>
                  <span className="banner-continent-meta">
                    {activeContinentInfo.tagline}
                    {activeContinentCoverage
                      ? ` • ${activeContinentCoverage.completeCount}/${activeContinentCoverage.totalCountries} full dossiers`
                      : ''}
                  </span>
                </div>

                <KrisDialogueBox
                  expression={activeContinentInfo.krisExpression}
                  text={activeContinentInfo.krisPrompt}
                  variant="full"
                  actions={
                    <div className="continent-prompt-buttons">
                      {selectedContinent !== 'Antarctica' ? (
                        <>
                          <button
                            type="button"
                            className="arcade-primary-action-btn"
                            onClick={() => {
                              soundEngine.playMapSelect();
                              onSelectContinentExplore(selectedContinent);
                            }}
                          >
                            <span>LET&apos;S EXPLORE!</span>
                            <ArrowRight size={15} />
                          </button>
                          <button
                            type="button"
                            className="arcade-secondary-action-btn"
                            onClick={() => {
                              soundEngine.playClick();
                              setSelectedContinent(null);
                            }}
                          >
                            NOT NOW
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="arcade-secondary-action-btn"
                          onClick={() => {
                            soundEngine.playClick();
                            setSelectedContinent(null);
                          }}
                        >
                          RETURN TO WORLD MAP
                        </button>
                      )}
                    </div>
                  }
                />
              </div>
            </div>
          )}
        </div>

        {/* Accessible 7-Continent Selector Strip (always usable on Desktop & Mobile touch) */}
        <div className="world-continent-strip" role="navigation" aria-label="Seven Continents">
          {ALL_WORLD_CONTINENTS.map((cont) => {
            const info = CONTINENT_DEFINITIONS[cont];
            const isSelected = selectedContinent === cont;
            const isHovered = hoveredContinent === cont;
            const countText =
              cont === 'Antarctica'
                ? '0 states'
                : `${continentCompletedCounts[cont] || 0}/${info.totalCountries}`;
            return (
              <button
                key={cont}
                type="button"
                className={`continent-strip-btn ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''} ${cont === 'Antarctica' ? 'continent-antarctica' : ''}`}
                onMouseEnter={() => setHoveredContinent(cont)}
                onMouseLeave={() => setHoveredContinent(null)}
                onClick={() => handleContinentPick(cont)}
              >
                <span className="strip-name">{cont}</span>
                <span className="strip-count">{countText}</span>
              </button>
            );
          })}
        </div>
      </main>

      {/* Honest Coverage & Map Attribution Modal */}
      {isCoverageOpen && (
        <div className="expedition-modal-backdrop" onClick={() => setIsCoverageOpen(false)}>
          <div className="expedition-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="expedition-modal-head">
              <h3>ATLAS COVERAGE &amp; MAP SOURCES</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setIsCoverageOpen(false)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>
            <div className="expedition-modal-body">
              <p className="coverage-summary-lead">
                All <strong>195 countries</strong> in VexiQuest include their national flag,
                capital location on the map, and essential country facts. Full 4-chapter learning
                guides (The Flag, History, Geography, and Did You Know?) are researched carefully
                without placeholder filler:
              </p>

              <div className="coverage-metrics-row">
                <div className="cov-box cov-complete">
                  <span className="cov-num">{coverageReport.completeCount}</span>
                  <span className="cov-lbl">FULL 4-CHAPTER GUIDES</span>
                </div>
                <div className="cov-box cov-partial">
                  <span className="cov-num">{coverageReport.partialCount}</span>
                  <span className="cov-lbl">PARTIAL GUIDES</span>
                </div>
                <div className="cov-box cov-awaiting">
                  <span className="cov-num">{coverageReport.awaitingResearchCount}</span>
                  <span className="cov-lbl">ESSENTIAL PROFILE · CHAPTERS COMING SOON</span>
                </div>
              </div>

              <div className="coverage-table-wrap">
                <table className="coverage-table">
                  <thead>
                    <tr>
                      <th>Continent</th>
                      <th>Countries</th>
                      <th>4/4 Complete</th>
                      <th>Awaiting Chapters</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coverageReport.byContinent.map((row) => (
                      <tr key={row.continent}>
                        <td>{row.continent}</td>
                        <td>{row.totalCountries}</td>
                        <td className="num-ready">{row.completeCount}</td>
                        <td>{row.awaitingCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="map-sources-note">
                <h4>MAP &amp; DATA ATTRIBUTION</h4>
                <ul>
                  <li>
                    <strong>India External Boundaries:</strong> Survey of India aligned external boundary representation via DataMeet{' '}
                    <code>india-composite.geojson</code> (CC-0 Public Domain), per Government of India Geospatial Guidelines.
                  </li>
                  <li>
                    <strong>Global Vector Boundaries:</strong> Natural Earth 1:50m &amp; 1:10m Admin-0 boundaries via{' '}
                    <code>world-atlas</code> (MIT / Public Domain).
                  </li>
                  <li>
                    <strong>Statistical Reference Data:</strong> UN DESA, World Bank Open Data, and national statistical agencies (2023 reference baselines).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
