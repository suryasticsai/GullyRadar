import { useEffect, useRef, useState } from 'react';
import { store, useStore } from '../../app/store.js';
import { switchTab } from '../../app/navigation.js';
import { showToast } from '../../app/ui.js';
import { askRagina, refreshRaginaLiveContext, runAiAction, getRaginaPulseText } from '../../services/ragina/engine.js';
import { formatRaginaAnswer } from '../../services/ragina/render.js';
import {
  exportRaginaThreadHtml, shareRaginaThread, exportAnswerHtml, shareAnswerText, copyAnswerText,
} from '../../services/ragina/export.js';

function quickAsk(q) {
  switchTab('ai');
  askRagina(q);
}

export default function RaginaView({ active = true }) {
  const st = useStore();
  const [prompt, setPrompt] = useState('');
  const [headerMin, setHeaderMin] = useState(true);
  const threadRef = useRef(null);
  const recRef = useRef(null);
  const [listening, setListening] = useState(false);
  const [speakingId, setSpeakingId] = useState('');

  useEffect(() => () => {
    try { recRef.current?.stop?.(); } catch { /* ignore */ }
    try { window.speechSynthesis?.cancel(); } catch { /* ignore */ }
  }, []);

  const toggleMic = () => {
    const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
    if (!SR) { showToast('Voice input is not supported in this browser', 'warn'); return; }
    if (listening) { try { recRef.current?.stop(); } catch { /* ignore */ } return; }
    const rec = new SR();
    rec.lang = 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const txt = e.results?.[0]?.[0]?.transcript || '';
      if (txt) { setPrompt(''); setHeaderMin(true); askRagina(txt); }
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    showToast('Listening… ask RAGina about Hyderabad', 'info');
    try { rec.start(); } catch { setListening(false); }
  };

  const speakAnswer = (entry) => {
    try {
      if (!window.speechSynthesis) { showToast('Speech output is not supported here', 'warn'); return; }
      if (speakingId === entry.id) { window.speechSynthesis.cancel(); setSpeakingId(''); return; }
      const clean = String(entry.text || '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/\[\[fa:[^\]]+\]\]/g, '')
        .replace(/[*_`#>]/g, ' ')
        .replace(/\|/g, ', ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 900);
      if (!clean) return;
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'en-IN';
      u.rate = 1.02;
      u.onend = () => setSpeakingId('');
      u.onerror = () => setSpeakingId('');
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      setSpeakingId(entry.id);
    } catch { setSpeakingId(''); }
  };

  useEffect(() => {
    refreshRaginaLiveContext(false);
  }, []);

  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [st.aiThread.length, st.aiProactive]);

  const submit = (e) => {
    e.preventDefault();
    const value = prompt.trim();
    if (!value) return;
    setPrompt('');
    setHeaderMin(true);
    askRagina(value);
  };

  const moreDetail = (question) => {
    const q = question || st.lastAiQuery;
    if (!q) { showToast('Ask a question first', 'info'); return; }
    askRagina(`${q} — more details with comparison table, fares and official links`);
  };

  const pulseText = getRaginaPulseText();
  const thread = st.aiThread || [];

  return (
    <section id="view-ai" className={`view-section${active ? ' active' : ''}`}>
      <div className="ai-shell">
        <div className={`ai-hero${headerMin ? ' minimized' : ''}`}>
          <img src="./gullyradar-logo.png" alt="GullyRadar" />
          <div>
            <h2>RAGina · Hyderabad AI Guide</h2>
            <p>Metro routes, live RTC buses, riders on the map, Sheets data, food &amp; navigation — with actions you can tap.</p>
          </div>
          {!headerMin && (
            <div className="ai-hero-actions">
              <button type="button" className="btn-outline" onClick={() => exportRaginaThreadHtml()} title="Download the whole chat as a standalone HTML file">
                <i className="fa-solid fa-file-arrow-down"></i> Save chat
              </button>
              <button type="button" className="btn-outline" onClick={() => shareRaginaThread()} title="Share this RAGina conversation">
                <i className="fa-solid fa-share-nodes"></i> Share
              </button>
            </div>
          )}
          <button
            type="button"
            className="ai-hero-toggle"
            aria-expanded={!headerMin}
            onClick={() => setHeaderMin((v) => !v)}
            title={headerMin ? 'Expand RAGina header, live pulse and suggestions' : 'Minimise the header to see more answers'}
          >
            <i className={`fa-solid fa-chevron-${headerMin ? 'down' : 'up'}`}></i> {headerMin ? 'Expand' : 'Minimise'}
          </button>
        </div>

        {!headerMin && (
          <div className="ai-pulse" id="ragina-pulse">
            <i className="fa-solid fa-satellite-dish"></i>
            <span id="ragina-pulse-text">{pulseText}</span>
          </div>
        )}

        {!headerMin && (st.aiProactive || []).length > 0 && (
          <div className="ai-proactive" id="ai-proactive" aria-label="Proactive RAGina suggestions">
            {(st.aiProactive || []).map((a) => (
              <button type="button" className="ai-chip-btn" key={a.key} onClick={() => runAiAction(a.key)}>
                <i className={`fa-solid fa-${String(a.icon || 'bolt').replace(/[^a-z0-9-]/gi, '')}`}></i> {a.label}
              </button>
            ))}
          </div>
        )}

        <div className="ai-thread" id="ai-thread" ref={threadRef}>
          <div className="ai-msg">
            <div className="ai-card">
              <div className="ai-card-head">
                <img src="./gullyradar-logo.png" alt="" /> RAGina <span className="ai-badge">Hyderabad buddy · live on your map</span>
              </div>
              <div className="ai-card-body">
                Hey! <i className="fa-solid fa-hand-sparkles"></i> I'm RAGina — think of me as your Hyderabad friend sitting on this map. I can see <strong>live RTC buses</strong>, riders, Hive posts, open rides and your Sheets data, and I can point at places right here on the map. Try me with:
                <div className="ai-table-strip">
                  <span className="pill-badge"><i className="fa-solid fa-train-subway"></i>Ameerpet → HITEC City</span>
                  <span className="pill-badge"><i className="fa-solid fa-bus-simple"></i>Live RTC buses near me</span>
                  <span className="pill-badge"><i className="fa-solid fa-users"></i>Open rides &amp; seats</span>
                  <span className="pill-badge"><i className="fa-solid fa-square-rss"></i>Latest Hive posts</span>
                  <span className="pill-badge"><i className="fa-solid fa-diamond-turn-right"></i>Navigate to Charminar</span>
                </div>
                <div className="ai-footnote">
                  <i className="fa-solid fa-circle-info"></i> Note: Charminar has <strong>no operational metro station yet</strong> — I route old-city trips via MG Bus Station + TGSRTC/auto.
                </div>
              </div>
            </div>
          </div>

          {thread.map((e) => {
            if (e.role === 'user') {
              return (
                <div className="ai-msg ai-msg-user" key={e.id}>
                  <div className="ai-user-bubble">{e.text}</div>
                </div>
              );
            }
            if (e.pending) {
              return (
                <div className="ai-msg" key={e.id}>
                  <div className="ai-card">
                    <div className="ai-card-head"><img src="./gullyradar-logo.png" alt="" /> RAGina <span className="ai-badge">thinking…</span></div>
                    <div className="ai-thinking">
                      <div className="ai-shimmer" style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0 }}></div>
                      Checking live map, RTC GPS &amp; Sheets…
                    </div>
                  </div>
                </div>
              );
            }
            const meta = e.meta || {};
            const sourceBits = [];
            if (meta.source) sourceBits.push(meta.source);
            if (Array.isArray(meta.dataUsed) && meta.dataUsed.length) sourceBits.push('Data: ' + meta.dataUsed.join(', '));
            const actions = Array.isArray(meta.actions) ? meta.actions : [];
            return (
              <div className="ai-msg" key={e.id}>
                <div className="ai-card" data-ai-id={e.id}>
                  <div className="ai-card-head"><img src="./gullyradar-logo.png" alt="" /> RAGina <span className="ai-badge">{meta.badge || 'Hyderabad buddy · live on your map'}</span></div>
                  <div className="ai-card-body">
                    <div dangerouslySetInnerHTML={{ __html: formatRaginaAnswer(e.text || '') }} />
                    {sourceBits.length > 0 && (
                      <div className="ai-footnote"><i className="fa-solid fa-database"></i> {sourceBits.join(' · ')}</div>
                    )}
                  </div>
                  <div className="ai-card-actions">
                    {actions.map((a) => (
                      <button type="button" className="action-btn" key={a.key} onClick={() => runAiAction(a.key)}>
                        <i className={`fa-solid fa-${String(a.icon || 'bolt').replace(/[^a-z0-9-]/gi, '')}`}></i> {a.label || 'Action'}
                      </button>
                    ))}
                    <button type="button" className="action-btn" onClick={() => speakAnswer(e)}><i className={`fa-solid fa-${speakingId === e.id ? 'stop' : 'volume-high'}`}></i> {speakingId === e.id ? 'Stop' : 'Listen'}</button>
                    <button type="button" className="action-btn" onClick={() => copyAnswerText(e)}><i className="fa-solid fa-copy"></i> Copy</button>
                    <button type="button" className="action-btn" onClick={() => exportAnswerHtml(e)}><i className="fa-solid fa-file-arrow-down"></i> Export HTML</button>
                    <button type="button" className="action-btn" onClick={() => shareAnswerText(e)}><i className="fa-solid fa-share-nodes"></i> Share</button>
                    <button type="button" className="action-btn" onClick={() => moreDetail(e.question || st.lastAiQuery)}><i className="fa-solid fa-arrows-rotate"></i> More detail</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="ai-suggestions" id="ai-suggestions">
          <button type="button" className="map-chip" onClick={() => quickAsk('What is live near me?')}><i className="fa-solid fa-satellite-dish"></i>Live near me</button>
          <button type="button" className="map-chip" onClick={() => quickAsk('Show live RTC buses near me')}><i className="fa-solid fa-bus-simple"></i>Live RTC buses</button>
          <button type="button" className="map-chip" onClick={() => quickAsk('Show open rides and seats')}><i className="fa-solid fa-signpost-split"></i>Open rides</button>
          <button type="button" className="map-chip" onClick={() => quickAsk('Latest Hive community posts')}><i className="fa-solid fa-square-rss"></i>Hive posts</button>
          <button type="button" className="map-chip" onClick={() => quickAsk('How to go from Ameerpet to HITEC City?')}><i className="fa-solid fa-train-subway"></i>Ameerpet → HITEC City</button>
          <button type="button" className="map-chip" onClick={() => quickAsk('Nearest metro station to Charminar?')}><i className="fa-solid fa-train"></i>Old city metro</button>
          <button type="button" className="map-chip" onClick={() => quickAsk('Best way to reach RGIA airport from HITEC City?')}><i className="fa-solid fa-plane-departure"></i>RGIA airport</button>
          <button type="button" className="map-chip" onClick={() => quickAsk('Navigate to HITEC City')}><i className="fa-solid fa-diamond-turn-right"></i>Navigate</button>
          <button type="button" className="map-chip" onClick={() => quickAsk('Navigate to the nearest bus')}><i className="fa-solid fa-bus-simple"></i>Nearest bus</button>
          <button type="button" className="map-chip" onClick={() => quickAsk('Show Hyderabad places A to Z')}><i className="fa-solid fa-list-ul"></i>Places A–Z</button>
        </div>

        <form className="ai-input-bar" onSubmit={submit}>
          <input
            type="text"
            id="ai-prompt-input"
            className="form-input"
            placeholder="Ask RAGina about Hyderabad, live buses, rides, posts or navigation…"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            required
          />
          <button type="button" className={`btn-outline ai-mic-btn${listening ? ' listening' : ''}`} onClick={toggleMic} aria-label={listening ? 'Stop listening' : 'Ask by voice'} title={listening ? 'Listening… tap to stop' : 'Ask RAGina by voice'}>
            <i className={`fa-solid fa-${listening ? 'microphone-lines-slash' : 'microphone'}`}></i>
          </button>
          <button type="submit" className="btn-primary-grad" aria-label="Ask RAGina"><i className="bi bi-send-fill"></i></button>
        </form>
      </div>
    </section>
  );
}
