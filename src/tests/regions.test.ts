import { describe, it, expect } from 'vitest';
import { getRegionForCountry, REGIONS } from '../map/regions';

describe('REGIONS', () => {
  it('has 6 defined regions', () => {
    expect(Object.keys(REGIONS).length).toBe(6);
  });

  it('each region has valid lon/lat bounds', () => {
    for (const [, bbox] of Object.entries(REGIONS)) {
      expect(bbox.minLon).toBeLessThan(bbox.maxLon);
      expect(bbox.minLat).toBeLessThan(bbox.maxLat);
    }
  });
});

describe('getRegionForCountry', () => {
  it('maps Brazil to south-america', () => {
    expect(getRegionForCountry('br')).toBe('south-america');
  });

  it('maps Japan to asia', () => {
    expect(getRegionForCountry('jp')).toBe('asia');
  });

  it('maps France to europe', () => {
    expect(getRegionForCountry('fr')).toBe('europe');
  });

  it('maps Nigeria to africa', () => {
    expect(getRegionForCountry('ng')).toBe('africa');
  });

  it('maps United States to north-america', () => {
    expect(getRegionForCountry('us')).toBe('north-america');
  });

  it('maps Australia to oceania', () => {
    expect(getRegionForCountry('au')).toBe('oceania');
  });

  it('returns null for unknown code', () => {
    expect(getRegionForCountry('zz')).toBeNull();
  });
});
