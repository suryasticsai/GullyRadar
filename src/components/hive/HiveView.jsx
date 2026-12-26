import { useMemo, useRef, useState } from 'react';
import { useStore } from '../../app/store.js';
import { switchTab } from '../../app/navigation.js';
import { burstStars, openLightbox, openModal, showToast } from '../../app/ui.js';
import { refreshRaginaLiveContext } from '../../services/ragina/engine.js';
import {
  addComment, buildStatusGroups, deleteComment, deletePost, likePost, openHiveSnap, openRiderCard,
  openSnapComposer, openSnapViewer, openStatusViewer, sharePost, toggleComments,
} from '../../services/social.js';
import { flyTo } from '../map/mapController.js';
import { fmtDist, fmtExpiresIn, isValidLatLng } from '../../utils/format.js';
import { SNAP_TTL_MS, isSnapExpired } from '../../utils/models.js';
import Avatar from '../ui/Avatar.jsx';
import MediaSlider from '../ui/MediaSlider.jsx';
import VideoEmbed from '../ui/VideoEmbed.jsx';

function StatusCircles({ st, groups }) {
  // People without an active snap/post status still get a ring so they can be reached.
  const extraPeople = useMemo(() => {
    const known = new Set(groups.map((g) => g.author));
    const names = Array.from(new Set([
      st.profile.name,
      ...(st.lanes || []).map((l) => l.driver),
      ...(st.posts || []).map((p) => p.author),
    ])).filter((n) => n && !known.has(n));
    return names.slice(0, 8).map((name) => ({
      author: name,
      photo: name === st.profile.name ? st.profile.photo || '' : ((st.posts || []).find((p) => p.author === name)?.photo || ''),
      isMe: name === st.profile.name,
      empty: true,
      unseen: false,
      items: [],
    }));
  }, [groups, st.profile, st.lanes, st.posts]);

  const circles = [...groups, ...extraPeople];
  if (!circles.length) return null;

  return (
    <div className="stories-row" id="hive-stories" aria-label="Hive status circles">
      {circles.map((g) => (
        <button
          type="button"
          className={`story-item hive-status-item${g.unseen ? ' unseen' : ''}${g.isMe ? ' me' : ''}${g.empty ? ' empty' : ''}`}
          key={g.author}
          onClick={() => {
            if (g.empty) openRiderCard(g.author, g.photo || '');
            else openStatusViewer(g.author);
          }}
          title={g.empty ? `Open ${g.author}'s rider card` : `View ${g.author}'s status`}
        >
          <span className="story-ring">
            <span className="story-inner">
              {g.photo
                ? <img src={g.photo} alt="" loading="lazy" />
                : <Avatar name={g.author} size="lg" />}
            </span>
            {g.unseen && g.items.length > 0 && <span className="status-count-badge">{g.items.length}</span>}
            {g.isMe && <span className="status-add-dot" aria-hidden="true"><i className="bi bi-plus"></i></span>}
          </span>
          <span className="story-name">{g.isMe ? 'Your status' : g.author}</span>
          {!g.empty && <span className="status-item-caption">{g.items[g.items.length - 1]?.category || 'Status'}</span>}
        </button>
      ))}
    </div>
  );
}

export default function HiveView({ active = true }) {
  const st = useStore();
  const [pulling, setPulling] = useState(false);
  const pullRef = useRef(null);
  const onPullStart = (e) => {
    const el = e.currentTarget;
    pullRef.current = el.scrollTop <= 0 ? e.touches[0].clientY : null;
  };
  const onPullMove = (e) => {
    if (pullRef.current == null) return;
    setPulling(e.touches[0].clientY - pullRef.current > 80);
  };
  const onPullEnd = () => {
    if (pulling) {
      refreshRaginaLiveContext(true);
      showToast('Hive refreshed', 'success');
    }
    pullRef.current = null;
    setPulling(false);
  };
  const now = Date.now();
  const posts = (st.posts || []).filter((p) => !p.expiresAt || Number(p.expiresAt) > now);
  const groups = useMemo(() => buildStatusGroups(st, now), [st.snaps, st.posts, st.viewedStories, st.profile]);
  const activeSnaps = (st.snaps || []).filter((s) => !s.archived && !isSnapExpired(s, now)).length;

  const locatePost = (p) => {
    if (!isValidLatLng(Number(p.lat), Number(p.lng))) { showToast('No location attached', 'warn'); return; }
    switchTab('map');
    setTimeout(() => flyTo(Number(p.lat), Number(p.lng), 16), 160);
  };

  return (
    <section
      id="view-hive"
      className={`view-section${active ? ' active' : ''}`}
      onTouchStart={onPullStart}
      onTouchMove={onPullMove}
      onTouchEnd={onPullEnd}
      onTouchCancel={onPullEnd}
    >
      {pulling && <div className="pull-refresh-indicator"><i className="fa-solid fa-rotate-right fa-spin"></i> Release to refresh Hive</div>}
      <div className="container-max">
        <div className="hive-topline">
          <div>
            <h2 className="hive-title">The Hive</h2>
            <p className="hive-subtitle">
              Status circles, community posts &amp; map snaps
              {activeSnaps > 0 ? ` · ${activeSnaps} live on the map` : ''}
            </p>
          </div>
          <div className="hive-topline-actions">
            <button className="btn-outline" onClick={() => openSnapComposer()}><i className="bi bi-camera-fill"></i> Snap to map</button>
            <button className="btn-primary-grad" onClick={() => openModal('post')}><i className="bi bi-pencil-square"></i> New Post</button>
          </div>
        </div>

        <StatusCircles st={st} groups={groups} />

        <div className="card hive-hero-card">
          <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1.1rem' }} id="hive-greeting">
                Hey {st.profile.name}, welcome to Hyderabad GullyRadar <i className="fa-solid fa-hand-sparkles"></i>
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>
                Tap a glowing circle to open a status story — heart it, comment, or jump to its map pin. Map snaps hover as tiny photos for 24h, then archive here as coloured dots.
              </p>
            </div>
            <div className="hive-quick-actions">
              <button className="btn-outline" onClick={() => { switchTab('map'); showToast('Long-press anywhere on the map to drop an InstaSnap', 'info'); }}>
                <i className="bi bi-geo-alt"></i> Long-press map to snap
              </button>
            </div>
          </div>
        </div>

        <div id="hive-posts">
          {posts.length === 0 ? (
            <div className="card">
              <div className="card-body" style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem' }}>
                No Hyderabad updates posted yet. Tap <strong>New Post</strong> to share traffic, a meetup or a photo!
              </div>
            </div>
          ) : posts.map((p) => {
            const liked = (p.likedBy || []).includes(st.profile.name);
            const isMine = p.author === st.profile.name;
            const comments = p.comments || [];
            const images = Array.isArray(p.images) && p.images.length ? p.images : (p.img ? [p.img] : []);
            const links = Array.isArray(p.links) ? p.links : [];
            const tags = Array.isArray(p.tags) ? p.tags : [];
            const focused = st.hiveFocusPostId === p.id;
            const snapLive = p.archivedSnap || (p.snapId && (st.snaps || []).some((s) => s.id === p.snapId && !s.archived && !isSnapExpired(s, now)));
            return (
              <div className={`card hive-post-card${focused ? ' focus-flash' : ''}`} key={p.id} id={`post-${p.id}`}>
                <div className="card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }} onClick={() => openRiderCard(p.author, p.photo || '')}>
                      <Avatar name={p.author} photo={p.photo || ''} />
                      <div>
                        <strong style={{ fontSize: '0.88rem' }}>{p.author}</strong>
                        <span style={{ color: 'var(--muted)', fontWeight: 400, fontSize: '0.75rem' }}> · {p.time}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                      {p.snapId && p.status && p.status !== 'reported' && <span className="pill-badge amber" style={{ fontSize: '.66rem' }}><i className="bi bi-signpost-split"></i> {p.status}</span>}
                      {p.snapId && Number(p.eventAt) > 0 && <span className="pill-badge" style={{ fontSize: '.66rem' }}><i className="bi bi-calendar-event"></i> {new Date(Number(p.eventAt)).toLocaleDateString([], { day: 'numeric', month: 'short' })} · {(p.rsvps || []).length} going</span>}
                      {p.archivedSnap && <span className="pill-badge amber" style={{ fontSize: '.66rem' }}><i className="bi bi-hourglass-bottom"></i> Archived snap</span>}
                      <span className="pill-badge">{p.tag}</span>
                      {p.expiresAt ? (
                        <span className="pill-badge amber" style={{ fontSize: '.66rem' }}>
                          <i className="bi bi-hourglass-split"></i> {new Date(Number(p.expiresAt)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <h4 className="hive-post-title">{p.title}</h4>
                  <p className="hive-post-body">{p.body}</p>
                  {images.length > 0 && (
                    <MediaSlider
                      images={images}
                      alt={p.title || 'Hive photo'}
                      className="hive-slider"
                      onOpen={(src) => openModal('lightbox', { src, images, caption: p.title || p.body || 'Hive photo' })}
                    />
                  )}
                  {p.videoUrl && <VideoEmbed url={p.videoUrl} title={p.title || 'Hive video'} className="hive-video" />}
                  {tags.length > 0 && (
                    <div className="pill-row">
                      {tags.map((t) => <span className="pill-badge subtle" key={t}>#{t}</span>)}
                    </div>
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
                  <div className="post-actions">
                    <button className={`action-btn${liked ? ' liked' : ''}`} onClick={(e) => { likePost(p.id); burstStars({ x: e.clientX, y: e.clientY }, 14); }}>
                      <i className={`bi bi-heart${liked ? '-fill' : ''}`}></i> {Number(p.likes || 0)}
                    </button>
                    <button className="action-btn" onClick={() => toggleComments(p.id)}>
                      <i className="bi bi-chat"></i> {comments.length}
                    </button>
                    <button className="action-btn" onClick={() => sharePost(p.id)}><i className="bi bi-share"></i> Share</button>
                    {p.lat != null && p.lng != null && (
                      <button className="action-btn" onClick={() => locatePost(p)}><i className="bi bi-geo-alt"></i> On map</button>
                    )}
                    {p.snapId && (
                      <button className="action-btn" onClick={() => { const snap = (st.snaps || []).find((s) => s.id === p.snapId); if (snap) openSnapViewer(snap.id); else showToast('Snap details archived', 'info'); }}>
                        <i className="bi bi-camera"></i> Snap
                      </button>
                    )}
                    {p.snapId && (
                      <button className="action-btn" onClick={() => openHiveSnap(p.snapId)}><i className="bi bi-hash"></i> Link</button>
                    )}
                    {isMine && (
                      <button className="action-btn danger" onClick={() => deletePost(p.id)}><i className="bi bi-trash"></i> Delete</button>
                    )}
                  </div>
                  <div className={`comments-box${p.showComments ? '' : ' hidden'}`}>
                    {comments.map((c) => (
                      <div className="comment-row" key={c.id}>
                        <Avatar name={c.author} photo={c.photo || ''} size="sm" />
                        <div className="comment-body">
                          <div style={{ fontWeight: 600, fontSize: '0.75rem' }}>
                            {c.author} <span className="comment-meta">· {c.time}</span>
                          </div>
                          <div>{c.text}</div>
                        </div>
                        {c.author === st.profile.name && (
                          <button className="comment-del" onClick={() => deleteComment(p.id, c.id)} title="Delete comment">
                            <i className="bi bi-trash"></i>
                          </button>
                        )}
                      </div>
                    ))}
                    {p.allowComments === false ? (
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Comments are turned off for this post.</div>
                    ) : (
                      <form
                        className="comment-input-row"
                        onSubmit={(e) => {
                          e.preventDefault();
                          const input = e.currentTarget.querySelector('input');
                          addComment(p.id, input.value);
                          input.value = '';
                        }}
                      >
                        <input className="form-input" placeholder="Write a comment..." maxLength={240} />
                        <button className="btn-primary-grad" type="submit"><i className="bi bi-send-fill"></i></button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card" style={{ marginTop: '1rem' }}>
          <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <img src="./gullyradar-logo.png" alt="GullyRadar" className="credits-logo" style={{ width: 44, height: 44 }} />
            <div style={{ flex: 1, minWidth: 180 }}>
              <div style={{ fontWeight: 700 }}>Made by Sai Varakala</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                Community radar for Hyderabad · <a href="https://github.com/suryasticsai" target="_blank" rel="noopener">@suryasticsai</a>
              </div>
            </div>
            <a className="btn-primary-grad" href="https://github.com/suryasticsai/GullyRadar" target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>
              <i className="bi bi-star-fill"></i> Star the repo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export { fmtDist, fmtExpiresIn, SNAP_TTL_MS };
