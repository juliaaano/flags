import { useMemo } from 'react';
import { NUMERIC_TO_CODE } from '../data/countries';
import type { DecodedFeature } from '../map/topojson';
import { projectMercator, coordsToSvgPath } from '../map/projection';
import { getRegionForCountry, getRegionBBox } from '../map/regions';

interface RegionalMapProps {
  features: DecodedFeature[];
  conqueredSet: Set<string>;
  foundCode: string;
}

interface MapPath {
  code: string;
  d: string;
  className: string;
}

interface FlagPosition {
  xPct: number;
  yPct: number;
}

export default function RegionalMap({ features, conqueredSet, foundCode }: RegionalMapProps) {
  const regionName = getRegionForCountry(foundCode);
  const regionBBox = regionName ? getRegionBBox(regionName) : null;

  const { paths, viewBox, flagPos } = useMemo(() => {
    if (!regionBBox) {
      return { paths: [], viewBox: '0 0 960 500', flagPos: null };
    }

    const pad = 0.12;
    const lonSpan = regionBBox.maxLon - regionBBox.minLon;
    const latSpan = regionBBox.maxLat - regionBBox.minLat;
    const minLon = regionBBox.minLon - lonSpan * pad;
    const maxLon = regionBBox.maxLon + lonSpan * pad;
    const minLat = regionBBox.minLat - latSpan * pad;
    const maxLat = regionBBox.maxLat + latSpan * pad;

    const w = 960, h = 500;
    const [x1, y1] = projectMercator(minLon, maxLat, w, h);
    const [x2, y2] = projectMercator(maxLon, minLat, w, h);
    const vx = x1, vy = y1, vw = x2 - x1, vh = y2 - y1;
    const vb = `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`;

    const result: MapPath[] = [];
    let foundCx = 0, foundCy = 0, foundN = 0;

    for (const f of features) {
      const code = NUMERIC_TO_CODE[f.id];
      if (!code) continue;

      const codeRegion = getRegionForCountry(code);
      const isInRegion = codeRegion === regionName;
      const isFound = code === foundCode;
      const isConquered = conqueredSet.has(code) && !isFound;

      let cls = 'country-path';
      if (isFound) cls += ' just-conquered';
      else if (isConquered) cls += ' conquered';
      else if (!isInRegion) cls += ' outside-region';

      const rings: number[][][] = [];
      if (f.type === 'Polygon') {
        rings.push((f.coordinates as number[][][])[0]);
      } else if (f.type === 'MultiPolygon') {
        (f.coordinates as number[][][][]).forEach(poly => rings.push(poly[0]));
      }

      const d = rings.map(r => coordsToSvgPath(r, w, h)).join(' ');
      if (!d) continue;

      result.push({ code, d, className: cls });

      if (isFound) {
        for (const ring of rings) {
          for (const [lon, lat] of ring) {
            const [px, py] = projectMercator(lon, lat, w, h);
            foundCx += px;
            foundCy += py;
            foundN++;
          }
        }
      }
    }

    let fp: FlagPosition | null = null;
    if (foundN > 0) {
      fp = {
        xPct: ((foundCx / foundN - vx) / vw) * 100,
        yPct: ((foundCy / foundN - vy) / vh) * 100 - 16,
      };
    }

    return { paths: result, viewBox: vb, flagPos: fp };
  }, [features, conqueredSet, foundCode, regionBBox, regionName]);

  return (
    <div className="relative w-full">
      <svg
        viewBox={viewBox}
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        style={{ filter: 'drop-shadow(0 4px 20px rgba(124,77,255,0.10))' }}
      >
        {paths.map(p => (
          <path key={p.code} d={p.d} className={p.className} />
        ))}
      </svg>
      {flagPos && (
        <div
          className="absolute z-10 flex flex-col items-center -translate-x-1/2"
          style={{ left: `${flagPos.xPct}%`, top: `${flagPos.yPct}%` }}
        >
          <div className="bg-surface rounded-xl p-1.5 shadow-[0_8px_32px_rgba(124,77,255,0.25),0_2px_8px_rgba(0,0,0,0.08)] -rotate-3">
            <img
              src={`https://flagcdn.com/w320/${foundCode}.png`}
              alt="Found flag"
              className="w-[100px] sm:w-[120px] lg:w-[130px] block rounded-md"
            />
          </div>
          <div className="w-0.5 h-5 bg-gradient-to-b from-accent/40 to-transparent" />
        </div>
      )}
    </div>
  );
}
