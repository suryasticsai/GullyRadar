<p align="center">
  <img src="public/gullyradar-logo.png" alt="GullyRadar logo" width="150" />
</p>

<h1 align="center">GullyRadar</h1>

<p align="center"><strong>See your gully, live.</strong><br/>
A keyless, installable community map for Hyderabad: live riders, TGSRTC buses, metro routes, rides, photo snaps, vehicle-number chat and RAGina — your local AI guide.</p>

<p align="center">
  <a href="https://suryasticsai.github.io/GullyRadar/"><img src="https://img.shields.io/badge/LIVE-suryasticsai.github.io%2FGullyRadar-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live app" /></a>
  <a href="https://github.com/suryasticsai/GullyRadar/stargazers"><img src="https://img.shields.io/github/stars/suryasticsai/GullyRadar?style=for-the-badge&color=f59e0b&label=STARS" alt="Stars" /></a>
  <a href="https://github.com/suryasticsai/GullyRadar/actions/workflows/deploy.yml"><img src="https://github.com/suryasticsai/GullyRadar/actions/workflows/deploy.yml/badge.svg" alt="Deploy status" /></a>
  <a href="https://github.com/suryasticsai/GullyRadar/commits/main"><img src="https://img.shields.io/github/last-commit/suryasticsai/GullyRadar?style=for-the-badge&color=06b6d4" alt="Last commit" /></a>
  <img src="https://img.shields.io/badge/API%20keys-0-16a34a?style=for-the-badge&logo=key&logoColor=white" alt="No API keys" />
  <img src="https://img.shields.io/badge/PWA-installable-7c3aed?style=for-the-badge&logo=pwa&logoColor=white" alt="Installable PWA" />
  <img src="https://img.shields.io/badge/Hyderabad-India-ef4444?style=for-the-badge&logo=googlemaps&logoColor=white" alt="Hyderabad" />
  <img src="https://img.shields.io/badge/React%2019%20%2B%20Vite%205-61dafb?style=for-the-badge&logo=react&logoColor=111" alt="React + Vite" />
</p>

<p align="center">
  <a href="https://suryasticsai.github.io/GullyRadar/"><strong>🚀 Open the live app</strong></a> ·
  <a href="#-how-to-use-gullyradar">📖 How to use</a> ·
  <a href="#-vehicle-number-open-id-chat">💬 Vehicle-ID chat</a> ·
  <a href="#-keyless-open-backend-apps-script">🔓 Keyless backend</a> ·
  <a href="https://github.com/suryasticsai/GullyRadar/issues">🐞 Report a bug</a>
</p>

---

## 🌆 What is GullyRadar?

GullyRadar is a hyperlocal community radar for Hyderabad. Open it and you see your street, the riders around you, live TGSRTC buses, open rides, photo snaps, a neighbourhood Hive and a Hyderabad-savvy AI guide — all in one installable web app.

**The best part: there are no API keys anywhere.** No paid keys, no private secrets, no phone OTPs, no sign-up walls. Chat identity is simply your **vehicle registration number** — an open, public ID. Anything that needs a server uses a free open endpoint or an optional zero-key Google Apps Script Web App you deploy yourself in two minutes. Everything else runs on your device and peer-to-peer.

> Inspired by the Marauder's Map: every street, every corner, every rider, and every live snap.

## ✨ Feature tour

### 🗺️ Map & discovery
| Feature | What it does |
| --- | --- |
| **Pulse Map** | OpenStreetMap, dark, satellite and terrain layers, with place search |
| **You on the map** | Logo pin with pulsing radar halo, accuracy circle and explicit **Locate** recenter |
| **Free touch exploration** | One-finger pan, pinch zoom and two-finger twist for **360° rotation** — the map never snaps back to GPS while you explore; follow mode only activates when you turn it on and disengages on drag |
| **Map controls** | Floating zoom +/−, 90° rotate / compass, reset-to-north, and Locate buttons work with touch or mouse |
| **Graceful GPS fallback** | Still usable when location is blocked – tap the map to set your spot |
| **Route tracking** | Draws an OSRM driving route to any lane, bus, snap or search result |
| **Nearby essentials** | Fuel, ATMs, pharmacies, bus stations and auto stands around you (keyless Overpass/OSM) |
| **Hyderabad-centred** | Starts at Hyderabad (17.385, 78.4867) with all community data local to the city |

### 🚌 Buses, metro & rides
| Feature | What it does |
| --- | --- |
| **Active TGSRTC buses** | Live bus pins from open city feeds, active buses only (no sleeping/parked ones) |
| **Track a bus number** | Add numbers like **8**, **8A**, **216** – matching buses get a golden ★ highlight |
| **Occupancy voting** | Riders mark a bus as *Seats*, *Busy* or *Full* |
| **Community Lanes** | Post a ride with seats, fare, time, notes, tags and a photo; your vehicle number becomes the open chat ID |
| **Lane → Hive** | Cross-post a lane to the Hive in one tap |

### 💬 Vehicle number = open ID chat
| Feature | What it does |
| --- | --- |
| **Open ID** | Your registration number (e.g. `TS09AB1234`) is normalised, public and used as your chat identity — no phone, no key |
| **Message a ride host** | Tap **Chat Host** on any lane, or type any rider's vehicle number in Chat |
| **Your number as sender** | Messages show the sender's vehicle registration so replies are easy |
| **P2P WebRTC** | Deterministic open PeerJS IDs (`gr-veh-<VEHICLE>`) mean anyone can reach you by your plate |
| **Offline delivery** | Optional keyless Apps Script relay stores messages so hosts receive them later |
| **Voice + files** | WebRTC audio calls and 16 KB chunked P2P file/photo transfer |

### 🐝 Hive social board
- Posts with **photos**, tags and optional expiry
- **Likes**, **comments**, **share** and **delete** (for the author)
- **Anonymous** posting and “attach my location”
- Photos are **centre-cropped square**, uploaded to **Google Drive** through `apps-script/Code.gs`, and open full-size when tapped
- Rider avatars and profile cards everywhere
- Keyless public-feed fallback via `data/db.yml`

### ✨ Snap-to-Hive, status circles & space theme
- **Tap-to-post snaps:** tap the camera icon, then tap anywhere on the map — a compose sheet opens pinned to that exact spot with up to 6 photos (drag/zoom/rotate each one), YouTube / Instagram / live-stream / Watch2Gether links, tags and a Hive cross-post toggle
- **Slide-to-publish:** drag the GullyRadar logo knob right to submit lanes, posts, snaps and profile photos — a star-burst and notification celebrate the post when it lands
- **Map hover photos:** snaps appear as tiny floating photo pins on the map for 24 hours, then archive into Hive leaving a coloured dot ("expired · archived in Hive" with a Hive link) for a week
- **Hive status circles:** rider circles on top of Hive open a WhatsApp-style status viewer with progress segments, heart reactions, comments, map jump and Hive link
- **Rider flip-card:** the physical-card style rider profile flips to reveal a locally generated QR code for the rider's open vehicle ID
- **Space theme:** light / dark / animated deep-space theme with layered parallax canvas stars, twinkling, nebula drift and shooting stars (respects reduced-motion)

### 🚌 Bus Buddy, time machine & sensor traffic
- **Bus Buddy alerts:** follow any live bus and get a vibration + notification when it is ~600 m and ~200 m away; a floating island pill on the map shows its distance, heading and speed
- **Time machine:** the last hour of bus GPS is recorded on-device — scrub or play it back on the map as ghost buses
- **Bus-as-sensor:** when 3+ live buses crawl in one spot, GullyRadar suggests a traffic InstaSnap there automatically
- **Voice RAGina:** ask by voice (mic in the AI bar) and tap **Listen** on any answer to hear it spoken
- **Live events & civic reports:** Event snaps carry a countdown + RSVP list; Pothole/Incident snaps move through Reported → Acknowledged → Fixed, with a Then-vs-Now compare slider when a place is snapped again
- **Trust rider cards, SOS mesh, offline packs, deep links:** flip-cards show lane/post/snap trust stats; SOS broadcasts to connected nearby riders; Settings can cache an offline tile pack around you; `?snap=` and `?bus=` links open exactly that snap or bus follow

### 🤖 RAGina · Hyderabad AI guide
- Curated **Hyderabad knowledge engine** in the browser: L&T Metro Red/Blue/Green lines, every station, interchanges (Ameerpet, JBS Parade Ground, MG Bus Station), TGSRTC hubs, RGIA airport options, area-to-station mapping and food streets
- Answers render as **generative UI cards**: real tables, option rows, source notes and **clickable markdown/live links** (metro map, TGSRTC, Google Maps traffic/transit/driving, airport, biryani searches)
- Keyless **OSRM** public routing for approximate drive time/distance and **OpenStreetMap Nominatim** fallback
- Quick prompts for popular routes with a **More detail**, **Copy** and **Open map** action on every answer
- Falls back gracefully to a Hyderabad-only remote guide (no API key) when a question is outside the local engine — never blank, never off-topic

### 📸 Snaps, presence & rider tools
- **Snap Map photo pins** – upload from your gallery, pin at your GPS position
- **Marauder footprints** – see connected riders move in real time
- **Ghost Mode** – stay invisible while still seeing everyone else
- **Live fare meter** – distance, timer, ₹/km rate and a direct `upi://pay` link
- **One-tap SOS** – dial 112 and share your live location with your emergency contact
- **Notifications & progress bars** – uploads, posts and transfers show live progress
- **Arabic-style avatar menu, splash screen, dark/light theme** and safe-area aware mobile header

## 📱 Installable PWA

GullyRadar is a full Progressive Web App:

- `manifest.webmanifest` with app name, theme, shortcuts (`AI`, `Lanes`, `Hive`, `Chat`) and maskable icons in `icons/`
- `sw.js` service worker with an **offline app shell**, network-first pages (so new deploys appear immediately), CDN runtime caching, and bypass for live APIs, map tiles and `data/db.yml`
- **Install** action in the avatar menu and Settings → *Install App & Offline PWA*
- Android Chrome: **⋮ → Add to Home screen / Install app** (or the in-app Install button)
- iPhone Safari: **Share → Add to Home Screen**
- Desktop: install icon in the address bar

## 📖 How to use GullyRadar

1. **Open the app** at [suryasticsai.github.io/GullyRadar](https://suryasticsai.github.io/GullyRadar/) and allow location. If you block it, tap the pin button on the map and choose your spot.
2. **Create a rider account.** Sign up with a handle, PIN and your **vehicle registration number** (e.g. `TS 09 AB 1234`). That number is your public open chat ID. No phone, no OTP, no API key.
3. **Explore the map.** Drag with one finger, pinch to zoom, twist with two fingers to rotate 360°, or use the floating +/−, compass and Locate buttons. Panning away keeps your view where you left it — tap **Locate** to return to your logo pin. Use the chips to show live lanes, active TGSRTC buses, snaps or nearby places. Tap a pin for details.
4. **Track your bus.** Tap **🚌 Bus No.**, enter a route number such as `8` and press add. Matching buses are highlighted; a notification appears when one is nearby.
5. **Find or share a ride.** Open **Lanes**, then either **Track** a posted lane or tap **+ New Lane** to publish your own (seats, fare, time, notes, photo, tags). Your vehicle number appears as the lane's open chat ID.
6. **Chat by vehicle number.** Tap **Chat Host** on a lane, or open **Chat** and enter the rider's registration number. Your own number is shown on every message. Add the free open backend in Settings to receive messages while you were offline.
7. **Post to the Hive.** Tap **New Post**, write an update, add a photo (it is cropped square), pick a tag and an expiry, then publish. Like, comment, share or delete your own posts.
8. **Ask RAGina.** Tap the ⭐ icon (or **AI** in the bottom bar) for Hyderabad metro, TGSRTC bus, airport, route and food answers with tables and live links. Tap any link to open the source.
9. **Install & stay private.** Tap **Install app** in the avatar menu to add GullyRadar to your home screen, and toggle ghost mode whenever you want to disappear from the radar.

> 💡 Location and service workers need `localhost` or **HTTPS**. P2P chat works when both riders are online. Offline message delivery, cross-device Hive posts and Drive uploads need the optional keyless backend configured.

## 💬 Vehicle number open-ID chat

Traditional chat asks for a phone number and a paid OTP service. GullyRadar uses something every rider already has and is happy to show on their vehicle:

1. **Normalise** your registration: `TS 09 AB 1234` → `TS09AB1234` (uppercase A–Z / 0–9, max 16 chars).
2. **Derive a public PeerJS ID**: `gr-veh-TS09AB1234`. Anyone on the internet can open a WebRTC data connection to that ID while you're online — just like a phone number, but public and keyless.
3. **Connect**: enter the host's vehicle number (or tap **Chat Host** on a lane) and PeerJS connects to `gr-veh-<HOST>`. A small `hello` message exchanges your display name and vehicle number, so the thread shows `Name · TS09AB1234`.
4. **Send**: each message carries `fromVehicle` and `toVehicle`. The host sees who messaged and replies directly.
5. **Offline delivery (optional)**: when the keyless `Code.gs` Web App URL is set, `sendMessage` stores the message in a `Messages` sheet row keyed by `toVehicle`; the recipient polls `getMessages?vehicle=…&since=…` every 15 seconds and gets the message when they next open the app.

No phone numbers, no API keys, no server required for live P2P chat.

## 🤖 RAGina: accurate Hyderabad answers in generative UI

RAGina is grounded in a curated Hyderabad dataset bundled in `src/services/ragina/guide.js` (and mirrored in `Code.gs` as `HYDERABAD_GUIDE`):

- **Metro** – Red Line (Miyapur ↔ LB Nagar, 27 stations), Blue Line (Nagole ↔ Raidurg, 23 stations), Green Line (JBS Parade Ground ↔ Falaknuma, 15 stations) and the three interchanges.
- **Areas** – HITEC City, Madhapur, Gachibowli, Charminar, Secunderabad, Ameerpet, LB Nagar, Kukatpally, Banjara/Jubilee Hills, Tolichowki, Uppal, Alwal and more mapped to their nearest metro station.
- **Airport** – RGIA has no metro; RAGina gives TGSRTC Pushpak, metro + cab and cab options with official links.
- **Food** – area-specific biryani and street-food guidance with live Google Maps searches.
- **Questions it handles well**
  - “How to go from Ameerpet to HITEC City?”
  - “Nearest metro station to Charminar?”
  - “Which TGSRTC bus goes to Secunderabad?”
  - “Best way to reach RGIA airport from HITEC City?”
  - “Cheap biryani near Charminar?”
  - “Metro lines in Hyderabad” / “Where is Golconda Fort?”

Every answer is rendered as a card with real tables, clickable source chips and an *Open map* action that flies the map to the place mentioned.

## 🔓 Keyless open backend (Apps Script)

Photos in Hive, Lanes and profile are cropped square and uploaded to your own Google Drive through `apps-script/Code.gs`. The same free Web App relays vehicle-number chat, Hive posts and Lanes, exposes the Hyderabad guide, and answers RAGina `ask` queries through a keyless in-memory Hyderabad engine (no Sheet or Drive needed for `ask`). **There is no `API_KEY`, no `W2G_API_KEY`, and no secret anywhere.**

1. Create a Google Sheet (data) and optionally a Drive folder for photos.
2. Open [script.google.com](https://script.google.com) → create a project → paste [`apps-script/Code.gs`](apps-script/Code.gs) (or in the Sheet: **Extensions → Apps Script**).
3. Optional Script Properties: `SHEET_ID` (if not bound to the Sheet) and `DRIVE_FOLDER_ID` (if photos should go to a specific folder). Nothing else.
4. **Deploy → New deployment → Web app**, execute as **Me**, access **Anyone**. Copy the `/exec` URL.
5. In GullyRadar open the avatar menu → **Settings** → **Open Backend — Zero API Keys**, paste the URL and press **Save & Connect**. The URL is stored only on your device.

Sheets and headers are created automatically on the first request (`LiveLocations`, `POIs`, `Posts`, `RideRequests`, `Messages`, `Vehicles`). Without a backend, photos stay on your device and chat uses P2P only — the app still works.

### Backend endpoints (all keyless)

| Action | Type | Purpose |
| --- | --- | --- |
| `ping` / `health` | GET | Connectivity check / sheet health (no Sheet calls for `ping`) |
| `ask` | GET or POST | RAGina Hyderabad answers — `?action=ask&q=…` or `{ "action": "ask", "question": "…" }`; never throws, never needs a Sheet |
| `live` | GET | Recent live rider locations |
| `pois` / `posts` / `rides` / `lanes` | GET | Public map, Hive and ride feeds |
| `messages` | GET | `vehicle` + `since` → messages addressed to that vehicle |
| `vehicle` | GET | Look up a vehicle open ID |
| `directory` | GET | Registered vehicle open IDs |
| `guide` | GET | Hyderabad metro/links/food dataset for RAGina |
| `location` | POST | Share live position (ghost-aware) |
| `post_hive` / `post_lane` / `poi` | POST | Create a Hive post, lane or POI |
| `sendMessage` | POST | Relay a vehicle-to-vehicle message |
| `registerVehicle` | POST | Register an open vehicle ID + PeerJS ID |
| `uploadImage` | POST | Upload a square photo to Drive (no API key) |

## 🔐 Accounts & privacy

- Accounts are local to your device: a handle, a 4–6 digit PIN and your vehicle registration number in `localStorage`.
- Vehicle registration numbers are **public open IDs by design** — anyone who knows a plate can attempt to message it, just like a public handle. Don't use a plate you want to keep private.
- Chat, comments, lanes and Hive posting require a signed-in rider.
- This is a lightweight community login, **not** server-side authentication — don't reuse an important PIN.
- Ghost mode stops your location from being shared with peers.
- No API keys or paid secrets are stored in the app, the repo or the backend.

## 🏗️ Architecture

```mermaid
flowchart LR
  A[Rider browser<br/>React + Vite SPA + PWA] -->|Leaflet / OSM| B[OpenStreetMap tiles]
  A <-->|WebRTC / PeerJS<br/>gr-veh-VEHICLE| C[Other riders]
  A -->|square photo, no API key| D[Apps Script<br/>Code.gs]
  D --> E[Google Drive<br/>photo files]
  D --> F[Google Sheets<br/>messages, lanes, posts, vehicles]
  A --> G[data/db.yml<br/>public feed]
  A --> H[localStorage<br/>profile, posts, chat, offline]
  A --> I[Keyless open APIs<br/>OSRM · OSM · Hyderabad guide]
  A --> J[RAGina remote guide<br/>fallback + local engine]
```

- **Frontend:** React 19 + Vite 5 single-page app (`src/`), with Leaflet + leaflet-rotate loaded from CDN and PeerJS/js-yaml from npm. State lives in a small `useSyncExternalStore`-based store; the map is an imperative Leaflet controller subscribed to that store.
- **Build & deploy:** `vite build` emits `dist/`; GitHub Actions runs `npm ci && npm run build` and publishes `dist/` to GitHub Pages under `/GullyRadar/`.
- **PWA:** `public/manifest.webmanifest`, `public/sw.js`, `public/icons/` (192/512/maskable/apple), splash + install prompt handling.
- **P2P layer:** PeerJS WebRTC for `LOCATION` footprints, vehicle-ID chat, files, voice calls and Hive/Lane sync.
- **Local persistence:** `localStorage` for profile, posts, lanes, snaps, messages and settings.
- **Keyless open services:** OpenStreetMap, Nominatim, Overpass, OSRM public routing, Google Maps deep links, L&T Metro / TGSRTC / RGIA official links.
- **Optional backends:** keyless `apps-script/Code.gs` (Sheets + Drive relay) and `data/db.yml` via the GitHub-native backend workflow.

## 🛠️ Tech stack

![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=111)
![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white)
![WebRTC](https://img.shields.io/badge/WebRTC-333333?style=flat-square&logo=webrtc&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5a0fc8?style=flat-square&logo=pwa&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Apps%20Script-4285f4?style=flat-square&logo=google&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

## 📁 Project layout

```
index.html                  # Vite entry (CDN links for Leaflet, fonts, icons)
src/
  main.jsx / App.jsx        # React bootstrap + app shell
  boot.js                   # boot order: theme, PWA, peer, GPS, RTC, sync, RAGina
  app/                      # store, navigation, toasts/modals/notifications
  components/               # header, nav, map, lanes, hive, AI, near, chat, settings, modals
  services/                 # API, PeerJS, RTC buses, social, account, PWA, RAGina engine
  utils/                    # storage, models, vehicle, images, formatting
  styles/                   # split legacy theme/layout/map/views/modals CSS
public/
  manifest.webmanifest      # PWA manifest (shortcuts, theme, icons)
  sw.js                     # service worker (offline shell + runtime cache)
  icons/                    # generated PWA icons (192, 512, maskable, apple)
  gullyradar-logo.png       # brand logo
  data/db.yml               # GitHub-native public feed
apps-script/Code.gs         # optional keyless backend: Sheets + Drive relay
.github/workflows/          # Pages deploy (Vite build) + YAML backend
```

## 🚀 Local development

```bash
npm install
npm run dev        # http://localhost:5173/GullyRadar/
npm run build      # production bundle in dist/
npm run preview    # serve the production build locally
```

`npm run dev` / `npm run preview` use HTTPS or localhost, which is required for PWA service workers and geolocation. Deploying is a push to `main`: `.github/workflows/deploy.yml` installs dependencies, runs `npm run build`, and publishes `dist/` to GitHub Pages. Vite fingerprints JS/CSS so the service worker caches hashed assets at runtime; bump `VERSION` in `public/sw.js` whenever you change shell files or icons.

---

<p align="center"><strong>Built with ❤️ for Hyderabad.</strong><br/>
Zero API keys · Open IDs · Installable PWA · <a href="https://suryasticsai.github.io/GullyRadar/">Try it live</a></p>
