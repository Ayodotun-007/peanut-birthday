import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import content from "./content";
import { useAudio } from "./hooks";
import Decor from "./components/Decor";
import Lock from "./screens/Lock";
import { Ask, Refused, Yay } from "./screens/Ask";
import Reveal from "./screens/Reveal";
import Menu from "./screens/Menu";
import Gallery from "./screens/Gallery";
import Letter from "./screens/Letter";
import Music from "./screens/Music";
import End from "./screens/End";

// The story, in order:
// lock → ask → (refused ↺) → yay → reveal → menu ⇄ gallery / letter / music → end
// While editing (npm run dev only) you can jump straight to a screen,
// e.g. http://localhost:5173/?screen=letter
const devStart = import.meta.env.DEV ? new URLSearchParams(location.search).get("screen") : null;

export default function App() {
  const [screen, setScreen] = useState(devStart || "lock");
  const [opened, setOpened] = useState([]); // menu items already visited
  const audio = useAudio(content.music.src);
  const startOn = content.music.startOn;

  const backToMenu = () => setScreen("menu");

  const screens = {
    lock: (
      <Lock
        key="lock"
        onUnlock={() => {
          if (startOn === "unlock") audio.play();
          setScreen("ask");
        }}
      />
    ),
    ask: <Ask key="ask" onYes={() => setScreen("yay")} onNo={() => setScreen("refused")} />,
    refused: <Refused key="refused" onBack={() => setScreen("ask")} />,
    yay: (
      <Yay
        key="yay"
        onNext={() => {
          if (startOn !== "unlock") audio.play();
          setScreen("reveal");
        }}
      />
    ),
    reveal: <Reveal key="reveal" onNext={() => setScreen("menu")} />,
    menu: (
      <Menu
        key="menu"
        opened={opened}
        onOpen={(id) => {
          setOpened((o) => (o.includes(id) ? o : [...o, id]));
          setScreen(id);
        }}
        onNext={() => setScreen("end")}
      />
    ),
    gallery: <Gallery key="gallery" onBack={backToMenu} />,
    letter: <Letter key="letter" onBack={backToMenu} />,
    music: <Music key="music" audio={audio} onBack={backToMenu} />,
    end: (
      <End
        key="end"
        onReplay={() => {
          setOpened([]);
          setScreen("lock");
        }}
      />
    ),
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="stage">
        <main className="phone">
          <Decor />
          {audio.started && !audio.error && (
            <button className="mute" onClick={audio.toggle} aria-label={audio.playing ? "pause music" : "play music"}>
              {audio.playing ? "🔊" : "🔇"}
            </button>
          )}
          <AnimatePresence mode="wait">{screens[screen] ?? screens.lock}</AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
