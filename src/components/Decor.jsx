// The torn-paper lavender corners and twinkling sparkles behind every screen.

const SPARKLES = [
  { top: "8%", left: "10%", size: 18, delay: 0 },
  { top: "22%", left: "86%", size: 14, delay: 0.8 },
  { top: "40%", left: "6%", size: 12, delay: 1.6 },
  { top: "58%", left: "90%", size: 18, delay: 0.4 },
  { top: "76%", left: "14%", size: 14, delay: 1.2 },
  { top: "90%", left: "70%", size: 16, delay: 2 },
  { top: "12%", left: "52%", size: 10, delay: 2.4 },
];

function Torn({ className }) {
  return (
    <svg className={`blob ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <path
        className="blob-shadow"
        d="M200 0 H34 C52 22 28 46 56 74 C84 102 62 132 104 156 C136 174 160 146 200 176 Z"
      />
      <path d="M200 0 H44 C60 22 38 44 64 70 C90 96 72 124 110 146 C140 162 162 138 200 164 Z" />
    </svg>
  );
}

export default function Decor() {
  return (
    <div className="decor" aria-hidden="true">
      <Torn className="blob-tr" />
      <Torn className="blob-bl" />
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="sparkle"
          style={{ top: s.top, left: s.left, fontSize: s.size, animationDelay: `${s.delay}s` }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}
