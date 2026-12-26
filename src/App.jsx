import { useEffect } from 'react';
import { useStore } from './app/store.js';
import { bootApp } from './boot.js';
import Splash from './components/layout/Splash.jsx';
import Header from './components/layout/Header.jsx';
import Nav from './components/layout/Nav.jsx';
import Toasts from './components/layout/Toasts.jsx';
import Modals from './components/modals/Modals.jsx';
import MapView from './components/map/MapView.jsx';
import LanesView from './components/lanes/LanesView.jsx';
import HiveView from './components/hive/HiveView.jsx';
import RaginaView from './components/ai/RaginaView.jsx';
import NearView from './components/near/NearView.jsx';
import ChatView from './components/chat/ChatView.jsx';
import SettingsView from './components/settings/SettingsView.jsx';
import SpaceScene from './components/ui/SpaceScene.jsx';

export default function App() {
  const st = useStore();
  const tab = st.activeTab;

  useEffect(() => { bootApp(); }, []);

  return (
    <>
      {st.theme === 'space' && <SpaceScene bearing={st.mapUi?.bearing || 0} />}
      <Splash />
      <div className="app-shell">
        <Header />
        <main className="main-viewport">
          <MapView active={tab === 'map'} />
          <LanesView active={tab === 'lanes'} />
          <HiveView active={tab === 'hive'} />
          <RaginaView active={tab === 'ai'} />
          <NearView active={tab === 'near'} />
          <ChatView active={tab === 'chat'} />
          <SettingsView active={tab === 'settings'} />
        </main>
        <Nav />
      </div>
      <Toasts />
      <Modals />
    </>
  );
}
