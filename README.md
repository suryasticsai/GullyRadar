# GullyRadar 🗺️

**A live, community-powered map that reveals the pulse of your neighbourhood — and the people in it.**

> Inspired by the Marauder's Map: every street, every corner, every rider, and every live snap — visible in real time on GitHub Pages.

## ✨ Core Features

- **🗺️ Live Community Map (Hyderabad):** Free OpenStreetMap, Dark, Satellite, and Terrain layers with Nominatim place search, OSRM live route tracking, and graceful GPS fallback.
- **🚌 Active-Only RTC Buses (`MetrePi` TGSRTC):** Real-time bearing-rotated bus pins in Hyderabad (`fix_age_s <= 300`, sleeping/parked buses filtered out) with crowd-sourced `Seats / Busy / Full` occupancy voting.
- **📸 Snap Map Public Photo Pins:** Capture or upload compressed photos pinned to your live GPS location (Traffic, Pothole, Event, Incident, Market, Live Footage / Watch2Gether) — shown as glowing photo thumbnails on the map and synced over PeerJS.
- **👣 Marauder's Map Live Peer Footprints & Ghost Mode:** Share your live `LOCATION` footprint with connected peers over WebRTC, or toggle **Ghost Mode** in Settings to stay invisible while watching.
- **⏱️ Live Fare Meter & Direct UPI Pay:** Real-time `km`, elapsed timer, adjustable `₹/km` rate, and zero-commission `upi://pay` deep link.
- **💬 Peer Chat, WebRTC Voice Calls & 16 KB Chunked File Sharing (`Sandesai`):** Direct PeerJS chat, incoming/outgoing voice calls (`peer.call`), voice-to-text (`SpeechRecognition`), shareable `?join=` invite links, and **RAGina AI** Hyderabad commute assistant.
- **🆘 One-Tap Emergency SOS:** Instant `112` dialer + live GPS coordinates share/SMS alert.
- **📍 Nearby Gully Essentials:** OpenStreetMap Overpass scan for nearby Fuel, ATMs, Pharmacies, Bus Stations, and Auto/Taxi stands.

## 🏗️ Architecture

- **Frontend:** Self-contained `index.html` deployed directly to GitHub Pages via `.github/workflows/deploy.yml`.
- **Real-time P2P Layer:** PeerJS WebRTC (`LOCATION`, `gr-sync-snap`, `gr-sync-lane`, `sandesai-file-*`, voice calls).
- **Optional Persistence:** `data/db.yml` + `.github/workflows/backend.yml` and `apps-script/Code.gs` (Google Apps Script + Sheets + `w2g.tv` Watch2Gether room creation).
