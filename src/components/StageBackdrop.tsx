import React from 'react';

interface StageBackdropProps {
  variant: 'entry' | 'loading' | 'completion';
}

export const StageBackdrop: React.FC<StageBackdropProps> = ({ variant }) => {
  return (
    <>
      {/* Dark layered curved geometric shapes + thin diagonal orange line */}
      <svg
        className="stage-bg-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="darkCurve1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1b1b1b" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="darkCurve2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#242424" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="orangeLineGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF7628" stopOpacity="0" />
            <stop offset="42%" stopColor="#FF7628" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#ffa26b" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FF7628" stopOpacity="0" />
          </linearGradient>
          <filter id="orangeSoftGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle layered dark architectural curves */}
        <path
          d="M -120 760 Q 420 620 820 180 L 1440 -60 L 1440 900 L -120 900 Z"
          fill="url(#darkCurve1)"
          opacity="0.55"
        />
        <path
          d="M 260 920 Q 760 720 1480 420 L 1480 920 Z"
          fill="url(#darkCurve2)"
          opacity="0.65"
        />
        <path
          d="M -80 420 Q 260 180 620 -60"
          fill="none"
          stroke="rgba(255,255,255,0.045)"
          strokeWidth="1"
        />
        <path
          d="M 420 920 Q 920 760 1460 540"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />

        {/* Stage-specific diagonal orange light line */}
        {variant === 'entry' && (
          <g filter="url(#orangeSoftGlow)">
            <line
              x1="-30"
              y1="690"
              x2="340"
              y2="110"
              stroke="url(#orangeLineGrad)"
              strokeWidth="1.5"
            />
          </g>
        )}

        {variant === 'loading' && (
          <g filter="url(#orangeSoftGlow)">
            <line
              x1="1090"
              y1="910"
              x2="1460"
              y2="520"
              stroke="url(#orangeLineGrad)"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>

      {variant === 'completion' ? (
        <div className="edge-glow-bottom" aria-hidden="true" />
      ) : (
        <div className="edge-glow-br" aria-hidden="true" />
      )}
    </>
  );
};
