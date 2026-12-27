import React, { useEffect, useRef, useState } from 'react';

interface SceneConfig {
  id: number;
  start: number;
  end: number;
  align: 'left' | 'right';
  line1: string;
  line2: string;
  supporting: string;
}

const SCENES: SceneConfig[] = [
  {
    id: 0,
    start: 0.0,
    end: 0.21,
    align: 'left',
    line1: 'ENGINEERING',
    line2: 'THE FUTURE.',
    supporting: 'Precision begins with a vision.',
  },
  {
    id: 1,
    start: 0.22,
    end: 0.44,
    align: 'right',
    line1: 'WHERE PRECISION',
    line2: 'TAKES SHAPE.',
    supporting: 'Innovation meets engineering excellence.',
  },
  {
    id: 2,
    start: 0.45,
    end: 0.64,
    align: 'left',
    line1: 'DESIGNED WITH',
    line2: 'PURPOSE.',
    supporting: 'Technology, expertise and precision in every process.',
  },
  {
    id: 3,
    start: 0.65,
    end: 0.81,
    align: 'right',
    line1: 'BEYOND',
    line2: 'EXPECTATIONS.',
    supporting: 'Built around uncompromising engineering standards.',
  },
  {
    id: 4,
    start: 0.82,
    end: 1.0,
    align: 'left',
    line1: 'BUILT WITH PURPOSE.',
    line2: 'ENGINEERED TO PERFORM.',
    supporting: 'Precision. Performance. Reliability.',
  },
];

// 0.00 -> 0.85 scrubs the full video; 0.85 -> 1.00 fades video + sweeps orange light into homepage
const VIDEO_PHASE_END = 0.85;

function getSceneIndex(videoProgress: number, transitionProgress: number): number {
  if (transitionProgress > 0.3) {
    return -1;
  }
  for (let i = 0; i < SCENES.length; i++) {
    if (videoProgress >= SCENES[i].start && videoProgress <= SCENES[i].end) {
      return i;
    }
  }
  return -1;
}

export const CinematicJourney: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const durationRef = useRef<number>(0);
  const lastSceneRef = useRef<number>(0);

  const [activeScene, setActiveScene] = useState<number>(0);
  const [showScrollHint, setShowScrollHint] = useState<boolean>(true);
  const [videoReady, setVideoReady] = useState<boolean>(false);

  // Preload homepage factory wallpaper while user is in the journey
  useEffect(() => {
    const img = new Image();
    img.src = '/images/factory-hero.jpg';
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateFrame = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      const next =
        prefersReduced || Math.abs(diff) < 0.0005
          ? target
          : current + diff * 0.18;

      currentProgressRef.current = next;

      const videoProgress = Math.min(Math.max(next / VIDEO_PHASE_END, 0), 1);
      const transitionProgress = Math.min(
        Math.max((next - VIDEO_PHASE_END) / (1 - VIDEO_PHASE_END), 0),
        1
      );

      // Sync video.currentTime without cancelling an in-flight seek
      if (durationRef.current > 0 && video.readyState >= 1) {
        const targetTime = Math.min(
          Math.max(videoProgress * durationRef.current, 0),
          Math.max(durationRef.current - 0.001, 0)
        );
        if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.008) {
          video.currentTime = targetTime;
        }
      }

      // Smooth fade & subtle scale during the post-final-frame transition
      if (video.readyState >= 1) {
        video.style.opacity = String(1 - transitionProgress * 0.85);
        video.style.transform = `scale(${1 + transitionProgress * 0.035})`;
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = String(1 - transitionProgress);
      }

      if (sweepRef.current) {
        const sweepBell = Math.sin(transitionProgress * Math.PI);
        sweepRef.current.style.opacity = String(sweepBell * 0.95);
        sweepRef.current.style.transform = `scaleX(${0.25 + transitionProgress * 0.95}) translateY(${
          (0.5 - transitionProgress) * 32
        }px)`;
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${videoProgress})`;
        progressBarRef.current.style.opacity = String(1 - transitionProgress);
      }

      const nextScene = getSceneIndex(videoProgress, transitionProgress);
      if (nextScene !== lastSceneRef.current) {
        lastSceneRef.current = nextScene;
        setActiveScene(nextScene);
      }

      if (Math.abs(target - next) >= 0.0005 && !prefersReduced) {
        rafIdRef.current = window.requestAnimationFrame(updateFrame);
      } else {
        rafIdRef.current = null;
      }
    };

    const scheduleUpdate = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(updateFrame);
      }
    };

    const handleLoadedMetadata = () => {
      durationRef.current = video.duration || 0;
      video.pause();
      video.currentTime = 0;
      setVideoReady(true);
      scheduleUpdate();
    };

    const handleSeeked = () => {
      // If user kept scrolling while frame was decoding, immediately seek to latest target
      scheduleUpdate();
    };

    const handleScroll = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const raw = -rect.top / scrollableDistance;
      const clamped = Math.min(Math.max(raw, 0), 1);
      targetProgressRef.current = clamped;

      setShowScrollHint(clamped <= 0.03);
      scheduleUpdate();
    };

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    } else {
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
    }

    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, []);

  return (
    <section
      ref={trackRef}
      className="cinematic-track"
      aria-label="New Tech Industries Facility Tour"
    >
      <div className="cinematic-sticky">
        <video
          ref={videoRef}
          className={`cinematic-video ${videoReady ? 'is-ready' : ''}`}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        >
          <source src="/videos/company_vid_scrub.mp4" type="video/mp4" />
          <source src="/videos/company_vid.mp4" type="video/mp4" />
        </video>

        {/* Subtle side-only readability scrims — keeps golden sunset & center architecture bright */}
        <div
          ref={scrimRef}
          className={`cinematic-scrim ${
            activeScene !== -1 && SCENES[activeScene]?.align === 'right'
              ? 'scrim-right'
              : 'scrim-left'
          }`}
          aria-hidden="true"
        />

        {/* Restrained orange light sweep during video-to-homepage transition */}
        <div ref={sweepRef} className="cinematic-transition-sweep" aria-hidden="true" />

        {/* Synchronized Storytelling Taglines */}
        <div className="cinematic-taglines-layer">
          {SCENES.map((scene) => {
            const isActive = activeScene === scene.id;
            return (
              <div
                key={scene.id}
                className={`cinematic-tagline-block align-${scene.align} ${
                  isActive ? 'is-active' : ''
                }`}
                aria-hidden={!isActive}
              >
                <h2 className="cinematic-tagline-heading">
                  <span className="tagline-white">{scene.line1}</span>
                  <span className="tagline-orange">{scene.line2}</span>
                </h2>
                <p className="cinematic-tagline-sub">{scene.supporting}</p>
              </div>
            );
          })}
        </div>

        {/* Initial Scroll Cue */}
        <div
          className={`cinematic-scroll-cue ${showScrollHint ? 'is-visible' : ''}`}
          aria-hidden="true"
        >
          <span className="cinematic-scroll-label">SCROLL TO ENTER FACILITY</span>
          <span className="scroll-mouse">
            <span className="scroll-dot" />
          </span>
        </div>

        {/* Minimal bottom timeline hairline */}
        <div className="cinematic-timeline-track" aria-hidden="true">
          <div ref={progressBarRef} className="cinematic-timeline-fill" />
        </div>
      </div>
    </section>
  );
};
