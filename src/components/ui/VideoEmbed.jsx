import { embedInfo } from '../../utils/video.js';

/** Responsive embedded-video player (YouTube/Vimeo iframe, or direct file). */
export default function VideoEmbed({ url, title = 'Embedded video', className = '' }) {
  const info = embedInfo(url);
  if (!info) return null;
  if (info.type === 'file') {
    return (
      <div className={`video-embed ${className}`}>
        <video src={info.src} controls preload="metadata" playsInline />
      </div>
    );
  }
  return (
    <div className={`video-embed ${className}`}>
      <iframe
        src={info.src}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
