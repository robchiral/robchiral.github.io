import type { FeatureCollection, MultiLineString, Point } from 'geojson';
import flights from '../data/flights.json';
import airportData from '../data/airports.json';
import places from '../data/places.json';
import { flightPath } from './flightRoutes';
import { ui, type Locale } from '../i18n/ui';

export interface TravelMapData {
  labels: Pick<typeof ui.en.travel, 'home' | 'flight' | 'flightsCount' | 'placesMap' | 'flightsMap' | 'controls'>;
  places: FeatureCollection<Point, { name: string; years: string; home: boolean }>;
  airports: FeatureCollection<Point, { code: string; city: string; name: string }>;
  routes: FeatureCollection<MultiLineString, { route: string; cities: string; count: number }>;
  placeBounds: [[number, number], [number, number]];
  flightBounds: [[number, number], [number, number]];
}

const airports: Record<string, { name: string; city: string; coords: [number, number] }> =
  Object.fromEntries(Object.entries(airportData).map(([code, airport]) => [code, {
    ...airport, coords: airport.coords as [number, number],
  }]));
const routes = new Map<string, { origin: string; destination: string; count: number }>();
for (const flight of flights) {
  const [origin, destination] = [flight.origin, flight.destination].sort();
  const key = `${origin}-${destination}`;
  const route = routes.get(key);
  if (route) route.count++;
  else routes.set(key, { origin, destination, count: 1 });
}

const routeFeatures: TravelMapData['routes'] = {
  type: 'FeatureCollection',
  features: [...routes.values()].map(route => ({
    type: 'Feature',
    properties: {
      route: `${route.origin} ↔ ${route.destination}`,
      cities: `${airports[route.origin].city} / ${airports[route.destination].city}`,
      count: route.count,
    },
    geometry: {
      type: 'MultiLineString',
      coordinates: flightPath(airports[route.origin].coords, airports[route.destination].coords)
        .map(segment => segment.map(([lat, lng]) => [lng, lat])),
    },
  })),
};
const coordinates = routeFeatures.features.flatMap(feature => feature.geometry.coordinates.flat());

function bounds(points: number[][]): [[number, number], [number, number]] {
  return [
    [Math.min(...points.map(point => point[0])), Math.min(...points.map(point => point[1]))],
    [Math.max(...points.map(point => point[0])), Math.max(...points.map(point => point[1]))],
  ];
}

export function getTravelMapData(locale: Locale): TravelMapData {
  const t = ui[locale].travel;
  const placeFeatures: TravelMapData['places'] = {
    type: 'FeatureCollection',
    features: places.map(place => ({
      type: 'Feature',
      properties: {
        name: place.name,
        years: place.years.map(year => String(year)
          .replace('Childhood', t.childhood)
          .replace('Pre-2010', t.pre2010)
          .replace('Present', t.present)).join(', '),
        home: place.home === true,
      },
      geometry: { type: 'Point', coordinates: [place.coords[1], place.coords[0]] },
    })),
  };
  return {
    labels: {
      home: t.home, flight: t.flight, flightsCount: t.flightsCount,
      placesMap: t.placesMap, flightsMap: t.flightsMap, controls: t.controls,
    },
    places: placeFeatures,
    airports: {
      type: 'FeatureCollection',
      features: Object.entries(airports).map(([code, airport]) => ({
        type: 'Feature',
        properties: { code, city: airport.city, name: airport.name },
        geometry: { type: 'Point', coordinates: [airport.coords[1], airport.coords[0]] },
      })),
    },
    routes: routeFeatures,
    placeBounds: bounds(placeFeatures.features.map(feature => feature.geometry.coordinates)),
    flightBounds: bounds(coordinates),
  };
}
