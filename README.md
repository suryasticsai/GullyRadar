<p align="center">
  <img src="gullyradar-logo.png" alt="GullyRadar logo" width="120" />
</p>

<h1 align="center">GullyRadar</h1>

<p align="center"><strong>See your gully, live.</strong><br/>
A community-powered map for Hyderabad: live riders, buses, rides, photos and a local social Hive.</p>

<p align="center">
  <a href="https://suryasticsai.github.io/GullyRadar/">Live app</a> ·
  <a href="https://github.com/suryasticsai/GullyRadar">GitHub repo</a>
</p>

---

## ✨ Features

- **🗺️ Live community map (Hyderabad):** OpenStreetMap, dark, satellite and terrain layers, place search, OSRM route tracking and a graceful GPS fallback.
- **🚌 Active RTC buses + bus-number tracker:** Real-time TGSRTC bus pins (active buses only, no sleeping ones). Add numbers like **8**, **8A** or **216** and matching buses get a golden highlight.
- **📸 Snap Map photo pins:** Upload a photo from your gallery (no forced camera), pin it at your live location and view it full-size.
- **👣 Live peer footprints + Ghost Mode:** Share your position over WebRTC, or go invisible while still seeing everyone else.
- **🐝 Hive social board:** Posts with photos, tags, likes, comments, sharing, expiry, anonymous posts and delete controls for the author. Photos are cropped square, uploaded to Google Drive through `apps-script/Code.gs` and opened full-size when tapped.
- **🛣️ Community Lanes:** Post a ride with seats, fare, time, notes, photo and tags (AC, ladies only, parcel, pets) – or cross-post it to the Hive.
- **🪪 Rider profiles:** Profile photo, bio, phone, vehicle, UPI and emergency contact, shown on rider cards everywhere.
- **💬 Chat for registered riders:** Sign in to use Peer Chat. Pick an individual peer or the public room, send text and chunked files, or start a voice call.
- **🧠 Ask RAGina:** Hyderabad commute assistant that renders answers (including tables) as clean HTML. Text only – no voice.
- **⏱️ Live fare meter + UPI:** Distance, timer, adjustable ₹/km rate and a direct `upi://pay` link.
- **🆘 One-tap SOS:** Dial 112 and share your live coordinates with your emergency contact.
- **📍 Nearby essentials:** Fuel, ATMs, pharmacies, bus stations and auto stands from OpenStreetMap.
- **🔔 Notifications & progress:** A notification centre plus progress toasts for photo uploads, file transfers and posts.

## 🚀 Run it

The whole frontend is a single `index.html` – no build step.

```bash
# any static server works
python3 -m http.server 8080
# then open http://localhost:8080
```

GPS needs `localhost` or HTTPS. The production site is deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## 📸 Photo uploads → Google Drive

1. Create a Google Sheet (for the backend data) and a Drive folder for photos (optional).
2. Open [script.google.com](https://script.google.com), paste `apps-script/Code.gs` into a project.
3. Add script properties: `API_KEY`, `SHEET_ID`, optional `DRIVE_FOLDER_ID`, optional `W2G_API_KEY`.
4. Deploy as a **Web app** (execute as *Me*, access *Anyone*) and copy the URL.
5. In the app: **Settings → Photo Uploads & Backend**, paste the Web App URL and API key, then tap **Test connection**.

Photos are centre-cropped to a square before upload. Without a configured backend they stay on the device (stored locally) – the app still works.

## 💬 Accounts & chat

- Accounts are local to the device: a handle + 4–6 digit PIN, stored in `localStorage`.
- Peer Chat, comments, lanes and Hive posting require a signed-in rider.
- This is a lightweight community login, **not** server-side authentication – don't reuse an important password.

## 🧩 Architecture

- **Frontend:** self-contained `index.html` (vanilla JS + Leaflet + PeerJS), deployed straight to GitHub Pages.
- **P2P layer:** PeerJS WebRTC for `LOCATION` footprints, chat, files and Hive/Lane sync.
- **Local persistence:** `localStorage` for profile, posts, lanes, snaps, messages and settings.
- **Optional backends:**
  - `apps-script/Code.gs` – Google Apps Script + Sheets + Drive photo uploads + w2g.tv rooms.
  - `data/db.yml` + `.github/workflows/backend.yml` – GitHub-native YAML feed.

## 🛠️ Tech

Leaflet · PeerJS (WebRTC) · Bootstrap Icons · OpenStreetMap · Esri/OpenTopoMap tiles · Google Apps Script · GitHub Pages

## 📁 Project layout

```
index.html                 # the whole app
gullyradar-logo.png        # brand logo
apps-script/Code.gs        # optional backend (Sheets + Drive + w2g)
data/db.yml                # GitHub-native public feed
.github/workflows/         # Pages deploy + YAML backend
```

## 🙏 Credits

Made with ❤️ in Hyderabad by **Sai Varakala** – [@suryasticsai](https://github.com/suryasticsai).

If GullyRadar is useful to you, please ⭐ **star the repo** – it genuinely helps:
**[github.com/suryasticsai/GullyRadar](https://github.com/suryasticsai/GullyRadar)**

## 📄 License

No license file yet – all rights reserved until one is added.
