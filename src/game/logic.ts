import { COUNTRIES, type Country } from '../data/countries';

export function getAvailableFlags(conqueredSet: Set<string>, unlockedTiers: number[]): Country[] {
  return COUNTRIES.filter(
    c => unlockedTiers.includes(c.tier) && !conqueredSet.has(c.code)
  );
}

export function generateOptions(correctFlag: Country, pool: Country[]): Country[] {
  const distractors = pool
    .filter(c => c.code !== correctFlag.code)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [correctFlag, ...distractors];
  return options.sort(() => Math.random() - 0.5);
}

export function getUnlockedTiers(conqueredSet: Set<string>): number[] {
  const tiers = [1];
  const tier1Flags = COUNTRIES.filter(c => c.tier === 1);
  const tier1Conquered = tier1Flags.filter(c => conqueredSet.has(c.code)).length;
  if (tier1Conquered >= Math.ceil(tier1Flags.length * 0.7)) {
    tiers.push(2);
    const tier2Flags = COUNTRIES.filter(c => c.tier === 2);
    const tier2Conquered = tier2Flags.filter(c => conqueredSet.has(c.code)).length;
    if (tier2Conquered >= Math.ceil(tier2Flags.length * 0.7)) {
      tiers.push(3);
    }
  }
  return tiers;
}
