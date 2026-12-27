import React, { useEffect, useState } from 'react';
import { StageBackdrop } from './StageBackdrop';

export type IntroStage = 'entry' | 'loading' | 'completion' | 'done';

interface IntroSequenceProps {
  onComplete: () => void;
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<IntroStage>('entry');
  const [progress, setProgress] = useState<number>(0);
  const [exiting, setExiting] = useState<boolean>(false);

  // Preload the Stage 04 CNC hero photograph immediately during intro
  useEffect(() => {
    const img = new Image();
    img.src = '/images/cnc-hero.jpg';
  }, []);

  // Stage 01 -> Stage 02 transition
  useEffect(() => {
    if (stage !== 'entry') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(() => {
      setStage('loading');
    }, prefersReduced ? 500 : 1850);

    return () => window.clearTimeout(timer);
  }, [stage]);

  // Stage 02: Non-negotiable 0% -> 100% increment by exactly 1, no leading zeros
  useEffect(() => {
    if (stage !== 'loading') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const stepMs = prefersReduced ? 3 : 8; // 100 * 8ms = 0.8s (2x faster than 1.6s)

    const intervalId = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(intervalId);
          return 100;
        }
        return prev + 1;
      });
    }, stepMs);

    return () => window.clearInterval(intervalId);
  }, [stage]);

  // Hold briefly at 100% on Stage 02, then transition to Stage 03
  useEffect(() => {
    if (stage !== 'loading' || progress < 100) return;

    const holdTimer = window.setTimeout(() => {
      setStage('completion');
    }, 280);

    return () => window.clearTimeout(holdTimer);
  }, [stage, progress]);

  // Stage 03 -> Stage 04 cinematic reveal triggered by GET STARTED button
  const handleGetStarted = () => {
    if (exiting) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setExiting(true);
    window.setTimeout(() => {
      setStage('done');
      onComplete();
    }, prefersReduced ? 50 : 620);
  };

  if (stage === 'done') {
    return null;
  }

  return (
    <div
      className={`stage-viewport ${exiting ? 'stage-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="New Tech Industries loading experience"
    >
      <StageBackdrop variant={stage} />

      <div className="stage-content">
        {stage === 'entry' && (
          <div className="stage01-wrap">
            <h1 className="stage01-wordmark-top">NEW TECH</h1>
            <div className="stage01-wordmark-bottom">INDUSTRIES</div>
            <div className="stage01-tagline-row">
              <span className="stage01-hairline" aria-hidden="true" />
              <p className="stage01-tagline">PRECISION ENGINEERING</p>
              <span className="stage01-hairline" aria-hidden="true" />
            </div>
          </div>
        )}

        {stage === 'loading' && (
          <div className="stage02-wrap">
            <div className="stage02-header-row">
              <div>
                <div className="stage02-brand-top">NEW TECH</div>
                <div className="stage02-brand-bottom">INDUSTRIES</div>
              </div>
              <div className="stage02-percentage" aria-label={`Loading ${progress} percent`}>
                {progress}%
              </div>
            </div>

            <div
              className="stage02-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <div
                className="stage02-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="stage02-footer-row">
              <span className="stage02-status">INITIALIZING EXPERIENCE</span>
              <span className="stage02-status">PLEASE WAIT</span>
            </div>
          </div>
        )}

        {stage === 'completion' && (
          <div className="stage03-wrap">
            {/* Subtle circular geometric outlines */}
            <svg
              className="stage03-rings"
              viewBox="0 0 600 600"
              aria-hidden="true"
            >
              <circle
                cx="300"
                cy="300"
                r="268"
                fill="none"
                stroke="rgba(255, 118, 40, 0.24)"
                strokeWidth="1"
              />
              <circle
                cx="300"
                cy="300"
                r="238"
                fill="none"
                stroke="rgba(255, 255, 255, 0.06)"
                strokeWidth="1"
              />
              <path
                d="M 75 180 A 255 255 0 0 1 525 180"
                fill="none"
                stroke="rgba(255, 118, 40, 0.45)"
                strokeWidth="1.2"
              />
            </svg>

            <h2 className="stage03-welcome">WELCOME TO NEW TECH INDUSTRIES</h2>
            <p className="stage03-sub">PRECISION. PERFORMANCE. ENGINEERING.</p>

            <div className="stage03-streak-wrap" aria-hidden="true">
              <div className="stage03-streak" />
            </div>

            <button
              type="button"
              className="stage03-cta-btn"
              onClick={handleGetStarted}
            >
              <span className="stage03-cta-label">GET STARTED</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
