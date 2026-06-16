export interface RegionBBox {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

export const REGIONS: Record<string, RegionBBox> = {
  'south-america': { minLon: -82, maxLon: -34, minLat: -56, maxLat: 13 },
  'north-america': { minLon: -170, maxLon: -50, minLat: 7, maxLat: 84 },
  'europe':        { minLon: -25, maxLon: 45, minLat: 34, maxLat: 72 },
  'africa':        { minLon: -18, maxLon: 52, minLat: -35, maxLat: 38 },
  'asia':          { minLon: 25, maxLon: 180, minLat: -12, maxLat: 75 },
  'oceania':       { minLon: 110, maxLon: 180, minLat: -50, maxLat: 0 },
};

const COUNTRY_TO_REGION: Record<string, string> = {
  // South America
  ar: 'south-america', bo: 'south-america', br: 'south-america', cl: 'south-america',
  co: 'south-america', ec: 'south-america', gy: 'south-america', py: 'south-america',
  pe: 'south-america', sr: 'south-america', uy: 'south-america', ve: 'south-america',

  // North America + Central America + Caribbean
  us: 'north-america', ca: 'north-america', mx: 'north-america', gt: 'north-america',
  bz: 'north-america', sv: 'north-america', hn: 'north-america', ni: 'north-america',
  cr: 'north-america', pa: 'north-america', cu: 'north-america', jm: 'north-america',
  ht: 'north-america', do: 'north-america', tt: 'north-america', bs: 'north-america',
  bb: 'north-america', ag: 'north-america', dm: 'north-america', gd: 'north-america',
  kn: 'north-america', lc: 'north-america', vc: 'north-america',

  // Europe
  al: 'europe', ad: 'europe', at: 'europe', by: 'europe', be: 'europe',
  ba: 'europe', bg: 'europe', hr: 'europe', cy: 'europe', cz: 'europe',
  dk: 'europe', ee: 'europe', fi: 'europe', fr: 'europe', de: 'europe',
  gr: 'europe', hu: 'europe', is: 'europe', ie: 'europe', it: 'europe',
  xk: 'europe', lv: 'europe', li: 'europe', lt: 'europe', lu: 'europe',
  mt: 'europe', md: 'europe', mc: 'europe', me: 'europe', nl: 'europe',
  mk: 'europe', no: 'europe', pl: 'europe', pt: 'europe', ro: 'europe',
  ru: 'europe', sm: 'europe', rs: 'europe', sk: 'europe', si: 'europe',
  es: 'europe', se: 'europe', ch: 'europe', ua: 'europe', gb: 'europe',
  va: 'europe',

  // Africa
  dz: 'africa', ao: 'africa', bj: 'africa', bw: 'africa', bf: 'africa',
  bi: 'africa', cv: 'africa', cm: 'africa', cf: 'africa', td: 'africa',
  km: 'africa', cg: 'africa', cd: 'africa', ci: 'africa', dj: 'africa',
  eg: 'africa', gq: 'africa', er: 'africa', sz: 'africa', et: 'africa',
  ga: 'africa', gm: 'africa', gh: 'africa', gn: 'africa', gw: 'africa',
  ke: 'africa', ls: 'africa', lr: 'africa', ly: 'africa', mg: 'africa',
  mw: 'africa', ml: 'africa', mr: 'africa', mu: 'africa', ma: 'africa',
  mz: 'africa', na: 'africa', ne: 'africa', ng: 'africa', rw: 'africa',
  st: 'africa', sn: 'africa', sc: 'africa', sl: 'africa', so: 'africa',
  za: 'africa', ss: 'africa', sd: 'africa', tz: 'africa', tg: 'africa',
  tn: 'africa', ug: 'africa', zm: 'africa', zw: 'africa',

  // Asia
  af: 'asia', am: 'asia', az: 'asia', bh: 'asia', bd: 'asia',
  bt: 'asia', bn: 'asia', kh: 'asia', cn: 'asia', ge: 'asia',
  in: 'asia', id: 'asia', ir: 'asia', iq: 'asia', il: 'asia',
  jp: 'asia', jo: 'asia', kz: 'asia', kw: 'asia', kg: 'asia',
  la: 'asia', lb: 'asia', my: 'asia', mv: 'asia', mn: 'asia',
  mm: 'asia', np: 'asia', kp: 'asia', kr: 'asia', om: 'asia',
  pk: 'asia', ps: 'asia', ph: 'asia', qa: 'asia', sa: 'asia',
  sg: 'asia', lk: 'asia', sy: 'asia', tj: 'asia', th: 'asia',
  tl: 'asia', tr: 'asia', tm: 'asia', ae: 'asia', uz: 'asia',
  vn: 'asia', ye: 'asia',

  // Oceania
  au: 'oceania', fj: 'oceania', ki: 'oceania', mh: 'oceania',
  fm: 'oceania', nr: 'oceania', nz: 'oceania', pw: 'oceania',
  pg: 'oceania', ws: 'oceania', sb: 'oceania', to: 'oceania',
  tv: 'oceania',
};

export function getRegionForCountry(code: string): string | null {
  return COUNTRY_TO_REGION[code] ?? null;
}

export function getRegionBBox(regionName: string): RegionBBox | null {
  return REGIONS[regionName] ?? null;
}
