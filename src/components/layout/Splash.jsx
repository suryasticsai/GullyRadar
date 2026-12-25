import { useEffect, useState } from 'react';
import { store, useStore } from '../../app/store.js';

export default function Splash() {
  const st = useStore();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const fade = setTimeout(() => setLeaving(true), 450);
    const done = setTimeout(() => store.set({ splash: false }), 850);
    return () => { clearTimeout(fade); clearTimeout(done); };
  }, []);

  if (!st.splash) return null;
  return (
    <div id="splash" style={{ opacity: leaving ? 0 : 1 }}>
      <div className="splash-inner">
        <img src="./gullyradar-logo.png" alt="GullyRadar logo" />
        <div className="splash-name">GullyRadar</div>
        <div className="splash-sub">See your gully, live</div>
      </div>
    </div>
  );
}
