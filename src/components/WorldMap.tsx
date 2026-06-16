import { useMemo } from 'react';
import { NUMERIC_TO_CODE } from '../data/countries';
import type { DecodedFeature } from '../map/topojson';
import { coordsToSvgPath } from '../map/projection';

interface WorldMapProps {
  features: DecodedFeature[];
  conqueredSet: Set<string>;
  justConqueredCode: string | null;
}

interface MapPath {
  code: string;
  d: string;
}

export default function WorldMap({ features, conqueredSet, justConqueredCode }: WorldMapProps) {
  const paths = useMemo(() => {
    const result: MapPath[] = [];
    const w = 960, h = 500;

    for (const f of features) {
      const code = NUMERIC_TO_CODE[f.id];
      if (!code) continue;

      const rings: number[][][] = [];
      if (f.type === 'Polygon') {
        rings.push((f.coordinates as number[][][])[0]);
      } else if (f.type === 'MultiPolygon') {
        (f.coordinates as number[][][][]).forEach(poly => rings.push(poly[0]));
      }

      const d = rings.map(r => coordsToSvgPath(r, w, h)).join(' ');
      if (!d) continue;

      result.push({ code, d });
    }
    return result;
  }, [features]);

  return (
    <svg viewBox="0 0 960 500" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      {paths.map(p => (
        <path
          key={p.code}
          d={p.d}
          className={`country-path${
            p.code === justConqueredCode ? ' just-conquered' :
            conqueredSet.has(p.code) ? ' conquered' : ''
          }`}
        />
      ))}
    </svg>
  );
}
