import { useState } from "react";
import { motion } from "framer-motion";
import content from "../content";
import Screen from "../components/Screen";
import Mascot from "../components/Mascot";
import Button from "../components/Button";

const rand = (min, max) => Math.round(min + Math.random() * (max - min));

// "Do you wanna see it?" The No button runs away a few times.
export function Ask({ onYes, onNo }) {
  const { ask } = content;
  const [dodges, setDodges] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const canPress = dodges >= ask.noDodges;
  const noLabel = ask.noLabels[Math.min(dodges, ask.noLabels.length - 1)];

  const dodge = (e) => {
    if (canPress) return;
    // On phones pointerenter and pointerdown both fire; only count the tap
    if (e.type === "pointerenter" && e.pointerType !== "mouse") return;
    e.preventDefault();
    setDodges((d) => d + 1);
    setPos({ x: rand(-120, 120), y: rand(-220, 30) });
  };

  return (
    <Screen>
      <h1 className="title">{ask.question}</h1>
      <Mascot mood="love" size={190} />
      <div className="choices">
        <Button onClick={onYes}>{ask.yes}</Button>
        <motion.div className="runaway" animate={pos} transition={{ type: "spring", stiffness: 420, damping: 16 }}>
          <Button
            className="ghost"
            onPointerEnter={dodge}
            onPointerDown={dodge}
            onClick={() => canPress && onNo()}
          >
            {noLabel}
          </Button>
        </motion.div>
      </div>
    </Screen>
  );
}

export function Refused({ onBack }) {
  return (
    <Screen>
      <motion.h1
        className="title"
        animate={{ rotate: [0, -3, 3, -3, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1.5 }}
      >
        {content.ask.refusedTitle}
      </motion.h1>
      <Mascot mood="angry" size={200} />
      <Button onClick={onBack}>{content.ask.refusedButton}</Button>
    </Screen>
  );
}

export function Yay({ onNext }) {
  return (
    <Screen>
      <div className="heart-frame">
        <Mascot mood="happy" size={170} />
      </div>
      <h1 className="title">{content.ask.yesTitle}</h1>
      <Button onClick={onNext}>{content.ask.yesButton}</Button>
    </Screen>
  );
}
