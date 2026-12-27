import React, { useEffect, useState, useMemo, useId } from 'react';
import { geoNaturalEarth1, geoMercator, geoPath, geoGraticule10 } from 'd3-geo';
import {
  loadExpeditionAtlas,
  getCachedAtlasSync,
  type ExpeditionFeatureCollection,
  type ExpeditionMapFeature,
} from '../../utils/expeditionMapLoader';

export interface MapMarkerPin {
  label: string;
  coords: [number, number]; // [lon, lat]
  kind: 'capital' | 'landmark' | 'city';
  metric?: string;
}

interface CountryGeoMapProps {
  countryCode: string;
  countryName: string;
  capitalName?: string;
  capitalCoords?: [number, number];
  extraMarkers?: MapMarkerPin[];
  size?: 'compact' | 'normal' | 'wide';
  interactiveLegend?: boolean;
  className?: string;
}

const ANTI_MERIDIAN_ROTATIONS: Record<string, [number, number]> = {
  ru: [-95, 0],
  us: [105, 0],
  fj: [-178, 0],
  ki: [165, 0],
  mh: [-171, 0],
  fm: [-152, 0],
  sb: [-160, 0],
  pg: [-147, 0],
  vu: [-168, 0],
  ws: [172, 0],
  to: [175, 0],
  tv: [-178, 0],
  nz: [-172, 0],
  au: [-134, 0],
};

function normLon(lon: number): number {
  let out = lon;
  while (out > 180) out -= 360;
  while (out < -180) out += 360;
  return out;
}

function getProjectionRotation(code: string, capitalCoords?: [number, number]): [number, number] {
  const lower = code.toLowerCase();
  if (ANTI_MERIDIAN_ROTATIONS[lower]) {
    return ANTI_MERIDIAN_ROTATIONS[lower];
  }
  if (capitalCoords) {
    return [-capitalCoords[0], 0];
  }
  return [0, 0];
}

export const CountryGeoMap: React.FC<CountryGeoMapProps> = ({
  countryCode,
  countryName,
  capitalName,
  capitalCoords,
  extraMarkers = [],
  size = 'normal',
  className = '',
}) => {
  const [atlas, setAtlas] = useState<ExpeditionFeatureCollection | null>(getCachedAtlasSync);
  const [hoveredPin, setHoveredPin] = useState<MapMarkerPin | null>(null);
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    if (!atlas) {
      loadExpeditionAtlas()
        .then(setAtlas)
        .catch((err) => console.error('Map load error:', err));
    }
  }, [atlas]);

  const width = size === 'compact' ? 240 : size === 'wide' ? 560 : 440;
  const height = size === 'compact' ? 160 : size === 'wide' ? 320 : 280;
  const pad = size === 'compact' ? 26 : 44;

  const rendered = useMemo(() => {
    if (!atlas) return null;
    const lower = countryCode.toLowerCase();
    const targetFeature = atlas.features.find(
      (f) => f.properties.isCountry && f.properties.code === lower
    );
    if (!targetFeature) return null;

    const indiaFeature = atlas.features.find(
      (f) => f.properties.isCountry && f.properties.code === 'in'
    );

    const rot = getProjectionRotation(lower, capitalCoords);
    // Microstates benefit from Mercator around local coordinates; huge countries look better in Natural Earth
    const isTiny = ['va', 'mc', 'sm', 'li', 'mt', 'ad', 'sg', 'mv', 'nr', 'tv', 'kn', 'gd', 'bb', 'vc', 'lc', 'ag', 'bh', 'dm', 'pw'].includes(lower);
    const proj = (isTiny ? geoMercator() : geoNaturalEarth1()).rotate([rot[0], rot[1], 0]);

    // Build a padded MultiPoint extent around microstates/tiny atolls so fitExtent
    // always zooms cleanly to regional scale without polygon winding inversion.
    if (isTiny && capitalCoords) {
      const [lon, lat] = capitalCoords;
      const boxSpan = lower === 'va' || lower === 'mc' || lower === 'sm' ? 2.4 : 4.2;
      const latSpan = boxSpan * 0.65;
      const syntheticBounds = {
        type: 'Feature' as const,
        properties: {},
        geometry: {
          type: 'MultiPoint' as const,
          coordinates: [
            [normLon(lon - boxSpan), lat - latSpan],
            [normLon(lon + boxSpan), lat - latSpan],
            [normLon(lon + boxSpan), lat + latSpan],
            [normLon(lon - boxSpan), lat + latSpan],
          ],
        },
      };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      proj.fitExtent([[pad, pad], [width - pad, height - pad]], syntheticBounds as any);
    } else {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      proj.fitExtent([[pad, pad], [width - pad, height - pad]], targetFeature as any);
    }

    const pathGen = geoPath(proj);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const graticuleD = pathGen(geoGraticule10() as any) || '';
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const targetD = pathGen(targetFeature as any) || '';
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const targetBounds = pathGen.bounds(targetFeature as any);
    const targetSpanPx = Math.max(
      Math.abs(targetBounds[1][0] - targetBounds[0][0]),
      Math.abs(targetBounds[1][1] - targetBounds[0][1])
    );
    const microTargetHalo =
      isTiny && targetSpanPx < 10 && capitalCoords ? proj(capitalCoords) : null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const indiaMaskD = indiaFeature ? pathGen(indiaFeature as any) || '' : '';

    // Context neighbor paths (filter only features whose centroid or bbox overlaps roughly, or render all non-target lightweight)
    const contextPaths: Array<{ id: string; code: string | null; d: string }> = [];
    for (const f of atlas.features as ExpeditionMapFeature[]) {
      if (f.properties.isCountry && f.properties.code === lower) continue;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const d = pathGen(f as any);
      if (d) {
        contextPaths.push({ id: f.id, code: f.properties.code, d });
      }
    }

    const pins: Array<MapMarkerPin & { xy: [number, number] }> = [];
    if (capitalCoords) {
      const xy = proj(capitalCoords);
      if (xy && Number.isFinite(xy[0]) && Number.isFinite(xy[1])) {
        pins.push({
          label: capitalName || 'Capital',
          coords: capitalCoords,
          kind: 'capital',
          xy: [xy[0], xy[1]],
        });
      }
    }
    for (const m of extraMarkers) {
      const xy = proj(m.coords);
      if (xy && Number.isFinite(xy[0]) && Number.isFinite(xy[1])) {
        pins.push({ ...m, xy: [xy[0], xy[1]] });
      }
    }

    return {
      graticuleD,
      targetD,
      microTargetHalo:
        microTargetHalo &&
        Number.isFinite(microTargetHalo[0]) &&
        Number.isFinite(microTargetHalo[1])
          ? ([microTargetHalo[0], microTargetHalo[1]] as [number, number])
          : null,
      indiaMaskD,
      contextPaths,
      pins,
    };
  }, [atlas, countryCode, capitalCoords, capitalName, extraMarkers, width, height, pad]);

  if (!atlas || !rendered) {
    return (
      <div className={`country-geomap-frame country-geomap-loading ${className}`} style={{ aspectRatio: `${width}/${height}` }}>
        <span>CHARGING CARTOGRAPHY...</span>
      </div>
    );
  }

  const maskId = `india-mask-${uid}`;

  return (
    <div className={`country-geomap-frame country-geomap-${size} ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="country-geomap-svg"
        role="img"
        aria-label={`Geographical map of ${countryName}`}
      >
        <defs>
          {rendered.indiaMaskD && (
            <mask id={maskId}>
              <rect x="0" y="0" width={width} height={height} fill="white" />
              <path d={rendered.indiaMaskD} fill="black" />
            </mask>
          )}
        </defs>

        {/* Deep Ocean Canvas */}
        <rect x="0" y="0" width={width} height={height} fill="#0D191E" />

        {/* Coordinate Graticule */}
        <path
          d={rendered.graticuleD}
          fill="none"
          stroke="rgba(82, 116, 106, 0.22)"
          strokeWidth={0.6}
          strokeDasharray="2 3"
        />

        {/* Context Neighbors */}
        <g>
          {rendered.contextPaths.map((cp) => {
            const needsIndiaMask =
              rendered.indiaMaskD && (cp.code === 'pk' || cp.code === 'cn') && countryCode.toLowerCase() !== 'in';
            return (
              <path
                key={cp.id}
                d={cp.d}
                fill="#16282C"
                stroke="#254046"
                strokeWidth={0.7}
                mask={needsIndiaMask ? `url(#${maskId})` : undefined}
              />
            );
          })}
        </g>

        {/* Highlighted Target Country */}
        <path
          d={rendered.targetD}
          fill="#2A584D"
          stroke="#C5AE80"
          strokeWidth={size === 'compact' ? 1.4 : 1.8}
          strokeLinejoin="round"
        />

        {/* Locator halo for sub-pixel island nations / microstates without altering boundaries */}
        {rendered.microTargetHalo && (
          <circle
            cx={rendered.microTargetHalo[0]}
            cy={rendered.microTargetHalo[1]}
            r={size === 'compact' ? 6.5 : 8.5}
            fill="rgba(220, 162, 82, 0.16)"
            stroke="#DCA252"
            strokeWidth={1.1}
            strokeDasharray="2 2"
          />
        )}

        {/* Subtle Inner Compass Mark in Corner */}
        {size !== 'compact' && (
          <g transform={`translate(${width - 26}, ${height - 26})`} opacity="0.55">
            <circle cx="0" cy="0" r="11" fill="none" stroke="#52746A" strokeWidth="0.9" />
            <polygon points="0,-10 2.5,-2 -2.5,-2" fill="#C5AE80" />
            <polygon points="0,10 2.5,2 -2.5,2" fill="#52746A" />
            <text x="0" y="-13" textAnchor="middle" fill="#C5AE80" fontSize="6.5" fontFamily="monospace">
              N
            </text>
          </g>
        )}

        {/* Map Pins (Features + Capital) */}
        {rendered.pins.map((pin, idx) => {
          const isCapital = pin.kind === 'capital';
          const pinColor = isCapital ? '#FCD34D' : pin.kind === 'landmark' ? '#DCA252' : '#93C5FD';
          return (
            <g
              key={`${pin.label}-${idx}`}
              transform={`translate(${pin.xy[0]}, ${pin.xy[1]})`}
              className="country-map-pin"
              onMouseEnter={() => setHoveredPin(pin)}
              onMouseLeave={() => setHoveredPin(null)}
              onClick={() => setHoveredPin(pin)}
              style={{ cursor: 'pointer' }}
            >
              {isCapital ? (
                <>
                  <circle r={size === 'compact' ? 4.5 : 6} fill="rgba(252, 211, 77, 0.25)" />
                  <circle r={size === 'compact' ? 2.6 : 3.4} fill={pinColor} stroke="#12191D" strokeWidth={1.1} />
                </>
              ) : (
                <rect
                  x={-3.2}
                  y={-3.2}
                  width={6.4}
                  height={6.4}
                  transform="rotate(45)"
                  fill={pinColor}
                  stroke="#12191D"
                  strokeWidth={1}
                />
              )}

              {size !== 'compact' && (
                <text
                  x={6}
                  y={3}
                  fill={isCapital ? '#FCD34D' : '#E8DDBD'}
                  fontSize={isCapital ? 9.5 : 8}
                  fontWeight={isCapital ? 700 : 500}
                  fontFamily="'IBM Plex Mono', monospace"
                  paintOrder="stroke"
                  stroke="#0D191E"
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                >
                  {isCapital ? `★ ${pin.label}` : pin.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {hoveredPin && size !== 'compact' && (
        <div className="country-geomap-tooltip">
          <strong>{hoveredPin.label}</strong>
          {hoveredPin.metric && <span> · {hoveredPin.metric}</span>}
          <span className="coords-readout">
            {' '}
            ({hoveredPin.coords[1].toFixed(2)}°, {hoveredPin.coords[0].toFixed(2)}°)
          </span>
        </div>
      )}
    </div>
  );
};
