import { useEffect, useRef, useState } from 'react';
import { useStore } from '../../app/store.js';
import { openModal, openNotifications } from '../../app/ui.js';
import { switchTab } from '../../app/navigation.js';
import { applyTheme, handleSettingsAuth, openAuthModal, toggleTheme } from '../../services/account.js';
import { requestGPS } from '../../services/location.js';
import { openRiderCard } from '../../services/social.js';
import { installPwa } from '../../services/pwa.js';
import Avatar from '../ui/Avatar.jsx';

export default function Header() {
  const st = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef(null);
  const menuRef = useRef(null);
  const menuDrag = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [menuOpen]);

  const onMenuGrabDown = (e) => {
    menuDrag.current = { y: e.clientY, dy: 0 };
    try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* ignore */ }
  };
  const onMenuGrabMove = (e) => {
    if (!menuDrag.current || !menuRef.current) return;
    const dy = Math.max(0, e.clientY - menuDrag.current.y);
    menuDrag.current.dy = dy;
    menuRef.current.style.transform = `translateY(${dy}px)`;
  };
  const onMenuGrabEnd = () => {
    if (!menuDrag.current) return;
    const { dy } = menuDrag.current;
    menuDrag.current = null;
    if (menuRef.current) menuRef.current.style.transform = '';
    if (dy > 46) setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);
  const go = (tab) => { closeMenu(); switchTab(tab); };
  const signedIn = !!st.authUser;

  return (
    <header className="top-header">
      <div className="brand" onClick={() => switchTab('map')} title="GullyRadar" role="button" tabIndex={0}>
        <img src="./gullyradar-logo.png" alt="GullyRadar logo" className="brand-logo" />
        <span className="brand-name">GullyRadar</span>
      </div>

      <div className="header-actions">
        <button
          id="gps-pill"
          className={`gps-pill ${st.gpsClass || ''}`}
          onClick={() => requestGPS(true)}
          title="Click to refresh GPS"
        >
          <i className="bi bi-geo-alt-fill"></i>
          <span id="gps-pill-text">{st.gpsText || 'Locating…'}</span>
        </button>

        <button className="btn-icon" onClick={() => switchTab('ai')} title="Ask RAGina AI">
          <i className="bi bi-stars" style={{ color: 'var(--primary)' }}></i>
        </button>

        <button className="btn-icon header-theme-btn" onClick={toggleTheme} title={`Theme: ${st.theme === 'space' ? 'Space' : st.theme === 'dark' ? 'Dark' : 'Light'} — tap to switch`}>
          <i className={`bi ${st.theme === 'space' ? 'bi-rocket-takeoff-fill' : st.theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars'}`}></i>
        </button>

        <button className="btn-icon" onClick={openNotifications} title="Notifications">
          <i className="bi bi-bell"></i>
          {(st.notifications || []).length > 0 && <span id="notif-dot" className="notif-dot"></span>}
        </button>

        {!signedIn && (
          <button id="btn-auth" className="btn-outline" onClick={() => openAuthModal('login')} style={{ padding: '0.38rem 0.75rem' }}>
            <i className="bi bi-person-lock"></i> <span>Sign In</span>
          </button>
        )}

        <div className="user-chip-wrap" ref={wrapRef}>
          <button
            id="header-user-chip"
            className="user-chip"
            onClick={() => setMenuOpen((v) => !v)}
            title="Account, settings & preferences"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            {signedIn ? <Avatar name={st.profile.name} photo={st.profile.photo} /> : <div className="user-avatar">GR</div>}
            <span className="user-name-label" id="header-username">{signedIn ? st.profile.name : 'Guest'}</span>
            <i className="bi bi-chevron-down" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}></i>
          </button>

          {menuOpen && (
            <div id="avatar-menu" className="gr-menu" role="menu" ref={menuRef}>
              <div
                className="gr-menu-grab"
                title="Pull down to close"
                onPointerDown={onMenuGrabDown}
                onPointerMove={onMenuGrabMove}
                onPointerUp={onMenuGrabEnd}
                onPointerCancel={onMenuGrabEnd}
              >
                <span className="gr-menu-grip" aria-hidden="true" />
                <span className="gr-menu-title">Menu</span>
              </div>
              <button onClick={() => go('settings')}><i className="bi bi-sliders"></i> Settings</button>
              <button onClick={() => { closeMenu(); openModal('prefs'); }}><i className="bi bi-gear"></i> Preferences</button>
              <button onClick={() => { closeMenu(); openRiderCard(st.profile.name, st.profile.photo); }}><i className="bi bi-person-vcard"></i> My rider card</button>
              <button onClick={() => { closeMenu(); toggleTheme(); }}><i className="bi bi-circle-half"></i> Toggle theme</button>
              <button onClick={() => { closeMenu(); applyTheme('space'); }}><i className="bi bi-rocket-takeoff"></i> Space theme</button>
              <button id="install-menu-btn" onClick={() => { closeMenu(); installPwa(); }}><i className="bi bi-download"></i> Install app</button>
              <button
                id="avatar-auth-action"
                onClick={() => { closeMenu(); if (signedIn) handleSettingsAuth(); else openAuthModal('login'); }}
                style={{ color: signedIn ? 'var(--danger)' : undefined }}
              >
                <i className={`bi ${signedIn ? 'bi-box-arrow-right' : 'bi-box-arrow-in-right'}`}></i> {signedIn ? 'Sign out' : 'Sign in'}
              </button>
            </div>
          )}
        </div>

        <button className="btn-primary-grad" onClick={() => openModal('lane')}>
          <i className="bi bi-plus-lg"></i>
          <span className="user-name-label">New Lane</span>
        </button>
      </div>
    </header>
  );
}
