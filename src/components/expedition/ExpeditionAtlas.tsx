import React, { useState, useMemo } from 'react';
import { countries } from '../../data/countries';
import {
  POPULATED_CONTINENT_ORDER,
  getCountryCoverageStatus,
  getExpeditionCoverageReport,
} from '../../data/expeditionDossiers';
import { getCompletedChaptersCount, getCountryProgress } from '../../utils/expeditionStorage';
import type { ExpeditionStorageState } from '../../types/expedition';
import { ExpeditionHeader } from './ExpeditionHeader';
import { FlagAssetImage } from '../FlagAssetImage';
import { Check, ArrowLeft, ArrowRight, BookOpen, Compass, Globe } from '../Icons';
import { soundEngine } from '../../utils/soundEngine';

const ATLAS_PAGE_SIZE = 24;

interface ExpeditionAtlasProps {
  storageState: ExpeditionStorageState;
  onOpenCountry: (code: string) => void;
  onBack: () => void;
  backLabel?: string;
  onGoWorldMap: () => void;
  onReturnHome: () => void;
}

export const ExpeditionAtlas: React.FC<ExpeditionAtlasProps> = ({
  storageState,
  onOpenCountry,
  onBack,
  backLabel = 'WORLD MAP',
  onGoWorldMap,
  onReturnHome,
}) => {
  const [continentFilter, setContinentFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'stamped' | 'in_progress' | 'ready'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);

  const stampsCount = storageState.earnedStamps.length;
  const coverage = useMemo(() => getExpeditionCoverageReport(), []);

  const continentStats = useMemo(() => {
    const stampedSet = new Set(storageState.earnedStamps);
    return POPULATED_CONTINENT_ORDER.map((cont) => {
      const list = countries.filter((c) => c.continent === cont);
      const stamped = list.filter((c) => stampedSet.has(c.code)).length;
      const inProg = list.filter(
        (c) => getCountryProgress(storageState, c.code).status === 'in_progress'
      ).length;
      return {
        continent: cont,
        total: list.length,
        stamped,
        inProg,
      };
    });
  }, [storageState]);

  const filteredCountries = useMemo(() => {
    return countries
      .filter((c) => {
        if (continentFilter !== 'ALL' && c.continent !== continentFilter) return false;
        const rec = getCountryProgress(storageState, c.code);
        if (statusFilter === 'stamped' && rec.status !== 'completed') return false;
        if (statusFilter === 'in_progress' && rec.status !== 'in_progress') return false;
        if (statusFilter === 'ready' && getCountryCoverageStatus(c.code) !== 'complete') return false;
        if (searchTerm.trim()) {
          const q = searchTerm.trim().toLowerCase();
          return (
            c.name.toLowerCase().includes(q) ||
            c.capital.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        // Stamped first, then in progress, then 4/4 ready, then alphabetical
        const recA = getCountryProgress(storageState, a.code);
        const recB = getCountryProgress(storageState, b.code);
        const rank = (status: string, code: string) =>
          status === 'completed'
            ? 0
            : status === 'in_progress'
            ? 1
            : getCountryCoverageStatus(code) === 'complete'
            ? 2
            : 3;
        const diff = rank(recA.status, a.code) - rank(recB.status, b.code);
        return diff !== 0 ? diff : a.name.localeCompare(b.name);
      });
  }, [continentFilter, statusFilter, searchTerm, storageState]);

  const totalPages = Math.max(1, Math.ceil(filteredCountries.length / ATLAS_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedCountries = useMemo(() => {
    const start = (safePage - 1) * ATLAS_PAGE_SIZE;
    return filteredCountries.slice(start, start + ATLAS_PAGE_SIZE);
  }, [filteredCountries, safePage]);

  return (
    <div className="expedition-screen-root">
      <ExpeditionHeader
        title="MY ATLAS"
        subtitle={`DISCOVERY JOURNAL · ${stampsCount} / 195 STAMPS EARNED`}
        stampsCount={stampsCount}
        learningStyle={storageState.preferredLearningStyle}
        onBack={onBack}
        backLabel={backLabel}
        onReturnHome={onReturnHome}
        rightExtra={
          backLabel !== 'WORLD MAP' ? (
            <button
              type="button"
              className="expedition-pill-btn"
              onClick={() => {
                soundEngine.playClick();
                onGoWorldMap();
              }}
            >
              <Globe size={13} />
              <span>WORLD MAP</span>
            </button>
          ) : undefined
        }
      />

      <main className="atlas-main-stage">
        {/* Top Journal Progress Summary */}
        <section className="atlas-hero-summary">
          <div className="atlas-journal-identity">
            <img src="/characters/kris/prop-map.png" alt="" className="atlas-journal-icon" />
            <div>
              <span className="atlas-kicker">PERSONAL EXPEDITION RECORD</span>
              <h1>MY ATLAS PASSPORT STAMPS</h1>
              <p>
                Explore all four chapters of a country to earn its passport stamp. Currently{' '}
                <strong>{coverage.completeCount}</strong> nations feature full 4-chapter learning
                guides and all <strong>195</strong> include country profiles and maps.
              </p>
            </div>
          </div>

          <div className="atlas-counter-card">
            <span className="counter-big">{stampsCount}</span>
            <span className="counter-denom">/ 195</span>
            <span className="counter-caption">COUNTRIES STAMPED</span>
          </div>
        </section>

        {/* Continent Breakdown Tabs */}
        <section className="atlas-continent-bars" aria-label="Continent progress breakdown">
          <button
            type="button"
            className={`atlas-cont-pill ${continentFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => {
              soundEngine.playClick();
              setContinentFilter('ALL');
              setPage(1);
            }}
          >
            <span className="acp-name">All World</span>
            <span className="acp-frac">{stampsCount}/195</span>
          </button>

          {continentStats.map((st) => (
            <button
              key={st.continent}
              type="button"
              className={`atlas-cont-pill ${continentFilter === st.continent ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setContinentFilter(st.continent);
                setPage(1);
              }}
            >
              <span className="acp-name">{st.continent}</span>
              <span className="acp-frac">
                {st.stamped}/{st.total}
              </span>
            </button>
          ))}
        </section>

        {/* Filter & Search Bar */}
        <div className="atlas-filter-toolbar">
          <input
            type="text"
            className="directory-search-input atlas-search"
            placeholder="Search any country or capital..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            aria-label="Search countries in My Atlas"
          />
          <div className="atlas-status-tabs">
            {(
              [
                ['all', 'All'],
                ['stamped', `Stamped (${stampsCount})`],
                ['in_progress', 'In Progress'],
                ['ready', `Full Guides (${coverage.completeCount})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`dir-tab ${statusFilter === key ? 'active' : ''}`}
                onClick={() => {
                  soundEngine.playClick();
                  setStatusFilter(key);
                  setPage(1);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Stamps Grid */}
        {filteredCountries.length === 0 ? (
          <div className="atlas-empty-state">
            <BookOpen size={28} />
            <h3>NO COUNTRIES MATCH THIS FILTER</h3>
            <p>
              {statusFilter === 'stamped'
                ? 'Complete all four learning chapters of any country to unlock your first MY ATLAS stamp!'
                : 'Try clearing your search term or selecting All World.'}
            </p>
          </div>
        ) : (
          <>
            <div className="atlas-cards-grid">
              {pagedCountries.map((c) => {
              const rec = getCountryProgress(storageState, c.code);
              const doneCh = getCompletedChaptersCount(rec);
              const cov = getCountryCoverageStatus(c.code);
              const isStamped = rec.status === 'completed';
              const isInProg = rec.status === 'in_progress';

              return (
                <div
                  key={c.code}
                  className={`atlas-stamp-card state-${rec.status} cov-${cov}`}
                >
                  <div className="atlas-card-head">
                    <span className="atlas-card-continent">{c.continent}</span>
                    {isStamped ? (
                      <span className="atlas-seal-badge">
                        <Check size={11} />
                        STAMPED
                      </span>
                    ) : isInProg ? (
                      <span className="atlas-prog-badge">{doneCh}/4 CHAPTERS</span>
                    ) : cov === 'complete' ? (
                      <span className="atlas-ready-badge">4 CHAPTERS</span>
                    ) : (
                      <span className="atlas-awaiting-badge">PROFILE READY</span>
                    )}
                  </div>

                  <div className="atlas-card-body">
                    <div className={`atlas-flag-slot ${!isStamped && !isInProg ? 'unexplored-dim' : ''}`}>
                      <FlagAssetImage
                        countryCode={c.code}
                        alt={`Flag of ${c.name}`}
                        loading="eager"
                      />
                    </div>
                    <div className="atlas-card-text">
                      <h3>{c.name}</h3>
                      <span>Capital: {c.capital}</span>
                    </div>
                  </div>

                  <div className="atlas-card-foot">
                    <div className="atlas-chapter-dots" title={`${doneCh} of 4 chapters completed`}>
                      {(['flag', 'history', 'country', 'didYouKnow'] as const).map((chId) => (
                        <span
                          key={chId}
                          className={`mini-ch-dot ch-${rec.chapters[chId].status}`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      className="atlas-visit-btn"
                      onClick={() => {
                        soundEngine.playClick();
                        onOpenCountry(c.code);
                      }}
                    >
                      <span>
                        {isStamped ? 'REVISIT' : isInProg ? 'RESUME' : 'EXPLORE'}
                      </span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              );
            })}
            </div>

            {totalPages > 1 && (
              <nav className="atlas-pagination-bar" aria-label="My Atlas pages">
                <button
                  type="button"
                  className="arcade-secondary-action-btn"
                  disabled={safePage <= 1}
                  onClick={() => {
                    soundEngine.playClick();
                    setPage((p) => Math.max(1, p - 1));
                  }}
                >
                  <ArrowLeft size={13} />
                  <span>PREV</span>
                </button>
                <span className="atlas-page-readout">
                  PAGE {safePage} OF {totalPages} ({filteredCountries.length} COUNTRIES)
                </span>
                <button
                  type="button"
                  className="arcade-secondary-action-btn"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    soundEngine.playClick();
                    setPage((p) => Math.min(totalPages, p + 1));
                  }}
                >
                  <span>NEXT</span>
                  <ArrowRight size={13} />
                </button>
              </nav>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export { Compass };
