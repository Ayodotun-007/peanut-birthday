import { useState } from "react";

const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);

// Shows a photo or video. If the file is missing, shows a friendly
// placeholder telling you where to put it.
export default function Media({ src, alt = "", controls = false, focus }) {
  // focus picks which part of a cropped photo stays visible, e.g. "top" or "50% 20%"
  const style = focus ? { objectPosition: focus } : undefined;
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="placeholder">
        <span>
          📷
          <br />
          add <b>public/{src || "photos/…"}</b>
        </span>
      </div>
    );
  }
  if (isVideo(src)) {
    return (
      <video
        src={src}
        className="media"
        style={style}
        playsInline
        loop
        muted={!controls}
        autoPlay={!controls}
        controls={controls}
        onError={() => setFailed(true)}
      />
    );
  }
  return <img src={src} alt={alt} className="media" style={style} loading="lazy" onError={() => setFailed(true)} />;
}
