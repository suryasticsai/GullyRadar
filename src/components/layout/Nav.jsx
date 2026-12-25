import { useStore } from '../../app/store.js';
import { switchTab } from '../../app/navigation.js';

const NAV_ITEMS = [
  { tab: 'map', icon: 'bi-map', label: 'Pulse Map', short: 'Pulse' },
  { tab: 'lanes', icon: 'bi-signpost-split', label: 'Lanes', short: 'Lanes', badge: true },
  { tab: 'hive', icon: 'bi-chat-square-heart', label: 'Hive', short: 'Hive' },
  { tab: 'ai', icon: 'bi-stars', label: 'RAGina AI', short: 'AI' },
  { tab: 'near', icon: 'bi-broadcast', label: 'Near Mesh', short: 'Near' },
  { tab: 'chat', icon: 'bi-chat-dots', label: 'Peer Chat', short: 'Chat' },
  { tab: 'settings', icon: 'bi-sliders', label: 'Settings', short: 'Settings' },
];

export default function Nav() {
  const st = useStore();
  const lanesCount = (st.lanes || []).length;

  return (
    <>
      <nav className="main-nav">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.tab}
            className={`nav-link${st.activeTab === item.tab ? ' active' : ''}`}
            data-tab={item.tab}
            onClick={() => switchTab(item.tab)}
          >
            <i className={`bi ${item.icon}`}></i> {item.label}
            {item.badge && <span className="nav-badge" id="badge-lanes">{lanesCount}</span>}
          </a>
        ))}
      </nav>
      <nav className="bottom-nav">
        {NAV_ITEMS.filter((i) => i.tab !== 'settings').map((item) => (
          <button
            key={item.tab}
            className={`bnav-btn${st.activeTab === item.tab ? ' active' : ''}`}
            data-tab={item.tab}
            onClick={() => switchTab(item.tab)}
          >
            <i className={`bi ${item.icon}`}></i><span>{item.short}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
