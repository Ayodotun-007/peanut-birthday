import { motion } from "framer-motion";
import content from "../content";
import Screen from "../components/Screen";
import Mascot from "../components/Mascot";
import Button from "../components/Button";

export default function End({ onReplay }) {
  const { ending, from } = content;
  const last = ending.lines.length;

  return (
    <Screen>
      {ending.lines.map((line, i) => (
        <motion.p
          key={i}
          className="end-line"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.9 }}
        >
          {line}
        </motion.p>
      ))}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.4 + last * 0.9, type: "spring", stiffness: 220, damping: 12 }}
      >
        <Mascot mood="love" size={170} />
      </motion.div>
      <motion.p
        className="hand signature"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 + last * 0.9 }}
      >
        — {from}
      </motion.p>
      <Button onClick={onReplay}>{ending.replayButton}</Button>
    </Screen>
  );
}
