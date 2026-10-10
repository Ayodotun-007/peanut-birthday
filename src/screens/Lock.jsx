import { useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import content from "../content";
import Screen from "../components/Screen";
import Mascot from "../components/Mascot";
import Button from "../components/Button";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"];

export default function Lock({ onUnlock }) {
  const { lock } = content;
  const codes = content.passcodes.map(String);
  const maxLen = Math.max(...codes.map((c) => c.length));

  const [code, setCode] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const shake = useAnimationControls();
  const busy = unlocked || wrong;

  const press = (k) => {
    if (busy) return;
    if (k === "C") return setCode("");
    if (k === "⌫") return setCode((c) => c.slice(0, -1));
    setCode((c) => (c.length < maxLen ? c + k : c));
  };

  const check = () => {
    if (busy || !code) return;
    if (codes.includes(code)) {
      setUnlocked(true);
      setTimeout(onUnlock, 900);
      return;
    }
    setAttempts((a) => a + 1);
    shake
      .start({ x: [0, -14, 14, -10, 10, -5, 5, 0], transition: { duration: 0.45 } })
      .then(() => setWrong(true));
  };

  const tryAgain = () => {
    setWrong(false);
    setCode("");
  };

  // Check automatically once the longest code length is reached
  useEffect(() => {
    if (code.length === maxLen) check();
  }, [code]); // eslint-disable-line react-hooks/exhaustive-deps

  // Physical keyboard support (handy on a laptop)
  useEffect(() => {
    const onKey = (e) => {
      if (wrong && (e.key === "Enter" || e.key === "Escape")) return tryAgain();
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") press("⌫");
      else if (e.key === "Escape") press("C");
      else if (e.key === "Enter") check();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const message = lock.wrongMessages[(attempts - 1) % lock.wrongMessages.length];
  const hintIndex = attempts - lock.hintsAfter;
  const hint = hintIndex >= 0 && lock.hints.length ? lock.hints[Math.min(hintIndex, lock.hints.length - 1)] : null;

  return (
    <Screen className="lock">
      <motion.div
        className="scallop"
        animate={unlocked ? { scale: [1, 1.12, 1], rotate: [0, -6, 6, 0] } : {}}
        transition={{ duration: 0.6 }}
      >
        <Mascot mood={unlocked ? "love" : "happy"} size={130} />
      </motion.div>

      <div>
        <p className="lock-title">{unlocked ? lock.unlockedText : lock.title}</p>
        {lock.subtitle && !unlocked && <p className="lock-sub">{lock.subtitle}</p>}
      </div>

      <motion.div className="dots" animate={shake}>
        {Array.from({ length: maxLen }, (_, i) => (
          <span key={i} className={`dot ${i < code.length ? "filled" : ""}`}>
            {i < code.length ? "♥" : ""}
          </span>
        ))}
      </motion.div>

      <div className="keypad">
        {KEYS.map((k) => (
          <motion.button
            key={k}
            whileTap={{ scale: 0.85 }}
            className={`key ${k === "C" || k === "⌫" ? "key-fn" : ""}`}
            onClick={() => press(k)}
            aria-label={k === "C" ? "clear" : k === "⌫" ? "delete" : k}
          >
            {k}
          </motion.button>
        ))}
      </div>

      {maxLen !== Math.min(...codes.map((c) => c.length)) && (
        <Button onClick={check} disabled={!code}>
          {lock.unlockButton}
        </Button>
      )}

      <AnimatePresence>
        {wrong && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.h2
              key={attempts}
              className="wrong-title"
              initial={{ scale: 0.6, rotate: -6 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 12 }}
            >
              {message}
            </motion.h2>
            <Mascot mood="confused" size={170} />
            {hint && (
              <motion.p className="hint" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
                {hint}
              </motion.p>
            )}
            <Button onClick={tryAgain}>Try again</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Screen>
  );
}
