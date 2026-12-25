import { useStore } from '../../app/store.js';
import { switchTab } from '../../app/navigation.js';
import { openLightbox, openModal, showToast } from '../../app/ui.js';
import { addComment, deleteComment, deletePost, likePost, openRiderCard, sharePost, toggleComments } from '../../services/social.js';
import { flyTo } from '../map/mapController.js';
import { fmtDist, isValidLatLng } from '../../utils/format.js';
import Avatar from '../ui/Avatar.jsx';

export default function HiveView({ active = true }) {
  const st = useStore();
  const posts = (st.posts || []).filter((p) => !p.expiresAt || Number(p.expiresAt) > Date.now());
  const drivers = Array.from(new Set([st.profile.name, ...(st.lanes || []).map((l) => l.driver)])).filter(Boolean).slice(0, 8);

  const locatePost = (p) => {
    if (!isValidLatLng(Number(p.lat), Number(p.lng))) { showToast('No location attached', 'warn'); return; }
    switchTab('map');
    setTimeout(() => flyTo(Number(p.lat), Number(p.lng), 16), 160);
  };

  return (
    <section id="view-hive" className={`view-section${active ? ' active' : ''}`}>
      <div className="container-max">
        <div className="stories-row" id="hive-stories">
          {drivers.map((name, i) => (
            <div className="story-item" key={`${name}-${i}`} onClick={() => openRiderCard(name, name === st.profile.name ? st.profile.photo : '')}>
              <div className="story-ring">
                <div className="story-inner" style={{ overflow: 'hidden' }}>
                  {name === st.profile.name && st.profile.photo
                    ? <img className="avatar-img lg" src={st.profile.photo} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <Avatar name={name} size="lg" />}
                </div>
              </div>
              <span className="story-name">{name}</span>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div>
              <h3 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1.15rem' }} id="hive-greeting">
                Hey {st.profile.name}, welcome to Hyderabad GullyRadar <i className="fa-solid fa-hand-sparkles"></i>
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>Share local traffic alerts, meetup spots, or commute updates.</p>
            </div>
            <button className="btn-primary-grad" onClick={() => openModal('post')}><i className="bi bi-pencil-square"></i> New Post</button>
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
            return (
              <div className="card" key={p.id}>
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
                      <span className="pill-badge">{p.tag}</span>
                      {p.expiresAt ? (
                        <span className="pill-badge amber" style={{ fontSize: '.66rem' }}>
                          <i className="bi bi-hourglass-split"></i> {new Date(Number(p.expiresAt)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <h4 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, marginBottom: 4 }}>{p.title}</h4>
                  <p style={{ fontSize: '0.84rem', color: 'var(--muted)', whiteSpace: 'pre-line' }}>{p.body}</p>
                  {p.img && (
                    <div className="post-media" onClick={() => openLightbox(p.img, p.title)}>
                      <img src={p.img} alt="Hive photo" loading="lazy" />
                    </div>
                  )}
                  <div className="post-actions">
                    <button className={`action-btn${liked ? ' liked' : ''}`} onClick={() => likePost(p.id)}>
                      <i className={`bi bi-heart${liked ? '-fill' : ''}`}></i> {Number(p.likes || 0)}
                    </button>
                    <button className="action-btn" onClick={() => toggleComments(p.id)}>
                      <i className="bi bi-chat"></i> {comments.length}
                    </button>
                    <button className="action-btn" onClick={() => sharePost(p.id)}><i className="bi bi-share"></i> Share</button>
                    {p.lat != null && p.lng != null && (
                      <button className="action-btn" onClick={() => locatePost(p)}><i className="bi bi-geo-alt"></i> On map</button>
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

export { fmtDist };
