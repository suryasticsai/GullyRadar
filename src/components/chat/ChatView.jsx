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
      <div className="container-max">
        {!signedIn && (
          <div id="chat-auth-gate" className="card">
            <div className="card-body" style={{ textAlign: 'center', display: 'grid', gap: 10, justifyItems: 'center' }}>
              <i className="bi bi-car-front-fill" style={{ fontSize: '2rem', color: 'var(--primary)' }}></i>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>Chat by vehicle registration number</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--muted)', maxWidth: 420 }}>
                No phone numbers, no API keys. Your vehicle registration is your open ID. Create an account with your vehicle number to message a ride host's vehicle ID (like <strong>TS09AB1234</strong>) directly.
              </p>
              <button className="btn-primary-grad" onClick={() => openModal('auth', { mode: 'signup' })}>
                <i className="bi bi-person-plus"></i> Create rider account
              </button>
            </div>
          </div>
        )}

        {signedIn && st.incomingCall && (
          <div id="incoming-call-bar" className="card" style={{ borderLeft: '4px solid var(--success)', marginBottom: '0.75rem' }}>
            <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem' }}>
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
          <div id="chat-box-card" className="card chat-box">
            <div className="card-header" style={{ flexWrap: 'wrap', gap: 8 }}>
              <div>
                <h4 id="chat-room-title">Vehicle Open-ID Chat</h4>
                <span style={{ fontSize: '0.74rem', color: 'var(--muted)' }} id="chat-peer-sub">
                  {veh ? `You are chatting as ${veh} · vehicle open-ID · P2P WebRTC` : 'Registered riders · vehicle open-ID · P2P WebRTC'}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <select
                  id="chat-target-select"
                  className="form-input"
                  style={{ width: 170, padding: '0.35rem 0.65rem' }}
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
                <button className="btn-outline" onClick={() => startVoiceCall()} id="btn-voice-call" title="Start WebRTC Voice Call">
                  <i className="bi bi-telephone"></i>
                </button>
                <button className="btn-outline" onClick={() => shareInviteLink()} title="Copy Invite Link"><i className="bi bi-share"></i></button>
              </div>
            </div>
            <div className="card-body" style={{ padding: '0.75rem 1rem 0' }}>
              <div className="open-id-bar">
                <i className="bi bi-car-front-fill" style={{ color: 'var(--primary)' }}></i>
                <span>Your open ID</span>
                <span className="open-id-pill" id="my-open-id-pill">{openIdText}</span>
                <button className="copy-mini" onClick={() => copyMyOpenId()} title="Copy my vehicle open ID"><i className="bi bi-clipboard"></i></button>
                <span style={{ color: 'var(--muted)', marginLeft: 'auto' }}>Message any rider by their vehicle number ↓</span>
              </div>
              <form style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }} onSubmit={submitTarget}>
                <input
                  type="text"
                  id="target-peer-input"
                  className="form-input"
                  placeholder="Vehicle No. e.g. TS09AB1234"
                  style={{ flex: 1, minWidth: 170, padding: '0.35rem 0.65rem' }}
                  autoCapitalize="characters"
                  value={target}
                  onChange={(e) => { setTarget(e.target.value); store.set({ chatTargetInput: e.target.value }); }}
                />
                <button type="submit" className="btn-outline"><i className="bi bi-plug"></i> Connect</button>
              </form>
              <div id="chat-backend-note" style={{ fontSize: '0.7rem', color: 'var(--muted)', margin: '-4px 0 8px' }}>
                {appsScriptUrl()
                  ? 'Open backend connected ✓ — messages are also delivered when a host is offline.'
                  : 'P2P works when both riders are online. Add the free open backend in Settings to deliver messages while a host is offline.'}
              </div>
            </div>
            <div className="chat-messages" id="chat-messages" ref={messagesRef}>
              {!(st.messages || []).length ? (
                <div style={{ textAlign: 'center', color: 'var(--muted)', margin: 'auto', fontSize: '0.84rem', maxWidth: 320 }}>
                  No messages yet. Enter a ride host’s vehicle number (e.g. <strong>TS09AB1234</strong>) above to start a conversation from your own registration number.
                </div>
              ) : (st.messages || []).map((m, i) => {
                const isImage = (m.mimeType || '').startsWith('image/');
                return (
                  <div className={`msg-bubble${m.mine ? ' mine' : ''}`} key={m.mid || `${m.ts}-${i}`}>
                    <div>{m.text}</div>
                    {m.fileUrl && (isImage ? (
                      <img
                        src={m.fileUrl}
                        style={{ maxWidth: 200, borderRadius: 8, marginTop: 6, display: 'block', cursor: 'zoom-in' }}
                        onClick={() => openLightbox(m.fileUrl, 'Chat photo')}
                        alt="Chat attachment"
                      />
                    ) : (
                      <a href={m.fileUrl} download style={{ color: 'inherit', textDecoration: 'underline', fontSize: '0.78rem', display: 'block', marginTop: 4 }}>
                        Download attachment
                      </a>
                    ))}
                    <div className="msg-meta">
                      {m.from}{m.fromVehicle ? ` (${m.fromVehicle})` : ''}{m.peer && m.peer !== 'public' ? ` → ${peerLabelText(m.peer)}` : ''} · {m.time}
                    </div>
                  </div>
                );
              })}
            </div>
            <form className="chat-input-row" onSubmit={submitMessage}>
              <input
                type="file"
                id="chat-file-input"
                className="hidden"
                ref={fileRef}
                onChange={(e) => { const f = e.target.files?.[0]; if (f) sendChatFile(f); e.target.value = ''; }}
              />
              <button type="button" className="btn-outline" onClick={() => fileRef.current?.click()} title="Send Photo/File (P2P)">
                <i className="bi bi-paperclip"></i>
              </button>
              <button type="button" className="btn-outline" id="btn-mic-chat" onClick={() => startVoiceToText((txt) => setDraft((d) => (d ? d + ' ' + txt : txt)))} title="Voice to Text">
                <i className="bi bi-mic"></i>
              </button>
              <input
                type="text"
                id="chat-input"
                className="form-input"
                placeholder="Message by vehicle number..."
                autoComplete="off"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button type="submit" className="btn-primary-grad"><i className="bi bi-send-fill"></i></button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

export { getPeer, vehicleFromPeerId };
