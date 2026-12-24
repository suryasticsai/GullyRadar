/**
 * GullyRadar backend – Google Apps Script (KEYLESS / OPEN)
 *
 * No API keys, no paid services, no secrets to configure.
 * Open IDs are vehicle registration numbers (e.g. TS09AB1234), so any rider
 * can message a ride host by their vehicle number using their own vehicle
 * number as the sender identity.
 *
 * Setup (2 minutes, free):
 *   1. Create a Google Sheet (any name) and a Drive folder for photos (optional).
 *   2. In the Sheet: Extensions → Apps Script, paste this file.
 *      (Or use a standalone script and add SHEET_ID in Script Properties.)
 *   3. Script Properties (optional): SHEET_ID, DRIVE_FOLDER_ID.
 *   4. Deploy → New deployment → Web app
 *      Execute as: Me · Who has access: Anyone
 *   5. Copy the /exec URL and paste it in GullyRadar →
 *      Avatar → Settings → Open Backend (no API key needed).
 *
 * All sheets are created automatically on the first request.
 */

const PROPS = PropertiesService.getScriptProperties();
const SHEET_ID = PROPS.getProperty('SHEET_ID');
const DRIVE_FOLDER_ID = PROPS.getProperty('DRIVE_FOLDER_ID');

const SCHEMAS = {
  LiveLocations: ['id', 'lat', 'lng', 'accuracy', 'ts', 'ghost', 'vehicle', 'name', 'updatedAt'],
  POIs: ['id', 'lat', 'lng', 'category', 'name', 'description', 'photoUrl', 'createdBy', 'createdAt'],
  Posts: ['id', 'lat', 'lng', 'type', 'title', 'body', 'mediaUrl', 'createdBy', 'createdAt', 'expiresAt', 'tag', 'vehicle', 'likes'],
  RideRequests: ['id', 'driver', 'plate', 'vehicle', 'route', 'seats', 'maxSeats', 'time', 'fare', 'notes', 'tags', 'photo', 'lat', 'lng', 'status', 'peerId', 'createdAt'],
  Messages: ['id', 'from', 'fromVehicle', 'to', 'toVehicle', 'text', 'fileUrl', 'ts', 'read'],
  Vehicles: ['vehicle', 'name', 'peerId', 'lat', 'lng', 'updatedAt']
};

const MAX_TEXT = 1000;
const MAX_IMAGE_CHARS = 8 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/** Curated keyless Hyderabad guide data used by RAGina and the app. */
const HYDERABAD_GUIDE = {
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

/** Open the bound spreadsheet, or SHEET_ID from Script Properties. */
function getSpreadsheet_() {
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  if (SHEET_ID) return SpreadsheetApp.openById(SHEET_ID);
  throw new Error('Bind this script to a Google Sheet (Extensions → Apps Script) or set SHEET_ID in Script Properties.');
}

/** JSON output (Apps Script web apps always reply HTTP 200). */
function json_(obj) {
  const output = ContentService.createTextOutput(JSON.stringify(obj));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}

function normalizeVehicle_(v) {
  return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
}

function clean_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max || 500);
}

function num_(v, fallback) {
  if (v === '' || v === null || v === undefined) return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

/** Create missing tabs/columns automatically – zero manual setup. */
function ensureSheets_() {
  const ss = getSpreadsheet_();
  Object.keys(SCHEMAS).forEach((name) => {
    let sheet = ss.getSheetByName(name);
    if (!sheet) sheet = ss.insertSheet(name);
    const headers = SCHEMAS[name];
    const lastCol = Math.max(1, sheet.getLastColumn());
    const current = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
    if (!current[0] || !current.some(Boolean)) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.setFrozenRows(1);
      return;
    }
    const missing = headers.filter((h) => !current.includes(h));
    if (missing.length) {
      sheet.getRange(1, current.length + 1, 1, missing.length).setValues([missing]);
      sheet.setFrozenRows(1);
    }
  });
}

function getSheet_(name) {
  ensureSheets_();
  const sheet = getSpreadsheet_().getSheetByName(name);
  if (!sheet) throw new Error('Missing sheet: ' + name);
  return sheet;
}

function readRows_(name) {
  const sheet = getSheet_(name);
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values.shift().map(String);
  return values
    .filter((row) => row.some((cell) => cell !== '' && cell !== null && cell !== undefined))
    .map((row) => {
      const obj = {};
      headers.forEach((h, i) => {
        const val = row[i];
        obj[h] = val instanceof Date ? val.toISOString() : val;
      });
      return obj;
    });
}

function appendRow_(name, body) {
  const sheet = getSheet_(name);
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
  const now = new Date().toISOString();
  const row = headers.map((h) => {
    if (body[h] !== undefined && body[h] !== null) return body[h];
    if (h === 'createdAt' || h === 'updatedAt' || h === 'ts') return now;
    if (h === 'id') return 'gr-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    return '';
  });
  sheet.appendRow(row);
  return row[headers.indexOf('id')];
}

function upsertRow_(name, keyHeader, keyValue, body) {
  const sheet = getSheet_(name);
  const values = sheet.getDataRange().getValues();
  const headers = values.shift().map(String);
  const keyIdx = headers.indexOf(keyHeader);
  const rowIdx = values.findIndex((r) => String(r[keyIdx]) === String(keyValue));
  const now = new Date().toISOString();
  const existing = rowIdx >= 0 ? values[rowIdx] : [];
  const newRow = headers.map((h, i) => {
    if (body[h] !== undefined && body[h] !== null) return body[h];
    if (rowIdx >= 0 && existing[i] !== undefined && existing[i] !== null) return existing[i];
    if (h === 'updatedAt' || h === 'createdAt') return now;
    return '';
  });
  if (rowIdx >= 0) {
    sheet.getRange(rowIdx + 2, 1, 1, newRow.length).setValues([newRow]);
  } else {
    sheet.appendRow(newRow);
  }
  return keyValue;
}

/** Simple in-memory throttle to keep the open endpoint tidy. */
function throttle_(key, limitPerMinute) {
  try {
    const cache = CacheService.getScriptCache();
    const minute = Math.floor(Date.now() / 60000);
    const k = 'gr_rl_' + key + '_' + minute;
    const count = Number(cache.get(k) || 0) + 1;
    cache.put(k, String(count), 90);
    if (count > limitPerMinute) throw new Error('Too many requests – please slow down.');
  } catch (err) {
    if (String(err && err.message).indexOf('Too many') === 0) throw err;
  }
}

/* =========================================================================
   GET – public, read-only actions (keyless)
   ========================================================================= */
function doGet(e) {
  try {
    ensureSheets_();
    const params = (e && e.parameter) || {};
    const action = String(params.action || '').toLowerCase();
    switch (action) {
      case 'ping':
        return json_({ ok: true, status: 'ok', app: 'GullyRadar', keyless: true, version: '2.0', time: new Date().toISOString() });
      case 'live':
        return json_(getLiveLocations_(params.since));
      case 'pois':
        return json_(readRows_('POIs'));
      case 'posts':
        return json_(readRows_('Posts').sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))).slice(0, 100));
      case 'rides':
      case 'lanes':
        return json_(getOpenRides_());
      case 'messages':
      case 'getmessages':
        return json_(getMessages_(params.vehicle, params.since));
      case 'vehicle':
      case 'lookup':
        return json_(lookupVehicle_(params.vehicle));
      case 'directory':
        return json_(readRows_('Vehicles').map((v) => ({ vehicle: v.vehicle, name: v.name, updatedAt: v.updatedAt })).slice(0, 200));
      case 'guide':
        return json_(HYDERABAD_GUIDE);
      case 'health':
        return json_({
          ok: true,
          keyless: true,
          counts: {
            posts: readRows_('Posts').length,
            lanes: readRows_('RideRequests').length,
            messages: readRows_('Messages').length,
            vehicles: readRows_('Vehicles').length
          }
        });
      default:
        return json_({ ok: false, error: 'Unknown action', actions: ['ping', 'live', 'pois', 'posts', 'lanes', 'messages', 'vehicle', 'directory', 'guide', 'health'] });
    }
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err) });
  }
}

/* =========================================================================
   POST – write actions (keyless; vehicle number is the open chat ID)
   ========================================================================= */
function doPost(e) {
  try {
    ensureSheets_();
    if (!e || !e.postData || !e.postData.contents) return json_({ ok: false, error: 'Empty request body' });
    let body;
    try { body = JSON.parse(e.postData.contents); }
    catch (err) { return json_({ ok: false, error: 'Invalid JSON body' }); }

    const action = String(body.action || body.type || '').toLowerCase();
    switch (action) {
      case 'location':
        return json_(upsertLocation_(body));
      case 'post':
      case 'post_hive':
        return json_(createPost_(body));
      case 'poi':
        return json_(createPoi_(body));
      case 'ride':
      case 'post_lane':
        return json_(createLane_(body));
      case 'message':
      case 'sendmessage':
      case 'post_message':
        return json_(sendMessage_(body));
      case 'registervehicle':
      case 'register_vehicle':
        return json_(registerVehicle_(body));
      case 'uploadimage':
      case 'upload_image':
        return json_(uploadImage_(body));
      default:
        return json_({ ok: false, error: 'Unknown action', actions: ['location', 'post_hive', 'post_lane', 'poi', 'sendMessage', 'registerVehicle', 'uploadImage'] });
    }
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err) });
  }
}

function doOptions() {
  return ContentService.createTextOutput('').setMimeType(ContentService.MimeType.TEXT);
}

/* =========================================================================
   Action implementations
   ========================================================================= */
function upsertLocation_(body) {
  const id = clean_(body.id, 80);
  if (!id) return { ok: false, error: 'Missing id' };
  const lat = num_(body.lat, null);
  const lng = num_(body.lng, null);
  if (lat == null || lng == null) return { ok: false, error: 'Invalid coordinates' };
  const row = {
    id,
    lat,
    lng,
    accuracy: num_(body.accuracy, 0),
    ts: num_(body.ts, Date.now()),
    ghost: body.ghost === true || body.ghost === 1 || body.ghost === 'true' ? 1 : 0,
    vehicle: normalizeVehicle_(body.vehicle),
    name: clean_(body.name, 60),
    updatedAt: new Date().toISOString()
  };
  upsertRow_('LiveLocations', 'id', id, row);
  return { ok: true, status: 'ok', id };
}

function getLiveLocations_(since) {
  const cutoff = num_(since, 0);
  return readRows_('LiveLocations')
    .filter((r) => Number(r.ghost) !== 1 && (!cutoff || Number(r.ts) > cutoff))
    .sort((a, b) => Number(b.ts) - Number(a.ts))
    .slice(0, 200);
}

function createPost_(body) {
  const fromVehicle = normalizeVehicle_(body.vehicle || body.fromVehicle || '');
  if (fromVehicle) throttle_('post_' + fromVehicle, 20);
  const textBody = clean_(body.body, MAX_TEXT);
  if (!clean_(body.title, 160) && !textBody) return { ok: false, error: 'Post is empty' };
  const id = clean_(body.id, 80) || 'p-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
  const post = {
    id,
    lat: num_(body.lat, ''),
    lng: num_(body.lng, ''),
    type: clean_(body.type || 'hive', 24),
    title: clean_(body.title, 160),
    body: textBody,
    mediaUrl: clean_(body.mediaUrl || body.img || '', 500),
    createdBy: clean_(body.createdBy || body.author, 60),
    createdAt: new Date().toISOString(),
    expiresAt: num_(body.expiresAt, 0),
    tag: clean_(body.tag || 'Community', 24),
    vehicle: fromVehicle,
    likes: num_(body.likes, 0)
  };
  upsertRow_('Posts', 'id', id, post);
  return { ok: true, status: 'ok', id };
}

function createPoi_(body) {
  const id = clean_(body.id, 80) || 'poi-' + Date.now();
  const poi = {
    id,
    lat: num_(body.lat, null),
    lng: num_(body.lng, null),
    category: clean_(body.category || 'place', 30),
    name: clean_(body.name, 100),
    description: clean_(body.description, 400),
    photoUrl: clean_(body.photoUrl || body.photo, 500),
    createdBy: clean_(body.createdBy || body.author, 60),
    createdAt: new Date().toISOString()
  };
  if (poi.lat == null || poi.lng == null) return { ok: false, error: 'Invalid coordinates' };
  upsertRow_('POIs', 'id', id, poi);
  return { ok: true, status: 'ok', id };
}

function createLane_(body) {
  const plate = normalizeVehicle_(body.plate || body.vehicleNo || body.vehicle || '');
  if (!plate) return { ok: false, error: 'Vehicle registration number is required' };
  throttle_('lane_' + plate, 15);
  const id = clean_(body.id, 80) || 'lane-' + Date.now();
  const lane = {
    id,
    driver: clean_(body.driver, 60),
    plate,
    vehicle: clean_(body.vehicle || 'Car', 24),
    route: clean_(body.route, 160),
    seats: num_(body.seats, 1),
    maxSeats: num_(body.maxSeats || body.seats, 1),
    time: clean_(body.time || 'Now', 40),
    fare: num_(body.fare, 0),
    notes: clean_(body.notes, 500),
    tags: Array.isArray(body.tags) ? body.tags.map((t) => clean_(t, 24)).slice(0, 8) : clean_(body.tags, 160),
    photo: clean_(body.photo, 500),
    lat: num_(body.lat, 17.385),
    lng: num_(body.lng, 78.4867),
    status: clean_(body.status || 'open', 20),
    peerId: clean_(body.peerId, 80),
    createdAt: new Date().toISOString()
  };
  upsertRow_('RideRequests', 'id', id, lane);
  return { ok: true, status: 'ok', id, plate };
}

function getOpenRides_() {
  return readRows_('RideRequests')
    .filter((r) => !['completed', 'cancelled'].includes(String(r.status || '').toLowerCase()))
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .slice(0, 100);
}

function registerVehicle_(body) {
  const vehicle = normalizeVehicle_(body.vehicle);
  if (!vehicle) return { ok: false, error: 'Missing vehicle registration number' };
  const row = {
    vehicle,
    name: clean_(body.name, 60),
    peerId: clean_(body.peerId, 80),
    lat: num_(body.lat, ''),
    lng: num_(body.lng, ''),
    updatedAt: new Date().toISOString()
  };
  upsertRow_('Vehicles', 'vehicle', vehicle, row);
  return { ok: true, status: 'ok', vehicle };
}

function lookupVehicle_(vehicle) {
  const v = normalizeVehicle_(vehicle);
  if (!v) return { ok: false, error: 'Missing vehicle registration number' };
  const row = readRows_('Vehicles').find((r) => normalizeVehicle_(r.vehicle) === v);
  if (!row) return { ok: true, found: false, vehicle: v };
  return { ok: true, found: true, vehicle: v, name: row.name, peerId: row.peerId, updatedAt: row.updatedAt };
}

function sendMessage_(body) {
  const fromVehicle = normalizeVehicle_(body.fromVehicle || body.from || '');
  const toVehicle = normalizeVehicle_(body.toVehicle || body.to || '');
  if (!fromVehicle || !toVehicle) return { ok: false, error: 'Sender and recipient vehicle registration numbers are required' };
  if (fromVehicle === toVehicle) return { ok: false, error: 'Sender and recipient cannot be the same vehicle' };
  const text = clean_(body.text, MAX_TEXT);
  if (!text) return { ok: false, error: 'Message is empty' };
  throttle_('msg_' + fromVehicle, 40);
  const id = clean_(body.id, 80) || 'm-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
  const ts = num_(body.ts, Date.now());
  const row = {
    id,
    from: clean_(body.fromName || body.from || '', 60),
    fromVehicle,
    to: clean_(body.toName || '', 60),
    toVehicle,
    text,
    fileUrl: clean_(body.fileUrl, 500),
    ts,
    read: 0
  };
  upsertRow_('Messages', 'id', id, row);
  return { ok: true, status: 'ok', id, ts, fromVehicle, toVehicle };
}

function getMessages_(vehicle, since) {
  const v = normalizeVehicle_(vehicle);
  if (!v) return { ok: false, error: 'Missing vehicle registration number', messages: [] };
  const cutoff = num_(since, 0);
  const rows = readRows_('Messages')
    .filter((m) => normalizeVehicle_(m.toVehicle) === v || normalizeVehicle_(m.to) === v)
    .filter((m) => !cutoff || Number(m.ts) > cutoff)
    .sort((a, b) => Number(a.ts) - Number(b.ts))
    .slice(-100);
  return { ok: true, vehicle: v, messages: rows };
}

/**
 * Upload a base64 image to Google Drive and return public URLs.
 * No API key required. Uses DRIVE_FOLDER_ID if set, otherwise creates a
 * "GullyRadar Uploads" folder in the deployer's Drive.
 */
function uploadImage_(body) {
  const raw = String(body.data || '');
  if (!raw) return { ok: false, error: 'Missing image data' };
  if (raw.length > MAX_IMAGE_CHARS) return { ok: false, error: 'Image too large (max ~6 MB)' };
  const mimeType = String(body.mimeType || 'image/jpeg');
  if (ALLOWED_IMAGE_TYPES.indexOf(mimeType) === -1) return { ok: false, error: 'Unsupported image type' };

  const folder = DRIVE_FOLDER_ID ? DriveApp.getFolderById(DRIVE_FOLDER_ID) : getOrCreateUploadFolder_();
  const bytes = Utilities.base64Decode(raw.replace(/^data:[^;]+;base64,/, ''));
  const ext = mimeType === 'image/png' ? 'png' : mimeType === 'image/webp' ? 'webp' : 'jpg';
  const baseName = clean_(body.fileName || 'gullyradar-' + Date.now(), 70).replace(/[^\w.\-]/g, '_').replace(/\.(jpe?g|png|webp)$/i, '');
  const fileName = baseName + '.' + ext;
  const file = folder.createFile(Utilities.newBlob(bytes, mimeType, fileName));
  try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) { /* domain policies may block link sharing */ }
  const id = file.getId();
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
  const name = 'GullyRadar Uploads';
  const folders = DriveApp.getFoldersByName(name);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(name);
}

/** Optional helper – call once from the editor or just hit any endpoint. */
function initializeSheets() {
  ensureSheets_();
  return { ok: true, sheets: Object.keys(SCHEMAS) };
}
