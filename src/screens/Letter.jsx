import { useState } from "react";
import { motion } from "framer-motion";
import content from "../content";
import Screen from "../components/Screen";
import BackButton from "../components/BackButton";
import { useTypewriter } from "../hooks";

export default function Letter({ onBack }) {
  const { letter } = content;
  const [stage, setStage] = useState("closed"); // closed → opening → reading
  const text = [letter.greeting, ...letter.paragraphs, `${letter.signoff}\n${letter.signature}`].join("\n\n");
  const typed = useTypewriter(text, { speed: 28, start: stage === "reading" });

  const open = () => {
    if (stage !== "closed") return;
    setStage("opening");
    setTimeout(() => setStage("reading"), 850);
  };

  return (
    <Screen className={stage === "reading" ? "top" : ""}>
      <BackButton onClick={onBack} />

      {stage !== "reading" ? (
        <>
          <h1 className="title">{letter.envelopeText}</h1>
          <motion.button
            className={`envelope ${stage === "opening" ? "open" : ""}`}
            onClick={open}
            aria-label="open the letter"
            animate={stage === "closed" ? { rotate: [0, -3, 3, 0] } : { y: 40, opacity: 0 }}
            transition={
              stage === "closed"
                ? { duration: 0.6, repeat: Infinity, repeatDelay: 1.6 }
                : { delay: 0.5, duration: 0.35 }
            }
          >
            <span className="env-back" />
            <span className="env-front" />
            <span className="env-flap" />
            <span className="env-seal">💗</span>
          </motion.button>
          <p className="hand">tap to open</p>
        </>
      ) : (
        <>
          <motion.div
            className="paper"
            onClick={typed.skip}
            initial={{ y: 120, opacity: 0, rotate: 2 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
          >
            {typed.shown}
            {!typed.done && <span className="caret" />}
          </motion.div>
          {!typed.done && <p className="hand small">tap the letter to skip</p>}
        </>
      )}
    </Screen>
  );
}
