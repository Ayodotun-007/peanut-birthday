import { useEffect, useRef, useState } from "react";

// Controls the background song. Browsers only allow audio to start
// after the user taps something, so `play()` is called from a click.
export function useAudio(src) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const [time, setTime] = useState({ current: 0, duration: 0 });

  useEffect(() => {
    if (!src) return;
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = "auto";
    ref.current = audio;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onTime = () => setTime({ current: audio.currentTime, duration: audio.duration || 0 });
    const onError = () => setError(true);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onTime);
    audio.addEventListener("error", onError);
    return () => {
      audio.pause();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onTime);
      audio.removeEventListener("error", onError);
    };
  }, [src]);

  const play = () => {
    if (!ref.current) return;
    setStarted(true);
    ref.current.play().catch(() => {});
  };
  const pause = () => ref.current?.pause();
  const toggle = () => (ref.current?.paused ? play() : pause());
  const seek = (t) => {
    if (ref.current) ref.current.currentTime = t;
  };

  return { playing, started, error, ...time, play, pause, toggle, seek };
}

// Reveals `text` one character at a time. `skip()` shows it all at once.
export function useTypewriter(text, { speed = 30, start = true } = {}) {
  const [n, setN] = useState(0);

  useEffect(() => setN(0), [text]);
  useEffect(() => {
    if (!start || n >= text.length) return;
    const t = setTimeout(() => setN(n + 1), speed);
    return () => clearTimeout(t);
  }, [n, start, text, speed]);

  return { shown: text.slice(0, n), done: n >= text.length, skip: () => setN(text.length) };
}
