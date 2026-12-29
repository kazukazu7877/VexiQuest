import React, { useEffect, useState, useMemo, useId } from 'react';
import { geoNaturalEarth1, geoAzimuthalEqualArea, geoEquirectangular, geoPath, geoGraticule10 } from 'd3-geo';
import {
  loadExpeditionAtlas,
  getCachedAtlasSync,
  type ExpeditionFeatureCollection,
} from '../../utils/expeditionMapLoader';
import { countries, type Country } from '../../data/countries';
import { getCountryGeoMeta } from '../../data/countryGeoMeta';
import { getCountryCoverageStatus } from '../../data/expeditionDossiers';
import { getCountryProgress, getCompletedChaptersCount } from '../../utils/expeditionStorage';
import type { ExpeditionStorageState } from '../../types/expedition';
import { ExpeditionHeader } from './ExpeditionHeader';
import { CountryGeoMap } from './CountryGeoMap';
import { FlagAssetImage } from '../FlagAssetImage';
import { getFlagRatio } from '../../utils/flagAssets';
import { ArrowRight, Check, MapPin, BookOpen } from '../Icons';
import { soundEngine } from '../../utils/soundEngine';

interface ExpeditionContinentMapProps {
  continent: string;
  storageState: ExpeditionStorageState;
  initialCountryCode?: string | null;
  onStartLearnCountry: (code: string) => void;
  onBackToWorld: () => void;
  onOpenAtlas: () => void;
  onToggleStyle: () => void;
  onReturnHome: () => void;
}

const TINY_PIN_CODES = new Set([
  'va', 'mc', 'sm', 'li', 'ad', 'mt', 'lu', 'sg', 'mv', 'bh', 'ps', 'cy',
  'bn', 'qa', 'tl', 'dj', 'sz', 'gm', 'gw',
  'sc', 'mu', 'km', 'cv', 'st', 'ag', 'bs', 'bb', 'dm', 'gd', 'kn', 'lc',
  'vc', 'tt', 'nr', 'tv', 'pw', 'fm', 'mh', 'ki', 'to', 'ws', 'fj', 'sb', 'vu',
]);

const PACIFIC_LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }> = {
  pw: { dx: 0, dy: -11, anchor: 'middle' },
  fm: { dx: 0, dy: -11, anchor: 'middle' },
  mh: { dx: 11, dy: -4, anchor: 'start' },
  nr: { dx: -11, dy: -4, anchor: 'end' },
  ki: { dx: 11, dy: 4, anchor: 'start' },
  sb: { dx: 0, dy: 16, anchor: 'middle' },
  tv: { dx: 0, dy: -11, anchor: 'middle' },
  vu: { dx: -11, dy: 4, anchor: 'end' },
  fj: { dx: -11, dy: 8, anchor: 'end' },
  ws: { dx: 11, dy: -4, anchor: 'start' },
  to: { dx: 11, dy: 10, anchor: 'start' },
};

function getContinentBoxFeature(continent: string, oceaniaZoom: 'all' | 'pacific' = 'all') {
  const boxes: Record<string, [number, number, number, number]> = {
    Africa: [-20, -36, 53, 38],
    Asia: [25, -11, 146, 56],
    Europe: [-24, 34, 48, 71],
    'North America': [-168, 7, -52, 74],
    'South America': [-84, -56, -33, 13],
    Oceania: oceaniaZoom === 'pacific' ? [131, -24, 192, 11] : [110, -48, 195, 16],
  };
  const [minLon, minLat, maxLon, maxLat] = boxes[continent] || [-180, -60, 180, 75];
  // Convert >180 lon nicely back to -180..180 ring points along boundary
  const norm = (x: number) => (x > 180 ? x - 360 : x);
  const midLon = norm((minLon + maxLon) / 2);
  const midLat = (minLat + maxLat) / 2;
  return {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'MultiPoint' as const,
      coordinates: [
        [norm(minLon), minLat],
        [midLon, minLat],
        [norm(maxLon), minLat],
        [norm(maxLon), midLat],
        [norm(maxLon), maxLat],
        [midLon, maxLat],
        [norm(minLon), maxLat],
        [norm(minLon), midLat],
      ],
    },
  };
}

export const ExpeditionContinentMap: React.FC<ExpeditionContinentMapProps> = ({
  continent,
  storageState,
  initialCountryCode = null,
  onStartLearnCountry,
  onBackToWorld,
  onOpenAtlas,
  onToggleStyle,
  onReturnHome,
}) => {
  const [atlas, setAtlas] = useState<ExpeditionFeatureCollection | null>(getCachedAtlasSync);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [selectedCode, setSelectedCode] = useState<string | null>(() => {
    if (initialCountryCode) {
      const c = countries.find(
        (x) => x.code.toLowerCase() === initialCountryCode.toLowerCase() && x.continent === continent
      );
      if (c) return c.code;
    }
    return null;
  });
  const [listFilter, setListFilter] = useState<'all' | 'ready'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [oceaniaZoom, setOceaniaZoom] = useState<'all' | 'pacific'>('all');
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    if (!atlas) {
      loadExpeditionAtlas().then(setAtlas).catch(console.error);
    }
  }, [atlas]);

  const continentCountries = useMemo(
    () =>
      countries
        .filter((c) => c.continent === continent)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [continent]
  );

  const completedInContinent = useMemo(
    () =>
      continentCountries.filter((c) =>
        storageState.earnedStamps.includes(c.code.toLowerCase())
      ).length,
    [continentCountries, storageState.earnedStamps]
  );

  const fullDossierCount = useMemo(
    () =>
      continentCountries.filter(
        (c) => getCountryCoverageStatus(c.code) === 'complete'
      ).length,
    [continentCountries]
  );

  const filteredCountriesList = useMemo(() => {
    return continentCountries.filter((c) => {
      if (listFilter === 'ready' && getCountryCoverageStatus(c.code) !== 'complete') {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          c.capital.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [continentCountries, listFilter, searchQuery]);

  const mapRender = useMemo(() => {
    if (!atlas) return null;
    const width = 760;
    const height = 500;

    let proj;
    if (continent === 'Europe') {
      proj = geoAzimuthalEqualArea().rotate([-13, -53, 0]);
    } else if (continent === 'North America') {
      proj = geoAzimuthalEqualArea().rotate([97, -41, 0]);
    } else if (continent === 'Oceania') {
      proj = geoEquirectangular().rotate([-160, 0, 0]);
    } else if (continent === 'Asia') {
      proj = geoNaturalEarth1().rotate([-89, 0, 0]);
    } else if (continent === 'Africa') {
      proj = geoNaturalEarth1().rotate([-18, 0, 0]);
    } else {
      proj = geoNaturalEarth1().rotate([60, 0, 0]);
    }

    const fitFeature = getContinentBoxFeature(continent, oceaniaZoom);
    proj.fitExtent(
      [
        [24, 24],
        [width - 24, height - 24],
      ],
      fitFeature as never
    );

    const pathGen = geoPath(proj);
    const graticuleD = pathGen(geoGraticule10() as never) || '';

    const indiaFeature = atlas.features.find(
      (f) => f.properties.isCountry && f.properties.code === 'in'
    );
    const indiaMaskD = indiaFeature ? pathGen(indiaFeature as never) || '' : '';

    const continentCountryCodes = new Set(continentCountries.map((c) => c.code));

    const ambientPaths: Array<{ id: string; code: string | null; d: string }> = [];
    const countryPaths: Array<{ code: string; name: string; d: string; cx: number; cy: number }> = [];

    for (const f of atlas.features) {
      const code = f.properties.code;
      const d = pathGen(f as never);
      if (!d) continue;

      if (f.properties.isCountry && code && continentCountryCodes.has(code)) {
        const meta = getCountryGeoMeta(code);
        const capXY = proj(meta.capitalCoords);
        const centroid = pathGen.centroid(f as never);
        const cx = capXY && Number.isFinite(capXY[0]) ? capXY[0] : centroid[0];
        const cy = capXY && Number.isFinite(capXY[1]) ? capXY[1] : centroid[1];
        countryPaths.push({
          code,
          name: f.properties.name,
          d,
          cx: Number.isFinite(cx) ? cx : 0,
          cy: Number.isFinite(cy) ? cy : 0,
        });
      } else {
        ambientPaths.push({ id: f.id, code, d });
      }
    }

    return { width, height, graticuleD, indiaMaskD, ambientPaths, countryPaths };
  }, [atlas, continent, continentCountries, oceaniaZoom]);

  const handleSelectCountry = (code: string) => {
    soundEngine.playCountrySelect();
    setSelectedCode(code.toLowerCase());
  };

  const selectedCountry: Country | undefined = useMemo(
    () => (selectedCode ? countries.find((c) => c.code === selectedCode) : undefined),
    [selectedCode]
  );

  const hoveredCountry: Country | undefined = useMemo(
    () => (hoveredCode ? countries.find((c) => c.code === hoveredCode) : undefined),
    [hoveredCode]
  );

  const maskId = `cont-india-mask-${uid}`;

  return (
    <div className="expedition-screen-root">
      <ExpeditionHeader
        title={continent.toUpperCase()}
        subtitle={`${completedInContinent} / ${continentCountries.length} EXPLORED · ${fullDossierCount} FULL CHAPTERS READY`}
        stampsCount={storageState.earnedStamps.length}
        learningStyle={storageState.preferredLearningStyle}
        onToggleStyle={storageState.preferredLearningStyle ? onToggleStyle : undefined}
        onOpenAtlas={onOpenAtlas}
        onBack={onBackToWorld}
        backLabel="WORLD MAP"
        onReturnHome={onReturnHome}
      />

      <main className="continent-explorer-layout">
        {/* Left/Top Map Stage */}
        <section className="continent-map-panel" aria-label={`${continent} interactive country map`}>
          <div className="continent-map-toolbar">
            <span className="map-hover-readout">
              <span className="map-hover-readout-inner">
                {hoveredCountry ? (
                  <>
                    <strong>{hoveredCountry.name.toUpperCase()}</strong> · Capital: {hoveredCountry.capital}
                    {getCountryCoverageStatus(hoveredCountry.code) === 'complete'
                      ? ' · 4 Learning Chapters Available'
                      : ' · Quick Country Profile Ready'}
                  </>
                ) : (
                  `TAP OR CLICK ANY COUNTRY IN ${continent.toUpperCase()} TO INSPECT`
                )}
              </span>
            </span>
            <div className="map-legend-inline">
              {continent === 'Oceania' && (
                <div className="oceania-zoom-toggle" role="group" aria-label="Oceania map zoom region">
                  <button
                    type="button"
                    className={`map-zoom-pill ${oceaniaZoom === 'all' ? 'active' : ''}`}
                    onClick={() => {
                      soundEngine.playClick();
                      setOceaniaZoom('all');
                    }}
                  >
                    ALL OCEANIA
                  </button>
                  <button
                    type="button"
                    className={`map-zoom-pill ${oceaniaZoom === 'pacific' ? 'active' : ''}`}
                    onClick={() => {
                      soundEngine.playClick();
                      setOceaniaZoom('pacific');
                    }}
                  >
                    PACIFIC ISLANDS
                  </button>
                </div>
              )}
              <span className="leg-item"><i className="leg-dot leg-done" />Stamped</span>
              <span className="leg-item"><i className="leg-dot leg-ready" />Full Chapters</span>
              <span className="leg-item"><i className="leg-dot leg-parta" />Quick Profile</span>
            </div>
          </div>

          <div className="continent-svg-wrap">
            {!mapRender ? (
              <div className="map-loading-box">LOADING {continent.toUpperCase()} CARTOGRAPHY...</div>
            ) : (
              <svg
                viewBox={`0 0 ${mapRender.width} ${mapRender.height}`}
                className="continent-map-svg"
                role="img"
                aria-label={`Interactive country selection map of ${continent}`}
              >
                <defs>
                  {mapRender.indiaMaskD && (
                    <mask id={maskId}>
                      <rect x="0" y="0" width={mapRender.width} height={mapRender.height} fill="white" />
                      <path d={mapRender.indiaMaskD} fill="black" />
                    </mask>
                  )}
                </defs>

                <rect x="0" y="0" width={mapRender.width} height={mapRender.height} fill="#0D191E" />

                <path
                  d={mapRender.graticuleD}
                  fill="none"
                  stroke="rgba(82, 116, 106, 0.22)"
                  strokeWidth={0.6}
                  strokeDasharray="2 3"
                />

                {/* Surrounding non-target continents/territories for geographic context */}
                <g>
                  {mapRender.ambientPaths.map((ap) => {
                    const needsIndiaMask =
                      mapRender.indiaMaskD && (ap.code === 'pk' || ap.code === 'cn') && continent !== 'Asia';
                    return (
                      <path
                        key={ap.id}
                        d={ap.d}
                        fill="#132126"
                        stroke="#1E3439"
                        strokeWidth={0.55}
                        mask={needsIndiaMask ? `url(#${maskId})` : undefined}
                      />
                    );
                  })}
                </g>

                {/* Target Continent Interactive Countries */}
                <g>
                  {mapRender.countryPaths.map((cp) => {
                    const isSelected = selectedCode === cp.code;
                    const isHovered = hoveredCode === cp.code;
                    const rec = getCountryProgress(storageState, cp.code);
                    const isStamped = rec.status === 'completed';
                    const isInProgress = rec.status === 'in_progress';
                    const isDossierComplete = getCountryCoverageStatus(cp.code) === 'complete';

                    let fill = isDossierComplete ? '#275348' : '#1E4039';
                    let stroke = isDossierComplete ? '#659385' : '#3C635A';

                    if (isInProgress) {
                      fill = '#2D584B';
                      stroke = '#B9823E';
                    }
                    if (isStamped) {
                      fill = '#316C57';
                      stroke = '#C5AE80';
                    }
                    if (isHovered) {
                      fill = '#3B7A67';
                      stroke = '#DCA252';
                    }
                    if (isSelected) {
                      fill = '#448B73';
                      stroke = '#FCD34D';
                    }

                    const needsIndiaMask =
                      mapRender.indiaMaskD && (cp.code === 'pk' || cp.code === 'cn');

                    return (
                      <path
                        key={cp.code}
                        d={cp.d}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isSelected ? 1.8 : isHovered ? 1.3 : 0.75}
                        mask={needsIndiaMask ? `url(#${maskId})` : undefined}
                        className="continent-country-path"
                        onMouseEnter={() => setHoveredCode(cp.code)}
                        onMouseLeave={() => setHoveredCode(null)}
                        onClick={() => handleSelectCountry(cp.code)}
                      />
                    );
                  })}
                </g>

                {/* Tap-friendly accessible marker rings for microstates & island nations */}
                <g>
                  {mapRender.countryPaths
                    .filter((cp) => TINY_PIN_CODES.has(cp.code) && cp.cx > 0 && cp.cy > 0)
                    .map((cp) => {
                      const isSelected = selectedCode === cp.code;
                      const isHovered = hoveredCode === cp.code;
                      const isStamped =
                        getCountryProgress(storageState, cp.code).status === 'completed';
                      const labelMeta =
                        continent === 'Oceania' ? PACIFIC_LABEL_OFFSETS[cp.code] : undefined;
                      const ringR =
                        continent === 'Oceania' && oceaniaZoom === 'pacific'
                          ? isSelected
                            ? 9.5
                            : isHovered
                            ? 8.5
                            : 6.5
                          : isSelected
                          ? 7.5
                          : isHovered
                          ? 6.5
                          : 5;
                      return (
                        <g
                          key={`pin-${cp.code}`}
                          transform={`translate(${cp.cx}, ${cp.cy})`}
                          className="microstate-map-pin"
                          role="button"
                          tabIndex={0}
                          aria-label={`Select ${cp.name}`}
                          onMouseEnter={() => setHoveredCode(cp.code)}
                          onMouseLeave={() => setHoveredCode(null)}
                          onFocus={() => setHoveredCode(cp.code)}
                          onBlur={() => setHoveredCode(null)}
                          onClick={() => handleSelectCountry(cp.code)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleSelectCountry(cp.code);
                            }
                          }}
                        >
                          <title>{cp.name}</title>
                          {/* Expanded invisible touch/pointer hit target without altering borders */}
                          <circle r={14} fill="transparent" />
                          <circle
                            r={ringR}
                            fill={
                              isSelected
                                ? 'rgba(252, 211, 77, 0.34)'
                                : isStamped
                                ? 'rgba(197, 174, 128, 0.28)'
                                : 'rgba(82, 116, 106, 0.30)'
                            }
                            stroke={isSelected ? '#FCD34D' : isHovered ? '#DCA252' : '#7AA89B'}
                            strokeWidth={1.15}
                          />
                          <circle
                            r={continent === 'Oceania' && oceaniaZoom === 'pacific' ? 2.8 : 2.2}
                            fill={isSelected ? '#FCD34D' : isStamped ? '#E8DDBD' : '#9CC4B8'}
                          />
                          {labelMeta && (
                            <text
                              x={labelMeta.dx}
                              y={labelMeta.dy}
                              textAnchor={labelMeta.anchor}
                              className={`pacific-pin-code ${isSelected ? 'selected' : ''}`}
                            >
                              {cp.code.toUpperCase()}
                            </text>
                          )}
                        </g>
                      );
                    })}
                </g>
              </svg>
            )}
          </div>
        </section>

        {/* Right Side: Compact Country Preview Card + Country Quick Directory */}
        <aside className="continent-sidebar">
          {selectedCountry ? (
            (() => {
              const meta = getCountryGeoMeta(selectedCountry.code);
              const rec = getCountryProgress(storageState, selectedCountry.code);
              const doneCh = getCompletedChaptersCount(rec);
              const coverage = getCountryCoverageStatus(selectedCountry.code);
              const ratio = getFlagRatio(selectedCountry.code);

              return (
                <div className="country-preview-panel">
                  <div className="preview-panel-head">
                    <div>
                      <span className="preview-subregion">{meta.subregion.toUpperCase()}</span>
                      <h2 className="preview-country-title">{selectedCountry.name}</h2>
                    </div>
                    <span
                      className={`coverage-badge ${coverage === 'complete' ? 'badge-complete' : 'badge-awaiting'}`}
                    >
                      {coverage === 'complete' ? '4 CHAPTERS READY' : 'QUICK PROFILE'}
                    </span>
                  </div>

                  {/* Crisp Uncropped National Flag */}
                  <div className="preview-flag-stage">
                    <div
                      className="preview-flag-box"
                      style={{ '--flag-ratio': String(ratio), aspectRatio: `${ratio}` } as React.CSSProperties}
                    >
                      <FlagAssetImage
                        countryCode={selectedCountry.code}
                        alt={`Flag of ${selectedCountry.name}`}
                        className="preview-flag-img"
                      />
                    </div>
                  </div>

                  {/* Geographical Locator Mini Map */}
                  <CountryGeoMap
                    countryCode={selectedCountry.code}
                    countryName={selectedCountry.name}
                    capitalName={selectedCountry.capital}
                    capitalCoords={meta.capitalCoords}
                    size="compact"
                  />

                  <div className="preview-facts-strip">
                    <div className="preview-fact-item">
                      <MapPin size={13} />
                      <span>
                        Capital: <strong>{selectedCountry.capital}</strong>
                      </span>
                    </div>
                    <div className="preview-fact-item">
                      <BookOpen size={13} />
                      <span>
                        Status:{' '}
                        <strong>
                          {rec.status === 'completed'
                            ? 'COMPLETED ✓'
                            : rec.status === 'in_progress'
                            ? `IN PROGRESS (${doneCh}/4)`
                            : 'NOT STARTED'}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="arcade-primary-action-btn preview-learn-btn"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartLearnCountry(selectedCountry.code);
                    }}
                  >
                    <span>
                      {rec.status === 'completed'
                        ? 'REVISIT COUNTRY'
                        : rec.status === 'in_progress'
                        ? 'RESUME LEARNING'
                        : 'LEARN'}
                    </span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              );
            })()
          ) : (
            <div className="country-preview-empty">
              <img src="/characters/kris/curious.png" alt="Mr. Kris" className="empty-kris-thumb" />
              <h3>PICK A COUNTRY</h3>
              <p>
                Click any country on the {continent} map—or pick from the directory below—to preview its
                flag and start exploring.
              </p>
            </div>
          )}

          {/* Country Directory List (Essential for tiny islands & rapid mobile tap access) */}
          <div className="continent-directory-box">
            <div className="directory-controls">
              <input
                type="text"
                className="directory-search-input"
                placeholder={`Filter ${continentCountries.length} countries...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter countries in continent"
              />
              <div className="directory-filter-tabs">
                <button
                  type="button"
                  className={`dir-tab ${listFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setListFilter('all')}
                >
                  All ({continentCountries.length})
                </button>
                <button
                  type="button"
                  className={`dir-tab ${listFilter === 'ready' ? 'active' : ''}`}
                  onClick={() => setListFilter('ready')}
                >
                  Full Chapters ({fullDossierCount})
                </button>
              </div>
            </div>

            <div className="directory-scroll-list">
              {filteredCountriesList.map((c) => {
                const isSelected = selectedCode === c.code;
                const rec = getCountryProgress(storageState, c.code);
                const isComplete = getCountryCoverageStatus(c.code) === 'complete';
                return (
                  <button
                    key={c.code}
                    type="button"
                    className={`directory-country-row ${isSelected ? 'selected' : ''}`}
                    onMouseEnter={() => setHoveredCode(c.code)}
                    onMouseLeave={() => setHoveredCode(null)}
                    onClick={() => handleSelectCountry(c.code)}
                  >
                    <FlagAssetImage
                      countryCode={c.code}
                      alt=""
                      decorative
                      className="dir-mini-flag"
                      loading="eager"
                    />
                    <span className="dir-country-name">{c.name}</span>
                    <span className="dir-country-badges">
                      {isComplete && <span className="dir-dot-ready" title="Full 4-chapter dossier ready" />}
                      {rec.status === 'completed' ? (
                        <span className="dir-stamp-ok" title="Stamped in My Atlas">
                          <Check size={12} />
                        </span>
                      ) : rec.status === 'in_progress' ? (
                        <span className="dir-in-prog">{getCompletedChaptersCount(rec)}/4</span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};
