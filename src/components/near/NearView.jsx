import { useStore } from '../../app/store.js';
import { joinGeohashMesh, scanBluetooth } from '../../services/peer.js';

export default function NearView({ active = true }) {
  const st = useStore();
  const peerPill = st.peerReady
    ? `Open ID: ${st.peerId || '—'}`
    : 'Open ID: Connecting…';
  return (
    <section id="view-near" className={`view-section${active ? ' active' : ''}`}>
      <div className="container-max">
        <div className="card">
          <div className="card-header">
            <h4><i className="bi bi-broadcast text-primary"></i> Local Geohash Mesh</h4>
            <span className="pill-badge emerald" id="mesh-status-badge">{st.meshStatus || 'Ready'}</span>
          </div>
          <div className="card-body">
            <p style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: '1rem' }}>
              Your GPS coordinates automatically map to a ~1 km geohash room so nearby riders connect peer-to-peer via WebRTC without a central server.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: '1rem' }}>
              <span className="pill-badge" id="geohash-pill">Geohash: {st.geohash || '—'}</span>
              <span className="pill-badge amber" id="peer-id-pill">{peerPill}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn-primary-grad" onClick={() => joinGeohashMesh()}><i className="bi bi-wifi"></i> Connect Local Mesh</button>
              <button className="btn-outline" onClick={() => scanBluetooth()}><i className="bi bi-bluetooth"></i> Scan BLE Nearby</button>
            </div>
            {st.bleResults && (
              <div
                id="ble-results"
                style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--muted)' }}
                dangerouslySetInnerHTML={{ __html: st.bleResults }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
