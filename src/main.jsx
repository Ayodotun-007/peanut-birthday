import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import content from "./content";
import App from "./App";
import "./styles.css";

// Apply the colours from content.js (lavenderDark → --lavender-dark)
for (const [key, value] of Object.entries(content.theme)) {
  const cssName = key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
  document.documentElement.style.setProperty(`--${cssName}`, value);
}
document.title = content.pageTitle;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
