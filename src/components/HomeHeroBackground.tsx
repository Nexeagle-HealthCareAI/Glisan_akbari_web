import React, { useEffect, useRef, useState } from 'react';

const mediaPath = '/media/home-hero';
const poster = `${mediaPath}/doctor-hero-v3-poster.webp`;
const posterSmall = `${mediaPath}/doctor-hero-v3-poster-small.webp`;
// Phones get a lighter 960x540 file; the hero video band there is only 285px tall.
const compactQuery = '(max-width: 600px)';
const videoFor = (compact: boolean) => `${mediaPath}/doctor-hero-v3${compact ? '-mobile' : ''}.mp4`;

type Connection = EventTarget & { saveData?: boolean };

export function HomeHeroBackground() {
  const video = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [compact, setCompact] = useState(false);
  const showVideo = allowed && !failed;

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compactScreen = window.matchMedia(compactQuery);
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const syncPreference = () => {
      const canPlay = !reducedMotion.matches && !connection?.saveData;
      setCompact(compactScreen.matches);
      setAllowed(canPlay);
      if (!canPlay) {
        setStarted(false);
      }
    };
    syncPreference();
    reducedMotion.addEventListener('change', syncPreference);
    compactScreen.addEventListener('change', syncPreference);
    connection?.addEventListener('change', syncPreference);
    return () => {
      reducedMotion.removeEventListener('change', syncPreference);
      compactScreen.removeEventListener('change', syncPreference);
      connection?.removeEventListener('change', syncPreference);
    };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!showVideo || !element) return;

    let inView = !('IntersectionObserver' in window);
    const syncPlayback = () => {
      if (document.hidden || !inView) {
        element.pause();
      } else {
        // If autoplay is blocked, the poster stays in place.
        void element.play().catch(() => {});
      }
    };
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      }, { threshold: 0.05 })
      : null;
    observer?.observe(element);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      element.pause();
    };
  }, [showVideo, compact]);

  return (
    <div className="mm-home-hero-background">
      <div className="mm-home-hero-media" aria-hidden="true">
        <img
          src={poster}
          srcSet={`${posterSmall} 640w, ${poster} 1280w`}
          sizes="(max-width: 600px) 600px, 100vw"
          alt=""
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="async"
        />
        {showVideo && (
          <video
            ref={video}
            className={started ? 'is-ready' : undefined}
            src={videoFor(compact)}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            onPlaying={() => setStarted(true)}
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
