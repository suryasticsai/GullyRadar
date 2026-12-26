import { useEffect, useMemo, useState } from 'react';
import { store, useStore } from '../../app/store.js';
import { clearNotifications, closeModal, logEvent, openLightbox, showToast } from '../../app/ui.js';
import { switchTab } from '../../app/navigation.js';
import {
  applyTheme, openAuthModal, setAutoFollow, setNotificationsEnabled,
  submitAuth, toggleGhostMode,
} from '../../services/account.js';
import { addBusNumber, removeBusNumber, toggleRtcBuses } from '../../services/rtc.js';
import {
  addSnapComment, addComment, buildStatusGroups, likePost, likeSnap, markStoriesSeen, setSnapStatus, toggleSnapRsvp,
  openHiveSnap, submitMapSnap, submitNewLane, submitNewPost,
} from '../../services/social.js';
import { triggerInstallPrompt } from '../../services/pwa.js';
import { broadcast } from '../../services/peer.js';
import { myVehicle } from '../../utils/vehicle.js';
import { setMapTheme, trackCoords, flyTo } from '../map/mapController.js';
import { fmtDist, fmtAgo, fmtExpiresIn, haversineM } from '../../utils/format.js';
import { SNAP_TTL_MS, isSnapExpired, snapTtlMs } from '../../utils/models.js';
import { embedInfo } from '../../utils/video.js';
import { makeQrDataUrl } from '../../utils/qr.js';
import Avatar from '../ui/Avatar.jsx';
import PhotoUploader from '../ui/PhotoUploader.jsx';
import SlideToSubmit from '../ui/SlideToSubmit.jsx';
import MediaSlider from '../ui/MediaSlider.jsx';
import VideoEmbed from '../ui/VideoEmbed.jsx';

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

const linkFieldHint = 'https://…';

function LinkFields({ values, setValues, includeW2g = false }) {
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));
  return (
    <div className="compose-link-grid">
      <label className="compose-field">
        <span><i className="bi bi-youtube" style={{ color: '#ef4444' }}></i> YouTube</span>
        <input type="url" className="form-input" placeholder={linkFieldHint} value={values.youtubeUrl} onChange={set('youtubeUrl')} />
      </label>
      <label className="compose-field">
        <span><i className="bi bi-instagram" style={{ color: '#d946ef' }}></i> Instagram</span>
        <input type="url" className="form-input" placeholder={linkFieldHint} value={values.instagramUrl} onChange={set('instagramUrl')} />
      </label>
      <label className="compose-field">
        <span><i className="bi bi-broadcast" style={{ color: '#06b6d4' }}></i> Live stream</span>
        <input type="url" className="form-input" placeholder="https://… live link" value={values.liveUrl} onChange={set('liveUrl')} />
      </label>
      {includeW2g && (
        <label className="compose-field">
          <span><i className="bi bi-people" style={{ color: '#f59e0b' }}></i> Watch together</span>
          <input type="url" className="form-input" placeholder="https://watch2gether.com/…" value={values.w2gUrl} onChange={set('w2gUrl')} />
        </label>
      )}
      <label className="compose-field">
        <span><i className="bi bi-link-45deg" style={{ color: 'var(--primary)' }}></i> Other link</span>
        <input type="url" className="form-input" placeholder={linkFieldHint} value={values.linkUrl} onChange={set('linkUrl')} />
      </label>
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
  const [photos, setPhotos] = useState([]);
  const [busy, setBusy] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const submit = async () => {
    if (busy) return;
    const tags = [];
    if (ac) tags.push('AC');
    if (ladies) tags.push('Ladies only');
    if (parcel) tags.push('Parcel OK');
    if (pets) tags.push('Pets OK');
    setBusy(true);
    const res = await submitNewLane({
      route: route.trim(), vehicle, seats: Number(seats), time: time.trim(),
      fare: Number(fare), notes: notes.trim(), tags, toHive, photoItems: photos,
    }, null);
    setBusy(false);
    if (res) onClose();
    else setResetKey((k) => k + 1);
  };

  return (
    <Shell title="Post Community Lane" icon="bi-signpost-split" iconColor="var(--primary)" onClose={onClose}>
      <form className="card-body compose-form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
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
        <div className="compose-checks">
          <label><input type="checkbox" id="lane-ac" checked={ac} onChange={(e) => setAc(e.target.checked)} /> AC</label>
          <label><input type="checkbox" id="lane-ladies" checked={ladies} onChange={(e) => setLadies(e.target.checked)} /> Ladies only</label>
          <label><input type="checkbox" id="lane-parcel" checked={parcel} onChange={(e) => setParcel(e.target.checked)} /> Parcel OK</label>
          <label><input type="checkbox" id="lane-pets" checked={pets} onChange={(e) => setPets(e.target.checked)} /> Pets OK</label>
          <label><input type="checkbox" id="lane-to-hive" checked={toHive} onChange={(e) => setToHive(e.target.checked)} /> Also post to Hive</label>
        </div>
        <div>
          <label className="compose-label">Lane photo (optional · position &amp; zoom in the slider)</label>
          <PhotoUploader
            items={photos}
            onChange={setPhotos}
            max={1}
            square
            inputId="lane-photo-input"
            previewId="lane-photo-preview"
            label="Add lane photo"
            hint="Drag to reposition · slide to zoom · auto-cropped square"
          />
        </div>
        <SlideToSubmit
          id="lane-slide-submit"
          label="Slide right to publish lane"
          busy={busy}
          disabled={!route.trim()}
          resetKey={resetKey}
          onSubmit={submit}
        />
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
  const [photos, setPhotos] = useState([]);
  const [tags, setTags] = useState('');
  const [links, setLinks] = useState({ youtubeUrl: '', instagramUrl: '', liveUrl: '', linkUrl: '', w2gUrl: '' });
  const [busy, setBusy] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const submit = async () => {
    if (busy) return;
    setBusy(true);
    const res = await submitNewPost({
      title: title.trim(), body: body.trim(), tag, allowComments,
      attachLocation, anon, expiryHours: Number(expiry) || 0,
      photoItems: photos, tags, ...links,
    }, null);
    setBusy(false);
    if (res) onClose();
    else setResetKey((k) => k + 1);
  };

  return (
    <Shell title="Post to Hive" icon="bi-chat-square-heart" iconColor="#ec4899" onClose={onClose}>
      <form className="card-body compose-form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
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
          <label className="compose-label">Photos · swipeable slider, drag &amp; zoom to frame each shot</label>
          <PhotoUploader
            items={photos}
            onChange={setPhotos}
            max={6}
            square={false}
            inputId="post-photo-input"
            previewId="post-photo-preview"
            label="Add photos"
            hint="Pick up to 6 · shown as a swipeable slider in Hive"
          />
        </div>
        <LinkFields values={links} setValues={setLinks} />
        <label className="compose-field">
          <span><i className="bi bi-hash"></i> Tags (comma separated)</span>
          <input type="text" id="post-tags" className="form-input" placeholder="traffic, madhapur, monsoon" value={tags} onChange={(e) => setTags(e.target.value)} />
        </label>
        <div className="compose-checks">
          <label><input type="checkbox" id="post-allow-comments" checked={allowComments} onChange={(e) => setAllowComments(e.target.checked)} /> Allow comments</label>
          <label><input type="checkbox" id="post-attach-location" checked={attachLocation} onChange={(e) => setAttachLocation(e.target.checked)} /> Attach my location</label>
          <label><input type="checkbox" id="post-anon" checked={anon} onChange={(e) => setAnon(e.target.checked)} /> Post anonymously</label>
        </div>
        <SlideToSubmit
          id="post-slide-submit"
          label="Slide right to publish post"
          busy={busy}
          disabled={!title.trim() || !body.trim()}
          resetKey={resetKey}
          onSubmit={submit}
        />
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
          <div><div style={{ fontWeight: 600, fontSize: '0.86rem' }}>Theme</div><div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>Light, dark or animated deep space</div></div>
          <select id="pref-theme" className="form-input" style={{ width: 'auto' }} value={st.theme} onChange={(e) => applyTheme(e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="space">Space ✦</option>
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
        <button
          className="btn-outline"
          style={{ justifyContent: 'center', padding: '0.7rem', borderColor: 'var(--danger)', color: 'var(--danger)' }}
          onClick={() => {
            try { navigator.vibrate?.([100, 50, 100, 50, 200]); } catch { /* ignore */ }
            broadcast({ type: 'gr-sos', from: st.profile.name, vehicle: myVehicle(st.profile), lat: Number(st.coords.lat), lng: Number(st.coords.lng), ts: Date.now() });
            showToast('SOS broadcast to connected nearby riders', 'error');
            logEvent(`SOS mesh broadcast at ${Number(st.coords.lat).toFixed(5)}, ${Number(st.coords.lng).toFixed(5)}`, 'error');
          }}
        >
          <i className="bi bi-broadcast-pin"></i> Broadcast SOS to Nearby Riders
        </button>
      </div>
    </Shell>
  );
}

function SnapModal({ data, onClose }) {
  const st = useStore();
  const [photos, setPhotos] = useState([]);
  const [category, setCategory] = useState('Traffic');
  const [caption, setCaption] = useState('');
  const [tags, setTags] = useState('');
  const [placeLabel, setPlaceLabel] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [ttlMs, setTtlMs] = useState('86400000');
  const [eventAt, setEventAt] = useState('');
  const [anon, setAnon] = useState(false);
  const [links, setLinks] = useState({ youtubeUrl: '', instagramUrl: '', liveUrl: '', linkUrl: '', w2gUrl: '' });
  const [postToHive, setPostToHive] = useState(true);
  const [busy, setBusy] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const lat = data?.lat != null ? Number(data.lat) : st.coords.lat;
  const lng = data?.lng != null ? Number(data.lng) : st.coords.lng;
  const pointLabel = data?.longPress
    ? 'Pinned where you long-pressed'
    : data?.fromTap
      ? 'Pinned where you tapped'
      : (data?.lat != null ? 'Pinned at chosen map point' : 'Pinned at your live location');
  const ttlLabel = ttlMs === '21600000' ? '6h' : ttlMs === '259200000' ? '3 days' : '24h';
  const videoInfo = embedInfo(videoUrl);

  const submit = async () => {
    if (busy || !photos.length) return;
    setBusy(true);
    const res = await submitMapSnap({
      category, caption: caption.trim(), tags, ...links, postToHive, lat, lng, photoItems: photos,
      videoUrl: videoUrl.trim(), placeLabel: placeLabel.trim(), ttlMs: Number(ttlMs), anon,
      eventAt: category === 'Event' && eventAt ? new Date(eventAt).getTime() : 0,
    }, null);
    setBusy(false);
    if (res) onClose();
    else setResetKey((k) => k + 1);
  };

  return (
    <Shell title="InstaSnap" icon="bi-camera-fill" iconColor="#ec4899" onClose={onClose}>
      <form className="card-body compose-form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <div className="snap-location-line">
          <i className="bi bi-geo-alt-fill"></i>
          <span>{pointLabel} · {lat.toFixed(4)}, {lng.toFixed(4)}</span>
          <em>{ttlLabel} on map → Hive archive</em>
        </div>
        <PhotoUploader
          items={photos}
          onChange={setPhotos}
          max={6}
          square={false}
          inputId="snap-file-input"
          previewId="snap-photo-preview"
          label="Add InstaSnap photos"
          hint="Up to 6 · swipe slider · drag/zoom/rotate each photo"
        />
        {!photos.length && (
          <div className="snap-hint-line">
            <i className="bi bi-camera"></i>
            <span>Add at least one photo, then slide the logo right to post your InstaSnap.</span>
          </div>
        )}
        <div className="insta-more-grid">
          <select id="snap-category" className="form-input" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Snap category">
            <option value="Traffic">Traffic</option>
            <option value="Pothole">Pothole / Road</option>
            <option value="Event">Event / Meetup</option>
            <option value="Incident">Incident</option>
            <option value="Market">Market / Food</option>
            <option value="Footage">Live Footage</option>
          </select>
          <select id="snap-ttl" className="form-input" value={ttlMs} onChange={(e) => setTtlMs(e.target.value)} aria-label="How long the snap stays on the map">
            <option value="21600000">On map 6 hours</option>
            <option value="86400000">On map 24 hours</option>
            <option value="259200000">On map 3 days</option>
          </select>
        </div>
        <div className="insta-more-grid">
          <input type="text" id="snap-place" className="form-input" placeholder="Place / area name (optional)" maxLength={60} value={placeLabel} onChange={(e) => setPlaceLabel(e.target.value)} />
          <input type="text" id="snap-tags" className="form-input" placeholder="Tags: hitec, rain" value={tags} onChange={(e) => setTags(e.target.value)} />
        </div>
        {category === 'Event' && (
          <label className="compose-field">
            <span><i className="bi bi-calendar-event" style={{ color: '#a855f7' }}></i> Event date &amp; time (shows a live countdown + RSVP)</span>
            <input type="datetime-local" id="snap-event-at" className="form-input" value={eventAt} onChange={(e) => setEventAt(e.target.value)} />
          </label>
        )}
        <input type="text" id="snap-caption" className="form-input" placeholder="Short caption (e.g. Clear road at Madhapur)" maxLength={80} required value={caption} onChange={(e) => setCaption(e.target.value)} />
        <label className="compose-field">
          <span><i className="bi bi-play-btn-fill" style={{ color: '#ef4444' }}></i> Embed video (YouTube, Vimeo or MP4 link)</span>
          <input type="url" id="snap-video-url" className="form-input" placeholder="https://youtube.com/watch?v=… or a direct .mp4 link" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} />
        </label>
        {videoInfo && <VideoEmbed url={videoUrl} title="InstaSnap video preview" />}
        <LinkFields values={links} setValues={setLinks} includeW2g />
        <label className="snap-hive-toggle">
          <input type="checkbox" id="snap-to-hive" checked={postToHive} onChange={(e) => setPostToHive(e.target.checked)} />
          <span><strong>Also post to Hive</strong> — appears on the map as a tiny hover photo, then archives in Hive with a coloured dot.</span>
        </label>
        <label className="snap-hive-toggle">
          <input type="checkbox" id="snap-anon" checked={anon} onChange={(e) => setAnon(e.target.checked)} />
          <span><strong>Post anonymously</strong> — your name and photo stay hidden on this snap.</span>
        </label>
        <SlideToSubmit
          id="snap-slide-submit"
          label="Slide right to post InstaSnap"
          busy={busy}
          disabled={!photos.length || !caption.trim()}
          resetKey={resetKey}
          onSubmit={submit}
        />
      </form>
    </Shell>
  );
}

function CompareSlider({ nowImg, thenImg, thenLabel = 'Then' }) {
  const [pct, setPct] = useState(58);
  if (!nowImg || !thenImg) return null;
  return (
    <div className="compare-wrap" aria-label="Then and now comparison">
      <img className="compare-img" src={thenImg} alt="Earlier snap at this spot" loading="lazy" />
      <img className="compare-img compare-top" src={nowImg} alt="Current snap" loading="lazy" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }} />
      <span className="compare-tag left">Now</span>
      <span className="compare-tag right">{thenLabel}</span>
      <div className="compare-line" style={{ left: `${pct}%` }} aria-hidden="true"><i className="bi bi-chevron-expand-vertical"></i></div>
      <input type="range" className="compare-range" min="4" max="96" value={pct} aria-label="Compare earlier and current snap" onChange={(e) => setPct(Number(e.target.value))} />
    </div>
  );
}

function SnapViewerModal({ data, onClose }) {
  const st = useStore();
  const liveSnap = (st.snaps || []).find((x) => x.id === data?.snap?.id);
  const s = liveSnap || data?.snap;
  const [comment, setComment] = useState('');
  const [nowTick, setNowTick] = useState(Date.now());
  useEffect(() => {
    const iv = setInterval(() => setNowTick(Date.now()), 20000);
    return () => clearInterval(iv);
  }, []);
  if (!s) return null;
  const images = Array.isArray(s.images) && s.images.length ? s.images : (s.img ? [s.img] : []);
  const links = Array.isArray(s.links) ? s.links : [];
  const tags = Array.isArray(s.tags) ? s.tags : [];
  const comments = s.comments || [];
  const liked = (s.likedBy || []).includes(st.profile.name);
  const expired = !!s.archived || isSnapExpired(s, Date.now());
  const archivedAt = Number(s.archivedAt) || (Number(s.ts) + snapTtlMs(s));
  const remain = Math.max(0, Number(s.ts) + snapTtlMs(s) - Date.now());
  const dist = haversineM(Number(st.coords.lat), Number(st.coords.lng), Number(s.lat), Number(s.lng));
  const eventAt = Number(s.eventAt) || 0;
  const eventFuture = eventAt > nowTick;
  const rsvped = (s.rsvps || []).includes(st.profile.name);
  const civicStatus = s.status || 'reported';
  const isCivic = s.category === 'Pothole' || s.category === 'Incident';
  const predecessor = (st.snaps || [])
    .filter((x) => x.id !== s.id && Number(x.ts) < Number(s.ts) && (x.images?.length || x.img)
      && haversineM(Number(s.lat), Number(s.lng), Number(x.lat), Number(x.lng)) < 220)
    .sort((a, b) => Number(b.ts) - Number(a.ts))[0] || null;

  return (
    <Shell title={`${s.category} · ${s.author}`} maxWidth={440} onClose={onClose} boxClass="snap-viewer-modal">
      <div className="card-body" style={{ display: 'grid', gap: '0.75rem', overflowY: 'auto', maxHeight: '78dvh' }}>
        <div id="snap-view-meta" className="snap-viewer-meta">
          <span>{s.time} · {fmtDist(dist)} away{s.placeLabel ? ` · ${s.placeLabel}` : ''}</span>
          {expired
            ? <span className="pill-badge amber"><i className="bi bi-hourglass-bottom"></i> Expired {fmtAgo(archivedAt)} · kept {Math.ceil(Math.max(0, archivedAt + 7 * 86400000 - Date.now()) / 86400000)}d as a dot</span>
            : <span className="pill-badge emerald"><i className="bi bi-hourglass-split"></i> {Math.max(1, Math.round(remain / 3600000))}h left on map</span>}
        </div>
        {s.category === 'Event' && eventAt > 0 && (
          <div className="event-count-banner">
            <i className="bi bi-calendar-event-fill"></i>
            <span>{eventFuture ? <>Starts in <strong>{fmtExpiresIn(eventAt - nowTick)}</strong> · {new Date(eventAt).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</> : <>Event started {fmtAgo(eventAt)}</>}</span>
            <span className="pill-badge">{(s.rsvps || []).length} going</span>
          </div>
        )}
        {isCivic && (
          <div className="event-count-banner civic">
            <i className="bi bi-signpost-split-fill"></i>
            <span>Community report: <strong>{civicStatus}</strong></span>
            {st.authUser && civicStatus !== 'fixed' && (
              <>
                {civicStatus === 'reported' && <button type="button" className="action-btn" onClick={() => setSnapStatus(s.id, 'acknowledged')}>Acknowledge</button>}
                <button type="button" className="action-btn" onClick={() => setSnapStatus(s.id, 'fixed')}><i className="bi bi-check-lg"></i> Mark fixed</button>
              </>
            )}
          </div>
        )}
        <MediaSlider images={images} alt="Map Snap" imgId="snap-view-img" onOpen={(src) => openLightbox(src, s.caption || s.title || 'Map snap')} />
        {predecessor && (
          <CompareSlider
            nowImg={images[0]}
            thenImg={(predecessor.images && predecessor.images[0]) || predecessor.img}
            thenLabel={predecessor.time || 'Then'}
          />
        )}
        {s.videoUrl && <VideoEmbed url={s.videoUrl} title={s.caption || 'InstaSnap video'} />}
        <p id="snap-view-caption" style={{ fontSize: '0.9rem', fontWeight: 600 }}>{s.caption || s.title}</p>
        {tags.length > 0 && (
          <div className="pill-row">{tags.map((t) => <span className="pill-badge" key={t}>#{t}</span>)}</div>
        )}
        {links.length > 0 && (
          <div className="link-chip-row">
            {links.map((l) => (
              <a key={l.url} className="link-chip" href={l.url} target="_blank" rel="noopener noreferrer">
                <i className={`bi ${/youtu/i.test(l.url) ? 'bi-youtube' : /instagram/i.test(l.url) ? 'bi-instagram' : /watch2|w2g/i.test(l.url) ? 'bi-people' : /live|stream|m3u8/i.test(l.url) ? 'bi-broadcast' : 'bi-link-45deg'}`}></i>
                {l.label || 'Link'}
              </a>
            ))}
          </div>
        )}
        <div className="snap-interactions">
          <button className={`action-btn${liked ? ' liked' : ''}`} onClick={() => likeSnap(s.id)}>
            <i className={`bi bi-heart${liked ? '-fill' : ''}`}></i> {Number(s.likes || 0)}
          </button>
          <span className="action-btn" style={{ cursor: 'default' }}><i className="bi bi-chat"></i> {comments.length}</span>
          {s.category === 'Event' && (
            <button type="button" className={`action-btn${rsvped ? ' liked' : ''}`} onClick={() => toggleSnapRsvp(s.id)}>
              <i className={`bi ${rsvped ? 'bi-calendar-check-fill' : 'bi-calendar-plus'}`}></i> {rsvped ? 'Going' : "I'm going"} · {(s.rsvps || []).length}
            </button>
          )}
          {s.hivePostId && (
            <button className="action-btn" onClick={() => openHiveSnap(s.id)}><i className="bi bi-chat-square-heart"></i> Open in Hive</button>
          )}
        </div>
        {comments.length > 0 && (
          <div className="snap-comment-list">
            {comments.map((c) => (
              <div className="snap-comment" key={c.id}>
                <Avatar name={c.author} photo={c.photo || ''} size="sm" />
                <div><strong>{c.author}</strong> <span>{c.time}</span><div>{c.text}</div></div>
              </div>
            ))}
          </div>
        )}
        <form className="comment-input-row" onSubmit={(e) => { e.preventDefault(); addSnapComment(s.id, comment); setComment(''); }}>
          <input className="form-input" placeholder="Add a comment…" maxLength={240} value={comment} onChange={(e) => setComment(e.target.value)} />
          <button className="btn-primary-grad" type="submit" aria-label="Send comment"><i className="bi bi-send-fill"></i></button>
        </form>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            id="snap-nav-btn"
            className="btn-primary-grad"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => {
              onClose();
              trackCoords(Number(s.lat), Number(s.lng), `${s.category}: ${s.caption || 'Snap'}`);
            }}
          >
            <i className="bi bi-cursor-fill"></i> Navigate on map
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

/* ---------- WhatsApp-style status viewer (Hive circles) ---------- */
function StatusViewerModal({ data, onClose }) {
  const st = useStore();
  const groups = useMemo(() => buildStatusGroups(st, Date.now()), [st.snaps, st.posts, st.viewedStories, st.profile]);
  const flat = useMemo(() => groups.flatMap((g) => g.items.map((it) => ({ ...it, author: g.author, authorPhoto: g.authorPhoto || it.authorPhoto || '' }))), [groups]);
  const startIdx = useMemo(() => {
    const idx = flat.findIndex((it) => it.author === data?.author);
    return idx >= 0 ? idx : 0;
  }, [flat, data?.author]);
  const [idx, setIdx] = useState(startIdx);
  const [commentOpen, setCommentOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [paused, setPaused] = useState(false);
  const item = flat[idx];

  const go = (delta) => {
    const next = idx + delta;
    if (next < 0) { setIdx(0); return; }
    if (next >= flat.length) { onClose(); return; }
    setIdx(next);
    setCommentOpen(false);
    setComment('');
  };

  useEffect(() => {
    if (!item) return undefined;
    markStoriesSeen([item.id]);
    if (paused || commentOpen) return undefined;
    const t = setTimeout(() => {
      if (idx + 1 >= flat.length) onClose();
      else setIdx(idx + 1);
    }, 5200);
    return () => clearTimeout(t);
  }, [idx, item?.id, paused, commentOpen, flat.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  if (!item) return null;
  const isSnapItem = item.kind === 'snap';
  const liked = (item.likedBy || []).includes(st.profile.name);
  const comments = item.comments || [];
  const images = item.images?.length ? item.images : [];
  const itemExpired = isSnapItem && (item.archived || isSnapExpired({ ts: item.ts }, Date.now()));

  const heart = () => {
    if (isSnapItem) likeSnap(item.id);
    else if (item.postId) likePost(item.postId);
  };
  const sendComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    if (isSnapItem) addSnapComment(item.id, comment);
    else if (item.postId) addComment(item.postId, comment);
    setComment('');
  };
  const openMap = () => {
    if (!Number.isFinite(Number(item.lat))) return;
    onClose();
    switchTab('map');
    setTimeout(() => flyTo(Number(item.lat), Number(item.lng), 15), 180);
  };
  const openHive = () => {
    if (isSnapItem && item.id) openHiveSnap(item.id);
    else { onClose(); switchTab('hive'); }
  };

  return (
    <div className="status-viewer-backdrop" role="dialog" aria-label="Status viewer" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="status-viewer">
        <div className="status-progress-row">
          {flat.map((it, i) => {
            const current = groups.find((g) => g.items.some((x) => x.id === it.id));
            const groupItems = current?.items || [];
            const localIdx = Math.max(0, groupItems.findIndex((x) => x.id === it.id));
            const startOfGroup = i === 0 || flat[i - 1].author !== it.author;
            if (!startOfGroup) return null;
            return (
              <div className="status-progress-group" key={`g-${it.author}-${i}`}>
                {groupItems.map((gi) => {
                  const globalIdx = flat.findIndex((x) => x.id === gi.id);
                  const state = globalIdx < idx ? 'seen' : globalIdx === idx ? 'active' : '';
                  return (
                    <span className="status-progress-seg" key={gi.id}>
                      <span className={`status-progress-fill ${state}`} style={state === 'active' && !paused && !commentOpen ? { animationDuration: '5200ms' } : undefined} />
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
        <div className="status-head">
          <Avatar name={item.author} photo={item.authorPhoto} />
          <div className="status-head-info">
            <strong>{item.author}</strong>
            <span>{fmtAgo(item.ts)} · {item.category || 'Status'}{itemExpired ? ' · archived' : ''}</span>
          </div>
          <button className="btn-icon status-close" onClick={onClose} aria-label="Close status"><i className="bi bi-x-lg"></i></button>
        </div>

        <div className="status-media">
          <MediaSlider
            images={images}
            alt={item.title || 'Status'}
            onOpen={(src) => openLightbox(src, item.caption || item.title || '')}
          />
          <button className="status-tap prev" aria-label="Previous status" onClick={() => go(-1)}><i className="bi bi-chevron-left"></i></button>
          <button className="status-tap next" aria-label="Next status" onClick={() => go(1)}><i className="bi bi-chevron-right"></i></button>
          <div className="status-caption">
            {item.title && item.title !== item.caption ? <strong>{item.title}</strong> : null}
            {item.caption ? <p>{item.caption}</p> : null}
            {(item.tags || []).length > 0 && <div className="pill-row">{(item.tags || []).map((t) => <span className="pill-badge" key={t}>#{t}</span>)}</div>}
            {(item.links || []).length > 0 && (
              <div className="link-chip-row">
                {(item.links || []).map((l) => (
                  <a key={l.url} className="link-chip" href={l.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                    <i className="bi bi-link-45deg"></i> {l.label || 'Link'}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="status-actions">
          <button className={`status-act heart${liked ? ' liked' : ''}`} onClick={heart} aria-label="Heart status">
            <i className={`bi bi-heart${liked ? '-fill' : ''}`}></i>
            <span>{Number(item.likes || 0)}</span>
          </button>
          <button className={`status-act${commentOpen ? ' active' : ''}`} onClick={() => { setCommentOpen((v) => !v); setPaused((p) => !p); }}>
            <i className="bi bi-chat"></i><span>{comments.length}</span>
          </button>
          {Number.isFinite(Number(item.lat)) && (
            <button className="status-act" onClick={openMap}><i className="bi bi-geo-alt"></i><span>Map</span></button>
          )}
          <button className="status-act" onClick={openHive}><i className="bi bi-chat-square-heart"></i><span>Hive</span></button>
          <button className="status-act" onClick={() => { onClose(); switchTab('chat'); }}><i className="bi bi-reply"></i><span>Reply</span></button>
        </div>

        {commentOpen && (
          <div className="status-comment-panel">
            {comments.slice(-4).map((c) => (
              <div className="snap-comment" key={c.id}>
                <Avatar name={c.author} photo={c.photo || ''} size="sm" />
                <div><strong>{c.author}</strong> <span>{c.time}</span><div>{c.text}</div></div>
              </div>
            ))}
            <form className="comment-input-row" onSubmit={sendComment}>
              <input className="form-input" placeholder="Reply to this status…" maxLength={240} value={comment} onChange={(e) => setComment(e.target.value)} autoFocus />
              <button className="btn-primary-grad" type="submit" aria-label="Send reply"><i className="bi bi-send-fill"></i></button>
            </form>
          </div>
        )}
      </div>
    </div>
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
  const images = Array.isArray(data?.images) && data.images.length ? data.images : (data?.src ? [data.src] : []);
  return (
    <div className="modal-backdrop open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box lightbox-box" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
          <button className="btn-icon" style={{ background: 'rgba(15,23,42,.7)', color: '#fff' }} onClick={onClose} aria-label="Close">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
        {images.length > 1
          ? <MediaSlider images={images} alt={data?.caption || 'Photo'} className="lightbox-slider" imgId="lightbox-img" />
          : <img id="lightbox-img" src={images[0] || ''} alt="Photo" />}
        <p id="lightbox-caption" style={{ color: '#fff', textAlign: 'center', fontSize: '0.82rem', marginTop: 8, textShadow: '0 1px 4px #000' }}>
          {data?.caption || ''}
        </p>
      </div>
    </div>
  );
}

function RiderModal({ data, onClose }) {
  const st = useStore();
  const [flipped, setFlipped] = useState(false);
  const name = data?.name || 'Rider';
  const isMe = name === st.profile.name;
  const lane = (st.lanes || []).find((l) => l.driver === name && l.plate);
  const post = (st.posts || []).find((p) => p.author === name && (p.photo || p.mine));
  const profile = isMe ? st.profile : {
    vehicle: data?.vehicle || lane?.plate || '',
    bio: lane ? `Hosting: ${lane.route}` : (post ? `Hive contributor · ${post.tag}` : 'Nearby rider on GullyRadar'),
    photo: data?.photo || '',
  };
  const photo = data?.photo || profile.photo || '';
  const vehicle = data?.vehicle || profile.vehicle || '';
  const qrPayload = JSON.stringify({
    app: 'GullyRadar',
    rider: name,
    vehicle: vehicle || undefined,
    profile: `https://suryasticsai.github.io/GullyRadar/?rider=${encodeURIComponent(name)}`,
  });
  const qrSrc = useMemo(() => makeQrDataUrl(qrPayload, 4, 2), [qrPayload]);
  const trustLanes = (st.lanes || []).filter((l) => l.driver === name || (vehicle && l.plate === vehicle)).length;
  const trustPosts = (st.posts || []).filter((p) => p.author === name).length;
  const trustSnaps = (st.snaps || []).filter((x) => x.author === name).length;
  const trustScore = trustLanes * 2 + trustPosts + trustSnaps;
  const trustStars = trustScore >= 10 ? 5 : trustScore >= 6 ? 4 : trustScore >= 3 ? 3 : trustScore >= 1 ? 2 : 1;

  const shareCard = async () => {
    const text = `GullyRadar rider card · ${name}${vehicle ? ` · Open ID ${vehicle}` : ''} · https://suryasticsai.github.io/GullyRadar/`;
    if (navigator.share) {
      try { await navigator.share({ title: `${name} · GullyRadar`, text }); return; } catch { /* cancelled */ }
    }
    try { await navigator.clipboard.writeText(text); showToast('Rider card copied ✓', 'success'); } catch { showToast('Share not supported here', 'warn'); }
  };

  const message = () => {
    onClose();
    switchTab('chat');
    if (vehicle) store.set({ chatTargetInput: vehicle, chatPeer: `gr-veh-${String(vehicle).toUpperCase().replace(/[^A-Z0-9]/g, '')}` });
  };

  return (
    <Shell title="Rider Card" icon="bi-person-vcard" maxWidth={400} onClose={onClose} boxClass="rider-modal">
      <div id="rider-card-body" className="card-body rider-card-body">
        <div className={`rider-flip-card${flipped ? ' flipped' : ''}`} onClick={() => setFlipped((f) => !f)} role="button" tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); } }}
          aria-label="Flip rider card to reveal QR code">
          <div className="rider-face rider-front">
            <div className="rider-card-sheen" aria-hidden="true"></div>
            <div className="rider-card-top">
              <img src="./gullyradar-logo.png" alt="" className="rider-card-logo" />
              <span className="rider-card-brand">GULLYRADAR <em>· HYDERABAD</em></span>
              <span className="rider-card-chip" aria-hidden="true"></span>
            </div>
            <div className="rider-card-main">
              <div className="rider-card-avatar" onClick={(e) => { e.stopPropagation(); if (photo) openLightbox(photo, `${name} · Rider card`); }}>
                {photo ? <img src={photo} alt={name} /> : <Avatar name={name} size="xl" />}
              </div>
              <div className="rider-card-id">
                <h3>{name}</h3>
                <div className="rider-role">{isMe ? 'GullyRadar rider · You' : 'GullyRadar rider'}</div>
                <div className="rider-plate">{vehicle || 'Open ID not shared'}</div>
              </div>
            </div>
            <p className="rider-bio">{profile.bio || 'No bio yet — tap Edit details to personalise your card.'}</p>
            <div className="rider-trust" aria-label={`Trust ${trustStars} of 5`}>
              <span className="rider-stars" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <i key={n} className={`fa-${n <= trustStars ? 'solid' : 'regular'} fa-star`}></i>
                ))}
              </span>
              <span>{trustLanes} lane{trustLanes === 1 ? '' : 's'} hosted · {trustPosts} Hive post{trustPosts === 1 ? '' : 's'} · {trustSnaps} snap{trustSnaps === 1 ? '' : 's'}</span>
            </div>
            <div className="rider-card-foot">
              <span><i className="bi bi-geo-alt-fill"></i> Hyderabad</span>
              <span className="rider-flip-hint"><i className="bi bi-arrow-repeat"></i> Tap to flip for QR</span>
            </div>
          </div>
          <div className="rider-face rider-back">
            <div className="rider-back-head">
              <span>Scan to connect</span>
              <img src="./gullyradar-logo.png" alt="" />
            </div>
            <div className="rider-qr-frame">
              {qrSrc ? <img src={qrSrc} alt="Rider QR code" className="rider-qr" /> : <i className="bi bi-qr-code"></i>}
            </div>
            <div className="rider-back-name">{name}</div>
            <div className="rider-back-plate">{vehicle || 'GullyRadar rider card'}</div>
            <div className="rider-back-note">Generated locally on your device · no API key</div>
          </div>
        </div>
        <div className="rider-card-actions">
          <button className="btn-primary-grad" onClick={() => setFlipped((f) => !f)}>
            <i className="bi bi-arrow-repeat"></i> {flipped ? 'Show card' : 'Flip for QR'}
          </button>
          {isMe ? (
            <button className="btn-outline" onClick={() => { onClose(); switchTab('settings'); }}>
              <i className="bi bi-pencil"></i> Edit details
            </button>
          ) : (
            <button className="btn-primary-grad" onClick={message}>
              <i className="bi bi-chat-dots"></i> Message
            </button>
          )}
          <button className="btn-outline" onClick={shareCard}><i className="bi bi-share"></i> Share</button>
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
    case 'snap': return <SnapModal key="snap" data={data} onClose={onClose} />;
    case 'snapViewer': return <SnapViewerModal key={`snapViewer-${data.snap?.id || data.snap?.time || ''}`} data={data} onClose={onClose} />;
    case 'statusViewer': return <StatusViewerModal key={`status-${data.author || ''}`} data={data} onClose={onClose} />;
    case 'bus': return <BusModal key="bus" onClose={onClose} />;
    case 'lightbox': return <LightboxModal key={`lightbox-${data.src || ''}`} data={data} onClose={onClose} />;
    case 'rider': return <RiderModal key={`rider-${data.name || ''}`} data={data} onClose={onClose} />;
    case 'notif': return <NotifModal key="notif" onClose={onClose} />;
    case 'install': return <InstallModal key="install" onClose={onClose} />;
    default: return null;
  }
}
