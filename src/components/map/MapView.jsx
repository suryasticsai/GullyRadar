import { useEffect, useRef, useState } from 'react';
import { store, useStore } from '../../app/store.js';
import { openModal, showToast } from '../../app/ui.js';
import { requestGPS } from '../../services/location.js';
import { toggleRtcBuses } from '../../services/rtc.js';
import { toggleMeter, adjustMeterRate, startStopMeter, payCurrentMeterUpi, meterFare, meterClock } from '../../services/meter.js';
import {
  initMap, destroyMap, getMap, clearNearbyPois, loadNearbyPois, cycleMapTheme, enableTapPinMode,
  refreshMapAll, recenterMap, mapZoomIn, mapZoomOut, rotateMapBy, resetMapRotation, flyTo,
  stopTracking, setMapFilter, toggleSnaps, focusLiveTrack, stopLiveTrack,
} from './mapController.js';
import { openSnapComposer } from '../../services/social.js';
import { compassLabel, fmtDist, haversineM, isValidLatLng } from '../../utils/format.js';

function LiveBusHud({ st }) {
  const lt = st.liveTrack;
  if (!lt) return null;
  const buses = Array.isArray(st.rtcBuses) ? st.rtcBuses : [];
  const bus = buses.find((b) => (lt.bus && b.bus === lt.bus) || (lt.route && String(b.route) === String(lt.route)))
    || { route: lt.route, bus: lt.bus, lat: lt.lat, lon: lt.lon, bearing: lt.bearing, speed_kmh: lt.speed_kmh, fix_age_s: lt.fix_age_s, status: lt.status };
  const dist = haversineM(st.coords.lat, st.coords.lng, Number(bus.lat), Number(bus.lon));
  const bearing = Number(bus.bearing) || 0;
  const heading = `${compassLabel(bearing)} ${Math.round(bearing)}°`;
  const nextStop = bus.next_stop || bus.nextStop || bus.next_stop_name || bus.nextStopName || '';
  const statusTxt = String(bus.status || '').replace(/_/g, ' ').toLowerCase() || 'live GPS';
  return (
    <div id="live-bus-hud" className="track-hud live-bus-hud">
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
          <i className="fa-solid fa-bus-simple"></i> Following RTC {bus.route || lt.route || 'bus'}
          {bus.bus ? <span style={{ fontWeight: 500, color: 'var(--muted)' }}> · {bus.bus}</span> : null}
        </div>
        <div id="live-bus-meta" style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
          {fmtDist(dist)} away · heading {heading} · {Math.round(Number(bus.speed_kmh) || 0)} km/h · GPS {Math.round(Number(bus.fix_age_s) || 0)}s · {statusTxt}
        </div>
        <div id="live-bus-next-stop" style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 2 }}>
          <i className="bi bi-signpost-2"></i> Next stop: {nextStop || lt.next_stop_label || 'not provided by the live feed'}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
        <button className="btn-outline" onClick={() => focusLiveTrack(true)} title="Centre map on this bus"><i className="bi bi-crosshair"></i></button>
        <button className="btn-outline" onClick={stopLiveTrack} title="Stop following bus"><i className="bi bi-x-lg"></i></button>
      </div>
    </div>
  );
}

export default function MapView({ active }) {
  const st = useStore();
  const mapRef = useRef(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const searchTimer = useRef(null);

  useEffect(() => {
    initMap(mapRef.current);
    return () => { /* keep map alive across tab switches; full teardown happens on page unload */ };
  }, []);

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => {
      const map = getMap();
      if (map) { try { map.invalidateSize(); map.__grRefreshTrack = true; } catch { /* ignore */ } }
    }, 140);
    return () => clearTimeout(t);
  }, [active]);

  useEffect(() => () => { if (searchTimer.current) clearTimeout(searchTimer.current); }, []);

  const runSearch = (value) => {
    setQuery(value);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    if (value.trim().length < 3) { setResults([]); setSearching(false); return; }
    setSearching(true);
    searchTimer.current = setTimeout(async () => {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(value.trim())}`);
        const items = await res.json();
        setResults(Array.isArray(items) ? items : []);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 350);
  };

  const selectPlace = (item) => {
    const lat = Number(item.lat), lon = Number(item.lon);
    if (isValidLatLng(lat, lon)) flyTo(lat, lon, 15);
    setResults([]);
    setQuery(String(item.display_name || '').split(',')[0]);
    showToast(String(item.display_name || '').split(',')[0]);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setSearching(false);
  };

  const onToggleNearby = async () => {
    const next = !store.getState().showNearbyPois;
    store.set({ showNearbyPois: next });
    if (!next) { clearNearbyPois(); return; }
    await loadNearbyPois();
  };

  const coords = st.coords;
  const bearing = st.mapUi?.bearing || 0;
  const northVisible = bearing > 0.5 && bearing < 359.5;
  const meter = st.meter || {};
  const track = st.track || { open: false };

  return (
    <section id="view-map" className={`view-section${active ? ' active' : ''}`}>
      <div id="map" ref={mapRef} />

      {/* Search + Filter Chips */}
      <div className="map-overlay-top">
        <div className="map-search-bar">
          <i className="bi bi-search" style={{ color: 'var(--muted)' }}></i>
          <input
            type="text"
            id="map-search-input"
            placeholder="Search places, streets, landmarks..."
            autoComplete="off"
            value={query}
            onChange={(e) => runSearch(e.target.value)}
          />
          {query && (
            <button id="map-search-clear" onClick={clearSearch} style={{ border: 'none', background: 'none', color: 'var(--muted)', cursor: 'pointer' }} aria-label="Clear search">
              <i className="bi bi-x-lg"></i>
            </button>
          )}
        </div>
        {results.length > 0 && (
          <div id="map-search-results" className="map-search-results">
            {results.map((it, i) => (
              <div key={`${it.place_id || i}`} className="search-result-item" onClick={() => selectPlace(it)}>
                <i className="bi bi-geo-alt text-primary"></i>
                <span>{it.display_name}</span>
              </div>
            ))}
          </div>
        )}
        {searching && <div className="map-search-results" style={{ padding: '8px 12px', fontSize: '0.78rem', color: 'var(--muted)' }}>Searching…</div>}

        <div className="map-chips">
          <button className={`map-chip${st.filter === 'live' ? ' active' : ''}`} onClick={() => setMapFilter('live')}>
            <i className="fa-solid fa-bolt"></i>Live now
          </button>
          <button className={`map-chip${st.showRtcBuses ? ' active' : ''}`} id="chip-rtc" onClick={() => toggleRtcBuses()}>
            <i className="fa-solid fa-bus-simple"></i>Active RTC
          </button>
          <button className="map-chip" id="chip-busno" onClick={() => openModal('bus')}>
            <i className="fa-solid fa-bus"></i>Bus No.
          </button>
          <button className={`map-chip${st.showSnaps ? ' active' : ''}`} id="chip-snaps" onClick={() => toggleSnaps()}>
            <i className="fa-solid fa-camera-retro"></i>Snaps
          </button>
          <button className={`map-chip${st.filter === 'all' ? ' active' : ''}`} onClick={() => setMapFilter('all')}>All lanes</button>
          <button className={`map-chip${st.filter === 'seats' ? ' active' : ''}`} onClick={() => setMapFilter('seats')}>Has seats</button>
          <button className={`map-chip${st.showNearbyPois ? ' active' : ''}`} id="chip-nearby" onClick={onToggleNearby}>
            <i className="fa-solid fa-location-dot"></i>Nearby
          </button>
        </div>
      </div>

      {/* Right Map Controls */}
      <div className="map-controls-right">
        <button className={`map-ctrl-btn${st.snapArm ? ' active' : ''}`} onClick={() => openSnapComposer()} title="Tap map to place your snap / Hive post" style={{ background: 'linear-gradient(135deg,#ec4899,#f59e0b)', color: '#fff', border: 'none' }}>
          <i className="bi bi-camera-fill"></i>
        </button>
        <button className={`map-ctrl-btn${st.showRtcBuses ? ' active' : ''}`} id="btn-rtc-buses" onClick={() => toggleRtcBuses()} title="Toggle Active RTC Buses (no sleeping buses)">
          <i className="bi bi-bus-front"></i>
        </button>
        <button className={`map-ctrl-btn${meter.open ? ' active' : ''}`} id="btn-meter" onClick={() => toggleMeter()} title="Live Fare Meter (₹/km)">
          <i className="bi bi-speedometer2"></i>
        </button>
        <button className="map-ctrl-btn" onClick={cycleMapTheme} title="Switch Map Style (OSM / Dark / Satellite / Terrain)">
          <i className="bi bi-layers"></i>
        </button>
        <button className={`map-ctrl-btn${st.snapArm ? ' active' : ''}`} onClick={() => openSnapComposer()} title="Drop an InstaSnap — tap the map, or long-press anywhere">
          <i className="bi bi-pin-map"></i>
        </button>
        <button className="map-ctrl-btn sos" onClick={() => openModal('sos')} title="SOS Emergency">
          <i className="bi bi-shield-exclamation"></i>
        </button>
        <button className="map-ctrl-btn" onClick={refreshMapAll} title="Refresh map & active buses">
          <i className="bi bi-arrow-clockwise"></i>
        </button>
      </div>

      {/* Bottom Dock */}
      <div className="map-dock" id="map-dock">
        {st.geoDenied && (
          <div id="geo-fallback-banner" className="geo-fallback-banner">
            <div>
              <strong style={{ display: 'block', color: 'var(--warning)' }}>Location Access Blocked</strong>
              <span style={{ color: 'var(--muted)' }}>Showing community area. Allow GPS, long-press the map to drop an InstaSnap, or set your spot manually.</span>
            </div>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              <button className="btn-outline" onClick={() => requestGPS(true)}>Retry</button>
              <button className="btn-outline" onClick={() => enableTapPinMode()} title="Tap the map once to set your location">Set my spot</button>
              <button className="btn-outline" onClick={() => store.set({ geoDenied: false })}>Dismiss</button>
            </div>
          </div>
        )}

        <div className="map-hud-stack">
          <LiveBusHud st={st} />
          {meter.open && (
            <div id="meter-hud" className="track-hud">
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  <i className="fa-solid fa-stopwatch"></i> Live Meter: <span id="meter-fare">₹{meterFare(meter)}</span>
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--muted)' }} id="meter-meta">
                  {Number(meter.km || 0).toFixed(2)} km · {meterClock(meter.secs)} · ₹{meter.rate || 12}/km
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <button className="btn-outline" onClick={() => adjustMeterRate(-1)} title="Decrease ₹/km">−</button>
                <button className="btn-outline" onClick={() => adjustMeterRate(1)} title="Increase ₹/km">+</button>
                <button className="btn-primary-grad" id="meter-toggle-btn" onClick={startStopMeter}>{meter.running ? 'Stop' : 'Start'}</button>
                <button className="btn-outline" onClick={payCurrentMeterUpi} title="Pay via UPI"><i className="bi bi-qr-code"></i> UPI</button>
              </div>
            </div>
          )}

          {track.open && (
            <div id="track-hud" className="track-hud">
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }} id="track-title">{track.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }} id="track-meta">{track.meta}</div>
              </div>
              <button className="btn-outline" onClick={stopTracking}><i className="bi bi-x-lg"></i> Stop</button>
            </div>
          )}
        </div>

        <div className="map-dock-row">
          <div className="map-coords-pill" id="coords-pill">
            {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)} · {(st.showRtcBuses ? `${(st.rtcBuses || []).length} active RTC` : String(st.userCoordsSource || 'HYDERABAD').toUpperCase())}
          </div>
          <div className="map-fab-bar" role="group" aria-label="Map controls">
            <button className={`map-fab map-fab-north${northVisible ? '' : ' hidden'}`} id="btn-north" onClick={resetMapRotation} title="Reset map to north">N</button>
            <button className="map-fab" id="btn-zoom-out" onClick={mapZoomOut} disabled={st.mapUi?.zoomOut === false} title="Zoom out" aria-label="Zoom out">
              <span className="zoom-glyph" aria-hidden="true">−</span>
            </button>
            <button className="map-fab" id="btn-zoom-in" onClick={mapZoomIn} disabled={st.mapUi?.zoomIn === false} title="Zoom in" aria-label="Zoom in">
              <span className="zoom-glyph" aria-hidden="true">+</span>
            </button>
            <button className={`map-fab${northVisible ? ' active' : ''}`} id="btn-rotate" onClick={() => rotateMapBy(90)} title={`Rotate map 90° · heading ${Math.round(bearing)}°`} aria-label="Rotate map">
              <i className="bi bi-compass" id="compass-needle" style={{ display: 'inline-block', transform: `rotate(${bearing}deg)`, transition: 'transform 0.25s ease' }}></i>
            </button>
            <button className={`map-fab map-fab-recenter${st.autoFollow ? ' following' : ''}`} id="btn-recenter" onClick={() => recenterMap(true)} title="Recenter on my location" aria-label="Recenter on my location">
              <i className="bi bi-crosshair"></i><span>Locate</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
