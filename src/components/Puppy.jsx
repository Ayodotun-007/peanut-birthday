// A hand-drawn SVG puppy with four moods: happy, love, angry, confused.
// Drawn in a 200x200 box; `size` scales it.

const INK = "#2B2233";
const HEART = "M0 -3 C -4 -9, -12 -4, -7 3 L0 9 L7 3 C 12 -4, 4 -9, 0 -3Z";

function Eye({ x, mood, r = 8 }) {
  if (mood === "love") {
    return <path d={HEART} transform={`translate(${x} 100) scale(1.35)`} fill="#FF4F7B" />;
  }
  return (
    <g>
      <circle cx={x} cy="100" r={r} fill={INK} />
      <circle cx={x + 3} cy="97" r={r / 3} fill="#fff" />
    </g>
  );
}

export default function Puppy({ mood = "happy", size = 160 }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={`a ${mood} puppy`}>
      {/* ears */}
      <ellipse cx="52" cy="92" rx="26" ry="50" transform="rotate(22 52 92)" fill="#B9824F" />
      <ellipse cx="148" cy="92" rx="26" ry="50" transform="rotate(-22 148 92)" fill="#B9824F" />
      {/* head, eye patch, muzzle, cheeks */}
      <circle cx="100" cy="108" r="62" fill="#FBEBD3" />
      <ellipse cx="76" cy="94" rx="20" ry="17" fill="#EBCB9F" />
      <ellipse cx="100" cy="132" rx="32" ry="23" fill="#FFF8EC" />
      <ellipse cx="62" cy="124" rx="10" ry="6" fill="#FF8FAB" opacity=".5" />
      <ellipse cx="138" cy="124" rx="10" ry="6" fill="#FF8FAB" opacity=".5" />

      <Eye x={78} mood={mood} r={mood === "confused" ? 6.5 : 8} />
      <Eye x={122} mood={mood} r={mood === "confused" ? 10 : 8} />

      {mood === "angry" && (
        <g stroke={INK} strokeWidth="4.5" strokeLinecap="round">
          <line x1="64" y1="84" x2="88" y2="91" />
          <line x1="136" y1="84" x2="112" y2="91" />
        </g>
      )}

      {/* nose */}
      <ellipse cx="100" cy="120" rx="10" ry="7" fill={INK} />

      {/* mouth */}
      {(mood === "happy" || mood === "love") && (
        <>
          <path d="M93 133 Q100 153 107 133 Z" fill="#FF6F91" />
          <path d="M86 130 Q93 139 100 130 Q107 139 114 130" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      {mood === "angry" && (
        <path d="M88 141 Q100 132 112 141" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      )}
      {mood === "confused" && <ellipse cx="104" cy="139" rx="5" ry="6" fill={INK} />}

      {/* extras */}
      {mood === "love" && <text x="150" y="48" fontSize="30">💕</text>}
      {mood === "angry" && <text x="150" y="50" fontSize="30">💢</text>}
      {mood === "confused" && (
        <text x="152" y="52" fontSize="48" fill="#E5486F" fontFamily="Chewy, sans-serif">?</text>
      )}
    </svg>
  );
}
