import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import { getFlagRatio, normalizeFlagCode } from '../../utils/flagAssets';
import { FlagAssetImage } from '../FlagAssetImage';

interface DiscoveryTicketViewProps {
  countryName: string;
  countryCode: string;
  stampsCount: number;
}

interface TicketGeometry {
  w: number;
  h: number;
  seamPos: number;
  isPortrait: boolean;
}

function buildTicketSilhouette(geom: TicketGeometry) {
  const { w, h, seamPos, isPortrait } = geom;
  const inset = 1;
  const x0 = inset;
  const y0 = inset;
  const x1 = Math.max(inset + 20, w - inset);
  const y1 = Math.max(inset + 20, h - inset);
  const r = 4;
  const notchR = isPortrait ? 11 : 13;
  const perfGap = 5;

  if (!isPortrait) {
    const sx = Math.max(x0 + r + notchR + 8, Math.min(x1 - r - notchR - 8, seamPos));
    const pathD = [
      `M ${x0 + r} ${y0}`,
      `L ${sx - notchR} ${y0}`,
      `A ${notchR} ${notchR} 0 0 0 ${sx + notchR} ${y0}`,
      `L ${x1 - r} ${y0}`,
      `A ${r} ${r} 0 0 1 ${x1} ${y0 + r}`,
      `L ${x1} ${y1 - r}`,
      `A ${r} ${r} 0 0 1 ${x1 - r} ${y1}`,
      `L ${sx + notchR} ${y1}`,
      `A ${notchR} ${notchR} 0 0 0 ${sx - notchR} ${y1}`,
      `L ${x0 + r} ${y1}`,
      `A ${r} ${r} 0 0 1 ${x0} ${y1 - r}`,
      `L ${x0} ${y0 + r}`,
      `A ${r} ${r} 0 0 1 ${x0 + r} ${y0}`,
      'Z',
    ].join(' ');

    return {
      pathD,
      mainRect: { x: 0, y: 0, width: sx, height: h },
      stubRect: { x: sx, y: 0, width: Math.max(0, w - sx), height: h },
      perfLine: { x1: sx, y1: y0 + notchR + perfGap, x2: sx, y2: y1 - notchR - perfGap },
    };
  }

  const sy = Math.max(y0 + r + notchR + 8, Math.min(y1 - r - notchR - 8, seamPos));
  const pathD = [
    `M ${x0 + r} ${y0}`,
    `L ${x1 - r} ${y0}`,
    `A ${r} ${r} 0 0 1 ${x1} ${y0 + r}`,
    `L ${x1} ${sy - notchR}`,
    `A ${notchR} ${notchR} 0 0 0 ${x1} ${sy + notchR}`,
    `L ${x1} ${y1 - r}`,
    `A ${r} ${r} 0 0 1 ${x1 - r} ${y1}`,
    `L ${x0 + r} ${y1}`,
    `A ${r} ${r} 0 0 1 ${x0} ${y1 - r}`,
    `L ${x0} ${sy + notchR}`,
    `A ${notchR} ${notchR} 0 0 0 ${x0} ${sy - notchR}`,
    `L ${x0} ${y0 + r}`,
    `A ${r} ${r} 0 0 1 ${x0 + r} ${y0}`,
    'Z',
  ].join(' ');

  return {
    pathD,
    mainRect: { x: 0, y: 0, width: w, height: sy },
    stubRect: { x: 0, y: sy, width: w, height: Math.max(0, h - sy) },
    perfLine: { x1: x0 + notchR + perfGap, y1: sy, x2: x1 - notchR - perfGap, y2: sy },
  };
}

export const DiscoveryTicketView: React.FC<DiscoveryTicketViewProps> = ({
  countryName,
  countryCode,
  stampsCount,
}) => {
  const codeLower = normalizeFlagCode(countryCode);
  const codeUpper = codeLower.toUpperCase();
  const ratio = getFlagRatio(codeLower);

  const uid = useId().replace(/:/g, '');
  const clipId = `ticket-clip-${uid}`;
  const gradId = `ticket-grad-${uid}`;

  const shellRef = useRef<HTMLElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);

  const [geom, setGeom] = useState<TicketGeometry>({
    w: 780,
    h: 392,
    seamPos: 572,
    isPortrait: false,
  });

  useLayoutEffect(() => {
    const shellEl = shellRef.current;
    const seamEl = seamRef.current;
    if (!shellEl || !seamEl) return;

    const measure = () => {
      const sRect = shellEl.getBoundingClientRect();
      const dRect = seamEl.getBoundingClientRect();
      if (sRect.width < 10 || sRect.height < 10) return;

      const isPortrait = dRect.width > dRect.height * 1.25;
      const seamPos = isPortrait
        ? dRect.top - sRect.top + dRect.height / 2
        : dRect.left - sRect.left + dRect.width / 2;

      setGeom((prev) => {
        const w = Math.round(sRect.width * 10) / 10;
        const h = Math.round(sRect.height * 10) / 10;
        const sp = Math.round(seamPos * 10) / 10;
        if (prev.w === w && prev.h === h && prev.seamPos === sp && prev.isPortrait === isPortrait) {
          return prev;
        }
        return { w, h, seamPos: sp, isPortrait };
      });
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(shellEl);
    ro.observe(seamEl);
    return () => ro.disconnect();
  }, [countryName, countryCode, stampsCount]);

  const svg = buildTicketSilhouette(geom);

  return (
    <article
      ref={shellRef}
      className="discovery-ticket-shell"
      aria-label={`${countryName} Country Discovery Ticket`}
    >
      {/* Continuous single-path notched SVG ticket frame, surface & perforation */}
      <svg
        className="ticket-silhouette-svg"
        viewBox={`0 0 ${geom.w} ${geom.h}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={svg.pathD} />
          </clipPath>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#1B3233" />
            <stop offset="65%" stopColor="#152527" />
            <stop offset="100%" stopColor="#12191D" />
          </linearGradient>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          <rect
            x={svg.mainRect.x}
            y={svg.mainRect.y}
            width={svg.mainRect.width}
            height={svg.mainRect.height}
            fill={`url(#${gradId})`}
          />
          <rect
            x={svg.stubRect.x}
            y={svg.stubRect.y}
            width={svg.stubRect.width}
            height={svg.stubRect.height}
            fill="#10181C"
          />
        </g>

        <line
          x1={svg.perfLine.x1}
          y1={svg.perfLine.y1}
          x2={svg.perfLine.x2}
          y2={svg.perfLine.y2}
          stroke="rgba(185, 130, 62, 0.8)"
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeLinecap="butt"
        />

        <path
          d={svg.pathD}
          fill="none"
          stroke="#B9823E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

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
            <div
              className="ticket-flag-wrap"
              style={{ '--flag-ratio': String(ratio), aspectRatio: `${ratio}` } as React.CSSProperties}
            >
              <FlagAssetImage
                countryCode={codeLower}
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

      {/* Perforated Seam Spacer (aligned with SVG notches & dashed divider) */}
      <div ref={seamRef} className="ticket-perforation-seam" aria-hidden="true" />

      {/* Detachable Side / Bottom Stub */}
      <aside className="ticket-stub-section">
        <span className="stub-header-label">EXPEDITION STUB</span>

        <div className="stub-mid-content">
          <div
            className="stub-flag-mini"
            style={{ '--flag-ratio': String(ratio), aspectRatio: `${ratio}` } as React.CSSProperties}
          >
            <FlagAssetImage countryCode={codeLower} alt="" decorative />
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
