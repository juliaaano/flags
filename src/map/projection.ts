export function projectMercator(lon: number, lat: number, w: number, h: number): [number, number] {
  const clampedLat = Math.max(-85, Math.min(85, lat));
  const x = (lon + 180) * (w / 360);
  const latRad = clampedLat * Math.PI / 180;
  const y = (h / 2) - (w * Math.log(Math.tan(Math.PI / 4 + latRad / 2)) / (2 * Math.PI));
  return [x, y];
}

export function coordsToSvgPath(ring: number[][], w: number, h: number): string {
  const segments: string[][] = [];
  let current: string[] = [];
  let prevLon: number | null = null;

  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    const [x, y] = projectMercator(lon, lat, w, h);

    if (prevLon !== null && Math.abs(lon - prevLon) > 180) {
      if (current.length > 0) segments.push(current);
      current = [];
    }
    current.push(`${current.length === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    prevLon = lon;
  }
  if (current.length > 0) segments.push(current);

  return segments.map(s => s.join('') + 'Z').join(' ');
}
