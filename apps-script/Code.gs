/**
 * GullyRadar backend – Google Apps Script
 *
 * Deploy this file as a Web App (Execute as: Me, Who has access: Anyone).
 * Set the following script properties (Project → Script properties):
 *   API_KEY   – shared secret used by the frontend (VITE_API_KEY)
 *   SHEET_ID  – ID of the Google Sheet that stores data
 *   W2G_API_KEY – w2g.tv API key for creating watch‑party rooms
 *   DRIVE_FOLDER_ID – (optional) Google Drive folder for uploaded photos
 */

const PROPS = PropertiesService.getScriptProperties()
const API_KEY = PROPS.getProperty('API_KEY')
const SHEET_ID = PROPS.getProperty('SHEET_ID')
const W2G_API_KEY = PROPS.getProperty('W2G_API_KEY')
const DRIVE_FOLDER_ID = PROPS.getProperty('DRIVE_FOLDER_ID')

/** Helper: open the spreadsheet */
function getSheet() {
  return SpreadsheetApp.openById(SHEET_ID)
}

/** Helper: JSON response */
function json(obj, optStatus) {
  const output = ContentService.createTextOutput(JSON.stringify(obj))
  output.setMimeType(ContentService.MimeType.JSON)
  // Note: Apps Script web apps always respond with HTTP 200.
  return output
}

/** GET handler – public read‑only actions */
function doGet(e) {
  const action = e.parameter.action
  if (!action) return json({error: 'Missing action'})
  switch (action) {
    case 'ping':
      return json({status: 'ok', app: 'GullyRadar', time: new Date().toISOString()})
    case 'live':
      return json(getLiveLocations(e.parameter.since))
    case 'pois':
      return json(getSheetData('POIs'))
    case 'posts':
      return json(getSheetData('Posts'))
    case 'rides':
      return json(getOpenRides())
    default:
      return json({error: 'Unknown action'}, 400)
  }
}

/** POST handler – write actions, require API key */
function doPost(e) {
  const body = JSON.parse(e.postData.contents)
  if (body.apiKey !== API_KEY) return json({error: 'Unauthorized'}, 401)

  switch (body.action) {
    case 'location':
      return json(upsertLocation(body))
    case 'post':
      return json(appendRow('Posts', body))
    case 'poi':
      return json(appendRow('POIs', body))
    case 'ride':
      return json(appendRow('RideRequests', body))
    case 'message':
      return json(appendRow('Messages', body))
    case 'createWatchParty':
      return json(createWatchParty(body.shareUrl, body.bgColor))
    case 'uploadImage':
      return json(uploadImage(body))
    default:
      return json({error: 'Unknown action'}, 400)
  }
}

/** Get all rows from a sheet (as array of objects) */
function getSheetData(tabName) {
  const sheet = getSheet().getSheetByName(tabName)
  if (!sheet) return []
  const values = sheet.getDataRange().getValues()
  const headers = values.shift()
  return values.map(row => {
    const obj = {}
    headers.forEach((h, i) => obj[h] = row[i])
    return obj
  })
}

/** Append a row to a tab; body must contain keys matching headers */
function appendRow(tabName, body) {
  const sheet = getSheet().getSheetByName(tabName)
  if (!sheet) return {error: 'Missing sheet'}
  const headers = sheet.getDataRange().offset(0,0,1).getValues()[0]
  const row = headers.map(h => body[h] !== undefined ? body[h] : '')
  sheet.appendRow(row)
  return {status: 'ok'}
}

/** Upsert (insert or update) a live location */
function upsertLocation({id, lat, lng, accuracy, ts, ghost}) {
  const sheet = getSheet().getSheetByName('LiveLocations')
  if (!sheet) return {error: 'Missing LiveLocations sheet'}
  const data = sheet.getDataRange().getValues()
  const headers = data.shift()
  const idIdx = headers.indexOf('id')
  const rowIdx = data.findIndex(r => r[idIdx] === id)
  const newRow = headers.map(h => {
    switch (h) {
      case 'id': return id
      case 'lat': return lat
      case 'lng': return lng
      case 'accuracy': return accuracy
      case 'ts': return ts
      case 'ghost': return ghost ? 1 : 0
      default: return ''
    }
  })
  if (rowIdx >= 0) {
    const sheetRow = rowIdx + 2 // +1 for header, +1 for 1‑based index
    sheet.getRange(sheetRow, 1, 1, newRow.length).setValues([newRow])
  } else {
    sheet.appendRow(newRow)
  }
  return {status: 'ok'}
}

/** Return latest live locations (optionally since a timestamp) */
function getLiveLocations(since) {
  const sheet = getSheet().getSheetByName('LiveLocations')
  if (!sheet) return []
  const rows = sheet.getDataRange().getValues()
  const headers = rows.shift()
  const tsIdx = headers.indexOf('ts')
  const filtered = rows.filter(r => {
    const ts = Number(r[tsIdx])
    return (!since || ts > Number(since)) && Number(r[headers.indexOf('ghost')]) === 0
  })
  return filtered.map(r => {
    const obj = {}
    headers.forEach((h,i) => obj[h] = r[i])
    return obj
  })
}

/** Return rides that are not completed */
function getOpenRides() {
  const sheet = getSheet().getSheetByName('RideRequests')
  if (!sheet) return []
  const rows = sheet.getDataRange().getValues()
  const headers = rows.shift()
  const statusIdx = headers.indexOf('status')
  return rows.filter(r => r[statusIdx] !== 'completed').map(r => {
    const obj = {}
    headers.forEach((h,i) => obj[h] = r[i])
    return obj
  })
}

/**
 * Upload a base64 image to Google Drive and return a public image URL.
 * Script property: DRIVE_FOLDER_ID (optional) – folder that stores uploads.
 * Without it, a "GullyRadar Uploads" folder is created in My Drive.
 */
function uploadImage(body) {
  const raw = String(body.data || '')
  if (!raw) return {error: 'Missing image data'}
  if (raw.length > 8 * 1024 * 1024) return {error: 'Image too large (max ~6 MB)'}

  const mimeType = String(body.mimeType || 'image/jpeg')
  if (!/^image\/(jpeg|png|webp)$/.test(mimeType)) return {error: 'Unsupported image type'}

  const folder = DRIVE_FOLDER_ID ? DriveApp.getFolderById(DRIVE_FOLDER_ID) : getOrCreateUploadFolder()
  const bytes = Utilities.base64Decode(raw.replace(/^data:[^;]+;base64,/, ''))
  const fileName = String(body.fileName || `gullyradar-${Date.now()}.jpg`).slice(0, 80)
  const file = folder.createFile(Utilities.newBlob(bytes, mimeType, fileName))

  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW)
  const id = file.getId()
  return {
    status: 'ok',
    fileId: id,
    imageUrl: `https://drive.google.com/thumbnail?id=${id}&sz=w1200`,
    viewUrl: `https://drive.google.com/file/d/${id}/view`
  }
}

function getOrCreateUploadFolder() {
  const name = 'GullyRadar Uploads'
  const folders = DriveApp.getFoldersByName(name)
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(name)
}

/** Create a w2g.tv watch‑party room via the API */
function createWatchParty(shareUrl, bgColor) {
  const payload = {
    w2g_api_key: W2G_API_KEY,
    share: shareUrl,
    bg_color: bgColor || '#0f172a',
    bg_opacity: '50'
  }
  const resp = UrlFetchApp.fetch('https://api.w2g.tv/rooms/create.json', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload)
  })
  const data = JSON.parse(resp.getContentText())
  return {streamkey: data.streamkey, roomUrl: `https://w2g.tv/rooms/${data.streamkey}`}
}

/**
 * OPTIONAL: run once to create all required tabs (if they don't exist).
 * You can invoke this manually from the Apps Script editor: `initializeSheets()`.
 */
function initializeSheets() {
  const ss = getSheet()
  const tabs = [
    {name: 'LiveLocations', headers: ['id','lat','lng','accuracy','ts','ghost']},
    {name: 'POIs',         headers: ['id','lat','lng','category','name','description','photoUrl','createdBy','createdAt']},
    {name: 'Posts',        headers: ['id','lat','lng','type','title','body','mediaUrl','createdBy','createdAt','expiresAt']},
    {name: 'RideRequests', headers: ['id','riderPeerId','passengerPeerId','pickupLat','pickupLng','dropLat','dropLng','fare','status','createdAt']},
    {name: 'Messages',     headers: ['id','from','to','text','ts','read']}
  ]
  tabs.forEach(t => {
    let sh = ss.getSheetByName(t.name)
    if (!sh) {
      sh = ss.insertSheet(t.name)
      sh.appendRow(t.headers)
    }
  })
}
