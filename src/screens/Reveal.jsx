import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import content from "../content";
import Screen from "../components/Screen";
import Button from "../components/Button";
import Media from "../components/Media";

// Cut-out "ransom note" letters, like the template's HaPPY BiRtHdAY
const TILE_COLORS = ["pink", "lavender", "yellow", "purple", "white"];

function burst() {
  const { pink, lavender, lavenderDark, yellow } = content.theme;
  confetti({
    particleCount: 130,
    spread: 100,
    origin: { y: 0.35 },
    colors: [pink, lavender, lavenderDark, yellow, "#ffffff"],
    disableForReducedMotion: true,
  });
}

export default function Reveal({ onNext }) {
  const { reveal, names } = content;
  const others = names.slice(1);
  const [i, setI] = useState(0);

  useEffect(() => {
    burst();
    const t = setTimeout(burst, 1100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (others.length < 2) return;
    const id = setInterval(() => setI((n) => (n + 1) % others.length), 2200);
    return () => clearInterval(id);
  }, [others.length]);

  let letterIndex = 0;

  return (
    <Screen>
      <h1 className="ransom" aria-label={reveal.title}>
        {reveal.title.split(" ").map((word, w) => (
          <span className="ransom-word" key={w}>
            {[...word].map((ch) => {
              const n = letterIndex++;
              return (
                <motion.span
                  key={n}
                  className={`tile tile-${TILE_COLORS[n % TILE_COLORS.length]}`}
                  initial={{ y: -60, opacity: 0, rotate: 0 }}
                  animate={{ y: 0, opacity: 1, rotate: ((n * 37) % 13) - 6 }}
                  transition={{ delay: 0.15 + n * 0.06, type: "spring", stiffness: 300, damping: 14 }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
        ))}
      </h1>

      {reveal.photo && (
        <motion.figure
          className="polaroid"
          initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: -3 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 200, damping: 14 }}
        >
          <div className="polaroid-media">
            <Media src={reveal.photo} alt={names[0]} focus={reveal.photoFocus} />
          </div>
          <figcaption>{reveal.photoCaption}</figcaption>
        </motion.figure>
      )}

      <motion.div
        className="name-block"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
      >
        <p className="name">{names[0]}</p>
        {others.length > 0 && (
          <p className="aka">
            {reveal.akaPrefix}{" "}
            <AnimatePresence mode="wait">
              <motion.b
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                {others[i]}
              </motion.b>
            </AnimatePresence>
          </p>
        )}
      </motion.div>

      <Button onClick={onNext}>{reveal.button}</Button>
    </Screen>
  );
}
