export interface TopoJSON {
  transform: { scale: [number, number]; translate: [number, number] };
  arcs: number[][][];
  objects: {
    countries: {
      geometries: Array<{ id: string; type: string; arcs: number[][] | number[][][] }>;
    };
  };
}

export interface DecodedFeature {
  id: string;
  type: string;
  coordinates: number[][][] | number[][][][];
}

export function decodeTopology(topo: TopoJSON): DecodedFeature[] {
  const { scale, translate } = topo.transform;

  const arcs = topo.arcs.map(arc => {
    let x = 0, y = 0;
    return arc.map(([dx, dy]) => {
      x += dx;
      y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
    });
  });

  function arcCoords(idx: number): number[][] {
    if (idx >= 0) return arcs[idx];
    return [...arcs[~idx]].reverse();
  }

  function ring(indices: number[]): number[][] {
    const coords: number[][] = [];
    indices.forEach(idx => {
      const c = arcCoords(idx);
      coords.push(...(coords.length ? c.slice(1) : c));
    });
    return coords;
  }

  const geoms = topo.objects.countries.geometries;
  return geoms.map(g => {
    let coordinates: number[][][] | number[][][][];
    if (g.type === 'Polygon') {
      coordinates = (g.arcs as number[][]).map(ring);
    } else if (g.type === 'MultiPolygon') {
      coordinates = (g.arcs as number[][][]).map(poly => poly.map(ring));
    } else {
      coordinates = [];
    }
    return { id: g.id, type: g.type, coordinates };
  });
}
