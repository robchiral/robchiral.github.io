type Coordinates = [number, number];

// Split great-circle paths at the date line so Pacific routes wrap correctly.
export function flightPath(start: Coordinates, end: Coordinates): Coordinates[][] {
  const radians = Math.PI / 180;
  const vector = ([lat, lon]: Coordinates) => [
    Math.cos(lat * radians) * Math.cos(lon * radians),
    Math.cos(lat * radians) * Math.sin(lon * radians),
    Math.sin(lat * radians),
  ];
  const a = vector(start);
  const b = vector(end);
  const angle = Math.acos(Math.max(-1, Math.min(1, a.reduce((sum, value, i) => sum + value * b[i], 0))));
  const segments: Coordinates[][] = [[start]];

  for (let step = 1; step <= 64; step++) {
    const fraction = step / 64;
    const from = Math.sin((1 - fraction) * angle) / Math.sin(angle);
    const to = Math.sin(fraction * angle) / Math.sin(angle);
    const [x, y, z] = a.map((value, i) => from * value + to * b[i]);
    const point: Coordinates = step === 64 ? end : [
      Math.atan2(z, Math.hypot(x, y)) / radians,
      Math.atan2(y, x) / radians,
    ];
    const segment = segments[segments.length - 1];
    const previous = segment[segment.length - 1];

    if (Math.abs(point[1] - previous[1]) > 180) {
      const boundary = previous[1] > 0 ? 180 : -180;
      const unwrapped = point[1] + (previous[1] > 0 ? 360 : -360);
      const latitude = previous[0] + (point[0] - previous[0]) *
        (boundary - previous[1]) / (unwrapped - previous[1]);
      segment.push([latitude, boundary]);
      segments.push([[latitude, -boundary], point]);
    } else {
      segment.push(point);
    }
  }

  return segments;
}
