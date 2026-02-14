import type { BreathPhase } from '../types';

interface Props {
  phase: BreathPhase | undefined;
  progress: number;
  overallProgress: number;
  isRunning: boolean;
  isComplete: boolean;
  phaseTimeLeft: number;
  color: string;
}

export default function BreathingCircle({
  phase,
  progress,
  overallProgress,
  isRunning,
  isComplete,
  phaseTimeLeft,
  color,
}: Props) {
  const size = 300;
  const strokeWidth = 4;
  const radius = (size - strokeWidth * 2) / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - overallProgress);

  const getScale = () => {
    if (!isRunning || !phase) return 1;
    if (phase.name === 'inhale') return 1 + progress * 0.3;
    if (phase.name === 'exhale') return 1.3 - progress * 0.3;
    if (phase.name === 'hold') return 1.3;
    return 1;
  };

  const activeColor = phase ? getPhaseColor(phase.name) : color;

  return (
    <div className="breathing-circle-wrapper" style={{ width: size, height: size }}>
      {/* Progress ring */}
      <svg className="circle-svg" width={size} height={size} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-color)"
          strokeWidth={strokeWidth}
          opacity={0.3}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={activeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset 0.1s linear' }}
          opacity={0.6}
        />
      </svg>

      {/* Breathing orb */}
      <div
        className="breathing-orb"
        style={{
          transform: `scale(${getScale()})`,
          background: `radial-gradient(circle at 40% 35%, ${activeColor}30, ${activeColor}08)`,
          borderColor: `${activeColor}50`,
          boxShadow: isRunning ? `0 0 60px ${activeColor}15, 0 0 120px ${activeColor}08` : 'none',
        }}
        role="img"
        aria-label={phase ? `${phase.label}: ${Math.ceil(phaseTimeLeft)} seconds remaining` : 'Ready to begin'}
      >
        {isRunning ? (
          <>
            <div className="orb-instruction" style={{ color: activeColor }}>
              {phase?.label}
            </div>
            <div className="orb-countdown">{Math.ceil(phaseTimeLeft)}</div>
            <div className="orb-guide">{phase?.instruction}</div>
          </>
        ) : isComplete ? (
          <>
            <div className="orb-instruction" style={{ color: 'var(--success)' }}>Session Complete</div>
            <div className="orb-guide">Take a moment to notice how you feel.</div>
          </>
        ) : (
          <>
            <div className="orb-instruction">Ready</div>
            <div className="orb-guide">Find a comfortable position</div>
          </>
        )}
      </div>
    </div>
  );
}

function getPhaseColor(name: string): string {
  switch (name) {
    case 'inhale': return '#7BA0CC';
    case 'hold': return '#C4956A';
    case 'exhale': return '#6ABFA3';
    case 'holdAfterExhale': return '#9B8EC4';
    default: return '#8B9DC3';
  }
}
