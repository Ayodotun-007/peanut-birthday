import content from "../content";
import Screen from "../components/Screen";
import BackButton from "../components/BackButton";
import Button from "../components/Button";

const fmt = (s) => {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

export default function Music({ audio, onBack }) {
  const { music } = content;

  return (
    <Screen>
      <BackButton onClick={onBack} />
      <h1 className="title">{music.title}</h1>
      <p className="artist">{music.artist}</p>

      <div className={`cassette ${audio.playing ? "playing" : ""}`}>
        <div className="cassette-label">
          <span className="cassette-title">{music.title} ♡</span>
          <div className="cassette-window">
            <span className="reel" />
            <span className="tape" />
            <span className="reel" />
          </div>
        </div>
      </div>

      {audio.error ? (
        <p className="hint">
          No song found yet 🎵
          <br />
          Add it as <b>public/{music.src}</b>
        </p>
      ) : (
        <>
          <div className="progress">
            <span>{fmt(audio.current)}</span>
            <input
              type="range"
              min="0"
              max={audio.duration || 0}
              step="0.1"
              value={audio.current}
              onChange={(e) => audio.seek(Number(e.target.value))}
              aria-label="song position"
            />
            <span>{fmt(audio.duration)}</span>
          </div>
          <Button onClick={audio.toggle}>{audio.playing ? "❚❚ Pause" : "▶ Play"}</Button>
        </>
      )}
    </Screen>
  );
}
