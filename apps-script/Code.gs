/**
 * GullyRadar backend – Google Apps Script (KEYLESS / OPEN)
 * ------------------------------------------------------------------
 * No API keys, no paid services, no secrets to configure.
 * Open IDs are vehicle registration numbers (e.g. TS09AB1234).
 *
 * SETUP (2 minutes, free):
 *   1. Open your Google Sheet → Extensions → Apps Script (or a standalone
 *      script with SHEET_ID in Script Settings).
 *   2. Delete everything in Code.gs, paste this whole file, press Save.
 *   3. Select the function "initializeSheets" from the toolbar Run dropdown
 *      and press Run once → approve the Google permissions popup.
 *      (This creates all tabs/headers automatically.)
 *   4. Deploy → New deployment → Web app
 *        Description: GullyRadar
 *        Execute as: Me
 *        Who has access: Anyone
 *      Press Deploy → copy the URL ending in /exec.
 *   5. In GullyRadar → Avatar → Settings → Open Backend, paste that URL
 *      and press "Save & Connect" → "Test connection".
 *
 * Optional Script Settings (Project Settings → Script Properties):
 *   SHEET_ID         Spreadsheet ID or full Google Sheets URL (standalone only)
 *   DRIVE_FOLDER_ID  Google Drive folder ID for uploaded photos (optional)
 */

var VERSION = '3.0';

var SCHEMAS = {
  LiveLocations: ['id', 'lat', 'lng', 'accuracy', 'ts', 'ghost', 'vehicle', 'name', 'updatedAt'],
  POIs: ['id', 'lat', 'lng', 'category', 'name', 'description', 'photoUrl', 'createdBy', 'createdAt'],
  Posts: ['id', 'lat', 'lng', 'type', 'title', 'body', 'mediaUrl', 'createdBy', 'createdAt', 'expiresAt', 'tag', 'vehicle', 'likes'],
  RideRequests: ['id', 'driver', 'plate', 'vehicle', 'route', 'seats', 'maxSeats', 'time', 'fare', 'notes', 'tags', 'photo', 'lat', 'lng', 'status', 'peerId', 'createdAt'],
  Messages: ['id', 'from', 'fromVehicle', 'to', 'toVehicle', 'text', 'fileUrl', 'ts', 'read'],
  Vehicles: ['vehicle', 'name', 'peerId', 'lat', 'lng', 'updatedAt']
};

var MAX_TEXT = 1000;
var MAX_IMAGE_CHARS = 8 * 1024 * 1024;
var ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

/** Curated keyless Hyderabad guide data used by RAGina and the app. */
var HYDERABAD_GUIDE = {
  updated: '2026-12',
  links: {
    metro: 'https://www.ltmetro.com/',
    metroMap: 'https://www.ltmetro.com/metro-network/',
    tgsrtc: 'https://www.tgsrtc.telangana.gov.in/',
    maps: 'https://www.google.com/maps/dir/',
    hyderabadTraffic: 'https://www.google.com/maps/@17.3850,78.4867,12z/data=!5m1!1e1',
    airport: 'https://www.hyderabad.aero/',
    food: 'https://www.google.com/maps/search/hyderabadi+biryani+near+me/'
  },
  metroLines: [
    { name: 'Red Line', color: '#e11d48', from: 'Miyapur', to: 'LB Nagar', stations: ['Miyapur', 'JNTU College', 'KPHB Colony', 'Kukatpally', 'Balanagar', 'Moosapet', 'Bharat Nagar', 'Erragadda', 'ESI Hospital', 'S.R. Nagar', 'Ameerpet', 'Punjagutta', 'Irrum Manzil', 'Khairatabad', 'Lakdi-ka-pul', 'Assembly', 'Nampally', 'Gandhi Bhavan', 'Osmania Medical College', 'MG Bus Station', 'Malakpet', 'New Market', 'Musarambagh', 'Dilsukhnagar', 'Chaitanyapuri', 'Victoria Memorial', 'LB Nagar'] },
    { name: 'Blue Line', color: '#2563eb', from: 'Nagole', to: 'Raidurg', stations: ['Nagole', 'Uppal', 'Stadium', 'NGRI', 'Habsiguda', 'Tarnaka', 'Mettuguda', 'Secunderabad East', 'JBS Parade Ground', 'Begumpet', 'Prakash Nagar', 'Rasoolpura', 'Paradise', 'Ameerpet', 'Madhura Nagar', 'Yusufguda', 'Road No. 5 Jubilee Hills', 'Jubilee Hills Check Post', 'Peddamma Gudi', 'Madhapur', 'Durgam Cheruvu', 'HITEC City', 'Raidurg'] },
    { name: 'Green Line', color: '#16a34a', from: 'JBS Parade Ground', to: 'Falaknuma', stations: ['JBS Parade Ground', 'Secunderabad West', 'Gandhi Hospital', 'Musheerabad', 'RTC X Roads', 'Chikkadpally', 'Narayanguda', 'Sultan Bazaar', 'MG Bus Station', 'Salarjung Museum', 'Charminar', 'Shalibanda', 'Shamshergunj', 'Jungammetta', 'Falaknuma'] }
  ],
  interchanges: [
    { station: 'Ameerpet', lines: ['Red Line', 'Blue Line'] },
    { station: 'JBS Parade Ground', lines: ['Blue Line', 'Green Line'] },
    { station: 'MG Bus Station', lines: ['Red Line', 'Green Line'] }
  ]
};

/** Common Hyderabad areas → nearest useful metro station (used by the ask action). */
var AREA_STATIONS = {
  'hitec city': 'HITEC City',
  'hitech city': 'HITEC City',
  'hitec': 'HITEC City',
  'madhapur': 'Madhapur',
  'gachibowli': 'Raidurg',
  'raidurg': 'Raidurg',
  'financial district': 'Raidurg',
  'nanakramguda': 'Raidurg',
  'jubilee hills': 'Jubilee Hills Check Post',
  'banjara hills': 'Jubilee Hills Check Post',
  'somajiguda': 'Peddamma Gudi',
  'begumpet': 'Begumpet',
  'ameerpet': 'Ameerpet',
  'punjagutta': 'Punjagutta',
  'panjagutta': 'Punjagutta',
  'khairatabad': 'Khairatabad',
  'lakdikapul': 'Lakdi-ka-pul',
  'lakdi ka pul': 'Lakdi-ka-pul',
  'abids': 'Nampally',
  'nampally': 'Nampally',
  'mehdipatnam': 'Nampally',
  'koti': 'MG Bus Station',
  'charminar': 'Charminar',
  'secunderabad': 'Secunderabad East',
  'paradise': 'Paradise',
  'alwal': 'Secunderabad East',
  'uppal': 'Uppal',
  'nagole': 'Nagole',
  'tarnaka': 'Tarnaka',
  'habsiguda': 'Habsiguda',
  'dilsukhnagar': 'Dilsukhnagar',
  'kothapet': 'Chaitanyapuri',
  'lb nagar': 'LB Nagar',
  'l.b. nagar': 'LB Nagar',
  'kukatpally': 'Kukatpally',
  'kphb': 'KPHB Colony',
  'moosapet': 'Moosapet',
  'miyapur': 'Miyapur',
  'bachupally': 'Miyapur',
  'tolichowki': 'Ameerpet',
  'sr nagar': 'S.R. Nagar',
  's r nagar': 'S.R. Nagar',
  'shamshabad': 'Shamshabad (RGIA)',
  'rajendranagar': 'Shamshabad (RGIA)',
  'falaknuma': 'Falaknuma',
  'bahadurpura': 'Falaknuma',
  'musheerabad': 'Musheerabad',
  'gandhi hospital': 'Gandhi Hospital',
  'sultan bazaar': 'Sultan Bazaar'
};

/** Landmark → nearest metro access + practical tip. */
var LANDMARKS = {
  'charminar': { station: 'Charminar', line: 'Green Line', tip: 'Charminar metro station is a short walk from the monument; Laad Bazaar and Chowmahalla Palace are nearby.' },
  'golconda': { station: 'Jubilee Hills Check Post', line: 'Blue Line', tip: 'No metro station at Golconda Fort — take an auto/cab (~20 min) from Jubilee Hills Check Post or Peddamma Gudi.' },
  'hussain sagar': { station: 'Lakdi-ka-pul', line: 'Red Line', tip: 'Lakdi-ka-pul is the closest Red Line station; take a short auto to Necklace Road / Tank Bund.' },
  'tank bund': { station: 'Lakdi-ka-pul', line: 'Red Line', tip: 'Take a short auto from Lakdi-ka-pul (Red Line) or Secunderabad West (Green Line) to Tank Bund.' },
  'salarjung': { station: 'Salarjung Museum', line: 'Green Line', tip: 'Salarjung Museum has its own Green Line metro station.' },
  'salar jung': { station: 'Salarjung Museum', line: 'Green Line', tip: 'Salarjung Museum has its own Green Line metro station.' },
  'birla mandir': { station: 'Lakdi-ka-pul', line: 'Red Line', tip: 'Lakdi-ka-pul (Red Line) is the nearest station, then a short auto up to Birla Mandir.' },
  'ramoji': { station: 'LB Nagar', line: 'Red Line', tip: 'No metro reaches Ramoji Film City — take a cab or TGSRTC bus from LB Nagar / Uppal.' },
  'zoo': { station: 'Nampally', line: 'Red Line', tip: 'Nehru Zoological Park is a short auto/bus ride from Nampally (Red Line) or MG Bus Station.' },
  'chowmahalla': { station: 'Charminar', line: 'Green Line', tip: 'Chowmahalla Palace is a short walk/auto from Charminar (Green Line).' }
};

/* =========================================================================
   Helpers – all services are loaded lazily (never at file load time)
   ========================================================================= */
function errorText_(err) {
  if (!err) return 'Unknown error';
  if (typeof err === 'string') return err;
  return String(err.message || err);
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getProp_(name) {
  try {
    return PropertiesService.getScriptProperties().getProperty(name) || '';
  } catch (err) {
    return '';
  }
}

function getSpreadsheet_() {
  var active = null;
  try { active = SpreadsheetApp.getActiveSpreadsheet(); } catch (err) { active = null; }
  if (active) return active;

  var id = getProp_('SHEET_ID');
  if (!id) {
    throw new Error('No spreadsheet found. Open your Sheet → Extensions → Apps Script, or add SHEET_ID in Project Settings → Script Properties.');
  }
  var match = String(id).match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match) id = match[1];
  return SpreadsheetApp.openById(String(id).trim());
}

function normalizeVehicle_(v) {
  return String(v == null ? '' : v).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
}

function clean_(v, max) {
  return String(v == null ? '' : v)
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, max || 500);
}

function num_(v, fallback) {
  if (v === '' || v === null || v === undefined) return fallback;
  var n = Number(v);
  return isFinite(n) ? n : fallback;
}

function nowIso_() {
  return new Date().toISOString();
}

/** Create/open one tab and make sure its header row matches SCHEMAS. */
function getSheet_(name) {
  var headers = SCHEMAS[name];
  if (!headers) throw new Error('Unknown sheet: ' + name);

  var ss = getSpreadsheet_();
  var sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);

  var lastCol = Math.max(1, sheet.getLastColumn());
  var firstRow = sheet.getRange(1, 1, 1, lastCol).getValues()[0] || [];
  var hasHeader = false;
  for (var i = 0; i < firstRow.length; i++) {
    if (String(firstRow[i] == null ? '' : firstRow[i]).trim() !== '') { hasHeader = true; break; }
  }

  if (!hasHeader) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    try { sheet.setFrozenRows(1); } catch (err) { /* ignore */ }
    return sheet;
  }

  var existing = [];
  for (var j = 0; j < firstRow.length; j++) existing.push(String(firstRow[j] == null ? '' : firstRow[j]));
  var missing = [];
  for (var k = 0; k < headers.length; k++) {
    if (existing.indexOf(headers[k]) === -1) missing.push(headers[k]);
  }
  if (missing.length) {
    sheet.getRange(1, existing.length + 1, 1, missing.length).setValues([missing]);
    try { sheet.setFrozenRows(1); } catch (err) { /* ignore */ }
  }
  return sheet;
}

function readRows_(name) {
  var sheet = getSheet_(name);
  var values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  var headers = values.shift().map(function (h) { return String(h == null ? '' : h).trim(); });

  var rows = [];
  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var hasData = false;
    for (var c = 0; c < row.length; c++) {
      if (row[c] !== '' && row[c] !== null && row[c] !== undefined) { hasData = true; break; }
    }
    if (!hasData) continue;
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      if (!headers[j]) continue;
      var val = row[j];
      obj[headers[j]] = (val instanceof Date) ? val.toISOString() : (val === undefined ? '' : val);
    }
    rows.push(obj);
  }
  return rows;
}

function upsertRow_(name, keyHeader, keyValue, body) {
  var sheet = getSheet_(name);
  var values = sheet.getDataRange().getValues();
  if (!values.length) throw new Error('Sheet has no header row: ' + name);

  var headers = values[0].map(function (h) { return String(h == null ? '' : h).trim(); });
  var keyIdx = headers.indexOf(keyHeader);
  if (keyIdx === -1) throw new Error('Missing key column "' + keyHeader + '" in ' + name);

  var rowIdx = -1;
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][keyIdx]) === String(keyValue)) { rowIdx = i; break; }
  }

  var existing = rowIdx >= 0 ? values[rowIdx] : [];
  var now = nowIso_();
  var newRow = [];
  for (var j = 0; j < headers.length; j++) {
    var h = headers[j];
    var hasBody = Object.prototype.hasOwnProperty.call(body, h) && body[h] !== undefined && body[h] !== null;
    if (hasBody) newRow.push(body[h]);
    else if (rowIdx >= 0 && existing[j] !== undefined && existing[j] !== null) newRow.push(existing[j]);
    else if (h === 'updatedAt' || h === 'createdAt') newRow.push(now);
    else newRow.push('');
  }

  if (rowIdx >= 0) {
    sheet.getRange(rowIdx + 1, 1, 1, newRow.length).setValues([newRow]);
  } else {
    sheet.appendRow(newRow);
  }
  return keyValue;
}

function throttle_(key, limitPerMinute) {
  try {
    var cache = CacheService.getScriptCache();
    var minute = Math.floor(Date.now() / 60000);
    var cacheKey = 'gr_rl_' + key + '_' + minute;
    var count = Number(cache.get(cacheKey) || 0) + 1;
    cache.put(cacheKey, String(count), 120);
    if (count > limitPerMinute) throw new Error('Too many requests – please slow down.');
  } catch (err) {
    if (String(errorText_(err)).indexOf('Too many') === 0) throw err;
    // Cache unavailable: never block writes because of throttling.
  }
}

/* =========================================================================
   RAGina keyless ASK engine (GET /exec?action=ask&q=... or POST
   { "action": "ask", "question": "..." }). Pure in-memory, never needs a
   Sheet or Drive, never throws: always returns grounded Hyderabad JSON.
   ========================================================================= */
function escapeRegex_(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normText_(s) {
  return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function stationInfo_(station) {
  var out = { station: station, lines: [] };
  var lines = HYDERABAD_GUIDE.metroLines;
  for (var i = 0; i < lines.length; i++) {
    if (lines[i].stations.indexOf(station) !== -1) out.lines.push(lines[i]);
  }
  return out.lines.length ? out : null;
}

function findStation_(text) {
  var norm = normText_(text);
  if (!norm) return null;
  var lines = HYDERABAD_GUIDE.metroLines;
  var bestName = '';
  for (var i = 0; i < lines.length; i++) {
    for (var j = 0; j < lines[i].stations.length; j++) {
      var st = lines[i].stations[j];
      var n = normText_(st);
      if (!n || n.length <= bestName.length) continue;
      if (new RegExp('(^| )' + escapeRegex_(n) + '( |$)').test(norm)) bestName = st;
    }
  }
  if (bestName) return stationInfo_(bestName);

  var keys = Object.keys(AREA_STATIONS).sort(function (a, b) { return b.length - a.length; });
  for (var k = 0; k < keys.length; k++) {
    var key = normText_(keys[k]);
    if (key && norm.indexOf(key) !== -1) {
      var mapped = AREA_STATIONS[keys[k]];
      var info = stationInfo_(mapped);
      return info || { station: mapped, lines: [] };
    }
  }
  return null;
}

function matchLandmark_(question) {
  var q = normText_(question);
  var keys = Object.keys(LANDMARKS).sort(function (a, b) { return b.length - a.length; });
  for (var i = 0; i < keys.length; i++) {
    if (q.indexOf(normText_(keys[i])) !== -1) return { key: keys[i], data: LANDMARKS[keys[i]] };
  }
  return null;
}

function mapsDirUrl_(origin, destination) {
  var url = 'https://www.google.com/maps/dir/?api=1';
  if (origin) url += '&origin=' + encodeURIComponent(origin);
  if (destination) url += '&destination=' + encodeURIComponent(destination);
  return url + '&travelmode=transit';
}

function mapsSearchUrl_(q) {
  return 'https://www.google.com/maps/search/' + encodeURIComponent(q);
}

function extractRoute_(question) {
  var m = question.match(/\bfrom\s+(.+?)\s+to\s+(.+)/i);
  if (m) return { from: m[1], to: m[2] };
  m = question.match(/\bto\s+(.+?)\s+from\s+(.+)/i);
  if (m) return { from: m[2], to: m[1] };
  m = question.match(/^\s*(?:how\s+to\s+go|how\s+do\s+i\s+get|how\s+to\s+reach|route|way|travel|go|reach|metro)\s+(?:from\s+)?(.+?)\s+(?:to|se|→|->)\s+(.+)$/i);
  if (m) return { from: m[1], to: m[2] };
  m = question.match(/^\s*([A-Za-z][A-Za-z .'-]{2,30})\s+(?:to|se|→|->)\s+([A-Za-z0-9][A-Za-z0-9 .'()\/-]{2,45})\s*[?.!]*$/i);
  if (m) return { from: m[1], to: m[2] };
  return null;
}

function planMetro_(a, b) {
  if (!a || !b || !a.lines.length || !b.lines.length) return null;
  var common = [];
  var i, j, k;
  for (i = 0; i < a.lines.length; i++) {
    if (b.lines.indexOf(a.lines[i]) !== -1) common.push(a.lines[i]);
  }
  if (common.length) {
    var bestLine = common[0];
    var bestDist = 999;
    for (i = 0; i < common.length; i++) {
      var d = Math.abs(common[i].stations.indexOf(a.station) - common[i].stations.indexOf(b.station));
      if (d < bestDist) { bestDist = d; bestLine = common[i]; }
    }
    return {
      legs: [{ line: bestLine.name, from: a.station, to: b.station, stops: bestDist }],
      interchanges: []
    };
  }

  var best = null;
  for (i = 0; i < a.lines.length; i++) {
    for (j = 0; j < b.lines.length; j++) {
      var la = a.lines[i];
      var lb = b.lines[j];
      for (k = 0; k < HYDERABAD_GUIDE.interchanges.length; k++) {
        var ix = HYDERABAD_GUIDE.interchanges[k];
        if (ix.lines.indexOf(la.name) === -1 || ix.lines.indexOf(lb.name) === -1) continue;
        var first = Math.abs(la.stations.indexOf(a.station) - la.stations.indexOf(ix.station));
        var second = Math.abs(lb.stations.indexOf(ix.station) - lb.stations.indexOf(b.station));
        if (!best || first + second < best.stops) {
          best = {
            stops: first + second,
            legs: [
              { line: la.name, from: a.station, to: ix.station, stops: first },
              { line: lb.name, from: ix.station, to: b.station, stops: second }
            ],
            interchanges: [ix.station]
          };
        }
      }
    }
  }
  return best;
}

function routeAnswer_(a, b, plan) {
  var s = '**Metro route: ' + a.station + ' → ' + b.station + '**\n\n';
  if (plan.legs.length === 1 && plan.legs[0].stops === 0) {
    s += 'You are already at **' + a.station + '**. Walk or take a short auto to your destination.\n\n';
  } else {
    s += '| Leg | Board at | Line | Get off at | Stops |\n| --- | --- | --- | --- | --- |\n';
    for (var i = 0; i < plan.legs.length; i++) {
      var leg = plan.legs[i];
      s += '| ' + (i + 1) + ' | ' + leg.from + ' | ' + leg.line + ' | ' + leg.to + ' | ' + leg.stops + ' |\n';
    }
    s += '\n';
    for (var j = 0; j < plan.interchanges.length; j++) {
      s += '- 🔁 Change at **' + plan.interchanges[j] + '** and follow signs for the next line (same station complex).\n';
    }
  }
  s += '- No fares/timings guessed: check the [L&T Metro network map](' + HYDERABAD_GUIDE.links.metroMap + ') for live fares and first/last trains.\n';
  s += '- Door-to-door transit directions: [Google Maps](' + mapsDirUrl_(a.station + ' metro station Hyderabad', b.station + ' metro station Hyderabad') + ').\n';
  s += '- Bus backup: [TGSRTC](' + HYDERABAD_GUIDE.links.tgsrtc + ').\n';
  return s;
}

function airportAnswer_(question) {
  var originInfo = findStation_(question);
  var origin = originInfo && originInfo.lines.length ? originInfo.station : '';
  var L = HYDERABAD_GUIDE.links;
  var s = '**RGIA (Rajiv Gandhi International Airport), Shamshabad**\n\nThere is **no metro line to the airport** — pick one of these:\n\n';
  s += '| Option | How it works | Best for | Live/official link |\n| --- | --- | --- | --- |\n';
  s += '| 🚌 TGSRTC Pushpak AC bus | Airport express buses from key city points (e.g. JBS, MGBS, Miyapur, HITEC City) | Cheapest, luggage-friendly | [TGSRTC](' + L.tgsrtc + ') |\n';
  s += '| 🚇 Metro + cab | Take the metro to ' + (origin ? '**' + origin + '** then a cab' : 'Raidurg (Blue Line), Ameerpet (Red/Blue) or LB Nagar (Red), then a cab') + ' | Faster from central/west Hyderabad | [Metro map](' + L.metroMap + ') |\n';
  s += '| 🚕 Direct cab | Door-to-door cab from your location | Late night or heavy luggage | [Google Maps directions](' + mapsDirUrl_(origin ? origin + ' Hyderabad' : '', 'RGIA Shamshabad Hyderabad') + ') |\n\n';
  s += '- Airport info: [hyderabad.aero](' + L.airport + ')\n';
  s += '- Always confirm Pushpak pickup points and timings on the official TGSRTC site before leaving.\n';
  return s;
}

function landmarkAnswer_(question) {
  var lm = matchLandmark_(question);
  if (!lm) return '';
  var info = stationInfo_(lm.data.station);
  var lineNames = lm.data.line;
  if (info) {
    var arr = [];
    for (var i = 0; i < info.lines.length; i++) arr.push(info.lines[i].name);
    lineNames = arr.join(' & ');
  }
  var L = HYDERABAD_GUIDE.links;
  var s = '**' + lm.key.replace(/\b\w/g, function (c) { return c.toUpperCase(); }) + '**\n\n';
  s += '| Nearest metro | Line | Getting there |\n| --- | --- | --- |\n';
  s += '| **' + lm.data.station + '** | ' + lineNames + ' | ' + lm.data.tip + ' |\n\n';
  s += '- Metro map & timings: [L&T Metro](' + L.metroMap + ')\n';
  s += '- Directions: [Google Maps](' + mapsDirUrl_('', lm.key + ' Hyderabad') + ')\n';
  return s;
}

function nearestMetroAnswer_(question) {
  var info = findStation_(question);
  if (!info) return null;
  if (!info.lines.length) {
    return /shamshabad|rgia/.test(normText_(info.station)) ? airportAnswer_(question) : null;
  }
  var names = [];
  for (var i = 0; i < info.lines.length; i++) names.push(info.lines[i].name);
  var s = '**Nearest metro station: ' + info.station + '**\n\n| Station | Lines |\n| --- | --- |\n';
  s += '| **' + info.station + '** | ' + names.join(', ') + ' |\n\n';
  s += '- Walk/drive: [Google Maps directions](' + mapsDirUrl_('', info.station + ' metro station Hyderabad') + ')\n';
  s += '- Timings and fares: [L&T Metro network map](' + HYDERABAD_GUIDE.links.metroMap + ')\n';
  if (info.lines.length > 1) s += '- It is an interchange station between ' + names.join(' and ') + '.\n';
  return s;
}

function busAnswer_(question) {
  var L = HYDERABAD_GUIDE.links;
  var info = findStation_(question);
  var area = info && info.lines.length ? info.station : '';
  var s = '**TGSRTC city buses & airport Pushpak**\n\n| Hub | Good for |\n| --- | --- |\n';
  s += '| **JBS Parade Ground / Secunderabad** | Secunderabad, Alwal, ECIL and airport Pushpak |\n';
  s += '| **MG Bus Station (MGBS)** | Old city, Charminar, Falaknuma, Dilsukhnagar, interstate buses |\n';
  s += '| **Koti / Nampally** | Abids, Mehdipatnam, Charminar routes |\n';
  s += '| **Dilsukhnagar / LB Nagar** | East Hyderabad and Ramoji Film City side |\n';
  s += '| **Miyapur / Kukatpally / HITEC City** | West Hyderabad and the Tech corridor |\n\n';
  if (area) s += '- For **' + area + '**, use the metro for the long leg and connect by bus/auto from the station.\n';
  s += '- Bus numbers and live timings change — check the official [TGSRTC site](' + L.tgsrtc + ') or [Google Maps transit](' + mapsDirUrl_(area ? area + ' Hyderabad' : '', '') + ').\n';
  s += '- Airport: TGSRTC **Pushpak AC** services connect RGIA with key city points; see [hyderabad.aero](' + L.airport + ').\n';
  return s;
}

function foodAnswer_(question) {
  var q = normText_(question);
  var info = findStation_(question);
  var place = '';
  var keys = Object.keys(AREA_STATIONS).sort(function (a, b) { return b.length - a.length; });
  for (var i = 0; i < keys.length; i++) {
    if (q.indexOf(normText_(keys[i])) !== -1) {
      place = keys[i].replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      break;
    }
  }
  if (!place && info) place = info.station;
  if (!place) place = 'Hyderabad';
  var s = '**Where to eat in ' + place + '**\n\n| Craving | What Hyderabad is known for | Live search |\n| --- | --- | --- |\n';
  s += '| 🍛 Biryani | Hyderabadi dum biryani (mutton/chicken) with mirchi ka salan & raita | [Biryani in ' + place + '](' + mapsSearchUrl_('biryani ' + place + ' Hyderabad') + ') |\n';
  s += '| ☕ Irani chai | Irani chai with Osmania biscuits — old-city favourites | [Irani chai near ' + place + '](' + mapsSearchUrl_('Irani chai ' + place + ' Hyderabad') + ') |\n';
  s += '| 🥘 Haleem (seasonal) | Special haleem during Ramzan — check live listings | [Haleem near ' + place + '](' + mapsSearchUrl_('haleem ' + place + ' Hyderabad') + ') |\n';
  s += '| 🍢 Street food | Chaat, kebabs and Irani cafés around Charminar / Laad Bazaar | [Street food in ' + place + '](' + mapsSearchUrl_('street food ' + place + ' Hyderabad') + ') |\n\n';
  s += '- Ratings, open hours and prices change daily — tap a live search link.\n';
  s += '- More: [Hyderabadi biryani near me](' + HYDERABAD_GUIDE.links.food + ').\n';
  return s;
}

function metroOverviewAnswer_(question) {
  var lines = HYDERABAD_GUIDE.metroLines;
  var q = normText_(question);
  var s = '**Hyderabad Metro — ' + lines.length + ' lines**\n\n| Line | Corridor | Stations |\n| --- | --- | --- |\n';
  for (var i = 0; i < lines.length; i++) {
    s += '| **' + lines[i].name + '** | ' + lines[i].from + ' ↔ ' + lines[i].to + ' | ' + lines[i].stations.length + ' |\n';
  }
  var ix = [];
  for (var j = 0; j < HYDERABAD_GUIDE.interchanges.length; j++) {
    ix.push(HYDERABAD_GUIDE.interchanges[j].station + ' (' + HYDERABAD_GUIDE.interchanges[j].lines.join(' ↔ ') + ')');
  }
  s += '\n**Interchanges:** ' + ix.join(' · ') + '.\n\n';
  var lineWords = ['red', 'blue', 'green'];
  for (var k = 0; k < lines.length; k++) {
    if (q.indexOf(lineWords[k]) !== -1) {
      s += '**' + lines[k].name + ' stations:** ' + lines[k].stations.join(' → ') + '\n\n';
    }
  }
  s += '- Full station list and map: [L&T Metro network map](' + HYDERABAD_GUIDE.links.metroMap + ')\n';
  s += '- Ask a route, e.g. **"How to go from Ameerpet to HITEC City?"**\n';
  return s;
}

function genericAskAnswer_() {
  var L = HYDERABAD_GUIDE.links;
  var s = 'I am RAGina — the Hyderabad guide served by your keyless GullyRadar backend. Ask me about **metro routes, TGSRTC buses, RGIA airport, landmarks or food**.\n\n';
  s += 'Try:\n- **How to go from Ameerpet to HITEC City?**\n- **Nearest metro station to Charminar?**\n- **Best way to reach RGIA airport from HITEC City?**\n- **Cheap biryani near Charminar?**\n\n';
  s += '| Source | Use it for | Link |\n| --- | --- | --- |\n';
  s += '| 🚇 L&T Metro | Network map, stations, timings | [ltmetro.com](' + L.metroMap + ') |\n';
  s += '| 🚌 TGSRTC | City buses, Pushpak airport buses | [tgsrtc.telangana.gov.in](' + L.tgsrtc + ') |\n';
  s += '| 🚦 Google Maps | Live traffic and transit directions | [Open Maps](' + L.hyderabadTraffic + ') |\n';
  s += '| ✈️ RGIA Airport | Terminals and airport info | [hyderabad.aero](' + L.airport + ') |\n';
  return s;
}

function askQuestion_(rawQuestion) {
  var question = clean_(rawQuestion, 400);
  var q = normText_(question);
  if (!q) return { question: question, answer: genericAskAnswer_() };

  if (/\b(airport|rgia|shamshabad|flight|flights)\b/.test(q)) {
    return { question: question, answer: airportAnswer_(question) };
  }

  var route = extractRoute_(question);
  if (route) {
    var a = findStation_(route.from);
    var b = findStation_(route.to);
    if (a && b && a.lines.length && b.lines.length) {
      var plan = planMetro_(a, b);
      if (plan) return { question: question, answer: routeAnswer_(a, b, plan) };
    }
  }

  if (/\b(bus|buses|tgsrtc|pushpak|depot|bus stop)\b/.test(q)) {
    return { question: question, answer: busAnswer_(question) };
  }

  if (/\b(food|biryani|eat|eating|restaurant|restaurants|haleem|dosa|chai|tea|cafe|coffee|breakfast|lunch|dinner|street food|mutton|chicken)\b/.test(q)) {
    return { question: question, answer: foodAnswer_(question) };
  }

  if (matchLandmark_(question)) {
    return { question: question, answer: landmarkAnswer_(question) };
  }

  var wantsNearest = /\b(nearest|closest|near me|nearby|metro station|which metro|where is|how to reach|how do i reach)\b/.test(q)
    || (/\b(metro|train)\b/.test(q) && !!findStation_(question));
  if (wantsNearest) {
    var near = nearestMetroAnswer_(question);
    if (near) return { question: question, answer: near };
  }

  if (/\b(metro|lines|line|stations|station|train|route|routes|interchange|map)\b/.test(q)) {
    return { question: question, answer: metroOverviewAnswer_(question) };
  }

  return { question: question, answer: genericAskAnswer_() };
}

function askResponse_(rawQuestion) {
  var question = clean_(rawQuestion, 400);
  try {
    var res = askQuestion_(question);
    return {
      ok: true,
      action: 'ask',
      status: 'ok',
      keyless: true,
      question: res.question,
      answer: res.answer,
      source: 'gullyradar-apps-script',
      guideUpdated: HYDERABAD_GUIDE.updated,
      links: HYDERABAD_GUIDE.links
    };
  } catch (err) {
    return {
      ok: true,
      action: 'ask',
      status: 'fallback',
      keyless: true,
      question: question,
      answer: genericAskAnswer_(),
      source: 'gullyradar-apps-script',
      guideUpdated: HYDERABAD_GUIDE.updated,
      links: HYDERABAD_GUIDE.links,
      error: errorText_(err)
    };
  }
}

/* =========================================================================
   GET actions (public, read-only)
   ========================================================================= */
function doGet(e) {
  try {
    var params = (e && e.parameter) || {};
    var defaultAction = (params.q || params.query || params.question || params.prompt || params.text || params.message) ? 'ask' : 'ping';
    var action = String(params.action || defaultAction).toLowerCase();

    if (action === 'ping' || action === 'test') {
      return json_({ ok: true, status: 'ok', app: 'GullyRadar', keyless: true, version: VERSION, time: nowIso_() });
    }
    if (action === 'ask') {
      var askQuestion = params.q || params.query || params.question || params.prompt || params.text || params.message || params.input || '';
      return json_(askResponse_(askQuestion));
    }
    if (action === 'guide') {
      return json_(HYDERABAD_GUIDE);
    }
    if (action === 'setup' || action === 'init') {
      return json_(initializeSheets());
    }
    if (action === 'live') {
      return json_(getLiveLocations_(params.since));
    }
    if (action === 'pois') {
      return json_(readRows_('POIs'));
    }
    if (action === 'posts') {
      var posts = readRows_('Posts').sort(function (a, b) {
        return String(b.createdAt).localeCompare(String(a.createdAt));
      }).slice(0, 100);
      return json_(posts);
    }
    if (action === 'rides' || action === 'lanes') {
      return json_(getOpenRides_());
    }
    if (action === 'messages' || action === 'getmessages') {
      return json_(getMessages_(params.vehicle, params.since));
    }
    if (action === 'vehicle' || action === 'lookup') {
      return json_(lookupVehicle_(params.vehicle));
    }
    if (action === 'directory') {
      var dir = readRows_('Vehicles').map(function (v) {
        return { vehicle: v.vehicle, name: v.name, updatedAt: v.updatedAt };
      }).slice(0, 200);
      return json_(dir);
    }
    if (action === 'health') {
      return json_({
        ok: true,
        keyless: true,
        version: VERSION,
        counts: {
          posts: readRows_('Posts').length,
          lanes: readRows_('RideRequests').length,
          messages: readRows_('Messages').length,
          vehicles: readRows_('Vehicles').length
        }
      });
    }
    return json_({
      ok: false,
      error: 'Unknown action',
      actions: ['ping', 'ask', 'guide', 'live', 'pois', 'posts', 'lanes', 'messages', 'vehicle', 'directory', 'health']
    });
  } catch (err) {
    return json_({ ok: false, error: errorText_(err) });
  }
}

/* =========================================================================
   POST actions (public write; keyless)
   ========================================================================= */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ ok: false, error: 'Empty request body' });
    }
    var body;
    try { body = JSON.parse(e.postData.contents); }
    catch (err) { return json_({ ok: false, error: 'Invalid JSON body' }); }

    var hasAskField = !!(body.q || body.question || body.prompt || body.query || body.input);
    var action = String(body.action || body.type || (hasAskField ? 'ask' : '')).toLowerCase();
    if (action === 'ask') {
      var askQ = body.q || body.question || body.prompt || body.query || body.input || body.text || body.message || '';
      return json_(askResponse_(askQ));
    }
    if (action === 'location') return json_(upsertLocation_(body));
    if (action === 'post' || action === 'post_hive') return json_(createPost_(body));
    if (action === 'poi') return json_(createPoi_(body));
    if (action === 'ride' || action === 'post_lane') return json_(createLane_(body));
    if (action === 'message' || action === 'sendmessage' || action === 'post_message') return json_(sendMessage_(body));
    if (action === 'registervehicle' || action === 'register_vehicle') return json_(registerVehicle_(body));
    if (action === 'uploadimage' || action === 'upload_image') return json_(uploadImage_(body));

    return json_({
      ok: false,
      error: 'Unknown action',
      actions: ['ask', 'location', 'post_hive', 'post_lane', 'poi', 'sendMessage', 'registerVehicle', 'uploadImage']
    });
  } catch (err) {
    return json_({ ok: false, error: errorText_(err) });
  }
}

/** CORS preflight fallback (Apps Script normally answers simple GET/POST itself). */
function doOptions() {
  return ContentService.createTextOutput('').setMimeType(ContentService.MimeType.TEXT);
}

/* =========================================================================
   Implementations
   ========================================================================= */
function upsertLocation_(body) {
  var id = clean_(body.id, 80);
  if (!id) return { ok: false, error: 'Missing id' };
  var lat = num_(body.lat, null);
  var lng = num_(body.lng, null);
  if (lat === null || lng === null) return { ok: false, error: 'Invalid coordinates' };

  upsertRow_('LiveLocations', 'id', id, {
    id: id,
    lat: lat,
    lng: lng,
    accuracy: num_(body.accuracy, 0),
    ts: num_(body.ts, Date.now()),
    ghost: (body.ghost === true || body.ghost === 1 || body.ghost === 'true') ? 1 : 0,
    vehicle: normalizeVehicle_(body.vehicle),
    name: clean_(body.name, 60),
    updatedAt: nowIso_()
  });
  return { ok: true, status: 'ok', id: id };
}

function getLiveLocations_(since) {
  var cutoff = num_(since, 0);
  return readRows_('LiveLocations').filter(function (r) {
    return Number(r.ghost) !== 1 && (!cutoff || Number(r.ts) > cutoff);
  }).sort(function (a, b) {
    return Number(b.ts) - Number(a.ts);
  }).slice(0, 200);
}

function createPost_(body) {
  var vehicle = normalizeVehicle_(body.vehicle || body.fromVehicle || '');
  var title = clean_(body.title, 160);
  var textBody = clean_(body.body, MAX_TEXT);
  if (!title && !textBody) return { ok: false, error: 'Post is empty' };
  if (vehicle) throttle_('post_' + vehicle, 20);

  var id = clean_(body.id, 80) || ('p-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6));
  upsertRow_('Posts', 'id', id, {
    id: id,
    lat: num_(body.lat, ''),
    lng: num_(body.lng, ''),
    type: clean_(body.type || 'hive', 24),
    title: title,
    body: textBody,
    mediaUrl: clean_(body.mediaUrl || body.img || body.photo || '', 500),
    createdBy: clean_(body.createdBy || body.author || body.name, 60),
    createdAt: nowIso_(),
    expiresAt: num_(body.expiresAt, 0),
    tag: clean_(body.tag || 'Community', 24),
    vehicle: vehicle,
    likes: num_(body.likes, 0)
  });
  return { ok: true, status: 'ok', id: id };
}

function createPoi_(body) {
  var lat = num_(body.lat, null);
  var lng = num_(body.lng, null);
  if (lat === null || lng === null) return { ok: false, error: 'Invalid coordinates' };
  var id = clean_(body.id, 80) || ('poi-' + Date.now());

  upsertRow_('POIs', 'id', id, {
    id: id,
    lat: lat,
    lng: lng,
    category: clean_(body.category || 'place', 30),
    name: clean_(body.name, 100),
    description: clean_(body.description, 400),
    photoUrl: clean_(body.photoUrl || body.photo || '', 500),
    createdBy: clean_(body.createdBy || body.author || body.name, 60),
    createdAt: nowIso_()
  });
  return { ok: true, status: 'ok', id: id };
}

function createLane_(body) {
  var plate = normalizeVehicle_(body.plate || body.vehicleNo || '');
  if (!plate) return { ok: false, error: 'Vehicle registration number is required' };
  throttle_('lane_' + plate, 15);

  var id = clean_(body.id, 80) || ('lane-' + Date.now());
  var tags = [];
  if (Array.isArray(body.tags)) {
    for (var i = 0; i < body.tags.length && tags.length < 8; i++) tags.push(clean_(body.tags[i], 24));
  } else if (body.tags) {
    var parts = String(body.tags).split(',');
    for (var j = 0; j < parts.length && tags.length < 8; j++) {
      var t = clean_(parts[j], 24);
      if (t) tags.push(t);
    }
  }

  upsertRow_('RideRequests', 'id', id, {
    id: id,
    driver: clean_(body.driver || body.name, 60),
    plate: plate,
    vehicle: clean_(body.vehicle || 'Car', 24),
    route: clean_(body.route, 160),
    seats: num_(body.seats, 1),
    maxSeats: num_(body.maxSeats, num_(body.seats, 1)),
    time: clean_(body.time || 'Now', 40),
    fare: num_(body.fare, 0),
    notes: clean_(body.notes, 500),
    tags: tags.join(', '),
    photo: clean_(body.photo, 500),
    lat: num_(body.lat, 17.385),
    lng: num_(body.lng, 78.4867),
    status: clean_(body.status || 'open', 20),
    peerId: clean_(body.peerId, 80),
    createdAt: nowIso_()
  });
  return { ok: true, status: 'ok', id: id, plate: plate };
}

function getOpenRides_() {
  return readRows_('RideRequests').filter(function (r) {
    var s = String(r.status || '').toLowerCase();
    return s !== 'completed' && s !== 'cancelled' && s !== 'closed';
  }).sort(function (a, b) {
    return String(b.createdAt).localeCompare(String(a.createdAt));
  }).slice(0, 100);
}

function registerVehicle_(body) {
  var vehicle = normalizeVehicle_(body.vehicle);
  if (!vehicle) return { ok: false, error: 'Missing vehicle registration number' };
  upsertRow_('Vehicles', 'vehicle', vehicle, {
    vehicle: vehicle,
    name: clean_(body.name, 60),
    peerId: clean_(body.peerId, 80),
    lat: num_(body.lat, ''),
    lng: num_(body.lng, ''),
    updatedAt: nowIso_()
  });
  return { ok: true, status: 'ok', vehicle: vehicle };
}

function lookupVehicle_(vehicle) {
  var v = normalizeVehicle_(vehicle);
  if (!v) return { ok: false, error: 'Missing vehicle registration number' };
  var rows = readRows_('Vehicles');
  for (var i = 0; i < rows.length; i++) {
    if (normalizeVehicle_(rows[i].vehicle) === v) {
      return {
        ok: true,
        found: true,
        vehicle: v,
        name: rows[i].name,
        peerId: rows[i].peerId,
        updatedAt: rows[i].updatedAt
      };
    }
  }
  return { ok: true, found: false, vehicle: v };
}

function sendMessage_(body) {
  var fromVehicle = normalizeVehicle_(body.fromVehicle || body.from || '');
  var toVehicle = normalizeVehicle_(body.toVehicle || body.to || '');
  if (!fromVehicle || !toVehicle) {
    return { ok: false, error: 'Sender and recipient vehicle registration numbers are required' };
  }
  if (fromVehicle === toVehicle) {
    return { ok: false, error: 'Sender and recipient cannot be the same vehicle' };
  }
  var text = clean_(body.text, MAX_TEXT);
  if (!text) return { ok: false, error: 'Message is empty' };
  throttle_('msg_' + fromVehicle, 40);

  var id = clean_(body.id, 80) || ('m-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6));
  var ts = num_(body.ts, Date.now());
  upsertRow_('Messages', 'id', id, {
    id: id,
    from: clean_(body.fromName || body.from || '', 60),
    fromVehicle: fromVehicle,
    to: clean_(body.toName || '', 60),
    toVehicle: toVehicle,
    text: text,
    fileUrl: clean_(body.fileUrl, 500),
    ts: ts,
    read: 0
  });
  return { ok: true, status: 'ok', id: id, ts: ts, fromVehicle: fromVehicle, toVehicle: toVehicle };
}

function getMessages_(vehicle, since) {
  var v = normalizeVehicle_(vehicle);
  if (!v) return { ok: false, error: 'Missing vehicle registration number', messages: [] };
  var cutoff = num_(since, 0);
  var rows = readRows_('Messages').filter(function (m) {
    var to = normalizeVehicle_(m.toVehicle) || normalizeVehicle_(m.to);
    return to === v;
  }).filter(function (m) {
    return !cutoff || Number(m.ts) > cutoff;
  }).sort(function (a, b) {
    return Number(a.ts) - Number(b.ts);
  }).slice(-100);
  return { ok: true, vehicle: v, messages: rows };
}

function uploadImage_(body) {
  var raw = String(body.data || '');
  if (!raw) return { ok: false, error: 'Missing image data' };
  if (raw.length > MAX_IMAGE_CHARS) return { ok: false, error: 'Image too large (max ~6 MB)' };

  var mimeType = String(body.mimeType || 'image/jpeg').toLowerCase();
  if (mimeType === 'image/jpg') mimeType = 'image/jpeg';
  if (ALLOWED_IMAGE_TYPES.indexOf(mimeType) === -1) {
    return { ok: false, error: 'Unsupported image type' };
  }

  var base64 = raw.replace(/^data:[^;]+;base64,/, '');
  var bytes = Utilities.base64Decode(base64);
  var ext = mimeType === 'image/png' ? 'png' : (mimeType === 'image/webp' ? 'webp' : 'jpg');
  var base = clean_(body.fileName || '', 70)
    .replace(/\.[^.]+$/, '')
    .replace(/[^\w-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  if (!base) base = 'gullyradar-' + Date.now();
  var fileName = base + '.' + ext;

  var folderId = getProp_('DRIVE_FOLDER_ID');
  var folder = folderId ? DriveApp.getFolderById(folderId) : getOrCreateUploadFolder_();
  var file = folder.createFile(Utilities.newBlob(bytes, mimeType, fileName));
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (err) {
    // Workspace policies can block link sharing; the file is still saved.
  }

  var id = file.getId();
  return {
    ok: true,
    status: 'ok',
    fileId: id,
    imageUrl: 'https://drive.google.com/thumbnail?id=' + id + '&sz=1200',
    fallbackUrl: 'https://lh3.googleusercontent.com/d/' + id + '=w1200',
    viewUrl: 'https://drive.google.com/file/d/' + id + '/view'
  };
}

function getOrCreateUploadFolder_() {
  var name = 'GullyRadar Uploads';
  var folders = DriveApp.getFoldersByName(name);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(name);
}

/**
 * Run this once from the Apps Script editor after pasting the file.
 * Creates every missing tab and header row, and asks for permissions.
 */
function initializeSheets() {
  var names = Object.keys(SCHEMAS);
  for (var i = 0; i < names.length; i++) getSheet_(names[i]);
  var ss = getSpreadsheet_();
  return {
    ok: true,
    status: 'ok',
    version: VERSION,
    spreadsheet: ss.getName(),
    sheets: names
  };
}

/** Ping helper you can run from the editor to check the setup. */
function ping() {
  return { ok: true, status: 'ok', version: VERSION, spreadsheet: getSpreadsheet_().getName() };
}
