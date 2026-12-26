/** Recognises embeddable video URLs (YouTube, Vimeo, direct MP4/WebM files). */
export function embedInfo(url) {
  const u = String(url || '').trim();
  if (!/^https?:\/\//i.test(u)) return null;
  let m = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/i);
  if (m) return { type: 'youtube', id: m[1], src: `https://www.youtube.com/embed/${m[1]}` };
  m = u.match(/vimeo\.com\/(\d+)/i);
  if (m) return { type: 'vimeo', id: m[1], src: `https://player.vimeo.com/video/${m[1]}` };
  if (/\.(mp4|webm|ogg|mov)(\?|#|$)/i.test(u)) return { type: 'file', src: u };
  return null;
}

export function isEmbeddableVideo(url) {
  return !!embedInfo(url);
}
