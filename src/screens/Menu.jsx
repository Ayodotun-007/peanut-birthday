import { motion } from "framer-motion";
import content from "../content";
import Screen from "../components/Screen";
import Button from "../components/Button";

export default function Menu({ opened, onOpen, onNext }) {
  const { menu } = content;
  const allOpened = menu.items.every((it) => opened.includes(it.id));

  return (
    <Screen>
      <h1 className="title">{menu.title}</h1>
      <div className="menu-grid">
        {menu.items.map((item, idx) => (
          <motion.button
            key={item.id}
            className="menu-item"
            onClick={() => onOpen(item.id)}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.4, ease: "easeInOut" }}
            whileHover={{ scale: 1.08, rotate: -3 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="menu-emoji">{item.emoji}</span>
            <span className="menu-label">{item.label}</span>
            {opened.includes(item.id) && (
              <motion.span className="check" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                ✓
              </motion.span>
            )}
          </motion.button>
        ))}
      </div>
      <Button onClick={onNext} className={allOpened ? "" : "dim"}>
        {menu.button}
      </Button>
    </Screen>
  );
}
