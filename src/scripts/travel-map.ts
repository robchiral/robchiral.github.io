import {
  Map, NavigationControl, Popup, setWorkerUrl,
  type GeoJSONSource, type LngLatLike, type MapGeoJSONFeature, type RasterTileSource,
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { TravelMapData } from '../lib/travelMapData';

setWorkerUrl(workerUrl);

const data: TravelMapData = JSON.parse(document.getElementById('travel-map-data')!.textContent!);
const mapElement = document.getElementById('map')!;
const isDark = () => document.documentElement.dataset.theme === 'dark';
const basemapUrl = 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png?key=cb1_2l3s_1_b3d23279e128fe5f8b4b08bf';
const tileUrl = () => isDark() ? basemapUrl.replace('/light_all/', '/dark_all/') : basemapUrl;

function palette() {
  const styles = getComputedStyle(document.documentElement);
  return {
    accent: styles.getPropertyValue('--accent').trim(),
    background: styles.getPropertyValue('--bg').trim(),
    foreground: styles.getPropertyValue('--fg').trim(),
  };
}

const colors = palette();
const placeLayers = ['place-clusters', 'place-counts', 'place-points'];
const flightLayers = ['flight-routes', 'flight-airports'];
type MapView = 'places' | 'flights';
let activeView: MapView = 'places';
let darkMode = isDark();

const map = new Map({
  container: mapElement,
  locale: data.labels.controls,
  bounds: data.placeBounds,
  fitBoundsOptions: { padding: 32, maxZoom: 3 },
  minZoom: -1,
  maxZoom: 18,
  maxPitch: 0,
  dragRotate: false,
  touchPitch: false,
  renderWorldCopies: true,
  attributionControl: { compact: false },
  fadeDuration: 0,
  style: {
    version: 8,
    glyphs: 'https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf',
    sources: {
      basemap: {
        type: 'raster',
        tiles: [tileUrl()],
        tileSize: 256,
        maxzoom: 20,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      },
      places: { type: 'geojson', data: data.places, cluster: true, clusterRadius: 40, clusterMaxZoom: 9 },
      routes: { type: 'geojson', data: data.routes, generateId: true, tolerance: 0 },
      airports: {
        type: 'geojson', data: data.airports,
        attribution: '<a href="https://ourairports.com/data/">OurAirports</a>',
      },
    },
    layers: [
      { id: 'basemap', type: 'raster', source: 'basemap', paint: { 'raster-fade-duration': 0 } },
      {
        id: 'flight-routes', type: 'line', source: 'routes',
        layout: { visibility: 'none', 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': colors.accent,
          'line-width': ['case', ['boolean', ['feature-state', 'hover'], false], 2.5, 1.5],
          'line-opacity': ['case', ['boolean', ['feature-state', 'hover'], false], 0.95, 0.5],
        },
      },
      {
        id: 'flight-airports', type: 'circle', source: 'airports', layout: { visibility: 'none' },
        paint: { 'circle-radius': 4.5, 'circle-color': colors.accent, 'circle-stroke-color': colors.background, 'circle-stroke-width': 1.5 },
      },
      {
        id: 'place-clusters', type: 'circle', source: 'places', filter: ['has', 'point_count'],
        paint: {
          'circle-radius': ['step', ['get', 'point_count'], 13, 10, 16],
          'circle-color': colors.background, 'circle-stroke-color': colors.accent, 'circle-stroke-width': 1.5,
        },
      },
      {
        id: 'place-counts', type: 'symbol', source: 'places', filter: ['has', 'point_count'],
        layout: { 'text-field': '{point_count_abbreviated}', 'text-font': ['Open Sans Semibold'], 'text-size': 12, 'text-allow-overlap': true },
        paint: { 'text-color': colors.accent },
      },
      {
        id: 'place-points', type: 'circle', source: 'places', filter: ['!', ['has', 'point_count']],
        paint: {
          'circle-radius': ['case', ['get', 'home'], 6.5, 4.5],
          'circle-color': ['case', ['get', 'home'], colors.foreground, colors.accent],
          'circle-stroke-color': colors.background, 'circle-stroke-width': 1.5,
        },
      },
    ],
  },
});
map.addControl(new NavigationControl({ showCompass: false }), 'top-left');
map.touchZoomRotate.disableRotation();

const popup = new Popup({ className: 'travel-popup', maxWidth: '280px', offset: 10, closeOnClick: false, closeOnMove: true });
let hoveredRoute: string | number | undefined;

function textElement(className: string, text: string) {
  const element = document.createElement('div');
  element.className = className;
  element.textContent = text;
  return element;
}

function showPopup(location: LngLatLike, title: string, detail: string, note?: string) {
  const content = document.createElement('div');
  content.append(textElement('travel-popup-title', title), textElement('travel-popup-detail', detail));
  if (note) content.append(textElement('travel-popup-note', note));
  popup.setLngLat(location).setDOMContent(content).addTo(map);
}

function featureAt(point: { x: number; y: number }): MapGeoJSONFeature | undefined {
  const layers = activeView === 'places'
    ? ['place-points', 'place-clusters']
    : ['flight-airports', 'flight-routes'];
  const features = map.queryRenderedFeatures([
    [point.x - 5, point.y - 5], [point.x + 5, point.y + 5],
  ], { layers });
  // Prefer an airport over any routes underneath its marker.
  for (const layer of layers) {
    const feature = features.find(feature => feature.layer.id === layer);
    if (feature) return feature;
  }
}

function highlightRoute(id?: string | number) {
  if (hoveredRoute === id) return;
  if (hoveredRoute !== undefined) map.setFeatureState({ source: 'routes', id: hoveredRoute }, { hover: false });
  hoveredRoute = id;
  if (id !== undefined) map.setFeatureState({ source: 'routes', id }, { hover: true });
}

function applyTheme() {
  const colors = palette();
  map.setPaintProperty('flight-routes', 'line-color', colors.accent);
  map.setPaintProperty('flight-airports', 'circle-color', colors.accent);
  map.setPaintProperty('place-clusters', 'circle-color', colors.background);
  map.setPaintProperty('place-clusters', 'circle-stroke-color', colors.accent);
  map.setPaintProperty('place-counts', 'text-color', colors.accent);
  map.setPaintProperty('place-points', 'circle-color', ['case', ['get', 'home'], colors.foreground, colors.accent]);
  for (const layer of ['place-points', 'flight-airports']) {
    map.setPaintProperty(layer, 'circle-stroke-color', colors.background);
  }
  if (darkMode !== isDark()) {
    map.getSource<RasterTileSource>('basemap')!.setTiles([tileUrl()]);
    darkMode = isDark();
  }
}

map.on('load', () => {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-map-view]');
  const cameras: Partial<Record<MapView, { center: LngLatLike; zoom: number }>> = {};
  mapElement.setAttribute('aria-busy', 'false');
  applyTheme();
  window.addEventListener('themechange', applyTheme);
  map.on('remove', () => window.removeEventListener('themechange', applyTheme));

  const canvas = map.getCanvas();
  let hoverPoint: { x: number; y: number } | undefined;
  let hoverFrame: number | undefined;

  function clearHover() {
    if (hoverFrame !== undefined) window.cancelAnimationFrame(hoverFrame);
    hoverFrame = undefined;
    hoverPoint = undefined;
    highlightRoute();
    canvas.style.cursor = '';
  }

  function updateHover() {
    hoverFrame = undefined;
    const point = hoverPoint;
    hoverPoint = undefined;
    if (!point || map.isMoving()) return;
    const feature = featureAt(point);
    canvas.style.cursor = feature ? 'pointer' : '';
    highlightRoute(feature?.layer.id === 'flight-routes' ? feature.id : undefined);
  }

  map.on('mousemove', event => {
    if (map.isMoving()) return;
    hoverPoint = event.point;
    if (hoverFrame === undefined) hoverFrame = window.requestAnimationFrame(updateHover);
  });
  canvas.addEventListener('mouseleave', clearHover);
  map.on('movestart', clearHover);
  map.on('remove', clearHover);

  map.on('click', async event => {
    const feature = featureAt(event.point);
    if (!feature) {
      popup.remove();
      return;
    }
    let location: LngLatLike = event.lngLat;
    if (feature.geometry.type === 'Point') {
      const [lng, lat] = feature.geometry.coordinates;
      location = [lng + 360 * Math.round((event.lngLat.lng - lng) / 360), lat];
    }
    const properties = feature.properties;
    switch (feature.layer.id) {
      case 'place-clusters': {
        popup.remove();
        const zoom = await map.getSource<GeoJSONSource>('places')!.getClusterExpansionZoom(properties.cluster_id);
        if (activeView === 'places') map.easeTo({ center: location, zoom });
        break;
      }
      case 'place-points':
        showPopup(location, properties.name, properties.years, properties.home ? data.labels.home : undefined);
        break;
      case 'flight-airports':
        showPopup(location, `${properties.city} (${properties.code})`, properties.name);
        break;
      case 'flight-routes':
        showPopup(location, properties.route, properties.cities, `${properties.count} ${properties.count === 1 ? data.labels.flight : data.labels.flightsCount}`);
        break;
    }
  });

  function switchView(view: MapView, applyCamera = true) {
    if (view === activeView) return;
    cameras[activeView] = { center: map.getCenter().toArray(), zoom: map.getZoom() };
    activeView = view;
    popup.remove();
    clearHover();
    placeLayers.forEach(layer => map.setLayoutProperty(layer, 'visibility', view === 'places' ? 'visible' : 'none'));
    flightLayers.forEach(layer => map.setLayoutProperty(layer, 'visibility', view === 'flights' ? 'visible' : 'none'));
    if (applyCamera) {
      if (cameras[view]) map.jumpTo(cameras[view]);
      else map.fitBounds(data.flightBounds, { padding: 24, animate: false });
    }
    mapElement.setAttribute('aria-label', view === 'places' ? data.labels.placesMap : data.labels.flightsMap);
    buttons.forEach(candidate => candidate.setAttribute('aria-pressed', String(candidate.dataset.mapView === view)));
  }

  buttons.forEach(button => {
    button.disabled = false;
    button.addEventListener('click', () => switchView(button.dataset.mapView as MapView));
  });

  let focusToken = 0;
  const favoriteButtons = document.querySelectorAll<HTMLButtonElement>('[data-travel-favorite]');
  favoriteButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = button.dataset.travelFavorite;
      if (!target) return;
      const [kind, id] = target.split(':');
      const token = ++focusToken;
      popup.remove();
      mapElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      if (kind === 'place') {
        const feature = data.places.features.find(f => f.properties.name === id);
        if (!feature) return;
        const coords = feature.geometry.coordinates as [number, number];
        switchView('places', false);
        map.flyTo({ center: coords, zoom: 6, duration: 900 });
        map.once('moveend', () => {
          if (token === focusToken && activeView === 'places') {
            showPopup(coords, feature.properties.name, feature.properties.years, feature.properties.home ? data.labels.home : undefined);
          }
        });
      } else if (kind === 'airport') {
        const feature = data.airports.features.find(f => f.properties.code === id);
        if (!feature) return;
        const coords = feature.geometry.coordinates as [number, number];
        switchView('flights', false);
        map.flyTo({ center: coords, zoom: 5, duration: 900 });
        map.once('moveend', () => {
          if (token === focusToken && activeView === 'flights') {
            showPopup(coords, `${feature.properties.city} (${feature.properties.code})`, feature.properties.name);
          }
        });
      } else if (kind === 'region' && id === 'ch') {
        switchView('places', false);
        map.flyTo({ center: [8.2275, 46.8182], zoom: 6.2, duration: 900 });
      } else if (kind === 'region' && id === 'fr') {
        switchView('places', false);
        map.flyTo({ center: [3.8, 46.6], zoom: 4.8, duration: 900 });
      } else if (kind === 'route' && id === 'a339') {
        switchView('flights', false);
        map.fitBounds([[-76, 38], [8, 56]], { padding: 40, duration: 900 });
      }
    });
  });
});
