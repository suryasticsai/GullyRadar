import { useStore } from '../../app/store.js';
import { openModal, openLightbox } from '../../app/ui.js';
import { chatWithLane, deleteLane, openRiderCard, trackLane } from '../../services/social.js';
import { esc } from '../../utils/format.js';
import Avatar from '../ui/Avatar.jsx';

export default function LanesView({ active = true }) {
  const st = useStore();
  const lanes = st.lanes || [];
  const totalSeats = lanes.reduce((a, b) => a + Number(b.seats || 0), 0);

  return (
    <section id="view-lanes" className={`view-section${active ? ' active' : ''}`}>
      <div className="container-max">
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon blue"><i className="bi bi-signpost-2-fill"></i></div>
            <div className="stat-info"><h3 id="stat-lanes-count">{lanes.length}</h3><p>Active Lanes</p></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon emerald"><i className="bi bi-people-fill"></i></div>
            <div className="stat-info"><h3 id="stat-seats-count">{totalSeats}</h3><p>Open Seats</p></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon amber"><i className="bi bi-broadcast-pin"></i></div>
            <div className="stat-info"><h3 id="stat-peers-count">{(st.activePeerIds || []).length}</h3><p>Mesh Peers</p></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon cyan"><i className="bi bi-chat-square-text-fill"></i></div>
            <div className="stat-info"><h3 id="stat-posts-count">{(st.posts || []).length}</h3><p>Hive Posts</p></div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1.3rem' }}>Community Lanes</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>Real-time rides, walks, and local shuttles near you</p>
          </div>
          <button className="btn-primary-grad" onClick={() => openModal('lane')}><i className="bi bi-plus-lg"></i> Post Lane</button>
        </div>

        {lanes.length === 0 ? (
          <div className="card">
            <div className="card-body" style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem' }}>
              No community lanes posted in Hyderabad yet. Tap <strong>+ New Lane</strong> to share a ride, or enable <strong><i className="fa-solid fa-bus-simple"></i> Active RTC</strong> on the Pulse Map!
            </div>
          </div>
        ) : (
          <div id="lanes-grid" className="grid-2">
            {lanes.map((l) => {
              const pct = Math.min(100, Math.round(((Number(l.maxSeats || 0) - Number(l.seats || 0)) / Math.max(1, Number(l.maxSeats || 1))) * 100));
              const tags = l.tags || [];
              return (
                <div className="lane-card" key={l.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => openRiderCard(l.driver, l.driverPhoto || '')}>
                      <Avatar name={l.driver} photo={l.driverPhoto || ''} size="lg" />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{l.driver}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{l.plate || 'Community'} · {l.time}</div>
                      </div>
                    </div>
                    <span className="pill-badge emerald">{Number(l.fare) > 0 ? '₹' + Number(l.fare) : 'Free'}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{l.route}</div>
                  {l.notes && <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{l.notes}</div>}
                  {tags.length > 0 && (
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                      {tags.map((t, i) => <span className="pill-badge" style={{ fontSize: '.68rem' }} key={i}>{t}</span>)}
                    </div>
                  )}
                  {l.photo && (
                    <div className="post-media" style={{ maxHeight: 160 }} onClick={() => openLightbox(l.photo, l.route)}>
                      <img src={l.photo} alt="Lane photo" loading="lazy" style={{ maxHeight: 160 }} />
                    </div>
                  )}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--muted)', marginBottom: 4 }}>
                      <span>{Number(l.seats)} seats available</span><span>{pct}% full</span>
                    </div>
                    <div className="occupancy-bar"><div className="occupancy-fill" style={{ width: `${pct}%` }}></div></div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                    <button className="btn-primary-grad" style={{ flex: 1, justifyContent: 'center' }} onClick={() => trackLane(l.id)}>
                      <i className="bi bi-cursor-fill"></i> Track
                    </button>
                    <button className="btn-outline" onClick={() => chatWithLane(l.id)}><i className="bi bi-chat-dots"></i> Chat</button>
                    {l.mine && (
                      <button className="btn-outline" style={{ color: 'var(--danger)' }} onClick={() => deleteLane(l.id)} title="Delete lane">
                        <i className="bi bi-trash"></i>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export { esc };
