import React from 'react';
import flagRatios from '../../data/flagRatios.json';

interface DiscoveryTicketViewProps {
  countryName: string;
  countryCode: string;
  stampsCount: number;
}

export const DiscoveryTicketView: React.FC<DiscoveryTicketViewProps> = ({
  countryName,
  countryCode,
  stampsCount,
}) => {
  const codeLower = countryCode.toLowerCase();
  const codeUpper = countryCode.toUpperCase();
  const ratio = (flagRatios as Record<string, number>)[codeLower] || 1.5;

  return (
    <article
      className="discovery-ticket-shell"
      aria-label={`${countryName} Country Discovery Ticket`}
    >
      {/* Main Ticket Body */}
      <div className="ticket-main-section">
        <header className="ticket-top-header">
          <img
            src="/branding/vexiquest-wordmark.png"
            alt="VexiQuest"
            className="ticket-wordmark"
          />
          <span className="ticket-pass-badge">COUNTRY DISCOVERY PASS</span>
        </header>

        <div className="ticket-body-grid">
          <div className="ticket-info-col">
            <span className="ticket-eyebrow">COUNTRY DISCOVERED</span>
            <h4 className="ticket-country-title">{countryName}</h4>
            <p className="ticket-summary-copy">
              Explored its flag, history, geography and fascinating facts.
            </p>
            <div className="ticket-atlas-record">
              <span className="record-kicker">MY ATLAS RECORD</span>
              <strong className="record-value">{stampsCount} / 195 COUNTRIES</strong>
            </div>
          </div>

          <div className="ticket-visual-col">
            <div className="ticket-flag-wrap" style={{ aspectRatio: `${ratio}` }}>
              <img
                src={`/flags/${codeLower}.svg`}
                alt={`Official flag of ${countryName}`}
                className="ticket-flag-img"
              />
            </div>

            <div className="ticket-seal-badge" aria-hidden="true">
              <span className="seal-kicker">ATLAS STAMP</span>
              <strong className="seal-code">{codeUpper}</strong>
              <span className="seal-status">VERIFIED</span>
            </div>
          </div>
        </div>

        <footer className="ticket-bottom-footer">
          <span className="ticket-tagline">Explore, Learn, Discover!</span>
          <span className="ticket-url">https://vexiquest.vercel.app</span>
        </footer>
      </div>

      {/* Perforated Seam */}
      <div className="ticket-perforation-seam" aria-hidden="true">
        <span className="seam-notch seam-notch-start" />
        <span className="seam-dashed-line" />
        <span className="seam-notch seam-notch-end" />
      </div>

      {/* Detachable Side / Bottom Stub */}
      <aside className="ticket-stub-section">
        <span className="stub-header-label">EXPEDITION STUB</span>

        <div className="stub-mid-content">
          <div className="stub-flag-mini" style={{ aspectRatio: `${ratio}` }}>
            <img src={`/flags/${codeLower}.svg`} alt="" />
          </div>
          <div className="stub-code-tag">{codeUpper}</div>
          <div className="stub-chapters-note">
            <strong>4 / 4 CHAPTERS</strong>
            <span>COMPLETE</span>
          </div>
        </div>

        <span className="stub-footer-brand">MY ATLAS</span>
      </aside>
    </article>
  );
};
