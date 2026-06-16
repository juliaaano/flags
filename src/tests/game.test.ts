import { describe, it, expect } from 'vitest'
import { getAvailableFlags, generateOptions, getUnlockedTiers } from '../game/logic'
import { COUNTRIES } from '../data/countries'

describe('getAvailableFlags', () => {
  it('excludes conquered flags from results', () => {
    const conquered = new Set(['jp', 'br']);
    const avail = getAvailableFlags(conquered, [1]);
    expect(avail.length).toBe(28);
    expect(avail.find(f => f.code === 'jp')).toBeUndefined();
  });

  it('filters by unlocked tiers only', () => {
    const avail = getAvailableFlags(new Set(), [1]);
    expect(avail.every(f => f.tier === 1)).toBe(true);
  });

  it('combines multiple unlocked tiers', () => {
    const tier1Count = COUNTRIES.filter(c => c.tier === 1).length;
    const tier2Count = COUNTRIES.filter(c => c.tier === 2).length;
    const avail = getAvailableFlags(new Set(), [1, 2]);
    expect(avail.length).toBe(tier1Count + tier2Count);
  });
});

describe('generateOptions', () => {
  it('returns 4 unique options including the correct answer', () => {
    const flag = COUNTRIES.find(c => c.code === 'jp')!;
    const pool = COUNTRIES.filter(c => c.tier === 1);
    const opts = generateOptions(flag, pool);
    expect(opts.length).toBe(4);
    expect(opts.some(o => o.code === 'jp')).toBe(true);
    const uniqueCodes = new Set(opts.map(o => o.code));
    expect(uniqueCodes.size).toBe(4);
  });

  it('draws distractors from the provided pool', () => {
    const flag = COUNTRIES.find(c => c.code === 'jp')!;
    const pool = COUNTRIES.filter(c => c.tier === 1);
    const opts = generateOptions(flag, pool);
    expect(opts.filter(o => o.tier === 1).length).toBeGreaterThanOrEqual(3);
  });
});

describe('getUnlockedTiers', () => {
  it('starts with only tier 1', () => {
    expect(getUnlockedTiers(new Set())).toEqual([1]);
  });

  it('does not unlock tier 2 below 70% threshold', () => {
    const t1Flags = COUNTRIES.filter(c => c.tier === 1);
    const needed = Math.ceil(t1Flags.length * 0.7);
    const fewConquered = new Set(t1Flags.slice(0, needed - 1).map(c => c.code));
    expect(getUnlockedTiers(fewConquered)).toEqual([1]);
  });

  it('unlocks tier 2 at 70% of tier 1 conquered', () => {
    const t1Flags = COUNTRIES.filter(c => c.tier === 1);
    const needed = Math.ceil(t1Flags.length * 0.7);
    const enoughConquered = new Set(t1Flags.slice(0, needed).map(c => c.code));
    expect(getUnlockedTiers(enoughConquered)).toEqual([1, 2]);
  });
});
