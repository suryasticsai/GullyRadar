import { useEffect, useState } from 'react';
import { useStore } from '../../app/store.js';
import { appsScriptUrl } from '../../services/api.js';
import {
  applyTheme, clearBackendSettings, clearLocalData, copyMyOpenId, downloadAreaPack, handleSettingsAuth, saveBackendSettings,
  saveProfile, saveProfilePhotoItem, setAutoFollow, setNotificationsEnabled, shareInviteLink,
  testBackendConnection, toggleGhostMode,
} from '../../services/account.js';
import { installPwa } from '../../services/pwa.js';
import { setMapTheme } from '../map/mapController.js';
import { myVehicle } from '../../utils/vehicle.js';
import { openRiderCard } from '../../services/social.js';
import Avatar from '../ui/Avatar.jsx';
import PhotoUploader from '../ui/PhotoUploader.jsx';
import SlideToSubmit from '../ui/SlideToSubmit.jsx';

export default function SettingsView({ active = true }) {
  const st = useStore();
  const p = st.profile || {};
  const [form, setForm] = useState({ name: '', vehicle: '', upi: '', sosPhone: '', bio: '', phone: '' });
  const [appsUrl, setAppsUrl] = useState('');
  const [savedUrl, setSavedUrl] = useState('');
  const [photoItems, setPhotoItems] = useState([]);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoReset, setPhotoReset] = useState(0);

  useEffect(() => {
    setForm({
      name: p.name || '',
      vehicle: p.vehicle || '',
      upi: p.upi || '',
      sosPhone: p.sosPhone || '',
      bio: p.bio || '',
      phone: p.phone || '',
    });
  }, [p.name, p.vehicle, p.upi, p.sosPhone, p.bio, p.phone]);

  useEffect(() => {
    const url = appsScriptUrl();
    setAppsUrl(url);
    setSavedUrl(url);
  }, [st.backend?.online]);

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const openId = myVehicle(p) || 'Not set';
  const b = st.backend || {};

  return (
    <section id="view-settings" className={`view-section${active ? ' active' : ''}`}>
      <div className="container-max">
        <div className="card">
          <div className="card-header">
            <h4><i className="bi bi-person-badge"></i> Account &amp; Rider Identity</h4>
            <button id="btn-settings-auth" className="btn-outline" onClick={handleSettingsAuth}>
              {st.authUser ? 'Sign Out' : 'Sign In / Sign Up'}
            </button>
          </div>
          <div className="card-body" style={{ display: 'grid', gap: '0.85rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>Display Name</label>
              <input type="text" id="set-name" className="form-input" placeholder="Your name" value={form.name} onChange={setField('name')} />
            </div>
            <div className="photo-settings-block">
              <div className="photo-settings-row">
                {p.photo ? <Avatar name={p.name} photo={p.photo} size="xl" /> : <Avatar name={p.name} size="xl" />}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>Rider Card / Profile Photo</label>
                  <PhotoUploader
                    items={photoItems}
                    onChange={setPhotoItems}
                    max={1}
                    square
                    inputId="set-photo-input"
                    previewId="set-photo-preview"
                    label="Upload rider photo"
                    hint="Drag to position · slide to zoom · rotate · cropped square"
                  />
                </div>
              </div>
              {photoItems.length > 0 && (
                <SlideToSubmit
                  id="settings-photo-slide"
                  label="Slide right to save photo"
                  busy={photoBusy}
                  resetKey={photoReset}
                  onSubmit={async () => {
                    if (photoBusy) return;
                    setPhotoBusy(true);
                    const ok = await saveProfilePhotoItem(photoItems[0]);
                    setPhotoBusy(false);
                    setPhotoReset((k) => k + 1);
                    if (ok) setPhotoItems([]);
                  }}
                />
              )}
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>Vehicle Registration Number (Open Chat ID)</label>
              <input type="text" id="set-vehicle" className="form-input" placeholder="e.g. TS09AB1234" autoCapitalize="characters" value={form.vehicle} onChange={setField('vehicle')} />
              <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: 4 }}>
                This plate becomes your public chat ID — ride hosts are messaged by their vehicle number. No phone number or API key needed.
              </div>
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>UPI ID (Optional, for zero-commission ride settlement)</label>
              <input type="text" id="set-upi" className="form-input" placeholder="e.g. rider@upi" value={form.upi} onChange={setField('upi')} />
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>Emergency Contact (Optional, for SOS)</label>
              <input type="tel" id="set-sos-phone" className="form-input" placeholder="e.g. +919876543210" value={form.sosPhone} onChange={setField('sosPhone')} />
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>Bio (shown on your rider card)</label>
              <input type="text" id="set-bio" className="form-input" placeholder="e.g. Daily commuter, Madhapur → Secunderabad" maxLength={120} value={form.bio} onChange={setField('bio')} />
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>Phone (Optional, for peer contact)</label>
              <input type="tel" id="set-phone" className="form-input" placeholder="e.g. +919876543210" value={form.phone} onChange={setField('phone')} />
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn-primary-grad" onClick={() => saveProfile(form)}>Save Profile</button>
              <button className="btn-outline" onClick={() => openRiderCard(p.name, p.photo)}><i className="bi bi-person-vcard"></i> My Rider Card</button>
              <button className="btn-outline" onClick={() => copyMyOpenId()}><i className="bi bi-clipboard"></i> Copy Open ID</button>
              <button className="btn-outline" onClick={() => shareInviteLink()}><i className="bi bi-link-45deg"></i> Share Invite Link</button>
            </div>
            <div className="open-id-bar" style={{ marginBottom: 0 }}>
              <i className="bi bi-broadcast-pin" style={{ color: 'var(--primary)' }}></i>
              <span>Your public vehicle open ID</span>
              <span className="open-id-pill" id="settings-open-id-pill">{openId}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h4><i className="bi bi-sliders"></i> Map &amp; Privacy</h4></div>
          <div className="card-body" style={{ display: 'grid', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>App Theme</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Light, dark, or animated deep-space starfield</div>
              </div>
              <select id="set-theme" className="form-input" style={{ width: 'auto' }} value={st.theme} onChange={(e) => applyTheme(e.target.value)}>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="space">Space ✦</option>
              </select>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Map Style</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Free OpenStreetMap, Dark, Satellite, or Terrain</div>
              </div>
              <select id="set-map-style" className="form-input" style={{ width: 'auto' }} value={st.mapTheme} onChange={(e) => setMapTheme(e.target.value)}>
                <option value="bright">Bright (OSM)</option>
                <option value="dark">Dark (OSM)</option>
                <option value="satellite">Satellite (Esri)</option>
                <option value="terrain">Terrain (Topo)</option>
              </select>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Offline Area Pack</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Cache map tiles + feed around you for no-network gullies</div>
              </div>
              <button type="button" className="btn-outline" onClick={(e) => downloadAreaPack({ x: e.clientX, y: e.clientY })}>
                <i className="bi bi-download"></i> Download
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Ghost Mode</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Hide your live GPS coordinates from peers</div>
              </div>
              <input type="checkbox" id="set-ghost" checked={!!st.ghost} onChange={(e) => toggleGhostMode(e.target.checked)} style={{ width: 20, height: 20 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Notifications</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Activity in the bell menu</div>
              </div>
              <input type="checkbox" checked={st.notificationsEnabled !== false} onChange={(e) => setNotificationsEnabled(e.target.checked)} style={{ width: 20, height: 20 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Follow my position</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Keep the map centred while moving</div>
              </div>
              <input type="checkbox" checked={!!st.autoFollow} onChange={(e) => setAutoFollow(e.target.checked, true)} style={{ width: 20, height: 20 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Reset Local Data</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Clear cached lanes, posts, and chat history on this device</div>
              </div>
              <button className="btn-outline" style={{ color: 'var(--danger)', borderColor: 'rgba(239,68,68,0.35)' }} onClick={() => { if (window.confirm('Clear cached lanes, posts and chat history on this device?')) clearLocalData(); }}>Clear</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h4><i className="bi bi-cloud-arrow-up"></i> Open Backend — Zero API Keys</h4></div>
          <div className="card-body" style={{ display: 'grid', gap: '0.85rem' }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
              Photos are cropped square and uploaded to Google Drive through <code>apps-script/Code.gs</code>. The same keyless Web App also relays vehicle-number chat, Hive posts and Lanes when a rider is offline, and answers RAGina <code>ask</code> queries. There is <strong>no API key</strong> — just deploy the script and paste its Web App URL (stored only on this device). Without it, everything still works locally + P2P.
            </p>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>Open Apps Script Web App URL</label>
              <input
                type="url"
                id="set-apps-url"
                className="form-input"
                placeholder="https://script.google.com/macros/s/.../exec"
                value={appsUrl}
                onChange={(e) => setAppsUrl(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn-primary-grad" onClick={() => { if (saveBackendSettings(appsUrl)) setSavedUrl(appsUrl.trim()); }}><i className="bi bi-check2"></i> Save &amp; Connect</button>
              <button className="btn-outline" onClick={() => testBackendConnection(appsUrl)}><i className="bi bi-plug"></i> Test connection</button>
              <button className="btn-outline" onClick={() => { clearBackendSettings(); setAppsUrl(''); setSavedUrl(''); }}><i className="bi bi-x-circle"></i> Disconnect</button>
            </div>
            <div id="backend-test-status" style={{ fontSize: '0.78rem', color: b.online ? 'var(--success)' : 'var(--muted)' }}>
              {b.message || (savedUrl ? 'Configured — save or test to verify the connection.' : '')}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h4><i className="bi bi-phone"></i> Install App &amp; Offline PWA</h4></div>
          <div className="card-body" style={{ display: 'grid', gap: '0.85rem' }}>
            <div className="install-card">
              <div>
                <div className="install-title">GullyRadar works like a native app</div>
                <div className="install-sub">Install for full-screen access, home-screen icon, app shortcuts and an offline shell.</div>
              </div>
              <button className="btn-primary-grad" onClick={installPwa}><i className="bi bi-download"></i> Install</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.76rem', color: 'var(--muted)' }}>
              <span className={`online-dot${st.online === false ? ' offline' : ''}`} id="net-status-dot"></span>
              <span id="net-status-text">
                {st.online === false
                  ? 'Offline · cached GullyRadar shell active'
                  : 'Online · PWA ready · installable home-screen app with offline shell'}
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h4><i className="bi bi-info-circle"></i> About &amp; How to Use</h4></div>
          <div className="card-body credits-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img src="./gullyradar-logo.png" alt="GullyRadar" className="credits-logo" />
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>GullyRadar</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>See your gully, live · Hyderabad</div>
              </div>
            </div>
            <div style={{ fontSize: '0.82rem', lineHeight: 1.6, color: 'var(--muted)' }}>
              <strong style={{ color: 'var(--text)' }}>How to use</strong>
              <ol style={{ margin: '6px 0 0 18px', padding: 0 }}>
                <li>Allow location, or tap the pin button on the map to set your spot.</li>
                <li>Open <strong>Lanes</strong> to share or find a ride. The host&apos;s <strong>vehicle number is the open chat ID</strong>; passengers tap Chat and connect using their own registration number.</li>
                <li>Post updates and photos in the <strong>Hive</strong> – tap a photo to view it full size.</li>
                <li>Use <strong><i className="fa-solid fa-bus-simple"></i> Active RTC</strong> and add your bus number to track it.</li>
                <li>Ask <strong>RAGina</strong> for Hyderabad metro, TGSRTC bus, airport and food routes with live links.</li>
                <li>Tap <strong>Install</strong> above to add GullyRadar to your home screen.</li>
                <li>Turn on <strong>Ghost Mode</strong> above to stay invisible.</li>
              </ol>
            </div>
            <div style={{ fontSize: '0.82rem', lineHeight: 1.6, color: 'var(--muted)' }}>
              <strong style={{ color: 'var(--text)' }}>Made by</strong> Sai Varakala
              <div className="credits-links" style={{ marginTop: 8 }}>
                <a className="btn-outline" href="https://github.com/suryasticsai" target="_blank" rel="noopener"><i className="bi bi-github"></i> @suryasticsai</a>
                <a className="btn-outline" href="https://github.com/suryasticsai/GullyRadar" target="_blank" rel="noopener"><i className="bi bi-folder2-open"></i> GullyRadar</a>
                <a className="btn-primary-grad" href="https://github.com/suryasticsai/GullyRadar" target="_blank" rel="noopener" style={{ textDecoration: 'none' }}><i className="bi bi-star-fill"></i> Star on GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
