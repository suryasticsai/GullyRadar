import { useEffect, useRef, useState } from 'react';
import { store, useStore } from '../../app/store.js';
import { openLightbox, openModal, showToast } from '../../app/ui.js';
import { appsScriptUrl } from '../../services/api.js';
import {
  answerVoiceCall, connectToPeer, endVoiceCall, getPeer, peerLabelText, sendChatFile,
  sendChatMessage, startVoiceCall, startVoiceToText,
} from '../../services/peer.js';
import { copyMyOpenId, shareInviteLink } from '../../services/account.js';
import { myVehicle, vehicleFromPeerId } from '../../utils/vehicle.js';
import Avatar from '../ui/Avatar.jsx';

const QUICK_REPLIES = [
  { label: 'On my way', icon: 'bi-bicycle' },
  { label: '2 min away', icon: 'bi-stopwatch' },
  { label: 'At the pickup point', icon: 'bi-geo-alt' },
  { label: 'Share live location', icon: 'bi-broadcast-pin' },
  { label: 'Thanks!', icon: 'bi-hand-thumbs-up' },
];

export default function ChatView({ active = true }) {
  const st = useStore();
  const [draft, setDraft] = useState('');
  const [target, setTarget] = useState(st.chatTargetInput || '');
  const messagesRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    setTarget(st.chatTargetInput || '');
  }, [st.chatTargetInput]);

  useEffect(() => {
    const box = messagesRef.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [st.messages.length, st.activeTab]);

  const signedIn = !!st.authUser;
  const veh = myVehicle(st.profile);
  const openIdText = veh || 'Set vehicle number';
  const currentPeer = st.chatPeer || '';
  const peers = Array.from(new Set([...(st.activePeerIds || []), ...(currentPeer && currentPeer !== 'public' ? [currentPeer] : [])]));
  const activeCount = (st.activePeerIds || []).length;
  const messages = st.messages || [];
  const peerLabel = currentPeer && currentPeer !== 'public'
    ? peerLabelText(currentPeer)
    : (st.chatPeer === 'public' ? 'Public room' : 'Choose a rider');

  const submitMessage = async (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    await sendChatMessage(text);
  };

  const submitTarget = async (e) => {
    e.preventDefault();
    const raw = target.trim();
    if (!raw) { showToast('Enter the rider’s vehicle number', 'warn'); return; }
    store.set({ chatTargetInput: raw });
    await connectToPeer(raw);
  };

  return (
    <section id="view-chat" className={`view-section${active ? ' active' : ''}`}>
      <audio id="remote-audio" autoPlay className="hidden" />
      <div className="container-max chat-container">
        {!signedIn && (
          <div id="chat-auth-gate" className="card chat-gate-card">
            <div className="card-body" style={{ textAlign: 'center', display: 'grid', gap: 10, justifyItems: 'center' }}>
              <div className="chat-gate-icon"><i className="bi bi-car-front-fill"></i></div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', fontFamily: "'Outfit',sans-serif" }}>Chat by vehicle registration number</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--muted)', maxWidth: 440 }}>
                No phone numbers, no API keys. Your vehicle registration is your open ID. Create an account with your vehicle number to message a ride host&apos;s vehicle ID (like <strong>TS09AB1234</strong>) directly.
              </p>
              <div className="chat-gate-actions">
                <button className="btn-primary-grad" onClick={() => openModal('auth', { mode: 'signup' })}>
                  <i className="bi bi-person-plus"></i> Create rider account
                </button>
                <button className="btn-outline" onClick={() => openModal('auth', { mode: 'login' })}>
                  <i className="bi bi-box-arrow-in-right"></i> Sign in
                </button>
              </div>
            </div>
          </div>
        )}

        {signedIn && st.incomingCall && (
          <div id="incoming-call-bar" className="card incoming-call-card" style={{ borderLeft: '4px solid var(--success)', marginBottom: '0.75rem' }}>
            <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', gap: 10, flexWrap: 'wrap' }}>
              <div>
                <strong id="incoming-call-from">Incoming call from {st.incomingCall.label || peerLabelText(st.incomingCall.from)}</strong>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>PeerJS WebRTC Audio</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn-primary-grad" style={{ background: 'var(--success)' }} onClick={() => answerVoiceCall()}>
                  <i className="bi bi-telephone-fill"></i> Answer
                </button>
                <button className="btn-outline" style={{ color: 'var(--danger)' }} onClick={() => endVoiceCall()}>Decline</button>
              </div>
            </div>
          </div>
        )}

        {signedIn && (
          <div id="chat-box-card" className="card chat-box chat-box-pro">
            <div className="chat-topbar">
              <div className="chat-peer-head">
                <div className="chat-peer-avatar">
                  <Avatar name={peerLabel || 'Rider'} />
                  <span className={`chat-presence-dot${activeCount ? ' online' : ''}`} title={activeCount ? `${activeCount} peer(s) connected` : 'No live peers yet'} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <h4 id="chat-room-title" className="chat-room-title">{currentPeer && currentPeer !== 'public' ? peerLabel : 'Vehicle Open-ID Chat'}</h4>
                  <span style={{ fontSize: '0.74rem', color: 'var(--muted)' }} id="chat-peer-sub">
                    {veh ? `You are chatting as ${veh} · P2P WebRTC` : 'Registered riders · vehicle open-ID · P2P WebRTC'}
                  </span>
                </div>
              </div>
              <div className="chat-toolbar">
                <select
                  id="chat-target-select"
                  className="form-input chat-peer-select"
                  value={currentPeer}
                  onChange={(e) => store.set({ chatPeer: e.target.value })}
                  title="Choose who to message"
                >
                  <option value="">Public room</option>
                  {peers.map((pid) => (
                    <option value={pid} key={pid}>
                      {peerLabelText(pid)}{(st.activePeerIds || []).includes(pid) ? '' : ' (not connected)'}
                    </option>
                  ))}
                </select>
                <button className="btn-outline chat-tool-btn" onClick={() => startVoiceCall()} id="btn-voice-call" title="Start WebRTC Voice Call">
                  <i className="bi bi-telephone"></i>
                </button>
                <button className="btn-outline chat-tool-btn" onClick={() => shareInviteLink()} title="Copy Invite Link"><i className="bi bi-share"></i></button>
              </div>
            </div>

            <div className="chat-id-strip">
              <div className="open-id-bar">
                <i className="bi bi-car-front-fill" style={{ color: 'var(--primary)' }}></i>
                <span>Your open ID</span>
                <span className="open-id-pill" id="my-open-id-pill">{openIdText}</span>
                <button className="copy-mini" onClick={() => copyMyOpenId()} title="Copy my vehicle open ID"><i className="bi bi-clipboard"></i></button>
                <span className="open-id-hint">Message any rider by their vehicle number</span>
              </div>
              <form className="chat-connect-form" onSubmit={submitTarget}>
                <i className="bi bi-search chat-connect-icon"></i>
                <input
                  type="text"
                  id="target-peer-input"
                  className="form-input"
                  placeholder="Vehicle No. e.g. TS09AB1234"
                  autoCapitalize="characters"
                  value={target}
                  onChange={(e) => { setTarget(e.target.value); store.set({ chatTargetInput: e.target.value }); }}
                />
                <button type="submit" className="btn-outline"><i className="bi bi-plug"></i> Connect</button>
              </form>
              <div id="chat-backend-note" className="chat-backend-note">
                {appsScriptUrl()
                  ? 'Open backend connected ✓ — messages are also delivered when a host is offline.'
                  : 'P2P works when both riders are online. Add the free open backend in Settings to deliver messages while a host is offline.'}
              </div>
            </div>

            <div className="chat-messages chat-messages-pro" id="chat-messages" ref={messagesRef}>
              {!messages.length ? (
                <div className="chat-empty">
                  <div className="chat-empty-art"><i className="bi bi-chat-dots-fill"></i></div>
                  <strong>Start a gully conversation</strong>
                  <p>Enter a ride host’s vehicle number (e.g. <strong>TS09AB1234</strong>) above, or pick a rider from the dropdown. Your messages stay tied to your own registration number.</p>
                </div>
              ) : messages.map((m, i) => {
                const isImage = (m.mimeType || '').startsWith('image/');
                const prev = messages[i - 1];
                const grouped = prev && !!prev.mine === !!m.mine && (m.ts - prev.ts) < 120000;
                return (
                  <div className={`chat-msg-row${m.mine ? ' mine' : ''}${grouped ? ' grouped' : ''}`} key={m.mid || `${m.ts}-${i}`}>
                    {!m.mine && !grouped && (
                      <div className="chat-msg-avatar"><Avatar name={m.from || 'Rider'} size="sm" /></div>
                    )}
                    {!m.mine && grouped && <span className="chat-msg-avatar-spacer" aria-hidden="true" />}
                    <div className={`msg-bubble${m.mine ? ' mine' : ''}${m.fileUrl ? ' has-media' : ''}`}>
                      {m.text && <div className="msg-text">{m.text}</div>}
                      {m.fileUrl && (isImage ? (
                        <img
                          src={m.fileUrl}
                          className="msg-image"
                          onClick={() => openLightbox(m.fileUrl, 'Chat photo')}
                          alt="Chat attachment"
                        />
                      ) : (
                        <a href={m.fileUrl} download className="msg-file-link">
                          <i className="bi bi-paperclip"></i> Download attachment
                        </a>
                      ))}
                      <div className="msg-meta">
                        {!grouped && (m.from || 'Rider')}{m.fromVehicle ? ` (${m.fromVehicle})` : ''}{m.peer && m.peer !== 'public' ? ` → ${peerLabelText(m.peer)}` : ''} · {m.time}
                        {m.mine && <i className="bi bi-check2-all msg-tick"></i>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="chat-quick-row" aria-label="Quick replies">
              {QUICK_REPLIES.map((q) => (
                <button
                  type="button"
                  className="chat-quick-chip"
                  key={q.label}
                  onClick={async () => {
                    if (q.label === 'Share live location') {
                      const c = st.coords;
                      await sendChatMessage(`My live location (${veh || 'GullyRadar rider'}): https://maps.google.com/?q=${Number(c.lat).toFixed(5)},${Number(c.lng).toFixed(5)}`);
                    } else {
                      setDraft((d) => (d ? `${d} ${q.label}` : q.label));
                    }
                  }}
                >
                  <i className={`bi ${q.icon}`}></i> {q.label}
                </button>
              ))}
            </div>

            <form className="chat-input-row chat-composer" onSubmit={submitMessage}>
              <input
                type="file"
                id="chat-file-input"
                className="hidden"
                ref={fileRef}
                onChange={(e) => { const f = e.target.files?.[0]; if (f) sendChatFile(f); e.target.value = ''; }}
              />
              <button type="button" className="btn-outline chat-compose-btn" onClick={() => fileRef.current?.click()} title="Send Photo/File (P2P)">
                <i className="bi bi-paperclip"></i>
              </button>
              <button type="button" className="btn-outline chat-compose-btn" id="btn-mic-chat" onClick={() => startVoiceToText((txt) => setDraft((d) => (d ? d + ' ' + txt : txt)))} title="Voice to Text">
                <i className="bi bi-mic"></i>
              </button>
              <input
                type="text"
                id="chat-input"
                className="form-input chat-input"
                placeholder={`Message ${peerLabel || 'a rider by vehicle number'}…`}
                autoComplete="off"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button type="submit" className="btn-primary-grad chat-send-btn" aria-label="Send message"><i className="bi bi-send-fill"></i></button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

export { getPeer, vehicleFromPeerId };
