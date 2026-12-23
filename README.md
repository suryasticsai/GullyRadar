<p align="center">
  <img src="gullyradar-logo.png" alt="GullyRadar logo" width="150" />
</p>

<h1 align="center">GullyRadar</h1>

<p align="center"><strong>See your gully, live.</strong><br/>
A community-powered map for Hyderabad: live riders, buses, rides, photos and a local social Hive.</p>

<p align="center">
  <a href="https://suryasticsai.github.io/GullyRadar/"><img src="https://img.shields.io/badge/LIVE-suryasticsai.github.io%2FGullyRadar-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live app" /></a>
  <a href="https://github.com/suryasticsai/GullyRadar/stargazers"><img src="https://img.shields.io/github/stars/suryasticsai/GullyRadar?style=for-the-badge&color=f59e0b&label=STARS" alt="Stars" /></a>
  <a href="https://github.com/suryasticsai/GullyRadar/actions/workflows/deploy.yml"><img src="https://github.com/suryasticsai/GullyRadar/actions/workflows/deploy.yml/badge.svg" alt="Deploy status" /></a>
  <a href="https://github.com/suryasticsai/GullyRadar/commits/main"><img src="https://img.shields.io/github/last-commit/suryasticsai/GullyRadar?style=for-the-badge&color=06b6d4" alt="Last commit" /></a>
  <img src="https://img.shields.io/badge/Hyderabad-India-ef4444?style=for-the-badge&logo=googlemaps&logoColor=white" alt="Hyderabad" />
  <img src="https://img.shields.io/badge/Made%20with-HTML%20%26%20JS-f59e0b?style=for-the-badge" alt="Made with HTML and JS" />
</p>

<p align="center">
  <a href="https://suryasticsai.github.io/GullyRadar/"><strong>🚀 Open the live app</strong></a> ·
  <a href="#-how-to-use-gullyradar">📖 How to use</a> ·
  <a href="https://github.com/suryasticsai/GullyRadar/issues">🐞 Report a bug</a>
</p>

---

## 🌆 What is GullyRadar?

GullyRadar is a hyperlocal community radar: open it and you see your street, the riders around you, the buses moving nearby, open rides, photo snaps and a social board for your neighbourhood. It works as a single static `index.html` on GitHub Pages, with optional peer-to-peer and backend sync.

> Inspired by the Marauder's Map: every street, every corner, every rider, and every live snap.

## ✨ Feature tour

### 🗺️ Map & discovery
| Feature | What it does |
| --- | --- |
| **Pulse Map** | OpenStreetMap, dark, satellite and terrain layers, with place search |
| **You on the map** | Pulsing position dot, accuracy circle, recenter, optional follow mode |
| **Graceful GPS fallback** | Still usable when location is blocked – tap the map to set your spot |
| **Route tracking** | Draws an OSRM driving route to any lane, bus, snap or search result |
| **Nearby essentials** | Fuel, ATMs, pharmacies, bus stations and auto stands around you |

### 🚌 Buses & rides
| Feature | What it does |
| --- | --- |
| **Active RTC buses** | Live TGSRTC bus pins, active buses only (no sleeping/parked ones) |
| **Track a bus number** | Add numbers like **8**, **8A**, **216** – matching buses get a golden ★ highlight |
| **Occupancy voting** | Riders mark a bus as *Seats*, *Busy* or *Full* |
| **Community Lanes** | Post a ride with seats, fare, time, notes, tags and a photo |
| **Lane → Hive** | Cross-post a lane to the Hive in one tap |

### 🐝 Hive social board
- Posts with **photos**, tags and optional expiry
- **Likes**, **comments**, **share** and **delete** (for the author)
- **Anonymous** posting and “attach my location”
- Photos are **centre-cropped square**, uploaded to **Google Drive** through `apps-script/Code.gs`, and open full-size when tapped
- Rider avatars and profile cards everywhere

### 📸 Snaps & live presence
- **Snap Map photo pins** – upload from your gallery, pin at your GPS position
- **Marauder footprints** – see connected riders move in real time
- **Ghost Mode** – stay invisible while still seeing everyone else

### 💬 Chat, AI & rider tools
- **Peer Chat** – for registered riders, public room or **individual** peer chat, file sharing and voice calls
- **RAGina AI** – a full-screen Hyderabad guide with rich answer cards, real HTML tables and quick prompts. Text only, no voice.
- **Live fare meter** – distance, timer, ₹/km rate and a direct `upi://pay` link
- **One-tap SOS** – dial 112 and share your live location with your emergency contact
- **Notifications & progress bars** – uploads, posts and transfers show live progress

## 📖 How to use GullyRadar

1. **Open the app** at [suryasticsai.github.io/GullyRadar](https://suryasticsai.github.io/GullyRadar/) and allow location. If you block it, tap the pin button on the map and choose your spot.
2. **Explore the map.** Use the chips to show live lanes, active RTC buses, snaps or nearby places. Tap a pin for details.
3. **Track your bus.** Tap **🚌 Bus No.**, enter a route number such as `8` and press add. Matching buses are highlighted; a notification appears when one is nearby.
4. **Find or share a ride.** Open **Lanes**, then either **Track** a posted lane or tap **+ New Lane** to publish your own (seats, fare, time, notes, photo, tags). Passengers can tap **Chat** on your lane to reach you.
5. **Post to the Hive.** Tap **New Post**, write an update, add a photo (it is cropped square), pick a tag and an expiry, then publish. Like, comment, share or delete your own posts.
6. **Chat one-to-one.** Sign in first, open **Chat**, connect to a rider's Peer ID (or arrive from a lane's Chat button) and pick them in the “who to message” selector. Send text, files or start a voice call.
7. **Ask RAGina.** Tap the ⭐ icon (or **AI** in the bottom bar) for Hyderabad routes, metro, buses and food tips rendered as cards and tables.
8. **Stay private.** Toggle ghost mode from the avatar menu or Settings whenever you want to disappear from the radar.

> 💡 Location needs `localhost` or **HTTPS**. Peer chat needs both riders online and connected. The Hive and Drive uploads need the optional backend configured.

## 📸 Photo uploads → Google Drive

Photos in the Hive, Lanes and profile are cropped square and sent to your Google Drive through `apps-script/Code.gs`.

1. Create a Google Sheet (data) and optionally a Drive folder for photos.
2. Open [script.google.com](https://script.google.com) and paste [`apps-script/Code.gs`](apps-script/Code.gs) into a project.
3. Add script properties: `API_KEY`, `SHEET_ID`, optional `DRIVE_FOLDER_ID`, optional `W2G_API_KEY`.
4. **Deploy → New deployment → Web app** (execute as *Me*, access *Anyone*) and copy the URL.
5. In GullyRadar open the avatar menu → **Settings** → *Photo Uploads & Backend*, paste the Web App URL and API key, then **Test connection**.

Without a backend, photos stay on your device and the app still works.

## 🔐 Accounts & privacy

- Accounts are local to your device: a handle and a 4–6 digit PIN in `localStorage`.
- Chat, comments, lanes and Hive posting require a signed-in rider.
- This is a lightweight community login, **not** server-side authentication – don't reuse an important password.
- Ghost mode stops your location from being shared with peers.
- Peer IDs are random and not tied to a real identity.

## 🏗️ Architecture

```mermaid
flowchart LR
  A[Rider browser<br/>index.html] -->|Leaflet| B[OpenStreetMap tiles]
  A <-->|WebRTC / PeerJS| C[Other riders]
  A -->|square photo + API key| D[Apps Script<br/>Code.gs]
  D --> E[Google Drive<br/>photo files]
  D --> F[Google Sheets<br/>lanes, posts, locations]
  A --> G[data/db.yml<br/>public feed]
  A --> H[localStorage<br/>profile, posts, chat]
```

- **Frontend:** self-contained `index.html` (vanilla JS + Leaflet + PeerJS), deployed straight to GitHub Pages.
- **P2P layer:** PeerJS WebRTC for `LOCATION` footprints, chat, files and Hive/Lane sync.
- **Local persistence:** `localStorage` for profile, posts, lanes, snaps, messages and settings.
- **Optional backends:** `apps-script/Code.gs` (Sheets + Drive + w2g.tv) and `data/db.yml` via the GitHub-native backend workflow.

## 🛠️ Tech stack

![HTML](https://img.shields.io/badge/HTML5-e34f26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=111)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white)
![WebRTC](https://img.shields.io/badge/WebRTC-333333?style=flat-square&logo=webrtc&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Apps%20Script-4285f4?style=flat-square&logo=google&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

## 📁 Project layout

```
index.html                 # the whole app
gullyradar-logo.png        # brand logo
apps-script/Code.gs        # optional backend: Sheets + Drive uploads + w2g
data/db.yml                # GitHub-native public feed
.github/workflows/         # Pages deploy + YAML backend
```

## 🚀 Run locally

```bash
git clone https://github.com/suryasticsai/GullyRadar.git
cd GullyRadar
python3 -m http.server 8080
# open http://localhost:8080
```

Every push to `main` deploys the site through GitHub Actions.

## 🗺️ Roadmap

- [ ] Server-side accounts instead of device-local PINs
- [ ] Group chat channels per neighbourhood
- [ ] Saved places and offline tiles
- [ ] Richer RAGina generative UI (route timelines, fare cards)
- [ ] Automated tests for the map and social flows

## 🙏 Credits

Made with ❤️ in Hyderabad by **Sai Varakala** – [@suryasticsai](https://github.com/suryasticsai).

<p align="center">
  <a href="https://github.com/suryasticsai/GullyRadar">
    <img src="https://img.shields.io/badge/⭐%20Star%20GullyRadar-on%20GitHub-f59e0b?style=for-the-badge" alt="Star GullyRadar on GitHub" />
  </a>
</p>

If GullyRadar is useful to you, please **star the repo** – it genuinely helps.

## 📄 License

No license file yet – all rights reserved until one is added.
