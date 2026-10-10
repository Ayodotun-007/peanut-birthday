import content from "../content";
import Puppy from "./Puppy";

// Shows your own picture if `mascot` is set in content.js, otherwise the cartoon puppy.
export default function Mascot({ mood = "happy", size = 160 }) {
  const m = content.mascot;
  const src = typeof m === "string" ? m : m?.[mood] ?? m?.happy;
  if (src) {
    return <img src={src} alt="" className="mascot-img" style={{ width: size, height: size }} />;
  }
  return <Puppy mood={mood} size={size} />;
}
