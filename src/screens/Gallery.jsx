import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import content from "../content";
import Screen from "../components/Screen";
import BackButton from "../components/BackButton";
import Media from "../components/Media";
import { useTypewriter } from "../hooks";

export default function Gallery({ onBack }) {
  const { gallery } = content;
  const photos = gallery.photos;
  const search = useTypewriter(gallery.searchText, { speed: 70 });
  const [open, setOpen] = useState(null); // index of the enlarged photo
  const [phone, setPhone] = useState(null); // element the popup renders into
  useEffect(() => setPhone(document.querySelector(".phone")), []);

  const step = (d) => setOpen((i) => (i + d + photos.length) % photos.length);

  return (
    <Screen className="top">
      <BackButton onClick={onBack} />
      <h1 className="title gallery-title">{gallery.title}</h1>

      <div className="search">
        <span aria-hidden="true">🔍</span>
        <span className="search-text">
          {search.shown}
          <span className="caret" />
        </span>
        <span aria-hidden="true">🎙️</span>
      </div>
      <div className="grid">
        {photos.map((p, i) => (
          <motion.button
            key={p.src + i}
            className="photo-tile"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <Media src={p.src} alt={p.caption} focus={p.focus} />
          </motion.button>
        ))}
      </div>

      {/* Rendered into the phone card (not this scrolling screen) so it always covers the view */}
      {phone && createPortal(
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="lightbox"
            onClick={() => setOpen(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.figure
              key={open}
              className="polaroid big"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, rotate: -6 }}
              animate={{ scale: 1, rotate: -2 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <div className="polaroid-media">
                <Media key={photos[open].src} src={photos[open].src} alt={photos[open].caption} controls />
              </div>
              <figcaption>{photos[open].caption}</figcaption>
            </motion.figure>
            {photos.length > 1 && (
              <div className="lightbox-nav" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => step(-1)} aria-label="previous">
                  ‹
                </button>
                <span>
                  {open + 1} / {photos.length}
                </span>
                <button onClick={() => step(1)} aria-label="next">
                  ›
                </button>
              </div>
            )}
            <p className="lightbox-hint">tap outside to close</p>
          </motion.div>
        )}
      </AnimatePresence>,
        phone
      )}
    </Screen>
  );
}
