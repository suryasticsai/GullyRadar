import { useEffect, useState } from 'react';
import { store, useStore } from '../../app/store.js';
import { clearNotifications, closeModal, logEvent, openModal } from '../../app/ui.js';
import { switchTab } from '../../app/navigation.js';
import {
  applyTheme, openAuthModal, setAutoFollow, setNotificationsEnabled, submitAuth, toggleGhostMode,
} from '../../services/account.js';
import { addBusNumber, removeBusNumber, toggleRtcBuses } from '../../services/rtc.js';
import { submitMapSnap, submitNewLane, submitNewPost } from '../../services/social.js';
import { triggerInstallPrompt } from '../../services/pwa.js';
import { setMapTheme, trackCoords } from '../map/mapController.js';
import { compressSnapImage, cropSquareImage } from '../../utils/image.js';
import { fmtDist, haversineM } from '../../utils/format.js';
import Avatar from '../ui/Avatar.jsx';

function Shell({ title, icon, iconColor, maxWidth, onClose, children, headerStyle, boxClass = '', backdropClose = true }) {
  return (
    <div
      className="modal-backdrop open"
      onClick={(e) => { if (backdropClose && e.target === e.currentTarget) onClose(); }}
    >
      <div className={`modal-box${boxClass ? ' ' + boxClass : ''}`} style={maxWidth ? { maxWidth } : undefined}>
        {title && (
          <div className="card-header" style={headerStyle}>
            <h4>
              {icon && <i className={`bi ${icon}`} style={iconColor ? { color: iconColor } : undefined}></i>}
              {icon ? ' ' : ''}{title}
            </h4>
            <button className="btn-icon" onClick={onClose} aria-label="Close"><i className="bi bi-x-lg"></i></button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

function LaneModal({ onClose }) {
  const [route, setRoute] = useState('');
  const [vehicle, setVehicle] = useState('Car');
  const [seats, setSeats] = useState('2');
  const [time, setTime] = useState('Leaving now');
  const [fare, setFare] = useState('20');
  const [notes, setNotes] = useState('');
  const [ac, setAc] = useState(false);
  const [ladies, setLadies] = useState(false);
  const [parcel, setParcel] = useState(false);
  const [pets, setPets] = useState(false);
  const [toHive, setToHive] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);

  const onPhoto = async (e) => {
    const f = e.target.files?.[0];
    setFile(f || null);
    setPreview('');
    if (!f) return;
    try { setPreview(await cropSquareImage(f, 320, 0.78)); } catch { setPreview(''); }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const tags = [];
    if (ac) tags.push('AC');
    if (ladies) tags.push('Ladies only');
    if (parcel) tags.push('Parcel OK');
    if (pets) tags.push('Pets OK');
    setBusy(true);
    await submitNewLane({
      route: route.trim(), vehicle, seats: Number(seats), time: time.trim(),
      fare: Number(fare), notes: notes.trim(), tags, toHive,
    }, file);
    setBusy(false);
  };

  return (
    <Shell title="Post Community Lane" onClose={onClose}>
      <form className="card-body" style={{ display: 'grid', gap: '0.75rem' }} onSubmit={submit}>
        <input type="text" id="lane-route" className="form-input" placeholder="Route (e.g. Secunderabad → Gachibowli)" required value={route} onChange={(e) => setRoute(e.target.value)} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <select id="lane-vehicle" className="form-input" value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
            <option value="Car">Car</option>
            <option value="Bike / Scooter">Bike / Scooter</option>
            <option value="Auto">Auto</option>
            <option value="Bus / Shuttle">Bus / Shuttle</option>
            <option value="Walk / Run">Walk / Run</option>
          </select>
          <input type="number" id="lane-seats" className="form-input" placeholder="Seats" value={seats} min="1" max="40" required onChange={(e) => setSeats(e.target.value)} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <input type="text" id="lane-time" className="form-input" placeholder="Time (e.g. Now / 9:30 AM)" value={time} onChange={(e) => setTime(e.target.value)} />
          <input type="number" id="lane-fare" className="form-input" placeholder="Fare ₹ (0 = Free)" value={fare} min="0" onChange={(e) => setFare(e.target.value)} />
        </div>
        <textarea id="lane-notes" className="form-input" rows="2" placeholder="Notes: luggage, pickup point, contact… (optional)" value={notes} onChange={(e) => setNotes(e.target.value)}></textarea>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 16px', fontSize: '0.78rem', color: 'var(--muted)' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 5 }}><input type="checkbox" id="lane-ac" checked={ac} onChange={(e) => setAc(e.target.checked)} /> AC</label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 5 }}><input type="checkbox" id="lane-ladies" checked={ladies} onChange={(e) => setLadies(e.target.checked)} /> Ladies only</label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 5 }}><input type="checkbox" id="lane-parcel" checked={parcel} onChange={(e) => setParcel(e.target.checked)} /> Parcel OK</label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 5 }}><input type="checkbox" id="lane-pets" checked={pets} onChange={(e) => setPets(e.target.checked)} /> Pets OK</label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 5 }}><input type="checkbox" id="lane-to-hive" checked={toHive} onChange={(e) => setToHive(e.target.checked)} /> Also post to Hive</label>
        </div>
        <div>
          <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>Lane photo (optional, auto-cropped square)</label>
          <input type="file" id="lane-photo-input" accept="image/*" className="form-input" onChange={onPhoto} />
          <img id="lane-photo-preview" className={`media-preview${preview ? ' show' : ''}`} alt="Lane photo preview" src={preview || undefined} />
        </div>
        <button type="submit" className="btn-primary-grad" style={{ justifyContent: 'center', padding: '0.7rem' }} disabled={busy}>Publish Lane</button>
      </form>
    </Shell>
  );
}

function PostModal({ onClose }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tag, setTag] = useState('Community');
  const [expiry, setExpiry] = useState('0');
  const [allowComments, setAllowComments] = useState(true);
  const [attachLocation, setAttachLocation] = useState(true);
  const [anon, setAnon] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);

  const onPhoto = async (e) => {
    const f = e.target.files?.[0];
    setFile(f || null);
    setPreview('');
    if (!f) return;
    try { setPreview(await cropSquareImage(f, 320, 0.78)); } catch { setPreview(''); }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    await submitNewPost({
      title: title.trim(), body: body.trim(), tag, allowComments,
      attachLocation, anon, expiryHours: Number(expiry) || 0,
    }, file);
    setBusy(false);
  };

  return (
    <Shell title="Post to Hive" onClose={onClose}>
      <form className="card-body" style={{ display: 'grid', gap: '0.75rem' }} onSubmit={submit}>
        <input type="text" id="post-title" className="form-input" placeholder="Headline (e.g. Silk Board clear!)" required value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea id="post-body" className="form-input" rows="3" placeholder="Share an update with nearby commuters..." required value={body} onChange={(e) => setBody(e.target.value)}></textarea>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <select id="post-tag" className="form-input" value={tag} onChange={(e) => setTag(e.target.value)}>
            {['Community', 'Traffic', 'Meetup', 'Alert', 'Lost & Found', 'Market', 'Help'].map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <select id="post-expiry" className="form-input" value={expiry} onChange={(e) => setExpiry(e.target.value)}>
            <option value="0">Never expires</option>
            <option value="1">Expires in 1 hour</option>
            <option value="6">Expires in 6 hours</option>
            <option value="24">Expires in 24 hours</option>
          </select>
        </div>
        <div>
          <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}>Photo (optional, auto-cropped square)</label>
          <input type="file" id="post-photo-input" accept="image/*" className="form-input" onChange={onPhoto} />
          <img id="post-photo-preview" className={`media-preview${preview ? ' show' : ''}`} alt="Post photo preview" src={preview || undefined} />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 16px', fontSize: '0.78rem', color: 'var(--muted)' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 5 }}><input type="checkbox" id="post-allow-comments" checked={allowComments} onChange={(e) => setAllowComments(e.target.checked)} /> Allow comments</label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 5 }}><input type="checkbox" id="post-attach-location" checked={attachLocation} onChange={(e) => setAttachLocation(e.target.checked)} /> Attach my location</label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 5 }}><input type="checkbox" id="post-anon" checked={anon} onChange={(e) => setAnon(e.target.checked)} /> Post anonymously</label>
        </div>
        <button type="submit" className="btn-primary-grad" style={{ justifyContent: 'center', padding: '0.7rem' }} disabled={busy}>Publish Post</button>
      </form>
    </Shell>
  );
}

function AuthModal({ data, onClose }) {
  const [mode, setMode] = useState(data?.mode === 'signup' ? 'signup' : 'login');
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [pin, setPin] = useState('');

  const submit = (e) => {
    e.preventDefault();
    submitAuth({ mode, handle, pin, name, vehicle });
  };

  return (
    <Shell
      title={mode === 'signup' ? 'Create Rider Account' : 'Sign In to GullyRadar'}
      icon="bi-person-lock"
      iconColor="var(--primary)"
      onClose={onClose}
    >
      <div className="card-body" style={{ display: 'grid', gap: '0.85rem' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" id="tab-auth-login" className={mode === 'login' ? 'btn-primary-grad' : 'btn-outline'} style={{ flex: 1, justifyContent: 'center' }} onClick={() => setMode('login')}>Sign In</button>
          <button type="button" id="tab-auth-signup" className={mode === 'signup' ? 'btn-primary-grad' : 'btn-outline'} style={{ flex: 1, justifyContent: 'center' }} onClick={() => setMode('signup')}>Sign Up</button>
        </div>
        <form style={{ display: 'grid', gap: '0.75rem' }} onSubmit={submit}>
          {mode === 'signup' && (
            <input type="text" id="auth-name" className="form-input" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          )}
          <input type="text" id="auth-handle" className="form-input" placeholder="Phone or Username (e.g. surya)" required value={handle} onChange={(e) => setHandle(e.target.value)} />
          {mode === 'signup' && (
            <>
              <input type="text" id="auth-vehicle" className="form-input" placeholder="Vehicle Reg. No. (open chat ID) e.g. TS09AB1234" autoCapitalize="characters" value={vehicle} onChange={(e) => setVehicle(e.target.value)} />
              <div id="auth-vehicle-hint" style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: -6 }}>
                Your vehicle registration is your public open ID. Others can message you using this number, and you message hosts using theirs. No API key, no phone OTP.
              </div>
            </>
          )}
          <input type="password" id="auth-pin" className="form-input" placeholder="4-6 digit PIN" minLength={4} maxLength={6} required value={pin} onChange={(e) => setPin(e.target.value)} />
          <button type="submit" id="auth-submit-btn" className="btn-primary-grad" style={{ justifyContent: 'center', padding: '0.7rem' }}>
            {mode === 'signup' ? 'Create Account' : 'Sign In'}
          </button>
        </form>
      </div>
    </Shell>
  );
}

function PrefsModal({ onClose }) {
  const st = useStore();
  return (
    <Shell title="Preferences" icon="bi-gear" maxWidth={420} onClose={onClose}>
      <div className="card-body" style={{ display: 'grid', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div><div style={{ fontWeight: 600, fontSize: '0.86rem' }}>Theme</div><div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>Light or dark interface</div></div>
          <select id="pref-theme" className="form-input" style={{ width: 'auto' }} value={st.theme} onChange={(e) => applyTheme(e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div><div style={{ fontWeight: 600, fontSize: '0.86rem' }}>Map style</div><div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>Tiles for the pulse map</div></div>
          <select id="pref-map" className="form-input" style={{ width: 'auto' }} value={st.mapTheme} onChange={(e) => setMapTheme(e.target.value)}>
            <option value="bright">Bright</option>
            <option value="dark">Dark</option>
            <option value="satellite">Satellite</option>
            <option value="terrain">Terrain</option>
          </select>
        </div>
        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <div><div style={{ fontWeight: 600, fontSize: '0.86rem' }}>Ghost mode</div><div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>Hide your location from peers</div></div>
          <input type="checkbox" id="pref-ghost" style={{ width: 20, height: 20 }} checked={!!st.ghost} onChange={(e) => toggleGhostMode(e.target.checked)} />
        </label>
        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <div><div style={{ fontWeight: 600, fontSize: '0.86rem' }}>Notifications</div><div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>Activity in the bell menu</div></div>
          <input type="checkbox" id="pref-notif" style={{ width: 20, height: 20 }} checked={st.notificationsEnabled !== false} onChange={(e) => setNotificationsEnabled(e.target.checked)} />
        </label>
        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <div><div style={{ fontWeight: 600, fontSize: '0.86rem' }}>Follow my position</div><div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>Keep the map centred while moving</div></div>
          <input type="checkbox" id="pref-follow" style={{ width: 20, height: 20 }} checked={!!st.autoFollow} onChange={(e) => setAutoFollow(e.target.checked)} />
        </label>
      </div>
    </Shell>
  );
}

function SosModal({ onClose }) {
  const st = useStore();
  const alert = async () => {
    try { navigator.vibrate?.([80, 40, 80]); } catch { /* ignore */ }
    const link = `https://maps.google.com/?q=${Number(st.coords.lat).toFixed(5)},${Number(st.coords.lng).toFixed(5)}`;
    const msg = `GullyRadar SOS — I need help. My live location: ${link}`;
    if (st.profile.sosPhone) {
      window.location.href = `sms:${encodeURIComponent(st.profile.sosPhone)}?body=${encodeURIComponent(msg)}`;
    }
    if (navigator.share) {
      try { await navigator.share({ title: 'GullyRadar SOS', text: msg, url: link }); } catch { /* cancelled */ }
    } else {
      try { await navigator.clipboard?.writeText(msg); } catch { /* ignore */ }
    }
    logEvent(`SOS triggered at ${Number(st.coords.lat).toFixed(5)}, ${Number(st.coords.lng).toFixed(5)}`, 'error');
  };
  return (
    <Shell title="Emergency SOS" icon="bi-shield-exclamation" iconColor="var(--danger)" onClose={onClose} headerStyle={{ background: 'rgba(239,68,68,0.1)' }}>
      <div className="card-body" style={{ display: 'grid', gap: '0.85rem' }}>
        <p style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>Share your live GPS location immediately or call emergency services (112).</p>
        <a href="tel:112" className="btn-primary-grad" style={{ background: 'var(--danger)', justifyContent: 'center', padding: '0.8rem', textDecoration: 'none' }}>
          <i className="bi bi-telephone-fill"></i> Call 112 Now
        </a>
        <button className="btn-outline" style={{ justifyContent: 'center', padding: '0.7rem' }} onClick={alert}>
          <i className="bi bi-share-fill"></i> Share Live Location + Alert Contact
        </button>
      </div>
    </Shell>
  );
}

function SnapModal({ onClose }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [category, setCategory] = useState('Traffic');
  const [caption, setCaption] = useState('');
  const [w2gUrl, setW2gUrl] = useState('');
  const [busy, setBusy] = useState(false);

  const onPhoto = async (e) => {
    const f = e.target.files?.[0];
    setFile(f || null);
    setPreview('');
    if (!f) return;
    try { setPreview(await compressSnapImage(f)); } catch { setPreview(''); }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy || !file) return;
    setBusy(true);
    await submitMapSnap({ category, caption: caption.trim(), w2gUrl: w2gUrl.trim() }, file);
    setBusy(false);
  };

  return (
    <Shell title="Drop Public Snap on Map" icon="bi-camera-fill" iconColor="#ec4899" onClose={onClose}>
      <form className="card-body" style={{ display: 'grid', gap: '0.75rem' }} onSubmit={submit}>
        <p style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Pins your photo publicly at your live GPS location (like Snap Map) for nearby riders in Hyderabad.</p>
        <input type="file" id="snap-file-input" accept="image/*" className="form-input" onChange={onPhoto} required />
        <img id="snap-photo-preview" className={`media-preview${preview ? ' show' : ''}`} alt="Snap photo preview" src={preview || undefined} />
        <select id="snap-category" className="form-input" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Traffic">Traffic</option>
          <option value="Pothole">Pothole / Road</option>
          <option value="Event">Event / Meetup</option>
          <option value="Incident">Incident</option>
          <option value="Market">Market / Food</option>
          <option value="Footage">Live Footage</option>
        </select>
        <input type="text" id="snap-caption" className="form-input" placeholder="Short caption (e.g. Clear road at Madhapur)" maxLength={80} required value={caption} onChange={(e) => setCaption(e.target.value)} />
        <input type="url" id="snap-w2g" className="form-input" placeholder="Optional Watch2Gether / Live stream URL" value={w2gUrl} onChange={(e) => setW2gUrl(e.target.value)} />
        <button type="submit" id="snap-submit-btn" className="btn-primary-grad" style={{ justifyContent: 'center', padding: '0.7rem' }} disabled={busy}>Pin Photo on Map</button>
      </form>
    </Shell>
  );
}

function SnapViewerModal({ data, onClose }) {
  const st = useStore();
  const s = data?.snap;
  if (!s) return null;
  const dist = haversineM(Number(st.coords.lat), Number(st.coords.lng), Number(s.lat), Number(s.lng));
  return (
    <Shell title={`${s.category} · ${s.author}`} maxWidth={420} onClose={onClose}>
      <div className="card-body" style={{ display: 'grid', gap: '0.75rem' }}>
        <div id="snap-view-meta" style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: -8 }}>{s.time} · {fmtDist(dist)} away</div>
        <img id="snap-view-img" src={s.img} alt="Map Snap" style={{ width: '100%', maxHeight: 320, objectFit: 'cover', borderRadius: 14, border: '1px solid var(--border)' }} />
        <p id="snap-view-caption" style={{ fontSize: '0.88rem', fontWeight: 600 }}>{s.caption}</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            id="snap-nav-btn"
            className="btn-primary-grad"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => {
              onClose();
              trackCoords(Number(s.lat), Number(s.lng), `${s.category}: ${s.caption}`);
            }}
          >
            <i className="bi bi-cursor-fill"></i> Navigate
          </button>
          {s.w2gUrl && (
            <a id="snap-w2g-btn" href={s.w2gUrl} target="_blank" rel="noreferrer" className="btn-outline" style={{ textDecoration: 'none' }}>
              <i className="bi bi-play-circle"></i> Watch Together
            </a>
          )}
        </div>
      </div>
    </Shell>
  );
}

function BusModal({ onClose }) {
  const st = useStore();
  const [value, setValue] = useState('');
  const buses = st.myBuses || [];

  const submit = (e) => {
    e.preventDefault();
    if (addBusNumber(value)) setValue('');
  };

  return (
    <Shell title="Track a Bus Number" icon="bi-bus-front" iconColor="var(--primary)" onClose={onClose}>
      <div className="card-body" style={{ display: 'grid', gap: '0.75rem' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
          Add TGSRTC bus numbers like <strong>8</strong>, <strong>8A</strong> or <strong>216</strong>. Matching active buses get a golden highlight on the map.
        </p>
        <form style={{ display: 'flex', gap: 8 }} onSubmit={submit}>
          <input
            type="text"
            id="bus-number-input"
            className="form-input"
            placeholder="Bus no. e.g. 8"
            maxLength={8}
            required
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button type="submit" className="btn-primary-grad"><i className="bi bi-plus-lg"></i></button>
        </form>
        <div id="bus-number-list" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {buses.length === 0 ? (
            <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>No bus numbers added yet.</span>
          ) : buses.map((n) => (
            <span className="bus-number-chip" key={n}>
              <i className="fa-solid fa-bus-simple"></i> {n}
              <button type="button" onClick={() => removeBusNumber(n)} title="Stop tracking"><i className="bi bi-x-lg"></i></button>
            </span>
          ))}
        </div>
        <div id="bus-match-status" style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
          {buses.length ? 'Matching buses are highlighted on the map.' : ''}
          {st.rtcMatchedCount != null && st.showRtcBuses ? ` ${st.rtcMatchedCount} matched now.` : ''}
        </div>
        <button
          className="btn-outline"
          style={{ justifyContent: 'center' }}
          onClick={() => {
            onClose();
            if (!store.getState().showRtcBuses) toggleRtcBuses();
          }}
        >
          <i className="bi bi-bus-front"></i> Show active RTC buses
        </button>
      </div>
    </Shell>
  );
}

function LightboxModal({ data, onClose }) {
  return (
    <div className="modal-backdrop open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box lightbox-box" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
          <button className="btn-icon" style={{ background: 'rgba(15,23,42,.7)', color: '#fff' }} onClick={onClose} aria-label="Close">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
        <img id="lightbox-img" src={data?.src || ''} alt="Photo" />
        <p id="lightbox-caption" style={{ color: '#fff', textAlign: 'center', fontSize: '0.82rem', marginTop: 8, textShadow: '0 1px 4px #000' }}>
          {data?.caption || ''}
        </p>
      </div>
    </div>
  );
}

function RiderModal({ data, onClose }) {
  const st = useStore();
  const name = data?.name || 'Rider';
  const isMe = name === st.profile.name;
  const p = isMe ? st.profile : { vehicle: 'Not shared', bio: '' };
  const photo = data?.photo || p.photo || '';

  return (
    <Shell title="Rider Details" icon="bi-person-badge" maxWidth={380} onClose={onClose}>
      <div id="rider-card-body" className="card-body">
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 12 }}>
          <div style={{ cursor: photo ? 'zoom-in' : undefined }} onClick={() => { if (photo) openModal('lightbox', { src: photo, caption: 'Rider photo' }); }}>
            <Avatar name={name} photo={photo} size="xl" />
          </div>
          <div>
            <h3 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>{name}</h3>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{isMe ? 'You' : 'Nearby rider'} · GullyRadar Hyderabad</div>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <tbody>
              <tr><th>Vehicle</th><td>{p.vehicle || 'Not shared'}</td></tr>
              <tr><th>Bio</th><td>{p.bio || 'No bio yet'}</td></tr>
              {isMe && (
                <>
                  <tr><th>Phone</th><td>{p.phone || 'Not set'}</td></tr>
                  <tr><th>UPI</th><td>{p.upi || 'Not set'}</td></tr>
                  <tr><th>Emergency</th><td>{p.sosPhone || 'Not set'}</td></tr>
                </>
              )}
              <tr><th>Chat</th><td>{isMe ? 'This is you' : 'Connect through Peer Chat'}</td></tr>
            </tbody>
          </table>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          {isMe ? (
            <button className="btn-primary-grad" onClick={() => { onClose(); switchTab('settings'); }}>
              <i className="bi bi-pencil"></i> Edit details
            </button>
          ) : (
            <button className="btn-primary-grad" onClick={() => { onClose(); switchTab('chat'); }}>
              <i className="bi bi-chat-dots"></i> Message
            </button>
          )}
        </div>
      </div>
    </Shell>
  );
}

function NotifModal({ onClose }) {
  const st = useStore();
  const list = st.notifications || [];
  return (
    <Shell title="Notifications" icon="bi-bell" maxWidth={400} onClose={onClose}>
      <div id="notif-list" className="card-body" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
        {list.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--muted)', padding: '1rem', fontSize: '0.82rem' }}>
            Nothing yet. Activity will show up here.
          </div>
        ) : list.map((n) => (
          <div className="notif-item" key={n.id}>
            <div className="notif-icon"><i className={`bi ${n.icon || 'bi-bell'}`}></i></div>
            <div style={{ flex: 1 }}>
              <div>{n.text}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--muted)', marginTop: 2 }}>{n.time}</div>
            </div>
          </div>
        ))}
        <button className="btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }} onClick={clearNotifications}>
          Clear all
        </button>
      </div>
    </Shell>
  );
}

function InstallModal({ onClose }) {
  return (
    <Shell title="Install GullyRadar" icon="bi-phone" maxWidth={420} onClose={onClose}>
      <div className="card-body" style={{ display: 'grid', gap: '0.85rem', fontSize: '0.84rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src="./gullyradar-logo.png" alt="GullyRadar" style={{ width: 52, height: 52, borderRadius: 14 }} />
          <div>
            <div style={{ fontWeight: 700, fontFamily: "'Outfit',sans-serif" }}>GullyRadar PWA</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>Home-screen app · full screen · offline shell</div>
          </div>
        </div>
        <div id="install-steps" style={{ color: 'var(--muted)', lineHeight: 1.6 }}>
          <strong style={{ color: 'var(--text)' }}>Android Chrome:</strong> tap the <strong><i className="fa-solid fa-ellipsis-vertical"></i></strong> menu → <strong>Add to Home screen</strong> / <strong>Install app</strong>.<br />
          <strong style={{ color: 'var(--text)' }}>iPhone Safari:</strong> tap <strong><i className="fa-solid fa-arrow-up-from-bracket"></i> Share</strong> → <strong>Add to Home Screen</strong>.<br />
          <strong style={{ color: 'var(--text)' }}>Desktop:</strong> click the install icon in the address bar.
        </div>
        <button className="btn-primary-grad" id="install-modal-btn" style={{ justifyContent: 'center', padding: '0.7rem' }} onClick={triggerInstallPrompt}>
          <i className="bi bi-download"></i> Install now
        </button>
      </div>
    </Shell>
  );
}

export default function Modals() {
  const st = useStore();
  const modal = st.modal;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && store.getState().modal) closeModal();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  if (!modal) return null;
  const onClose = () => closeModal();
  const data = modal.data || {};

  switch (modal.type) {
    case 'lane': return <LaneModal key="lane" onClose={onClose} />;
    case 'post': return <PostModal key="post" onClose={onClose} />;
    case 'auth': return <AuthModal key={`auth-${data.mode || 'login'}`} data={data} onClose={onClose} />;
    case 'prefs': return <PrefsModal key="prefs" onClose={onClose} />;
    case 'sos': return <SosModal key="sos" onClose={onClose} />;
    case 'snap': return <SnapModal key="snap" onClose={onClose} />;
    case 'snapViewer': return <SnapViewerModal key={`snapViewer-${data.snap?.id || data.snap?.time || ''}`} data={data} onClose={onClose} />;
    case 'bus': return <BusModal key="bus" onClose={onClose} />;
    case 'lightbox': return <LightboxModal key={`lightbox-${data.src || ''}`} data={data} onClose={onClose} />;
    case 'rider': return <RiderModal key={`rider-${data.name || ''}`} data={data} onClose={onClose} />;
    case 'notif': return <NotifModal key="notif" onClose={onClose} />;
    case 'install': return <InstallModal key="install" onClose={onClose} />;
    default: return null;
  }
}
