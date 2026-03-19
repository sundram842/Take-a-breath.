import { useMemo } from 'react';
import type { TimerStatus } from '../hooks/useSandTimer';

interface HourglassProps {
  /** 0 = no sand fallen, 1 = all sand fallen */
  progress: number;
  status: TimerStatus;
}

/*
  Layout (SVG viewBox 0 0 200 320):
  ─────────────────────────────────
  Frame cap:        y = 18–24
  Top bulb:         y = 24–152   (glass walls curve inward toward neck)
  Neck:             y = 152–168
  Bottom bulb:      y = 168–296  (glass walls curve outward)
  Frame cap:        y = 296–302

  Sand in top bulb fills from the bottom of the top chamber (y≈148)
  upward. As progress increases, the top sand shrinks via scaleY(1-p)
  with transform-origin at the neck.

  Sand in bottom bulb fills from the floor (y≈292) upward.
  As progress increases, it grows via scaleY(p) with transform-origin
  at the floor.
*/

export default function Hourglass({ progress, status }: HourglassProps) {
  const p = Math.min(1, Math.max(0, progress));
  const showStream = status === 'running' && p < 0.995;
  const isPaused = status === 'paused';

  // Unique IDs to avoid SVG def collisions if multiple hourglasses render
  const ids = useMemo(() => {
    const uid = Math.random().toString(36).slice(2, 8);
    return {
      glassGrad: `hg-glass-${uid}`,
      glassInner: `hg-inner-${uid}`,
      sandGradTop: `hg-sandT-${uid}`,
      sandGradBot: `hg-sandB-${uid}`,
      sandStream: `hg-stream-${uid}`,
      topClip: `hg-topClip-${uid}`,
      botClip: `hg-botClip-${uid}`,
      neckClip: `hg-neckClip-${uid}`,
      glassShadow: `hg-shadow-${uid}`,
      glassGlow: `hg-glow-${uid}`,
    };
  }, []);

  return (
    <div
      className={[
        'hg-wrap',
        showStream ? 'hg-running' : '',
        isPaused ? 'hg-paused' : '',
      ].join(' ')}
    >
      <svg
        viewBox="0 0 200 320"
        className="hg-svg"
        role="img"
        aria-label={`Hourglass timer: ${Math.round((1 - p) * 100)}% remaining`}
      >
        <defs>
          {/* ── Glass gradients ── */}
          <linearGradient id={ids.glassGrad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(123,160,204,0.18)" />
            <stop offset="40%" stopColor="rgba(123,160,204,0.06)" />
            <stop offset="100%" stopColor="rgba(123,160,204,0.14)" />
          </linearGradient>

          <linearGradient id={ids.glassInner} x1="0.3" y1="0" x2="0.7" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.07)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          {/* ── Sand gradients ── */}
          <linearGradient id={ids.sandGradTop} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0c97d" />
            <stop offset="40%" stopColor="#e8b86d" />
            <stop offset="100%" stopColor="#c4956a" />
          </linearGradient>

          <linearGradient id={ids.sandGradBot} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#daa660" />
            <stop offset="60%" stopColor="#c4956a" />
            <stop offset="100%" stopColor="#b07e4a" />
          </linearGradient>

          <linearGradient id={ids.sandStream} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8b86d" />
            <stop offset="100%" stopColor="#d4a35c" />
          </linearGradient>

          {/* ── Clip paths ── */}
          {/* Top bulb interior (wide at top, narrows to neck) */}
          <clipPath id={ids.topClip}>
            <path d="M 52 24 L 52 118 Q 52 148 78 155 L 94 158 Q 100 160 106 158 L 122 155 Q 148 148 148 118 L 148 24 Z" />
          </clipPath>

          {/* Bottom bulb interior (narrow at neck, widens to base) */}
          <clipPath id={ids.botClip}>
            <path d="M 100 160 Q 94 160 78 165 Q 52 172 52 202 L 52 296 L 148 296 L 148 202 Q 148 172 122 165 Q 106 160 100 160 Z" />
          </clipPath>

          {/* Neck passage */}
          <clipPath id={ids.neckClip}>
            <rect x="95" y="150" width="10" height="20" />
          </clipPath>

          {/* ── Filters ── */}
          <filter id={ids.glassShadow} x="-10%" y="-5%" width="120%" height="110%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="rgba(0,0,0,0.25)" />
          </filter>

          <filter id={ids.glassGlow} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ════════════════════════════════ */}
        {/* Frame / Caps                     */}
        {/* ════════════════════════════════ */}
        <g className="hg-frame">
          {/* Top cap */}
          <rect x="38" y="16" width="124" height="3" rx="1.5" fill="var(--accent)" opacity="0.25" />
          <rect x="44" y="20" width="112" height="6" rx="3" fill="var(--accent)" opacity="0.5" />
          {/* Bottom cap */}
          <rect x="44" y="294" width="112" height="6" rx="3" fill="var(--accent)" opacity="0.5" />
          <rect x="38" y="301" width="124" height="3" rx="1.5" fill="var(--accent)" opacity="0.25" />
          {/* Decorative knobs */}
          <circle cx="44" cy="22" r="2" fill="var(--accent)" opacity="0.35" />
          <circle cx="156" cy="22" r="2" fill="var(--accent)" opacity="0.35" />
          <circle cx="44" cy="298" r="2" fill="var(--accent)" opacity="0.35" />
          <circle cx="156" cy="298" r="2" fill="var(--accent)" opacity="0.35" />
        </g>

        {/* ════════════════════════════════ */}
        {/* Glass Body                       */}
        {/* ════════════════════════════════ */}
        <g className="hg-glass" filter={`url(#${ids.glassShadow})`}>
          {/* Top bulb */}
          <path
            d="M 52 25 L 52 118 Q 52 150 80 157 L 95 160 Q 100 161 105 160 L 120 157 Q 148 150 148 118 L 148 25"
            fill={`url(#${ids.glassGrad})`}
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeOpacity="0.35"
          />
          {/* Bottom bulb */}
          <path
            d="M 100 161 Q 95 161 80 163 Q 52 170 52 202 L 52 295 L 148 295 L 148 202 Q 148 170 120 163 Q 105 161 100 161"
            fill={`url(#${ids.glassGrad})`}
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeOpacity="0.35"
          />

          {/* Inner glass shine (left highlight) */}
          <path
            d="M 62 35 L 62 110 Q 62 135 78 147"
            fill="none"
            stroke={`url(#${ids.glassInner})`}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 62 215 L 62 280"
            fill="none"
            stroke={`url(#${ids.glassInner})`}
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Right-side faint highlight */}
          <path
            d="M 138 40 L 138 105"
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>

        {/* ════════════════════════════════ */}
        {/* Sand — Top Chamber               */}
        {/* ════════════════════════════════ */}
        <g clipPath={`url(#${ids.topClip})`}>
          {/* Sand body: full rect, scaled down from neck (bottom) */}
          <rect
            x="52"
            y="24"
            width="96"
            height="136"
            fill={`url(#${ids.sandGradTop})`}
            className="hg-sand-top"
            style={{
              transform: `scaleY(${1 - p})`,
              transformOrigin: '100px 160px',
            }}
          />
          {/* Surface highlight on top of sand */}
          {p < 0.99 && (
            <ellipse
              cx="100"
              cy={24 + 136 * p}
              rx={55 - 20 * p}
              ry="3"
              fill="#f5d48e"
              opacity={0.5 * (1 - p)}
              className="hg-sand-surface-top"
            />
          )}
          {/* Funnel depression while running */}
          {showStream && p < 0.95 && (
            <ellipse
              cx="100"
              cy={26 + 136 * p}
              rx="6"
              ry="2.5"
              fill="#a87e45"
              opacity="0.45"
              className="hg-funnel"
            />
          )}
        </g>

        {/* ════════════════════════════════ */}
        {/* Sand — Falling Stream            */}
        {/* ════════════════════════════════ */}
        {showStream && (
          <g className="hg-stream-group">
            {/* Primary stream line */}
            <line
              x1="100" y1="155"
              x2="100" y2="170"
              stroke={`url(#${ids.sandStream})`}
              strokeWidth="2"
              className="hg-stream-line"
            />
            {/* Particle layer 1 */}
            <circle cx="100" cy="158" r="0.8" fill="#e8b86d" className="hg-particle hg-p1" />
            <circle cx="99.2" cy="161" r="0.6" fill="#daa660" className="hg-particle hg-p2" />
            <circle cx="100.6" cy="164" r="0.7" fill="#e8b86d" className="hg-particle hg-p3" />
            <circle cx="100" cy="167" r="0.5" fill="#c4956a" className="hg-particle hg-p4" />
            {/* Splash particles at landing */}
            <circle cx="98" cy="170" r="0.6" fill="#daa660" className="hg-particle hg-splash1" />
            <circle cx="102" cy="170" r="0.6" fill="#daa660" className="hg-particle hg-splash2" />
          </g>
        )}

        {/* ════════════════════════════════ */}
        {/* Sand — Bottom Chamber            */}
        {/* ════════════════════════════════ */}
        <g clipPath={`url(#${ids.botClip})`}>
          {/* Sand body: full rect, scaled up from floor */}
          <rect
            x="52"
            y="160"
            width="96"
            height="136"
            fill={`url(#${ids.sandGradBot})`}
            className="hg-sand-bot"
            style={{
              transform: `scaleY(${p})`,
              transformOrigin: '100px 296px',
            }}
          />
          {/* Surface highlight on top of bottom sand */}
          {p > 0.01 && (
            <ellipse
              cx="100"
              cy={296 - 136 * p}
              rx={20 + 30 * Math.min(p * 1.5, 1)}
              ry="3"
              fill="#daa660"
              opacity={0.4 * Math.min(p * 3, 1)}
              className="hg-sand-surface-bot"
            />
          )}
          {/* Cone pile peak while sand is falling */}
          {showStream && p < 0.7 && (
            <polygon
              points={`97,${296 - 136 * p} 100,${290 - 136 * p} 103,${296 - 136 * p}`}
              fill="#c4956a"
              opacity="0.6"
              className="hg-pile"
            />
          )}
        </g>

        {/* ════════════════════════════════ */}
        {/* Glass overlay (front reflections)*/}
        {/* ════════════════════════════════ */}
        <g className="hg-glass-overlay" opacity="0.5">
          {/* Top bulb specular */}
          <ellipse cx="82" cy="60" rx="12" ry="20" fill="rgba(255,255,255,0.04)" transform="rotate(-15 82 60)" />
          {/* Bottom bulb specular */}
          <ellipse cx="82" cy="250" rx="10" ry="18" fill="rgba(255,255,255,0.03)" transform="rotate(-10 82 250)" />
        </g>
      </svg>
    </div>
  );
}
