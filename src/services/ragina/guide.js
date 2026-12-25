import { store } from '../../app/store.js';
import { backendFetchJson } from '../api.js';
import { faT, vehicleTypeInfo } from '../../utils/icons.js';
import { haversineM, isValidLatLng } from '../../utils/format.js';
import { normalizeVehicle } from '../../utils/vehicle.js';

export const HY_LINKS = {
  metro: 'https://www.ltmetro.com/',
  metroMap: 'https://www.ltmetro.com/metro-network/',
  tgsrtc: 'https://www.tgsrtc.telangana.gov.in/',
  airport: 'https://www.hyderabad.aero/',
  traffic: 'https://www.google.com/maps/@17.3850,78.4867,12z/data=!5m1!1e1',
  mapsDir: 'https://www.google.com/maps/dir/?api=1',
  mapsSearch: 'https://www.google.com/maps/search/?api=1',
};

export const HY_METRO_LINES = [
  {
    name: 'Red Line', icon: 'circle', color: '#e11d48', from: 'Miyapur', to: 'LB Nagar',
    stations: ['Miyapur', 'JNTU College', 'KPHB Colony', 'Kukatpally', 'Balanagar', 'Moosapet', 'Bharat Nagar', 'Erragadda', 'ESI Hospital', 'S.R. Nagar', 'Ameerpet', 'Punjagutta', 'Irrum Manzil', 'Khairatabad', 'Lakdi-ka-pul', 'Assembly', 'Nampally', 'Gandhi Bhavan', 'Osmania Medical College', 'MG Bus Station', 'Malakpet', 'New Market', 'Musarambagh', 'Dilsukhnagar', 'Chaitanyapuri', 'Victoria Memorial', 'LB Nagar'],
  },
  {
    name: 'Blue Line', icon: 'circle', color: '#2563eb', from: 'Nagole', to: 'Raidurg',
    stations: ['Nagole', 'Uppal', 'Stadium', 'NGRI', 'Habsiguda', 'Tarnaka', 'Mettuguda', 'Secunderabad East', 'JBS Parade Ground', 'Begumpet', 'Prakash Nagar', 'Rasoolpura', 'Paradise', 'Ameerpet', 'Madhura Nagar', 'Yusufguda', 'Road No. 5 Jubilee Hills', 'Jubilee Hills Check Post', 'Peddamma Gudi', 'Madhapur', 'Durgam Cheruvu', 'HITEC City', 'Raidurg'],
  },
  {
    name: 'Green Line', icon: 'circle', color: '#16a34a', from: 'JBS Parade Ground', to: 'MG Bus Station',
    stations: ['JBS Parade Ground', 'Secunderabad West', 'Gandhi Hospital', 'Musheerabad', 'RTC X Roads', 'Chikkadpally', 'Narayanguda', 'Sultan Bazaar', 'MG Bus Station'],
    note: 'Operational section: JBS Parade Ground to MG Bus Station. The Old City extension (Salarjung Museum, Charminar, Shalibanda, Falaknuma) is NOT operational yet.',
  },
];

export const HY_METRO_UNDER_CONSTRUCTION = 'Charminar has NO operational metro station yet. The Old City extension (MG Bus Station - Salarjung Museum - Charminar - Shalibanda - Falaknuma) is not ready; use MG Bus Station (Red & Green lines) + TGSRTC bus or auto for Charminar, Laad Bazaar and Chowmahalla Palace.';

export const HY_AREA_METRO = [
  { keys: ['hitec city', 'hitech city', 'hi-tech city', 'hitec', 'hitech'], station: 'HITEC City', lines: ['Blue Line'], note: 'HITEC City station is on the Blue Line (Nagole ↔ Raidurg).' },
  { keys: ['madhapur', 'ayyappa society', 'kavuri hills'], station: 'Madhapur', lines: ['Blue Line'], note: 'Madhapur station is on the Blue Line; Durgam Cheruvu is one stop away.' },
  { keys: ['gachibowli', 'financial district', 'nanakramguda', 'knowledge city'], station: 'Raidurg', lines: ['Blue Line'], note: 'Raidurg (Blue Line terminus) or HITEC City are the closest metro stations; take an auto/cab for the last 2–4 km.' },
  { keys: ['raidurg'], station: 'Raidurg', lines: ['Blue Line'], note: 'Raidurg is the western terminus of the Blue Line.' },
  { keys: ['charminar', 'old city', 'shalibanda', 'laad bazaar', 'chowmahalla', 'salarjung', 'jungammetta', 'shamshergunj', 'bahadurpura', 'falaknuma'], station: 'MG Bus Station', lines: ['Red Line', 'Green Line'], note: 'Charminar and the Old City have NO operational metro station yet — the Green Line Old City extension is not ready. Nearest operational metro: MG Bus Station (Red & Green lines), then a TGSRTC bus or auto (~10–15 min) to Charminar, Laad Bazaar or Chowmahalla Palace.' },
  { keys: ['secunderabad', 'jbs', 'paradise', 'mettuguda', 'karkhana', 'marredpally'], station: 'Secunderabad East', lines: ['Blue Line'], note: 'Secunderabad East (Blue Line) and JBS Parade Ground (Blue ↔ Green) serve Secunderabad.' },
  { keys: ['ameerpet', 'punjagutta', 'somajiguda', 'srinagar colony', 'yusufguda'], station: 'Ameerpet', lines: ['Red Line', 'Blue Line'], note: 'Ameerpet is the main Red Line ↔ Blue Line interchange.' },
  { keys: ['lb nagar', 'dilsukhnagar', 'kothapet', 'chaitanyapuri', 'hayathnagar'], station: 'LB Nagar', lines: ['Red Line'], note: 'LB Nagar is the eastern terminus of the Red Line.' },
  { keys: ['miyapur', 'jntu', 'kphb', 'kukatpally', 'balanagar', 'moosapet', 'bachupally', 'nizampet'], station: 'Kukatpally', lines: ['Red Line'], note: 'Kukatpally and KPHB Colony are on the Red Line.' },
  { keys: ['mgbs', 'mg bus station', 'imliban', 'koti', 'abids', 'nampally', 'gandhi bhavan', 'osmania'], station: 'MG Bus Station', lines: ['Red Line', 'Green Line'], note: 'MG Bus Station (MGBS) interchanges Red ↔ Green and sits next to the Imliban bus terminal. Nampally and Gandhi Bhavan are on the Red Line.' },
  { keys: ['banjara hills', 'jubilee hills', 'film nagar', 'masab tank'], station: 'Jubilee Hills Check Post', lines: ['Blue Line'], note: 'Jubilee Hills Check Post (Blue Line) is the closest station for much of Banjara Hills / Jubilee Hills.' },
  { keys: ['tolichowki', 'mehdipatnam'], station: 'Jubilee Hills Check Post', lines: ['Blue Line'], note: 'Jubilee Hills Check Post (Blue Line) is the nearest metro; take an auto/cab for Tolichowki or Mehdipatnam.' },
  { keys: ['uppal', 'ngri', 'habsiguda', 'tarnaka', 'nagole', 'bn reddy', 'ecil'], station: 'Uppal', lines: ['Blue Line'], note: 'Uppal, NGRI and Habsiguda are on the Blue Line.' },
  { keys: ['alwal', 'kompally', 'suchitra', 'bowenpally', 'sainikpuri'], station: 'Paradise', lines: ['Blue Line'], note: 'Paradise / JBS Parade Ground are the nearest metro belt; use a city bus or auto for the last stretch.' },
  { keys: ['airport', 'rgia', 'shamshabad', 'rajiv gandhi'], station: '', lines: [], note: 'RGIA Airport has no metro station yet. Use a TGSRTC Pushpak airport bus or cab; nearest metro is LB Nagar / HITEC City + road transfer.' },
];

export const HY_PLACES = [
  { name: 'Charminar', aliases: ['charminar'], lat: 17.3616, lng: 78.4747 },
  { name: 'HITEC City', aliases: ['hitec city', 'hitech city', 'hi-tech city', 'hitec', 'hitech'], lat: 17.4435, lng: 78.3772 },
  { name: 'Madhapur', aliases: ['madhapur'], lat: 17.4483, lng: 78.3915 },
  { name: 'Secunderabad', aliases: ['secunderabad'], lat: 17.4399, lng: 78.4983 },
  { name: 'LB Nagar', aliases: ['lb nagar'], lat: 17.3457, lng: 78.5522 },
  { name: 'Ameerpet', aliases: ['ameerpet'], lat: 17.4374, lng: 78.4487 },
  { name: 'Kukatpally', aliases: ['kukatpally', 'kphb'], lat: 17.4849, lng: 78.4138 },
  { name: 'Miyapur', aliases: ['miyapur'], lat: 17.4964, lng: 78.3573 },
  { name: 'Gachibowli', aliases: ['gachibowli'], lat: 17.4401, lng: 78.3489 },
  { name: 'Banjara Hills', aliases: ['banjara hills'], lat: 17.4126, lng: 78.4392 },
  { name: 'Jubilee Hills', aliases: ['jubilee hills'], lat: 17.4325, lng: 78.4073 },
  { name: 'Begumpet', aliases: ['begumpet'], lat: 17.4439, lng: 78.4687 },
  { name: 'MG Bus Station', aliases: ['mgbs', 'm g bus station', 'imliban'], lat: 17.3797, lng: 78.4776 },
  { name: 'Nampally', aliases: ['nampally'], lat: 17.3849, lng: 78.4686 },
  { name: 'Koti', aliases: ['koti'], lat: 17.3850, lng: 78.4817 },
  { name: 'Abids', aliases: ['abids'], lat: 17.3894, lng: 78.4792 },
  { name: 'Dilsukhnagar', aliases: ['dilsukhnagar'], lat: 17.3688, lng: 78.5247 },
  { name: 'Uppal', aliases: ['uppal'], lat: 17.4009, lng: 78.5583 },
  { name: 'RGIA Airport', aliases: ['rgia', 'airport', 'shamshabad', 'rajiv gandhi'], lat: 17.2403, lng: 78.4294 },
  { name: 'Hussain Sagar', aliases: ['hussain sagar', 'tank bund'], lat: 17.4239, lng: 78.4738 },
  { name: 'Golconda Fort', aliases: ['golconda'], lat: 17.3833, lng: 78.4011 },
  { name: 'Inorbit Mall', aliases: ['inorbit'], lat: 17.4351, lng: 78.3824 },
  { name: 'Mehdipatnam', aliases: ['mehdipatnam'], lat: 17.3950, lng: 78.4390 },
  { name: 'Tolichowki', aliases: ['tolichowki'], lat: 17.4000, lng: 78.4100 },
  { name: 'ECIL', aliases: ['ecil'], lat: 17.4695, lng: 78.5710 },
  { name: 'Paradise', aliases: ['paradise'], lat: 17.4423, lng: 78.4868 },
];

export const HY_FOOD_AREAS = [
  { keys: ['charminar', 'old city', 'shalibanda', 'laad'], name: 'Charminar & Old City', known: 'Hyderabadi dum biryani, Irani chai, Osmania biscuits, seasonal haleem', query: 'biryani Charminar Hyderabad' },
  { keys: ['secunderabad', 'paradise', 'mg road'], name: 'Secunderabad', known: 'Paradise biryani (since 1953), bakeries and cafes around MG Road', query: 'biryani Secunderabad Hyderabad' },
  { keys: ['jubilee', 'banjara', 'film nagar'], name: 'Jubilee Hills & Banjara Hills', known: 'Cafes, biryani and fine dining around Road No. 1 and Road No. 36', query: 'biryani Jubilee Hills Hyderabad' },
  { keys: ['hitec', 'hitech', 'madhapur', 'gachibowli', 'raidurg', 'kondapur'], name: 'HITEC City & Madhapur', known: 'Late-night cafes, biryani and quick meals for the tech corridor', query: 'biryani Madhapur Hyderabad' },
  { keys: ['ameerpet', 'punjagutta', 'begumpet'], name: 'Ameerpet & Begumpet', known: 'Tiffin centres, chats and budget meals', query: 'biryani Ameerpet Hyderabad' },
];

export function stationIndex(line, station) {
  const target = String(station || '').trim().toLowerCase();
  return line.stations.findIndex((s) => s.toLowerCase() === target);
}

export function matchHyPlaces(q) {
  const lower = String(q || '').toLowerCase();
  const found = [];
  HY_PLACES.forEach((place) => {
    let bestIdx = -1;
    place.aliases.forEach((alias) => {
      const idx = lower.indexOf(alias);
      if (idx >= 0 && (bestIdx < 0 || alias.length > 0)) bestIdx = bestIdx < 0 ? idx : Math.min(bestIdx, idx);
    });
    if (bestIdx >= 0) found.push({ place, idx: bestIdx });
  });
  return found.sort((a, b) => a.idx - b.idx).map((x) => x.place);
}

export function areaMetroForText(text) {
  const t = String(text || '').toLowerCase();
  return HY_AREA_METRO.find((a) => a.keys.some((k) => t.includes(k))) || null;
}

export function hyMapsUrl(origin, dest, mode = 'transit') {
  const coords = store.getState().coords;
  const originStr = origin
    ? (origin.lat != null ? `${origin.lat},${origin.lng}` : encodeURIComponent(`${origin.name}, Hyderabad`))
    : `${coords.lat},${coords.lng}`;
  const destStr = dest
    ? (dest.lat != null ? `${dest.lat},${dest.lng}` : encodeURIComponent(`${dest.name}, Hyderabad`))
    : '';
  return `${HY_LINKS.mapsDir}&origin=${originStr}&destination=${destStr}&travelmode=${mode}`;
}

export function hySearchUrl(query) {
  return `${HY_LINKS.mapsSearch}&query=${encodeURIComponent(query)}`;
}

export function buildMetroRoute(fromStation, toStation) {
  const fromLines = HY_METRO_LINES.filter((l) => stationIndex(l, fromStation) >= 0);
  const toLines = HY_METRO_LINES.filter((l) => stationIndex(l, toStation) >= 0);
  let best = null;
  fromLines.forEach((l1) => {
    toLines.forEach((l2) => {
      if (l1.name === l2.name) {
        const i = stationIndex(l1, fromStation);
        const j = stationIndex(l1, toStation);
        const stops = Math.abs(j - i);
        if (!best || stops < best.stops) {
          best = { lineNames: l1.name, lines: [l1.name], stops, interchanges: 0, path: l1.stations.slice(Math.min(i, j), Math.max(i, j) + 1) };
        }
        return;
      }
      l1.stations.forEach((shared) => {
        const s2 = stationIndex(l2, shared);
        if (s2 < 0) return;
        const stops = Math.abs(stationIndex(l1, fromStation) - stationIndex(l1, shared))
          + Math.abs(s2 - stationIndex(l2, toStation));
        if (!best || stops < best.stops) {
          best = { lineNames: `${l1.name} → ${shared} → ${l2.name}`, lines: [l1.name, l2.name], stops, interchanges: 1, interchangeStation: shared };
        }
      });
    });
  });
  return best;
}

export async function fetchOsrmDrive(origin, dest) {
  if (!origin || !dest) return null;
  const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${dest.lng},${dest.lat}?overview=false&alternatives=false`;
  try {
    const data = await backendFetchJson(url, { method: 'GET' }, 5000);
    const route = data && data.routes && data.routes[0];
    if (!route) return null;
    return { km: route.distance / 1000, min: route.duration / 60 };
  } catch (e) {
    return null;
  }
}

/* Expose these helpers for the legacy-like answer builders. */
export { faT, vehicleTypeInfo, haversineM, isValidLatLng, normalizeVehicle };
