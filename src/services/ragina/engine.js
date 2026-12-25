import { store } from '../../app/store.js';
import { switchTab } from '../../app/navigation.js';
import { logEvent, showToast } from '../../app/ui.js';
import { appsScriptUrl, backendFetchJson, backendGet, backendPost } from '../api.js';
import { fetchRtcBusList, toggleRtcBuses, busRouteMatches } from '../rtc.js';
import { fetchRaginaSheetContext, cleanCell, computeRaginaPulse } from './sheets.js';
import {
  HY_LINKS, HY_METRO_LINES, HY_METRO_UNDER_CONSTRUCTION, HY_FOOD_AREAS, HY_PLACES_AZ,
  stationIndex, matchHyPlaces, azPlaces, areaMetroForText, hyMapsUrl, hySearchUrl,
  buildMetroRoute, fetchOsrmDrive, placeByName, faT, vehicleTypeInfo, haversineM, isValidLatLng, normalizeVehicle,
} from './guide.js';
import { placeActionsFor } from './shared.js';
import { compassLabel } from '../../utils/format.js';
import { myVehicle } from '../../utils/vehicle.js';
import { flyTo, trackCoords, focusLiveTrack } from '../../components/map/mapController.js';

const aiActionRegistry = new Map();
let aiActionSeq = 0;

export function registerAiAction(action) {
  const key = action.key || ('ai-act-' + (++aiActionSeq));
  const stored = { ...action, key };
  aiActionRegistry.set(key, stored);
  return stored;
}
export function registerAiActions(actions) {
  return (Array.isArray(actions) ? actions : []).filter(Boolean).map(registerAiAction);
}
export function placeActions(place) { return placeActionsFor(place); }

export function updateRaginaProactive() {
  const st = store.getState();
  const snap = st.raginaSheet;
  const buses = Array.isArray(st.rtcBuses) ? st.rtcBuses : [];
  const actions = [];
  if (st.myBuses && st.myBuses.length) {
    const hit = buses.find((b) => st.myBuses.some((n) => busRouteMatches(b.route, n)));
    if (hit) actions.push({ type: 'track_bus', label: `Track bus ${hit.route}`, icon: 'bus-simple', route: hit.route });
  }
  if (buses.length) actions.push({ type: 'show_rtc', label: `Map ${buses.length} RTC buses`, icon: 'map-location-dot' });
  if (snap && snap.live.length) actions.push({ type: 'prompt', label: `${snap.live.length} live rider${snap.live.length === 1 ? '' : 's'}`, icon: 'satellite-dish', prompt: 'Show live riders near me' });
  if (snap && snap.lanes.length) actions.push({ type: 'prompt', label: `${snap.lanes.length} open ride${snap.lanes.length === 1 ? '' : 's'}`, icon: 'signpost-split', prompt: 'Show open rides and seats' });
  if (snap && snap.posts.length) actions.push({ type: 'prompt', label: 'Latest Hive posts', icon: 'square-rss', prompt: 'Latest Hive community posts' });
  if (snap && snap.vehicles.length) actions.push({ type: 'prompt', label: 'Rider directory', icon: 'address-book', prompt: 'Show the registered rider directory' });
  if (!actions.length) actions.push({ type: 'prompt', label: 'What is live near me?', icon: 'tower-broadcast', prompt: 'What is live near me?' });
  const registered = registerAiActions(actions.slice(0, 6));
  store.set({ aiProactive: registered });
}

export function getRaginaPulseText() {
  const st = store.getState();
  return computeRaginaPulse(st.raginaSheet, Array.isArray(st.rtcBuses) ? st.rtcBuses : []);
}

export async function refreshRaginaLiveContext(force = false) {
  const now = Date.now();
  const st = store.getState();
  if (!force && st.raginaPulseAt && (now - st.raginaPulseAt) < 12000) {
    updateRaginaProactive();
    store.commit();
    return;
  }
  store.set({ raginaPulseAt: now });
  logEvent('Refreshing RAGina live context (Sheets + RTC GPS)', 'info');
  try {
    await Promise.all([
      fetchRaginaSheetContext(force).catch(() => null),
      fetchRtcBusList(force).catch(() => null),
    ]);
  } catch (e) { /* keep cached context */ }
  updateRaginaProactive();
  store.commit();
}

/* ---------- bearing + next-landmark prediction for live buses ---------- */
function bearingBetween(lat1, lng1, lat2, lng2) {
  const toRad = (d) => d * Math.PI / 180;
  const dLng = toRad(Number(lng2) - Number(lng1));
  const y = Math.sin(dLng) * Math.cos(toRad(Number(lat2)));
  const x = Math.cos(toRad(Number(lat1))) * Math.sin(toRad(Number(lat2)))
    - Math.sin(toRad(Number(lat1))) * Math.cos(toRad(Number(lat2))) * Math.cos(dLng);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
function angleDiff(a, b) {
  let d = Math.abs((Number(a) || 0) - (Number(b) || 0)) % 360;
  return d > 180 ? 360 - d : d;
}
/** Nearest known Hyderabad landmark roughly ahead of a moving bus (direction cue, not a stop). */
export function predictedAheadLandmark(bus) {
  const lat = Number(bus?.lat), lng = Number(bus?.lon != null ? bus.lon : bus?.lng);
  const bearing = Number(bus?.bearing) || 0;
  if (!isValidLatLng(lat, lng)) return null;
  const seen = new Set();
  let best = null;
  HY_PLACES_AZ.forEach((pl) => {
    const key = String(pl.name || '').toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    const dist = haversineM(lat, lng, Number(pl.lat), Number(pl.lng));
    if (dist < 250 || dist > 6000) return;
    const brg = bearingBetween(lat, lng, Number(pl.lat), Number(pl.lng));
    const diff = angleDiff(brg, bearing);
    if (diff > 45) return;
    const score = dist + diff * 60;
    if (!best || score < best.score) best = { name: pl.name, dist, bearing: brg, score };
  });
  return best;
}
export function busNextStopLabel(bus) {
  const fed = bus?.next_stop || bus?.nextStop || bus?.next_stop_name || bus?.nextStopName || '';
  if (fed) return String(fed);
  const ahead = predictedAheadLandmark(bus);
  return ahead ? `heading toward ${ahead.name} (~${fmtDistLocal(ahead.dist)} ahead)` : '';
}
function fmtDistLocal(meters) {
  if (meters == null || !Number.isFinite(meters)) return '—';
  return meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1)} km`;
}
function stationPlaceFor(stationName) {
  const p = placeByName(stationName);
  return p ? { name: p.name, lat: Number(p.lat), lng: Number(p.lng) } : null;
}

/* ---------- in-app map navigation & live bus following ---------- */
function navigateOnMapTo(dest, mode = 'driving') {
  const name = dest?.name || 'destination';
  const lat = Number(dest?.lat), lng = Number(dest?.lng);
  if (!isValidLatLng(lat, lng)) return false;
  store.set({
    lastAiNav: { label: name, lat, lng, mode, at: Date.now() },
    lastAiPlace: { name, lat, lng },
  });
  switchTab('map');
  flyTo(lat, lng, 15);
  trackCoords(lat, lng, `RAGina route → ${name}`, 'OSRM live route on GullyRadar map');
  showToast(`Drawing route to ${name} on your Pulse Map`, 'success');
  return true;
}

export async function trackBusRoute(route, busReg = '') {
  const want = String(route || '').trim();
  let list = Array.isArray(store.getState().rtcBuses) && store.getState().rtcBuses.length
    ? store.getState().rtcBuses
    : await fetchRtcBusList(true);
  let bus = busReg ? list.find((b) => String(b.bus || '').toUpperCase() === String(busReg).toUpperCase()) : null;
  if (!bus && want) bus = list.find((b) => String(b.route).toUpperCase() === want.toUpperCase());
  if (!bus && want) bus = list.find((b) => busRouteMatches(b.route, want));
  if (!bus) {
    showToast(`No active RTC bus ${want || ''} right now`.trim(), 'warn');
    return false;
  }
  if (!store.getState().showRtcBuses) toggleRtcBuses();
  const coords = store.getState().coords;
  const dist = haversineM(coords.lat, coords.lng, Number(bus.lat), Number(bus.lon));
  const bearing = Number(bus.bearing) || 0;
  const nextStop = bus.next_stop || bus.nextStop || bus.next_stop_name || bus.nextStopName || '';
  store.set({
    liveTrack: {
      bus: bus.bus || '', route: bus.route || '', lat: Number(bus.lat), lon: Number(bus.lon),
      bearing, speed_kmh: Number(bus.speed_kmh) || 0, fix_age_s: Number(bus.fix_age_s) || 0,
      status: bus.status || '', next_stop: nextStop, next_stop_label: busNextStopLabel(bus), startedAt: Date.now(),
    },
  });
  switchTab('map');
  await new Promise((resolve) => setTimeout(resolve, 180));
  flyTo(Number(bus.lat), Number(bus.lon), 15);
  const distTxt = dist < 1000 ? `${Math.round(dist)} m` : `${(dist / 1000).toFixed(1)} km`;
  showToast(`Following RTC ${bus.route}${bus.bus ? ` (${bus.bus})` : ''} · ${distTxt} away · heading ${compassLabel(bearing)} ${Math.round(bearing)}°`, 'success');
  logEvent(`RAGina following live RTC ${bus.route} ${bus.bus || ''}`.trim(), 'info');
  return true;
}

export function navigateToBus(route, busReg = '') {
  const want = String(route || '').trim();
  const reg = String(busReg || '').trim();
  const list = Array.isArray(store.getState().rtcBuses) ? store.getState().rtcBuses : [];
  let bus = reg ? list.find((b) => String(b.bus || '').toUpperCase() === reg.toUpperCase()) : null;
  if (!bus && want) bus = list.find((b) => String(b.route).toUpperCase() === want.toUpperCase()) || list.find((b) => busRouteMatches(b.route, want));
  if (!bus) { showToast(`No active RTC bus ${want || ''} in the live feed right now`.trim(), 'warn'); return false; }
  const lat = Number(bus.lat), lng = Number(bus.lon);
  if (!isValidLatLng(lat, lng)) return false;
  store.set({
    liveTrack: {
      bus: bus.bus || '', route: bus.route || '', lat, lon: lng,
      bearing: Number(bus.bearing) || 0, speed_kmh: Number(bus.speed_kmh) || 0,
      fix_age_s: Number(bus.fix_age_s) || 0, status: bus.status || '', next_stop_label: busNextStopLabel(bus), startedAt: Date.now(),
    },
  });
  switchTab('map');
  trackCoords(lat, lng, `Route to live RTC ${bus.route}${bus.bus ? ` (${bus.bus})` : ''}`, 'following bus on map');
  showToast(`Routing to RTC ${bus.route}${bus.bus ? ` · ${bus.bus}` : ''} on your map`, 'success');
  return true;
}

export function runAiAction(key) {
  const a = aiActionRegistry.get(key);
  if (!a) { showToast('That action expired — ask RAGina again', 'info'); return; }
  if (a.type === 'prompt') {
    if (a.prompt) { switchTab('ai'); askRagina(a.prompt); }
    return;
  }
  if (a.type === 'open_tab') { switchTab(a.tab || 'map'); return; }
  if (a.type === 'open_map') {
    if (!isValidLatLng(Number(a.lat), Number(a.lng))) return;
    store.set({ lastAiPlace: { name: a.name, lat: Number(a.lat), lng: Number(a.lng) } });
    switchTab('map');
    setTimeout(() => flyTo(Number(a.lat), Number(a.lng), Number(a.zoom) || 15), 220);
    showToast(`Map focused on ${a.name}`, 'info');
    return;
  }
  if (a.type === 'navigate') {
    navigateOnMapTo({ name: a.name, lat: Number(a.lat), lng: Number(a.lng) }, a.mode || 'driving');
    return;
  }
  if (a.type === 'preview_route') {
    if (!isValidLatLng(Number(a.lat), Number(a.lng))) return;
    navigateOnMapTo({ name: a.name, lat: Number(a.lat), lng: Number(a.lng) }, 'driving');
    return;
  }
  if (a.type === 'show_rtc') {
    if (!store.getState().showRtcBuses) toggleRtcBuses();
    else store.commit();
    switchTab('map');
    showToast('Active RTC buses on the Pulse Map', 'info');
    return;
  }
  if (a.type === 'track_bus') { trackBusRoute(a.route || '', a.bus || ''); return; }
  if (a.type === 'navigate_bus') { navigateToBus(a.route || '', a.bus || ''); return; }
  if (a.type === 'focus_track') { focusLiveTrack(true); return; }
  if (a.type === 'chat_vehicle') {
    switchTab('chat');
    store.set({ chatTargetInput: a.vehicle || '', chatPeer: a.vehicle ? `gr-veh-${normalizeVehicle(a.vehicle)}` : '' });
    showToast(`Ready to message ${a.vehicle || 'rider'} — tap Connect`, 'info');
    return;
  }
}

export async function resolveDestination(query) {
  const cleaned = String(query || '')
    .replace(/\b(?:on|the)\s+map\b/ig, '')
    .replace(/^(?:to|towards|for)\s+/i, '')
    .replace(/[?.!]+$/g, '')
    .trim();
  if (!cleaned) return null;
  const known = matchHyPlaces(cleaned);
  if (known.length) return known[known.length - 1];
  const snap = store.getState().raginaSheet;
  if (snap) {
    const low = cleaned.toLowerCase();
    const poi = snap.pois.find((p) => p.name.toLowerCase() === low || p.name.toLowerCase().includes(low) || low.includes(p.name.toLowerCase()));
    if (poi && isValidLatLng(poi.lat, poi.lng)) return { name: poi.name, lat: poi.lat, lng: poi.lng, source: 'Saved place' };
  }
  const coords = cleaned.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if (coords) {
    const lat = Number(coords[1]), lng = Number(coords[2]);
    if (isValidLatLng(lat, lng)) return { name: `${lat.toFixed(4)}, ${lng.toFixed(4)}`, lat, lng, source: 'GPS coordinates' };
  }
  try {
    const q = /hyderabad|telangana|secunderabad/i.test(cleaned) ? cleaned : `${cleaned}, Hyderabad`;
    const data = await backendFetchJson(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`, { method: 'GET' }, 5000);
    if (Array.isArray(data) && data[0] && isValidLatLng(Number(data[0].lat), Number(data[0].lon))) {
      return {
        name: String(data[0].display_name || cleaned).split(',')[0].trim() || cleaned,
        fullName: String(data[0].display_name || ''),
        lat: Number(data[0].lat), lng: Number(data[0].lon), source: 'OpenStreetMap',
      };
    }
  } catch (e) { /* offline or blocked */ }
  return null;
}

export async function buildNavigationAnswer(destQuery) {
  const dest = await resolveDestination(destQuery);
  if (!dest) {
    return {
      text: `**Navigation to ${cleanCell(destQuery, 60)}**\n\nI couldn't locate that destination. Try a landmark or area (e.g. **“Navigate to HITEC City”**, **“Navigate to Charminar”**) or search it on [Google Maps](${hySearchUrl(`${destQuery} Hyderabad`)})`,
      place: null,
      meta: { source: 'Navigation', actions: [] },
    };
  }
  const coords = store.getState().coords;
  const origin = { lat: coords.lat, lng: coords.lng };
  const straight = haversineM(origin.lat, origin.lng, dest.lat, dest.lng);
  const drive = await fetchOsrmDrive(origin, dest);
  const distTxt = drive ? `${drive.km.toFixed(1)} km driving` : (straight < 1000 ? `${Math.round(straight)} m straight line` : `${(straight / 1000).toFixed(1)} km straight line`);
  const timeTxt = drive ? `~${Math.max(1, Math.round(drive.min))} min by road (live OSRM estimate)` : 'Tap Navigate for live traffic time';
  const actions = placeActions(dest);
  return {
    text: `**Getting to ${dest.name}**\n\n| | |\n| --- | --- |\n| Destination | ${dest.name}${dest.fullName ? ` — ${cleanCell(dest.fullName, 100)}` : ''} |\n| Starting from | Your current pin (${origin.lat.toFixed(4)}, ${origin.lng.toFixed(4)}) |\n| Distance | ${distTxt} |\n| ETA | ${timeTxt} |\n| Live map | [Google Maps directions](${hyMapsUrl(null, dest, 'driving')}) · [Transit](${hyMapsUrl(null, dest, 'transit')}) |\n\nTap **Navigate** and I'll draw the live OSRM route right on your GullyRadar map (no leaving the app), **Open map** to focus the pin, or **Preview route** to see distance and time.\n\n_Use the live Google Maps link if you want current traffic, diversions and ETAs._`,
    place: dest,
    meta: { source: dest.source === 'Saved place' ? 'Sheets POIs + OSRM' : 'Navigation + OSRM', nav: { label: dest.name, lat: dest.lat, lng: dest.lng }, actions },
  };
}

export function nearestMetroAnswer(place, query) {
  const area = (place ? areaMetroForText(place.name) : null) || areaMetroForText(query);
  if (!area && !place) {
    return { text: metroOverviewText('Tell me an area or landmark and I’ll find the nearest metro station, e.g. “Nearest metro to Charminar?”'), place: null };
  }
  const label = place ? place.name : query;
  if (area && !area.station) {
    return {
      text: `**Nearest metro to ${label}**\n\n${area.note}\n\n| Option | Details | Link |\n| --- | --- | --- |\n| [[fa:plane-departure]] Airport bus | TGSRTC Pushpak AC buses connect RGIA with MGBS, Secunderabad, HITEC City and Miyapur | [TGSRTC schedules](${HY_LINKS.tgsrtc}) |\n| [[fa:train-subway]] Metro + cab | Nearest metro belt: LB Nagar (Red Line) or HITEC City (Blue Line), then cab to RGIA | [Metro network](${HY_LINKS.metroMap}) |\n| [[fa:car-side]] Direct cab | 25–40 km depending on your start point; check live traffic first | [Google Maps](${hyMapsUrl(null, place, 'driving')}) |\n\n_Verify live fares and timings on the official links._`,
      place: place || null,
    };
  }
  const station = area.station;
  const lineRows = area.lines.map((ln) => {
    const line = HY_METRO_LINES.find((l) => l.name === ln);
    const idx = line ? stationIndex(line, station) : -1;
    const near = idx >= 0 ? `Station ${idx + 1} of ${line.stations.length} on ${line.name} · ${line.from} ↔ ${line.to}` : ln;
    return `| ${faT(line?.icon || 'train-subway', line?.color || '#2563eb')} ${ln} | ${near} |`;
  }).join('\n');
  return {
    text: `**Nearest metro station to ${label}**\n\nGood news first: the closest station that is actually running is **${station}** — I'll pin that one on your map, not a station that isn't open yet.\n\n| Line | Route |\n| --- | --- |\n${lineRows}\n\n${area.note}\n\nTap **Show ${station} on map** below to see it inside GullyRadar, or check [the official metro network map](${HY_LINKS.metroMap}) for live timings and fares._`,
    place: place || null,
    meta: { source: 'Hyderabad metro guide', actions: nearestStationActions(station, place) },
  };
}

function nearestStationActions(stationName, landmark) {
  const acts = [];
  const sp = stationPlaceFor(stationName);
  if (sp) acts.push({ type: 'open_map', label: `Show ${sp.name} on map`, icon: 'map-location-dot', lat: sp.lat, lng: sp.lng, name: sp.name, zoom: 15 });
  if (landmark && (!sp || landmark.name !== sp.name)) acts.push(...placeActions(landmark).slice(0, 2));
  return acts;
}

export function metroOverviewText(prefix = '') {
  const rows = HY_METRO_LINES.map((l) => `| ${faT(l.icon, l.color)} ${l.name} | ${l.from} ↔ ${l.to} | ${l.stations.length} stations | [Map](${HY_LINKS.metroMap}) |`).join('\n');
  return `${prefix ? prefix + '\n\n' : ''}**Hyderabad Metro lines**\n\n| Line | Corridor | Length | Official link |\n| --- | --- | --- | --- |\n${rows}\n\n**Main interchanges:** Ameerpet (Red ↔ Blue), JBS Parade Ground (Blue ↔ Green), MG Bus Station (Red ↔ Green).\n\n**Green Line status:** JBS Parade Ground ↔ MG Bus Station is operational. ${HY_METRO_UNDER_CONSTRUCTION}\n\nAsk “How to go from Ameerpet to HITEC City?” or “Nearest metro to Charminar?” for a step-by-step answer.`;
}

export async function routeAnswer(q, places) {
  const coords = store.getState().coords;
  const originPlace = places.length >= 2 ? places[0] : null;
  const destPlace = places.length >= 2 ? places[places.length - 1] : (places[0] || null);
  const originArea = originPlace ? areaMetroForText(originPlace.name) : null;
  const destArea = destPlace ? areaMetroForText(destPlace.name) : null;
  const originCoord = originPlace ? { lat: originPlace.lat, lng: originPlace.lng } : { lat: coords.lat, lng: coords.lng };
  const destCoord = destPlace ? { lat: destPlace.lat, lng: destPlace.lng } : null;

  if (!destPlace) {
    return { text: `Tell me where you want to go, e.g. **“How to go from Ameerpet to HITEC City?”** or **“How to reach LB Nagar?”**\n\nI can combine metro lines, TGSRTC buses and live Google Maps links.\n\n[Metro map](${HY_LINKS.metroMap}) · [TGSRTC bus info](${HY_LINKS.tgsrtc})`, place: null };
  }

  const fromLabel = originPlace ? originPlace.name : 'Your location';
  const toLabel = destPlace.name;
  const rows = [];
  let metroRoute = null;
  if (originArea && destArea && originArea.station && destArea.station) {
    if (originArea.station === destArea.station) {
      rows.push(`| [[fa:train-subway]] Metro | Already at **${originArea.station}** (${originArea.lines.join(', ')}) | — | — |`);
    } else {
      metroRoute = buildMetroRoute(originArea.station, destArea.station);
      if (metroRoute) {
        const mins = Math.max(8, Math.round(metroRoute.stops * 2.2 + 5 + metroRoute.interchanges * 4));
        const path = metroRoute.interchanges
          ? `${metroRoute.lineNames} · ${originArea.station} → ${metroRoute.interchangeStation} → ${destArea.station}`
          : `${metroRoute.lineNames} · ${originPlace ? originArea.station : destArea.station} → ${originPlace ? destArea.station : originArea.station}`;
        rows.push(`| [[fa:train-subway]] Metro | ${path} · ${metroRoute.stops + 1} stations, ${metroRoute.interchanges ? '1 interchange' : 'direct'} | ~${mins} min | ₹10–₹60 (approx.) |`);
      }
    }
  } else if (destArea && destArea.station) {
    rows.push(`| [[fa:train-subway]] Nearest metro | ${destArea.station} (${destArea.lines.join(', ')}) — ${destArea.note} | — | ₹10–₹60 |`);
  } else if (destArea && !destArea.station) {
    rows.push(`| [[fa:bus-simple]] Airport option | No metro to RGIA — use a TGSRTC Pushpak bus or cab. | See live traffic | Bus / cab fare |`);
  }

  const drive = destCoord ? await fetchOsrmDrive(originCoord, destCoord) : null;
  if (drive) {
    rows.push(`| [[fa:car-side]] Car / bike | ~${drive.km.toFixed(1)} km driving via OSRM live route | ~${Math.round(drive.min)} min | Fuel / cab fare |`);
  } else {
    rows.push(`| [[fa:car-side]] Car / bike | Open Google Maps for the live route from ${fromLabel} to ${toLabel} | Check traffic | Fuel / cab fare |`);
  }
  rows.push(`| [[fa:bus-simple]] TGSRTC city bus | Direct or 1-change routes from nearby bus stops; use Google Maps transit for the next departure | Live estimate | ~₹10–₹40 |`);
  if (/(airport|rgia|shamshabad|flight)/i.test(toLabel + ' ' + q)) {
    rows.push(`| [[fa:plane-departure]] Pushpak airport bus | AC TGSRTC buses connect RGIA with MGBS, Secunderabad, HITEC City and Miyapur | 45–90 min (traffic) | Premium AC fare |`);
  }
  const transitUrl = hyMapsUrl(originPlace, destPlace, 'transit');
  const driveUrl = hyMapsUrl(originPlace, destPlace, 'driving');
  const chainNote = metroRoute && Array.isArray(metroRoute.path) && metroRoute.path.length > 1
    ? `**Stop by stop (${metroRoute.path.length - 1} stops):** ${metroRoute.path.join(' → ')}\n\n`
    : '';
  const bestMetroNote = metroRoute
    ? `**Easiest way:** ${metroRoute.lineNames}${metroRoute.interchanges ? ` — hop off at ${metroRoute.interchangeStation} and change trains there` : ''}, ${metroRoute.stops} stops. ${chainNote}`
    : '';
  const oldCityNote = /charminar|old city|laad bazaar|chowmahalla|shalibanda|falaknuma|salarjung|jungammetta|shamshergunj/i.test(`${q} ${toLabel}`)
    ? `${HY_METRO_UNDER_CONSTRUCTION}\n\n`
    : '';
  return {
    text: `**${fromLabel} → ${toLabel}**\n\n${bestMetroNote}${oldCityNote}| Option | Route | Time | Approx fare |\n| --- | --- | --- | --- |\n${rows.join('\n')}\n\n**Live directions:** [Google Maps transit](${transitUrl}) · [Google Maps driving](${driveUrl}) · [Metro network map](${HY_LINKS.metroMap}) · [TGSRTC buses](${HY_LINKS.tgsrtc})\n\n_Metro lines are curated from L&T Metro Hyderabad; road distance uses the keyless OSRM public route service. Timings and fares vary with traffic — tap the live links before leaving._`,
    place: destPlace,
    meta: { source: 'Hyderabad metro guide + OSRM', actions: routeMapActions(destPlace, destArea) },
  };
}

function routeMapActions(destPlace, destArea) {
  const acts = [];
  const sp = destArea && destArea.station ? stationPlaceFor(destArea.station) : null;
  if (sp && sp.name !== destPlace.name) {
    acts.push({ type: 'open_map', label: `Show ${sp.name} on map`, icon: 'map-location-dot', lat: sp.lat, lng: sp.lng, name: sp.name, zoom: 15 });
  }
  acts.push(...placeActions(destPlace));
  return acts.slice(0, 4);
}

export function airportAnswer(places) {
  const fromPlace = places.find((p) => !/rgia|airport|shamshabad/i.test(p.name)) || null;
  const fromLabel = fromPlace ? fromPlace.name : 'Hyderabad';
  const airportDest = { name: 'RGIA Airport', lat: 17.2403, lng: 78.4294 };
  return {
    text: `**How to reach RGIA Airport from ${fromLabel}**\n\n| Option | What to expect | Live link |\n| --- | --- | --- |\n| [[fa:bus-simple]] TGSRTC Pushpak | AC airport buses connect RGIA with MGBS (Imliban), Secunderabad, HITEC City and Miyapur — check current schedules and boarding points on the official site | [TGSRTC](${HY_LINKS.tgsrtc}) |\n| [[fa:train-subway]] Metro + cab | Take the Blue Line to Raidurg / HITEC City or the Red Line to LB Nagar, then book a cab for the airport road | [Metro map](${HY_LINKS.metroMap}) |\n| [[fa:car-side]] Cab / own vehicle | Around 30–60 min from central Hyderabad depending on traffic; PVR Narasimha Rao Expressway is the usual fast approach | [Google Maps driving](${hyMapsUrl(fromPlace, { name: 'Rajiv Gandhi International Airport', lat: 17.2403, lng: 78.4294 }, 'driving')}) |\n\n**Terminal tip:** check your airline terminal (T1 domestic / international) and leave buffer time for the airport approach.\n\n[Airport official site](${HY_LINKS.airport}) · [Google Maps transit](${hyMapsUrl(fromPlace, { name: 'RGIA Airport', lat: 17.2403, lng: 78.4294 }, 'transit')})`,
    place: airportDest,
    meta: { source: 'RGIA airport guide', actions: placeActions(airportDest) },
  };
}

export function foodAnswer(place) {
  const matched = place ? HY_FOOD_AREAS.find((a) => a.keys.some((k) => place.name.toLowerCase().includes(k) || k.includes(place.name.toLowerCase()))) : null;
  const ordered = matched ? [matched, ...HY_FOOD_AREAS.filter((a) => a !== matched)] : [HY_FOOD_AREAS[0], HY_FOOD_AREAS[1], HY_FOOD_AREAS[3]];
  const rows = ordered.slice(0, 3).map((a) => `| **${a.name}** | ${a.known} | [Open in Maps](${hySearchUrl(a.query)}) |`).join('\n');
  const title = place ? `Biryani & street food near ${place.name}` : 'Biryani & street food in Hyderabad';
  const foodDest = place || { name: 'Charminar', lat: 17.3616, lng: 78.4747 };
  return {
    text: `**${title}**\n\n| Area | Known for | Map & reviews |\n| --- | --- | --- |\n${rows}\n\n**Budget tip:** a plate of Hyderabadi biryani is usually around ₹150–₹400 at popular local spots; Irani chai + Osmania biscuit is a cheap classic. Prices vary by outlet — check Maps before you go.\n\n[Search biryani near me](${hySearchUrl('biryani near me Hyderabad')}) · [Search street food](${hySearchUrl('street food near me Hyderabad')})`,
    place: foodDest,
    meta: { source: 'Hyderabad food guide', actions: placeActions(foodDest) },
  };
}

export function busAnswer(places) {
  const fromPlace = places.length >= 2 ? places[0] : null;
  const toPlace = places.length >= 2 ? places[places.length - 1] : places[0] || null;
  const routeLine = fromPlace && toPlace
    ? `**${fromPlace.name} → ${toPlace.name}** · [Google Maps transit](${hyMapsUrl(fromPlace, toPlace, 'transit')})`
    : `**TGSRTC city buses in Hyderabad**`;
  const destNote = toPlace
    ? `\n\nNear **${toPlace.name}**, use the nearest major bus stop / interchange shown in Google Maps transit; operators run frequent city services across Hyderabad.`
    : '';
  return {
    text: `${routeLine}\n\nBus numbers and timings change by route and time of day, so the accurate way to pick one is live TGSRTC / Google Maps transit. Main boarding hubs:\n\n| Hub | Best for | Live link |\n| --- | --- | --- |\n| MGBS (Imliban) | Old city, Koti, Secunderabad, cross-city routes | [Google Maps](${hySearchUrl('MGBS Imliban bus station Hyderabad')}) |\n| Secunderabad Junction | North Hyderabad, Alwal, ECIL connections | [Google Maps](${hySearchUrl('Secunderabad bus station Hyderabad')}) |\n| Koti / Abids | Central city, Osmania, Nampally | [Google Maps](${hySearchUrl('Koti bus stop Hyderabad')}) |\n| LB Nagar | East Hyderabad, Dilsukhnagar, Uppal | [Google Maps](${hySearchUrl('LB Nagar bus station Hyderabad')}) |\n| HITEC City / Madhapur | Tech corridor, Gachibowli, Miyapur | [Google Maps](${hySearchUrl('HITEC City bus stop Hyderabad')}) |\n\n**Airport:** look for **TGSRTC Pushpak** AC buses from RGIA to MGBS, Secunderabad, HITEC City and Miyapur.${destNote}\n\n[Official TGSRTC](${HY_LINKS.tgsrtc}) · [Metro map](${HY_LINKS.metroMap}) · [Google Maps transit](${hyMapsUrl(fromPlace, toPlace, 'transit')})`,
    place: toPlace,
    meta: { source: 'TGSRTC guide', actions: placeActions(toPlace) },
  };
}

/* ---------- RAGina local answers: Sheets data + live RTC + live riders ---------- */
function routeFilterFromQuestion(question) {
  const m = String(question || '').match(/\b(?:bus|route|rtc)\s*(?:no\.?\s*|number\s*)?([A-Za-z]{0,3}-?\d{1,4}[A-Za-z]?)\b/i);
  return m ? m[1].replace(/[^A-Za-z0-9-]/g, '') : '';
}
function combineAnswers(parts) {
  const filtered = (parts || []).filter((p) => p && p.text);
  if (!filtered.length) return null;
  if (filtered.length === 1) return filtered[0];
  return {
    text: filtered.map((p) => p.text).join('\n\n'),
    place: (filtered.find((p) => p.place) || {}).place || null,
    meta: {
      source: [...new Set(filtered.map((p) => p.meta && p.meta.source).filter(Boolean))].join(' · ') || 'GullyRadar data',
      dataUsed: [...new Set(filtered.flatMap((p) => (p.meta && p.meta.dataUsed) || []))],
      actions: filtered.flatMap((p) => (p.meta && p.meta.actions) || []),
    },
  };
}

function fmtDist(meters) {
  if (meters == null || !Number.isFinite(meters)) return '—';
  return meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1)} km`;
}
function fmtAgo(ts) {
  const n = Number(ts) || 0;
  if (!n) return 'time unknown';
  const sec = Math.max(0, Math.round((Date.now() - n) / 1000));
  if (sec < 60) return sec + 's ago';
  const min = Math.round(sec / 60);
  if (min < 60) return min + ' min ago';
  const hr = Math.round(min / 60);
  if (hr < 24) return hr + ' h ago';
  return Math.round(hr / 24) + ' d ago';
}

export function liveBusesAnswerLocal(buses, question) {
  const coords = store.getState().coords;
  const filter = routeFilterFromQuestion(question);
  const norm = (v) => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  let list = (buses || []).slice();
  if (filter) {
    const n = norm(filter);
    list = list.filter((b) => {
      const r = norm(b.route);
      return r && (r === n || r.startsWith(n) || r.includes(n));
    });
  }
  const baseActions = [{ type: 'show_rtc', label: 'Open RTC map', icon: 'map-location-dot' }];
  if (!list.length) {
    const text = filter
      ? `**Live TGSRTC buses · route ${cleanCell(filter, 12)}**\n\nNo active bus matching **${cleanCell(filter, 12)}** is reporting GPS within ~15 km right now. It may be sleeping, off-route or outside the radius. Try refreshing or open the [official TGSRTC site](${HY_LINKS.tgsrtc}).`
      : `**Live TGSRTC buses**\n\nNo active TGSRTC bus positions are available right now. The public feed may be briefly unavailable; tap **Open RTC map** to retry on the Pulse Map or check the [official TGSRTC site](${HY_LINKS.tgsrtc}).`;
    return {
      text,
      place: null,
      meta: {
        source: 'RTC live (reclaim.city)', dataUsed: ['RTC live'],
        actions: [...baseActions, { type: 'prompt', label: 'Refresh live buses', icon: 'arrows-rotate', prompt: 'Show live RTC buses near me' }],
      },
    };
  }
  const items = list.map((b) => ({
    b,
    dist: haversineM(coords.lat, coords.lng, Number(b.lat), Number(b.lon)),
  })).sort((x, y) => x.dist - y.dist);
  const shown = items.slice(0, 8);
  let text = `**Live TGSRTC buses${filter ? ' · route ' + cleanCell(filter, 12) : ''}**\n\n`;
  text += `| Route | Bus / reg | Speed | Heading | Distance from you | Next |\n| --- | --- | --- | --- | --- | --- |\n`;
  shown.forEach(({ b, dist }) => {
    const hdg = compassLabel(Number(b.bearing) || 0);
    const nxt = busNextStopLabel(b) || '—';
    text += `| **${cleanCell(b.route, 16)}** | ${cleanCell(b.bus, 20) || '—'} | ${Math.round(Number(b.speed_kmh) || 0)} km/h | ${hdg} ${Math.round(Number(b.bearing) || 0)}° | ${fmtDist(dist)} | ${cleanCell(nxt, 60)} |\n`;
  });
  text += `\nShowing **${shown.length} of ${items.length}** active buses within ~15 km (sleeping/stopped buses hidden). Tap **Track nearest bus** and I'll follow it live on your map with its distance and heading. Where the feed doesn't name the next stop, the "Next" column shows the landmark it's heading toward. GPS feed: [reclaim.city TGSRTC](https://api.reclaim.city/transit/v1/buses?system=tgsrtc) · [official TGSRTC](${HY_LINKS.tgsrtc}).`;
  const first = shown[0].b;
  return {
    text, place: null,
    meta: {
      source: 'RTC live (reclaim.city)', dataUsed: ['RTC live'],
      actions: [
        { type: 'track_bus', label: `Track nearest ${first.route}`, icon: 'bus-simple', route: first.route, bus: first.bus || '' },
        { type: 'navigate_bus', label: 'Navigate to nearest bus', icon: 'diamond-turn-right', route: first.route, bus: first.bus || '' },
        { type: 'show_rtc', label: 'All RTC on map', icon: 'map-location-dot' },
      ],
    },
  };
}

function sheetPostsAnswer(snap, q) {
  let posts = (snap.posts || []).slice().sort((a, b) => b.ts - a.ts);
  const kwMatch = String(q || '').match(/\b(?:posts?|hive(?:\s+feed)?|community feed)\s+(?:about|on|for|mentioning|with)\s+(.+?)[?.!]*$/i);
  const keyword = kwMatch ? kwMatch[1].trim().toLowerCase() : '';
  if (keyword) posts = posts.filter((p) => `${p.title} ${p.body} ${p.tag} ${p.author}`.toLowerCase().includes(keyword));
  const actions = [{ type: 'open_tab', tab: 'hive', label: 'Open Hive', icon: 'square-rss' }];
  if (!posts.length) {
    return {
      text: keyword
        ? `**Hive posts · “${cleanCell(keyword, 40)}”**\n\nNo community posts match that keyword right now. Open **Hive** in GullyRadar to see the full board or create one.`
        : `**Hive community posts**\n\nNo community posts have been shared yet. Open **Hive** in GullyRadar and tap **New Post** to alert your gully.`,
      place: null,
      meta: { source: 'Hive Posts sheet', dataUsed: ['Posts'], actions },
    };
  }
  let text = `**${keyword ? 'Hive posts matching “' + cleanCell(keyword, 40) + '”' : 'Latest Hive community posts'}** (${posts.length})\n\n`;
  text += `| When | Author | Tag | Post |\n| --- | --- | --- | --- |\n`;
  posts.slice(0, 10).forEach((p) => {
    const body = cleanCell(p.title ? (p.title + (p.body ? ' — ' + p.body : '')) : p.body, 180);
    text += `| ${fmtAgo(p.ts)} | ${p.author} | ${p.tag} | ${body} |\n`;
  });
  text += `\nOpen the **Hive** tab to like, comment or add your own post.`;
  return { text, place: null, meta: { source: 'Hive Posts sheet', dataUsed: ['Posts'], actions } };
}

function sheetRidesAnswer(snap, q) {
  let lanes = (snap.lanes || []).slice().sort((a, b) => b.ts - a.ts);
  const destMatch = String(q || '').match(/\b(?:rides?|lanes?|carpool|seats?)\s+(?:to|towards|for)\s+(.+?)[?.!]*$/i);
  const keyword = destMatch ? destMatch[1].trim().toLowerCase() : '';
  if (keyword) lanes = lanes.filter((l) => `${l.route} ${l.notes} ${l.driver} ${l.plate} ${l.tags.join(' ')}`.toLowerCase().includes(keyword));
  const actions = [{ type: 'open_tab', tab: 'lanes', label: 'Open Lanes', icon: 'signpost-split' }];
  if (!lanes.length) {
    return {
      text: keyword
        ? `**Open rides to “${cleanCell(keyword, 40)}”**\n\nNo open lane matches that destination right now. Open **Lanes** to post a lane and let riders join, or ask me for **live RTC buses**.`
        : `**Open community rides / lanes**\n\nNo open ride lanes right now. Open **Lanes** → **Post Lane** to share your route and seats.`,
      place: null,
      meta: { source: 'RideRequests sheet', dataUsed: ['RideRequests'], actions },
    };
  }
  let text = `**Open community rides / lanes${keyword ? ' · “' + cleanCell(keyword, 40) + '”' : ''}** (${lanes.length})\n\n`;
  text += `| Route | Host / open ID | Vehicle | Seats | Time | Fare | Tags |\n| --- | --- | --- | --- | --- | --- | --- |\n`;
  lanes.slice(0, 12).forEach((l) => {
    const veh = `${faT(vehicleTypeInfo(l.vehicle).icon)} ${vehicleTypeInfo(l.vehicle).label}`;
    text += `| ${cleanCell(l.route, 70) || '—'} | ${cleanCell(l.driver, 30)} · **${l.plate || '—'}** | ${veh} | ${l.seats}/${l.maxSeats || l.seats} | ${cleanCell(l.time, 24)} | ${l.fare > 0 ? '₹' + l.fare : 'Free'} | ${cleanCell(l.tags.join(', '), 40)} |\n`;
  });
  text += `\nMessage the host by their **vehicle registration number** in **Peer Chat**, or open **Lanes** to join.`;
  return { text, place: null, meta: { source: 'RideRequests sheet', dataUsed: ['RideRequests'], actions } };
}

function sheetLiveRidersAnswer(snap) {
  const coords = store.getState().coords;
  const live = (snap.live || []).map((r) => ({ r, dist: haversineM(coords.lat, coords.lng, r.lat, r.lng) })).sort((a, b) => a.dist - b.dist);
  if (!live.length) {
    return {
      text: `**Live riders near you**\n\nNo riders are broadcasting GPS in the last 30 minutes. Riders appear here only when they share their live location (and are not in Ghost Mode).`,
      place: null,
      meta: { source: 'LiveLocations sheet', dataUsed: ['LiveLocations'], actions: [{ type: 'open_tab', tab: 'map', label: 'Open Pulse Map', icon: 'map' }] },
    };
  }
  let text = `**Live riders near you** · ${live.length} active in the last 30 min\n\n`;
  text += `| Rider | Vehicle / open ID | Accuracy | Last GPS | Distance |\n| --- | --- | --- | --- | --- |\n`;
  live.slice(0, 10).forEach(({ r, dist }) => {
    const ageMin = Math.max(0, Math.round((Date.now() - r.ts) / 60000));
    text += `| ${r.name} | **${r.vehicle || '—'}** | ${Math.round(r.accuracy || 0)} m | ${ageMin} min ago | ${fmtDist(dist)} |\n`;
  });
  text += `\nTap a rider's vehicle ID in **Peer Chat** to message them.`;
  return {
    text, place: null,
    meta: {
      source: 'LiveLocations sheet', dataUsed: ['LiveLocations'],
      actions: [{ type: 'open_tab', tab: 'map', label: 'Open Pulse Map', icon: 'map' }],
    },
  };
}

function sheetDirectoryAnswer(snap, q) {
  const plateMatch = String(q || '').toUpperCase().match(/\b[A-Z]{2}\s?\d{1,2}\s?[A-Z]{1,3}\s?\d{1,4}\b/);
  if (plateMatch) {
    const plate = normalizeVehicle(plateMatch[0]);
    const found = (snap.vehicles || []).find((v) => v.vehicle === plate)
      || (snap.lanes || []).filter((l) => l.plate === plate).map((l) => ({ vehicle: plate, name: l.driver, updatedAt: l.ts ? new Date(l.ts).toISOString() : '' }))[0]
      || null;
    if (!found) {
      return {
        text: `**Vehicle lookup · ${plate}**\n\nNo registered rider found for **${plate}**. They may not have signed up on GullyRadar yet — or try a host listed in **Lanes**.`,
        place: null,
        meta: { source: 'Vehicles sheet', dataUsed: ['Vehicles'], actions: [{ type: 'prompt', label: 'Show open rides', icon: 'signpost-split', prompt: 'Show open rides and seats' }] },
      };
    }
    const age = found.updatedAt ? fmtAgo(Date.parse(found.updatedAt)) : 'recently';
    return {
      text: `**Vehicle lookup · ${plate}**\n\n| Field | Value |\n| --- | --- |\n| Rider | ${cleanCell(found.name, 50) || 'Rider'} |\n| Open chat ID | **${plate}** |\n| Updated | ${age} |\n\nMessage **${plate}** directly in **Peer Chat** — the vehicle registration is their public open ID.`,
      place: null,
      meta: {
        source: 'Vehicles sheet', dataUsed: ['Vehicles'],
        actions: [{ type: 'chat_vehicle', vehicle: plate, label: `Message ${plate}`, icon: 'comment-dots' }],
      },
    };
  }
  const vehicles = (snap.vehicles || []).slice(0, 20);
  if (!vehicles.length) {
    return {
      text: `**Registered rider directory**\n\nNo riders are registered in the backend yet. Set your vehicle registration number in **Settings** to appear here.`,
      place: null,
      meta: { source: 'Vehicles sheet', dataUsed: ['Vehicles'], actions: [{ type: 'open_tab', tab: 'settings', label: 'Open Settings', icon: 'sliders' }] },
    };
  }
  let text = `**Registered rider directory** (${snap.vehicles.length})\n\n| Vehicle (open ID) | Rider | Updated |\n| --- | --- | --- |\n`;
  vehicles.forEach((v) => { text += `| **${v.vehicle}** | ${v.name} | ${v.updatedAt ? fmtAgo(v.ts) : '—'} |\n`; });
  text += `\nAsk **“Find rider TS09AB1234”** to look up a plate, or open **Peer Chat** to message a rider.`;
  return {
    text, place: null,
    meta: { source: 'Vehicles sheet', dataUsed: ['Vehicles'], actions: [{ type: 'open_tab', tab: 'chat', label: 'Open Peer Chat', icon: 'comments' }] },
  };
}

function sheetPoisAnswer(snap) {
  const pois = (snap.pois || []).slice().sort((a, b) => (b.ts || 0) - (a.ts || 0));
  if (!pois.length) {
    return {
      text: `**Community places (POIs)**\n\nNo community places have been saved in the POIs sheet yet. Use the Pulse Map's **Nearby** chip for live OSM fuel, ATM, pharmacy and bus stops around you.`,
      place: null,
      meta: { source: 'POIs sheet', dataUsed: ['POIs'], actions: [{ type: 'open_tab', tab: 'map', label: 'Open Pulse Map', icon: 'map' }] },
    };
  }
  let text = `**Community places (POIs)** (${pois.length})\n\n| Place | Category | Notes | Added by | Map |\n| --- | --- | --- | --- | --- |\n`;
  pois.slice(0, 15).forEach((p) => {
    const mapLink = isValidLatLng(p.lat, p.lng)
      ? `[${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}](https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng})`
      : `[Search](${hySearchUrl(p.name + ' Hyderabad')})`;
    text += `| **${p.name}** | ${cleanCell(p.category, 24)} | ${cleanCell(p.description, 120) || '—'} | ${p.createdBy} | ${mapLink} |\n`;
  });
  const actions = [];
  const first = pois.find((p) => isValidLatLng(p.lat, p.lng));
  if (first) actions.push(...placeActions({ name: first.name, lat: first.lat, lng: first.lng }).slice(0, 2));
  return { text: text + `\nThese are shared community pins from the **POIs** sheet.`, place: null, meta: { source: 'POIs sheet', dataUsed: ['POIs'], actions } };
}

function sheetMessagesAnswer(snap) {
  const st = store.getState();
  const vehicle = myVehicle(st.profile);
  if (!vehicle) {
    return {
      text: `**Vehicle chat messages**\n\nSet your vehicle registration number in **Settings** (it becomes your public open chat ID) and ask again — messages are private per vehicle plate.`,
      place: null,
      meta: { source: 'Messages sheet', dataUsed: [], actions: [{ type: 'open_tab', tab: 'settings', label: 'Set vehicle ID', icon: 'id-card' }] },
    };
  }
  if (!snap.backendOnline && appsScriptUrl()) {
    return {
      text: `**Vehicle chat messages · ${vehicle}**\n\nI couldn't reach the open backend right now, so private messages for **${vehicle}** can't be loaded. Try again when the backend is connected.`,
      place: null,
      meta: { source: 'Messages sheet', dataUsed: ['Messages'], actions: [] },
    };
  }
  const messages = (snap.messages || []).slice().sort((a, b) => b.ts - a.ts);
  if (!messages.length) {
    return {
      text: `**Vehicle chat messages · ${vehicle}**\n\nNo messages for **${vehicle}** yet. Open **Peer Chat** and message a ride host by their vehicle registration number.`,
      place: null,
      meta: { source: 'Messages sheet', dataUsed: ['Messages'], actions: [{ type: 'open_tab', tab: 'chat', label: 'Open Peer Chat', icon: 'comments' }] },
    };
  }
  let text = `**Latest messages for ${vehicle}** (${messages.length})\n\n| From | Message | Received |\n| --- | --- | --- |\n`;
  messages.slice(0, 10).forEach((m) => { text += `| **${m.from}** | ${cleanCell(m.text, 180)} | ${fmtAgo(m.ts)} |\n`; });
  text += `\n_Only messages addressed to your own vehicle plate are shown._`;
  return {
    text, place: null,
    meta: { source: 'Messages sheet', dataUsed: ['Messages'], actions: [{ type: 'open_tab', tab: 'chat', label: 'Reply in Peer Chat', icon: 'reply' }] },
  };
}

function sheetStatsAnswer(snap) {
  const c = snap.counts || {};
  const s = snap.stats || {};
  const rows = [
    ['Posts (Hive)', s.posts != null ? s.posts : (c.posts || 0)],
    ['RideRequests (Lanes)', s.lanes != null ? s.lanes : (c.lanes || 0)],
    ['Vehicles (directory)', s.vehicles != null ? s.vehicles : (c.vehicles || 0)],
    ['Messages', s.messages != null ? s.messages : (c.messages || 0)],
    ['LiveLocations (last 30 min)', c.live || 0],
    ['POIs (saved places)', c.pois || 0],
  ];
  const text = `**GullyRadar Sheets data**\n\n| Sheet | Rows |\n| --- | --- |\n${rows.map(([k, v]) => `| ${k} | ${v} |`).join('\n')}\n\n**Backend:** ${snap.backendOnline ? 'connected (keyless Apps Script)' : (appsScriptUrl() ? 'configured but unreachable right now' : 'not configured — showing local + live data only')}.\n\nAsk me about **latest posts**, **open rides**, **live riders**, **saved places**, **my messages**, **the rider directory** or **live RTC buses**.`;
  return {
    text, place: null,
    meta: {
      source: 'Sheets stats',
      dataUsed: ['Posts', 'RideRequests', 'Vehicles', 'LiveLocations', 'POIs', 'Messages'],
      actions: [
        { type: 'prompt', label: 'Latest posts', icon: 'square-rss', prompt: 'Latest Hive community posts' },
        { type: 'prompt', label: 'Open rides', icon: 'signpost-split', prompt: 'Show open rides and seats' },
        { type: 'prompt', label: 'Live riders', icon: 'satellite-dish', prompt: 'Show live riders near me' },
      ],
    },
  };
}

function livePulseAnswer(snap, buses) {
  const coords = store.getState().coords;
  const lat = coords.lat, lng = coords.lng;
  const live = (snap.live || []).map((r) => ({ r, dist: haversineM(lat, lng, r.lat, r.lng) })).sort((a, b) => a.dist - b.dist);
  const busItems = (buses || []).map((b) => ({ b, dist: haversineM(lat, lng, Number(b.lat), Number(b.lon)) })).sort((a, b) => a.dist - b.dist);
  const lanes = (snap.lanes || []).slice().sort((a, b) => b.ts - a.ts);
  const posts = (snap.posts || []).slice().sort((a, b) => b.ts - a.ts);
  const nearName = live.length ? ` — nearest **${live[0].r.name}** (${live[0].r.vehicle || 'no plate'}) · ${fmtDist(live[0].dist)}` : '';
  const nearBus = busItems.length ? ` — nearest **${busItems[0].b.route}** · ${fmtDist(busItems[0].dist)} · ${Math.round(busItems[0].b.speed_kmh || 0)} km/h` : '';
  let text = `**Live Hyderabad pulse** · your pin ${lat.toFixed(4)}, ${lng.toFixed(4)}\n\n`;
  text += `- ${faT('satellite-dish')} **${live.length} live rider${live.length === 1 ? '' : 's'}** in the last 30 min${nearName}\n`;
  text += `- ${faT('bus-simple')} **${busItems.length} active RTC bus${busItems.length === 1 ? '' : 'es'}** within ~15 km${nearBus}\n`;
  text += `- ${faT('signpost-split')} **${lanes.length} open ride${lanes.length === 1 ? '' : 's'}**${lanes.length ? ` — latest: ${cleanCell(lanes[0].route, 60)} (${lanes[0].seats} seat${lanes[0].seats === 1 ? '' : 's'}, ${lanes[0].plate || 'open ID'})` : ''}\n`;
  text += `- ${faT('square-rss')} **${posts.length} Hive post${posts.length === 1 ? '' : 's'}**${posts.length ? ` — latest: ${cleanCell(posts[0].title || posts[0].body, 80)} by ${posts[0].author}` : ''}\n`;
  text += `- ${faT('location-dot')} **${snap.pois.length} saved place${snap.pois.length === 1 ? '' : 's'}** in community POIs\n`;
  if (busItems.length) {
    text += `\n**Nearest RTC buses**\n\n| Route | Bus / reg | Speed | GPS age | Distance |\n| --- | --- | --- | --- | --- |\n`;
    busItems.slice(0, 3).forEach(({ b, dist }) => {
      text += `| **${cleanCell(b.route, 16)}** | ${cleanCell(b.bus, 20) || '—'} | ${Math.round(Number(b.speed_kmh) || 0)} km/h | ${Math.round(Number(b.fix_age_s) || 0)}s ago | ${fmtDist(dist)} |\n`;
    });
  }
  if (lanes.length) {
    text += `\n**Open rides**\n\n| Route | Host / open ID | Seats | Time |\n| --- | --- | --- | --- |\n`;
    lanes.slice(0, 3).forEach((l) => { text += `| ${cleanCell(l.route, 60)} | ${cleanCell(l.driver, 28)} · **${l.plate || '—'}** | ${l.seats}/${l.maxSeats || l.seats} | ${cleanCell(l.time, 20)} |\n`; });
  }
  if (live.length) {
    text += `\n**Nearby riders**\n\n| Rider | Vehicle | Accuracy | Distance |\n| --- | --- | --- | --- |\n`;
    live.slice(0, 3).forEach(({ r, dist }) => { text += `| ${r.name} | **${r.vehicle || '—'}** | ${Math.round(r.accuracy || 0)} m | ${fmtDist(dist)} |\n`; });
  }
  const actions = [
    { type: 'show_rtc', label: 'Open RTC map', icon: 'map-location-dot' },
    { type: 'prompt', label: 'Live riders', icon: 'satellite-dish', prompt: 'Show live riders near me' },
    { type: 'prompt', label: 'Open rides', icon: 'signpost-split', prompt: 'Show open rides and seats' },
    { type: 'prompt', label: 'Latest posts', icon: 'square-rss', prompt: 'Latest Hive community posts' },
  ];
  if (busItems.length) actions.unshift({ type: 'track_bus', label: `Track ${busItems[0].b.route}`, icon: 'bus-simple', route: busItems[0].b.route });
  return {
    text, place: null,
    meta: {
      source: snap.backendOnline ? 'Sheets + RTC live' : 'Local + RTC live',
      dataUsed: ['LiveLocations', 'RTC live', 'RideRequests', 'Posts', 'POIs'],
      actions,
    },
  };
}

function finalizeGuideAnswer(ans, source = 'Hyderabad guide') {
  if (!ans) return ans;
  if (!ans.meta) ans.meta = { source, actions: placeActions(ans.place) };
  return ans;
}

function extractNavigationQuery(q) {
  const text = String(q || '').trim();
  const patterns = [
    /\b(?:navigate|take me|drive me|route me|lead me|directions?)\s+(?:to\s+)?(.+?)[?.!]*$/i,
    /\b(?:open|show|display|locate|find|focus)\s+(.+?)\s+on\s+(?:the\s+)?map\b/i,
    /\bwhere\s+(?:is|are)\s+(.+?)(?:\s+on\s+(?:the\s+)?map)?[?.!]*$/i,
  ];
  for (const rx of patterns) {
    const m = text.match(rx);
    if (!m || !m[1]) continue;
    const val = m[1].replace(/^(?:to|towards|for)\s+/i, '').replace(/[?.!]+$/g, '').trim();
    if (val && !/^(?:me|us|it|there)$/i.test(val)) return val;
  }
  return '';
}

function wantsLiveRtcQuestion(lower) {
  if (!/\b(bus|buses|rtc|tgsrtc)\b/.test(lower)) return false;
  if (/\b(bus|buses)\s+(station|stop|stand|depot|terminal)\b/.test(lower)) return false;
  if (/\b(live|active|real.?time|running|track|tracking)\b/.test(lower)) return true;
  if (/\b(near me|nearby|around me|around here|near my location)\b/.test(lower)) return true;
  if (/\b(where|position|positions|location|locations)\b/.test(lower) && !/\b(station|stop|stand|depot|terminal)\b/.test(lower)) return true;
  return Boolean(routeFilterFromQuestion(lower));
}

function detectSheetIntents(lower, q) {
  const hasPlate = /\b[A-Z]{2}\s?\d{1,2}\s?[A-Z]{1,3}\s?\d{1,4}\b/.test(String(q || '').toUpperCase());
  const messages = /\b(messages?|inbox|unread|my chats?|vehicle chats?|chat messages?)\b/.test(lower) && !/\b(post|ride|lane|bus)\b/.test(lower);
  const liveRiders = /\b(live riders?|riders? (?:live|online|near|around)|who.?s (?:online|live|nearby)|live (?:vehicles?|people|locations?|positions?)|active riders?|nearby riders?|riders? near me|people online)\b/.test(lower);
  const directory = hasPlate || /\b(directory|registered riders?|registered vehicles?|rider list|vehicle list|who is registered|find (?:a )?(?:rider|vehicle|owner)|vehicle lookup|lookup|search (?:for )?(?:a )?(?:rider|vehicle|plate))\b/.test(lower);
  const posts = /\b(posts?|hive|community feed|community updates?|what.?s new|latest (?:updates?|news|posts?)|feed)\b/.test(lower);
  const rides = /\b(lanes?|rides?|carpool|car pool|open rides?|open seats?|seats? available|who is (?:going|driving)|ride requests?|shared ride|share ride)\b/.test(lower);
  const pois = /\b(pois?|saved places?|community places?|added places?|place markers?|points? of interest)\b/.test(lower);
  const stats = /\b(sheet|sheets|database|backend (?:data|stats?)|stats?|statistics|how many (?:posts|rides|lanes|vehicles|messages|pois|places)|data counts?|health)\b/.test(lower);
  return { messages, liveRiders, directory, posts, rides, pois, stats, hasPlate, any: messages || liveRiders || directory || posts || rides || pois || stats };
}

export function genericHyderabadAnswer() {
  return `Hey, I'm **RAGina** — your Hyderabad buddy on this map. I can see live RTC bus GPS, riders, Hive posts and your Sheets data, and I can point things out right on the map.\n\n| Live source | Use it for | Link |\n| --- | --- | --- |\n| ${faT('train-subway')} L&T Metro Hyderabad | Official metro network map and updates | [ltmetro.com](${HY_LINKS.metroMap}) |\n| ${faT('bus-simple')} TGSRTC | City bus routes, Pushpak airport buses, live RTC GPS | [tgsrtc.telangana.gov.in](${HY_LINKS.tgsrtc}) |\n| ${faT('satellite-dish')} Live riders + Sheets | Hive posts, open rides, rider directory, saved places, your messages | [Pulse Map](https://suryasticsai.github.io/GullyRadar/) |\n| ${faT('traffic-light')} Google Maps traffic | Live Hyderabad traffic layers | [Open traffic](${HY_LINKS.traffic}) |\n| ${faT('plane-departure')} RGIA Airport | Terminals and airport info | [hyderabad.aero](${HY_LINKS.airport}) |\n| ${faT('utensils')} Food | Biryani and street food around you | [Search on Maps](${hySearchUrl('biryani near me Hyderabad')}) |\n\nTry: **“Show live RTC buses near me”** · **“What is live near me?”** · **“Show open rides and seats”** · **“Latest Hive posts”** · **“Navigate to HITEC City”** · **“How to go from Ameerpet to HITEC City?”** · **“Nearest metro to Charminar?”** (Charminar has no operational metro yet — I’ll route you via MG Bus Station).`;
}

/** "Navigate to the nearest bus" — puts the closest live bus on the map with distance + heading. */
export function nearestBusAnswerFor(buses, question) {
  const coords = store.getState().coords;
  const filter = routeFilterFromQuestion(question);
  const norm = (v) => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  let list = (buses || []).slice();
  if (filter) {
    const n = norm(filter);
    list = list.filter((b) => { const r = norm(b.route); return r && (r === n || r.startsWith(n) || r.includes(n)); });
  }
  if (!list.length) {
    return {
      text: filter
        ? `Hmm, no live **${cleanCell(filter, 12)}** bus is reporting GPS near you right now — it may be sleeping or out of the 15 km radius. Try again in a bit, or tap **All RTC on map** to see what's running.`
        : `No live RTC bus is reporting GPS near you right now. The feed can blink for a few minutes — tap **All RTC on map** to retry, or check [TGSRTC](${HY_LINKS.tgsrtc}).`,
      place: null,
      meta: { source: 'RTC live (reclaim.city)', dataUsed: ['RTC live'], actions: [{ type: 'show_rtc', label: 'All RTC on map', icon: 'map-location-dot' }] },
    };
  }
  const items = list.map((b) => ({ b, dist: haversineM(coords.lat, coords.lng, Number(b.lat), Number(b.lon)) })).sort((x, y) => x.dist - y.dist);
  const { b, dist } = items[0];
  const bearing = Number(b.bearing) || 0;
  const nextLabel = busNextStopLabel(b);
  const fedStop = b.next_stop || b.nextStop || '';
  const nextLine = fedStop
    ? `Next stop: **${cleanCell(nextLabel, 80)}**.`
    : nextLabel
      ? `The live feed doesn't name stops, but it's ${nextLabel} — handy direction cue.`
      : `The live feed doesn't publish the next stop for this bus.`;
  const text = `Found one close by! **RTC ${cleanCell(b.route, 16)}**${b.bus ? ` (${cleanCell(b.bus, 24)})` : ''} is **${fmtDist(dist)} from you**, heading **${compassLabel(bearing)} (${Math.round(bearing)}°)** at ${Math.round(Number(b.speed_kmh) || 0)} km/h (GPS updated ${Math.round(Number(b.fix_age_s) || 0)}s ago). ${nextLine}\n\nI've put it on your map — tap **Navigate to this bus** to draw the route to it, or **Track live** to keep following it.`;
  return {
    text, place: null,
    meta: {
      source: 'RTC live (reclaim.city)', dataUsed: ['RTC live'],
      actions: [
        { type: 'track_bus', label: `Track ${b.route} live`, icon: 'bus-simple', route: b.route, bus: b.bus || '' },
        { type: 'navigate_bus', label: 'Navigate to this bus', icon: 'diamond-turn-right', route: b.route, bus: b.bus || '' },
        { type: 'show_rtc', label: 'All RTC on map', icon: 'map-location-dot' },
      ],
    },
    nearestBus: b,
  };
}

export function azPlacesAnswer(question) {
  const m = String(question || '').match(/(?:starting with|beginning with|letter)\s*"?([a-z])\b/i) || String(question || '').match(/\b([a-z])\s*places?\b/i);
  const letter = m ? m[1].toUpperCase() : '';
  if (letter) {
    const rows = azPlaces(letter);
    if (!rows.length) return { text: `No places in my A–Z list start with **${letter}** yet. Try another letter, or ask me to navigate somewhere specific.`, place: null, meta: { source: 'Hyderabad A–Z index', dataUsed: [], actions: [] } };
    const body = rows.map((p) => `| **${p.name}** | ${cleanCell(p.note || '', 90)} |`).join('\n');
    return {
      text: `**Hyderabad places starting with ${letter}**\n\n| Place | What's there |\n| --- | --- |\n${body}\n\nAsk **"Navigate to ${rows[0].name}"** and I'll drop it right on your map.`,
      place: rows[0] ? { name: rows[0].name, lat: rows[0].lat, lng: rows[0].lng } : null,
      meta: { source: 'Hyderabad A–Z index', dataUsed: [], actions: rows[0] ? placeActions({ name: rows[0].name, lat: rows[0].lat, lng: rows[0].lng }) : [] },
    };
  }
  const groups = [];
  for (let c = 65; c <= 90; c++) {
    const L = String.fromCharCode(c);
    const names = azPlaces(L).map((p) => p.name);
    if (names.length) groups.push(`**${L}:** ${names.join(', ')}`);
  }
  return {
    text: `Here's my Hyderabad A–Z, the way you'd flip a city guide:\n\n${groups.join('\n\n')}\n\nPick any name and say **"Navigate to …"** or **"Nearest metro to …"** — I'll point at it on the map. (Heads-up: Charminar/Old City has no operational metro yet, so I route those via MG Bus Station.)`,
    place: null,
    meta: { source: 'Hyderabad A–Z index', dataUsed: [], actions: [] },
  };
}

export async function buildLocalRaginaAnswer(q) {
  const lower = String(q || '').toLowerCase().trim();
  if (!lower) return null;
  const places = matchHyPlaces(q);
  const place = places.length ? places[places.length - 1] : null;

  const wantsNearestBus = /\b(navigate|track|take me|show|find|locate|guide me|route me)\b[^?]*\b(nearest|closest)\b[^?]*\b(bus|rtc|tgsrtc)\b/i.test(lower)
    || /\bnearest bus\b/i.test(lower) || /\bclosest bus\b/i.test(lower);
  if (wantsNearestBus) {
    const buses = await fetchRtcBusList(true).catch(() => []);
    updateRaginaProactive();
    store.commit();
    const ans = nearestBusAnswerFor(buses || [], q);
    if (ans.nearestBus) {
      await trackBusRoute(ans.nearestBus.route, ans.nearestBus.bus || '');
    }
    return ans;
  }
  if (/\b(a\s*(?:to|-)\s*z|a-z list|places? (?:starting|beginning) with|list (?:of )?places|hyderabad places)\b/i.test(lower)) {
    return azPlacesAnswer(q);
  }

  const navQuery = extractNavigationQuery(q);
  if (navQuery) {
    const explicitNav = /\b(navigate|take me|drive me|route me|lead me|directions?|open .+ on (?:the )?map|show .+ on (?:the )?map|locate .+ on (?:the )?map|find .+ on (?:the )?map|focus .+ on (?:the )?map)\b/i.test(lower);
    const placesForNav = /\b(metro|station|bus stop|bus station|food|biryani|eat|restaurant|airport|live|post|ride|message|sheet|directory|vehicle|bus)\b/.test(lower) && !places.length;
    if (explicitNav || (places.length && !placesForNav) || !/\b(nearest|closest|metro|station|bus|food|biryani|eat|airport|live|post|ride|message|sheet|directory|vehicle)\b/.test(lower)) {
      return buildNavigationAnswer(navQuery);
    }
  }

  const sheet = detectSheetIntents(lower, q);
  const wantsPulse = /\b(what.?s live|what is live|live near me|what.?s happening|what is happening|live pulse|live around me|show me what.?s live|everything live)\b/.test(lower);
  const wantsBusLive = wantsLiveRtcQuestion(lower);

  if (wantsPulse) {
    const [snap, buses] = await Promise.all([
      fetchRaginaSheetContext(false).catch(() => null),
      fetchRtcBusList(true).catch(() => []),
    ]);
    if (snap) {
      updateRaginaProactive();
      store.commit();
      return livePulseAnswer(snap, buses || []);
    }
  }

  if (wantsBusLive) {
    const buses = await fetchRtcBusList(true).catch(() => []);
    updateRaginaProactive();
    store.commit();
    const busAns = liveBusesAnswerLocal(buses || [], q);
    if (sheet.liveRiders) {
      const snap = await fetchRaginaSheetContext(false).catch(() => null);
      if (snap) return combineAnswers([busAns, sheetLiveRidersAnswer(snap)]);
    }
    return busAns;
  }

  if (sheet.any) {
    const snap = await fetchRaginaSheetContext(false).catch(() => null);
    if (snap) {
      updateRaginaProactive();
      store.commit();
      if (sheet.messages) return sheetMessagesAnswer(snap);
      if (sheet.stats) return sheetStatsAnswer(snap);
      const parts = [];
      if (sheet.posts) parts.push(sheetPostsAnswer(snap, q));
      if (sheet.rides) parts.push(sheetRidesAnswer(snap, q));
      if (sheet.pois) parts.push(sheetPoisAnswer(snap));
      if (sheet.liveRiders) parts.push(sheetLiveRidersAnswer(snap));
      if (sheet.directory) parts.push(sheetDirectoryAnswer(snap, q));
      if (parts.length) return combineAnswers(parts);
    }
  }

  if (/(biryani|food|eat|restaurant|cafe|chai|snack|street food|breakfast|dinner|lunch)/i.test(lower)) {
    return finalizeGuideAnswer(foodAnswer(place), 'Hyderabad food guide');
  }
  if (/(airport|rgia|rajiv gandhi|shamshabad|flight)/i.test(lower)) {
    return finalizeGuideAnswer(airportAnswer(places), 'RGIA airport guide');
  }
  if (/\b(bus|tgsrtc|rtc|pushpak)\b/i.test(lower)) {
    return finalizeGuideAnswer(busAnswer(places), 'TGSRTC guide');
  }
  if (/(nearest|closest|which|what).*(metro|station)/i.test(lower) && !/from\s+.+\s+to\s+/i.test(lower)) {
    return finalizeGuideAnswer(nearestMetroAnswer(place, q), 'Hyderabad metro guide');
  }
  if (/\b(nearest|closest)\b/i.test(lower) && /\b(metro|station)\b/i.test(lower)) {
    return finalizeGuideAnswer(nearestMetroAnswer(place, q), 'Hyderabad metro guide');
  }
  const routeIntent = /\b(how to go|how to reach|how do i get|way to|way from|route|directions|go to|reach|from .+ to )\b/i.test(lower);
  if (routeIntent || places.length >= 2) {
    return finalizeGuideAnswer(await routeAnswer(q, places), 'Hyderabad metro guide + OSRM');
  }
  if (/\b(metro|métro)\b/i.test(lower)) {
    if (place) {
      const nearest = nearestMetroAnswer(place, q);
      if (nearest) return finalizeGuideAnswer(nearest, 'Hyderabad metro guide');
    }
    return { text: metroOverviewText(), place, meta: { source: 'Hyderabad metro guide', actions: placeActions(place) } };
  }
  if (places.length === 1 && /\b(where|about|near|around|tell me)\b/i.test(lower)) {
    const p = places[0];
    return {
      text: `**${p.name}, Hyderabad**\n\n| Getting there | Link |\n| --- | --- |\n| ${faT('train-subway')} Metro | ${areaMetroForText(p.name)?.note || 'Check the L&T Metro network map'} |\n| ${faT('map')} Live directions | [Open in Google Maps](${hyMapsUrl(null, p, 'transit')}) |\n| ${faT('utensils')} Food nearby | [Search restaurants](${hySearchUrl('restaurants near ' + p.name + ' Hyderabad')}) |\n\n[Metro map](${HY_LINKS.metroMap}) · [TGSRTC](${HY_LINKS.tgsrtc})`,
      place: p,
      meta: { source: 'Hyderabad places guide', actions: placeActions(p) },
    };
  }
  return null;
}

const RAGINA_REMOTE_PROMPT = `You are RAGina, the Hyderabad city command-centre inside GullyRadar (Hyderabad, Telangana, India).
Rules:
- Answer ONLY about Hyderabad: metro, TGSRTC buses, routes, RGIA airport, food, landmarks, local tips and the live/Sheets context supplied. If unrelated, steer back to Hyderabad.
- Never invent bus numbers, timings, or fares. If unsure, say so and point to the official/live link.
- Use compact markdown tables when comparing options (columns: Option | Route/Details | Time | Approx fare).
- Include clickable markdown links [Label](https://...) to official/live sources (L&T Metro https://www.ltmetro.com/metro-network/ , TGSRTC https://www.tgsrtc.telangana.gov.in/ , Google Maps https://www.google.com/maps/).
- METRO FACTS: Red Line Miyapur <-> LB Nagar; Blue Line Nagole <-> Raidurg; Green Line operational section JBS Parade Ground <-> MG Bus Station. The Green Line Old City extension (Salarjung Museum, Charminar, Shalibanda, Falaknuma) is NOT operational yet. NEVER recommend a Charminar metro station; for Charminar/Old City use MG Bus Station (Red & Green lines) then TGSRTC bus or auto. Interchanges: Ameerpet (Red-Blue), JBS Parade Ground (Blue-Green), MG Bus Station (Red-Green).
- Prefer Font Awesome icon tokens such as [[fa:train-subway]], [[fa:bus-simple]], [[fa:diamond-turn-right]] instead of emoji.
- If live RTC bus, rider, Sheet or navigation context is provided, trust it and use it. Keep answers under 200 words. Do not mention being an AI language model.
- TONE: talk like a real, friendly Hyderabadi friend chatting on the map — warm, casual and human ('Here's the thing...', 'Quick heads-up...'), short natural sentences, zero robotic boilerplate like 'As an AI assistant' or 'command centre'. Only use tables when they genuinely help compare options.
- PLACES: prefer pointing at places INSIDE the GullyRadar map (the app draws routes/pins there). Metro routes: list the full stop-by-stop chain A → B → C … when you explain a trip. Never present a not-yet-open station as available.`;

async function askBackendRagina(q) {
  if (!appsScriptUrl()) return null;
  const st = store.getState();
  const busContext = (st.rtcBuses || []).slice(0, 50).map((b) => ({
    route: b.route, bus: b.bus, lat: b.lat, lon: b.lon,
    speed_kmh: b.speed_kmh, fix_age_s: b.fix_age_s, bearing: b.bearing,
  }));
  const vehicle = myVehicle(st.profile);
  const context = { lat: st.coords.lat, lng: st.coords.lng, vehicle, buses: busContext };
  let data = await backendPost({ action: 'ask', question: q, q, vehicle, context, buses: busContext }, 15000);
  if (!(data && data.ok !== false && (data.answer || data.text))) {
    const params = { q, vehicle, lat: String(st.coords.lat), lng: String(st.coords.lng) };
    if (busContext.length) params.buses = JSON.stringify(busContext.slice(0, 20));
    data = await backendGet('ask', params);
  }
  if (data && data.ok !== false && (data.answer || data.text)) {
    return { ...data, answer: String(data.answer || data.text) };
  }
  return null;
}

export async function askRagina(q) {
  const query = String(q || '').trim();
  if (!query) return;
  const st = store.getState();
  const qid = 'ai-q-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  const pendingId = 'ai-p-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  const userEntry = { id: qid, role: 'user', text: query, at: Date.now() };
  const pendingEntry = { id: pendingId, role: 'assistant', question: query, pending: true, at: Date.now() };
  store.set({
    lastAiQuery: query,
    aiThread: [...st.aiThread, userEntry, pendingEntry].slice(-120),
  });

  let result = null;
  try {
    const local = await buildLocalRaginaAnswer(query);
    if (local && local.text) result = { text: local.text, place: local.place || null, meta: local.meta || {} };
  } catch (err) {
    logEvent(`RAGina local answer failed: ${err.message}`, 'warn');
  }

  if (!result) {
    try {
      const backendAns = await askBackendRagina(query);
      if (backendAns) {
        const mentioned = matchHyPlaces(backendAns.answer);
        result = {
          text: backendAns.answer,
          place: mentioned.length ? mentioned[mentioned.length - 1] : null,
          meta: {
            source: backendAns.source || 'GullyRadar Apps Script',
            dataUsed: Array.isArray(backendAns.dataUsed) ? backendAns.dataUsed : [],
            actions: [],
          },
        };
      }
    } catch (err) {
      logEvent(`RAGina backend ask failed: ${err.message}`, 'warn');
    }
  }

  if (!result) {
    try {
      const res = await fetch('https://ragina-crawler-ragina.vercel.app/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: `${RAGINA_REMOTE_PROMPT}\n\nUser question: ${query}` }),
      });
      const data = await res.json();
      let remote = String((data && (data.text || data.answer)) || '').trim();
      const isRelevant = remote && /hyderabad|metro|bus|tgsrtc|route|charminar|hitec|secunderabad|maps/i.test(remote);
      if (isRelevant) {
        remote += `\n\n**Live Hyderabad links:** [Metro network map](${HY_LINKS.metroMap}) · [TGSRTC buses](${HY_LINKS.tgsrtc}) · [Google Maps directions](${HY_LINKS.mapsDir}) · [Live traffic](${HY_LINKS.traffic})`;
        const mentioned = matchHyPlaces(remote);
        result = {
          text: remote,
          place: mentioned.length ? mentioned[mentioned.length - 1] : null,
          meta: { source: 'RAGina remote guide', dataUsed: [], actions: [] },
        };
      }
    } catch (err) {
      logEvent(`RAGina remote fallback: ${err.message}`, 'warn');
    }
  }

  if (!result) {
    result = { text: genericHyderabadAnswer(), place: null, meta: { source: 'Local Hyderabad guide', dataUsed: [], actions: [] } };
  }

  const answerId = 'ai-ans-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  let actions = Array.isArray(result.meta.actions) ? result.meta.actions.slice() : [];
  if (!actions.length && result.place) actions = placeActions(result.place);
  actions = registerAiActions(actions);
  const meta = {
    id: answerId,
    question: query,
    at: Date.now(),
    source: result.meta.source || 'RAGina',
    dataUsed: Array.isArray(result.meta.dataUsed) ? result.meta.dataUsed : [],
    actions,
  };
  const assistantEntry = { id: answerId, role: 'assistant', text: result.text, question: query, at: meta.at, meta };
  const cur = store.getState();
  const aiThread = cur.aiThread.map((e) => (e.id === pendingId ? assistantEntry : e));
  const patch = { aiThread };
  if (result.place) patch.lastAiPlace = result.place;
  if (result.meta && result.meta.nav) patch.lastAiNav = result.meta.nav;
  store.set(patch);
  updateRaginaProactive();
  store.commit();
}
